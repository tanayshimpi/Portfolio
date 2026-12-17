"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/cn";
import { useScrollProgress } from "@/store/useScrollProgress";

gsap.registerPlugin(ScrollTrigger);

interface CountUpProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  isAlert?: boolean;
  className?: string;
}

function formatNumber(value: number, decimals: number): string {
  return value.toLocaleString("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function CountUp({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 1.2,
  isAlert = false,
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const reducedMotion = useScrollProgress((state) => state.reducedMotion);
  const [display, setDisplay] = useState<string>(() =>
    formatNumber(value, decimals)
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) {
      setDisplay(formatNumber(value, decimals));
      return;
    }

    const proxy = { current: 0 };
    const ctx = gsap.context(() => {
      gsap.to(proxy, {
        current: value,
        duration,
        ease: "power3.out",
        onUpdate: () => {
          setDisplay(formatNumber(proxy.current, decimals));
        },
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [value, decimals, duration, reducedMotion]);

  return (
    <span
      ref={ref}
      className={cn(
        "font-mono tabular-nums",
        isAlert ? "text-coral" : "text-foreground",
        className
      )}
    >
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
