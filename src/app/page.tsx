"use client";

import { BlurReveal } from "@/components/BlurReveal";
import { CountUp } from "@/components/CountUp";
import { GlassWindow } from "@/components/GlassWindow";
import { resume } from "@/content/resume";
import { ACTS } from "@/lib/constants";
import { useScrollProgress } from "@/store/useScrollProgress";

/**
 * Phase 2 Core-Primitives & Canvas Runway.
 * No portfolio sections built yet — provides scroll height to verify
 * Lenis + GSAP ScrollTrigger sync, persistent 5-act lavender thread morphing,
 * loader choreography, GlassWindow tilt, BlurReveal, and CountUp primitives.
 */
export default function HomePage() {
  const progress = useScrollProgress((state) => state.progress);
  const stage = useScrollProgress((state) => state.stage);
  const signalProject = resume.projects.find((p) => p.act === "signal");

  return (
    <main id="main-content" className="mx-auto max-w-6xl px-6 sm:px-10">
      {/* Persistent minimal stage HUD for Phase 2 verification */}
      <div className="fixed right-6 bottom-6 z-30">
        <GlassWindow disableTilt className="px-4 py-2.5">
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.14em] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span className="text-accent">{stage}</span>
            <span className="text-muted tabular-nums">
              {Math.round(progress * 100)}%
            </span>
          </div>
        </GlassWindow>
      </div>

      {/* Prologue runway */}
      <section className="flex min-h-screen flex-col justify-between py-14">
        <header className="flex items-center justify-between border-b border-hairline pb-5">
          <span className="font-mono text-xs tracking-[0.2em] text-accent">
            {resume.profile.monogram}
          </span>
          <span className="mono-label">{resume.profile.placementCycle}</span>
        </header>

        <BlurReveal className="my-auto max-w-2xl space-y-5">
          <p className="mono-label text-accent">
            PHASE 02 // CORE PRIMITIVES &amp; PERSISTENT WEBGL CANVAS
          </p>
          <h1 className="font-serif text-5xl leading-[1.03] tracking-tight sm:text-7xl">
            {resume.profile.displayName} —{" "}
            <span className="italic text-accent">Signal</span> to Decision
          </h1>
          <p className="text-base leading-relaxed text-muted">
            {resume.profile.program} · {resume.profile.shortInstitution}.{" "}
            {resume.profile.tagline}
          </p>
        </BlurReveal>

        <div className="hairline-divider flex items-center justify-between pt-5 font-mono text-xs text-muted">
          <span>Scroll to inspect all five WebGL acts</span>
          <span>{resume.profile.tracks.join(" · ")}</span>
        </div>
      </section>

      {/* Five act scroll checkpoints (minimal verification landmarks) */}
      {ACTS.map((act) => (
        <section
          key={act.id}
          aria-label={`${act.indexLabel} — ${act.label}`}
          className="flex min-h-screen items-center py-24"
        >
          <BlurReveal className="w-full max-w-lg">
            <GlassWindow className="p-6 sm:p-8">
              <p className="mono-label text-accent">
                {act.indexLabel} // {act.domain}
              </p>
              <h2 className="mt-2 font-serif text-4xl text-foreground sm:text-5xl">
                {act.label}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Scroll window{" "}
                <span className="font-mono text-foreground">
                  {Math.round(act.scrollStart * 100)}%–
                  {Math.round(act.scrollEnd * 100)}%
                </span>
                . Section content will be authored in Phase 3 from{" "}
                <code className="font-mono text-xs text-accent">
                  src/content/resume.ts
                </code>
                .
              </p>
              {act.id === "signal" && signalProject && (
                <div className="hairline-divider mt-5 flex flex-wrap items-baseline gap-6 pt-4">
                  {signalProject.metrics.slice(0, 2).map((metric) => {
                    const numeric = parseFloat(
                      metric.value.replace(/[^0-9.]/g, "")
                    );
                    const hasDecimals = metric.value.includes(".");
                    const suffix = metric.value.endsWith("%") ? "%" : "";
                    return (
                      <div key={metric.label}>
                        <span className="mono-label block text-[10px]">
                          {metric.label}
                        </span>
                        <CountUp
                          value={Number.isNaN(numeric) ? 0 : numeric}
                          decimals={hasDecimals ? 1 : 0}
                          suffix={suffix}
                          isAlert={metric.isAlert}
                          className="text-2xl"
                        />
                      </div>
                    );
                  })}
                </div>
              )}
            </GlassWindow>
          </BlurReveal>
        </section>
      ))}

      {/* Resolution runway — thread loops into ring & folds into TS */}
      <section className="flex min-h-screen items-center justify-center py-24 text-center">
        <BlurReveal className="max-w-md space-y-3">
          <p className="mono-label text-accent">RESOLUTION // MONOGRAM</p>
          <p className="font-serif text-5xl text-foreground">
            {resume.profile.monogram}
          </p>
          <p className="font-mono text-xs text-muted">{resume.profile.email}</p>
        </BlurReveal>
      </section>
    </main>
  );
}
