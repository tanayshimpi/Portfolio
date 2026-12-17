"use client";

import { BlurReveal } from "@/components/BlurReveal";
import { resume } from "@/content/resume";

export function HeroSection() {
  const hasResumePdf = resume.profile.links.resumePdf !== "TODO";

  return (
    <section
      id="hero"
      aria-label="Section 01 — The Intelligence Core"
      className="mx-auto flex min-h-screen max-w-7xl flex-col justify-between px-6 pt-28 pb-10 sm:px-10 lg:px-14"
    >
      <div className="my-auto max-w-2xl space-y-6 py-10">
        <BlurReveal>
          <div className="inline-flex items-center gap-2.5 rounded-full border border-cyan/25 bg-surface/75 px-3.5 py-1.5 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
            <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-cyan">
              {resume.profile.fullName}
            </span>
          </div>
          <p className="mt-3 font-mono text-[11px] tracking-[0.18em] uppercase text-muted">
            {resume.profile.tracks.join("  |  ")}
          </p>
        </BlurReveal>

        <BlurReveal delay={0.08}>
          <h1 className="font-serif text-5xl leading-[1.02] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            {resume.profile.heroHeadlineLine1}
            <br />
            <span className="italic text-cyan">
              {resume.profile.heroHeadlineLine2}
            </span>
          </h1>
        </BlurReveal>

        <BlurReveal delay={0.14}>
          <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {resume.profile.heroDescription}
          </p>
        </BlurReveal>

        <BlurReveal delay={0.18}>
          <blockquote className="border-l-2 border-violet/70 pl-4 font-mono text-xs leading-relaxed text-foreground/90">
            &ldquo;{resume.profile.philosophy}&rdquo;
          </blockquote>
        </BlurReveal>

        <BlurReveal delay={0.24}>
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href="#projects"
              className="rounded-full bg-cyan px-6 py-3 font-mono text-xs font-medium tracking-[0.14em] uppercase text-background transition-opacity hover:opacity-90"
            >
              Explore My Universe
            </a>
            {hasResumePdf ? (
              <a
                href={resume.profile.links.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-hairline bg-surface/70 px-6 py-3 font-mono text-xs tracking-[0.14em] uppercase text-foreground backdrop-blur-sm transition-colors hover:border-cyan/60 hover:text-cyan"
              >
                Download Resume
              </a>
            ) : (
              <a
                href={`mailto:${resume.profile.email}?subject=Resume%20Request%20%E2%80%94%20Tanay%20Shimpi`}
                className="rounded-full border border-hairline bg-surface/70 px-6 py-3 font-mono text-xs tracking-[0.14em] uppercase text-foreground backdrop-blur-sm transition-colors hover:border-cyan/60 hover:text-cyan"
              >
                Request Resume PDF
              </a>
            )}
          </div>
        </BlurReveal>
      </div>

      {/* Subtle scroll telemetry indicator */}
      <div className="hairline-divider flex items-center justify-between pt-5 font-mono text-[11px] tracking-[0.16em] uppercase text-muted">
        <span className="flex items-center gap-2.5">
          <span className="inline-block h-4 w-px bg-gradient-to-b from-cyan to-transparent" />
          Scroll to initialize command centre
        </span>
        <span className="hidden sm:inline text-subtle">
          {resume.profile.program} · {resume.profile.shortInstitution}
        </span>
      </div>
    </section>
  );
}
