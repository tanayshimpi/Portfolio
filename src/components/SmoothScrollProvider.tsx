"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ACTS } from "@/lib/constants";
import {
  useScrollProgress,
  type NarrativeStage,
} from "@/store/useScrollProgress";

gsap.registerPlugin(ScrollTrigger);

function resolveStage(progress: number): {
  stage: NarrativeStage;
  stageProgress: number;
} {
  const firstAct = ACTS[0];
  const lastAct = ACTS[ACTS.length - 1];

  if (progress < firstAct.scrollStart) {
    return {
      stage: "prologue",
      stageProgress: firstAct.scrollStart > 0 ? progress / firstAct.scrollStart : 0,
    };
  }

  for (const act of ACTS) {
    if (progress >= act.scrollStart && progress < act.scrollEnd) {
      const span = act.scrollEnd - act.scrollStart;
      return {
        stage: act.id,
        stageProgress: span > 0 ? (progress - act.scrollStart) / span : 0,
      };
    }
  }

  const tailSpan = 1 - lastAct.scrollEnd;
  return {
    stage: "resolution",
    stageProgress:
      tailSpan > 0 ? Math.min(1, (progress - lastAct.scrollEnd) / tailSpan) : 1,
  };
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const { setProgress, setStage, setReducedMotion } =
      useScrollProgress.getState();

    const syncScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const { stage, stageProgress } = resolveStage(progress);
      setProgress(progress);
      setStage(stage, stageProgress);
    };

    const updateReducedMotion = () => {
      setReducedMotion(mediaQuery.matches);
    };
    updateReducedMotion();
    syncScroll();

    mediaQuery.addEventListener("change", updateReducedMotion);

    // Reduced-motion path: native scroll only, no Lenis interpolation
    if (mediaQuery.matches) {
      window.addEventListener("scroll", syncScroll, { passive: true });
      window.addEventListener("resize", syncScroll, { passive: true });
      return () => {
        mediaQuery.removeEventListener("change", updateReducedMotion);
        window.removeEventListener("scroll", syncScroll);
        window.removeEventListener("resize", syncScroll);
      };
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", () => {
      ScrollTrigger.update();
      syncScroll();
    });

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    window.addEventListener("resize", syncScroll, { passive: true });

    return () => {
      mediaQuery.removeEventListener("change", updateReducedMotion);
      window.removeEventListener("resize", syncScroll);
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
