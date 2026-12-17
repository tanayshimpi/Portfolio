"use client";

import { BlurReveal } from "@/components/BlurReveal";
import { GlassWindow } from "@/components/GlassWindow";
import { MetricGrid } from "@/components/MetricGrid";
import { SectionHeader } from "@/components/SectionHeader";
import { resume } from "@/content/resume";

export function BuildSection() {
  const web3d = resume.projects.find((p) => p.id === "ai-3d-website");
  const primaryExp = resume.experience[0];
  const primaryIntern = resume.internship[0];

  return (
    <section
      id="build"
      aria-label="Act 05 — Build: Engineering and Production Systems"
      className="mx-auto max-w-7xl px-6 py-28 sm:px-10 lg:px-14"
    >
      <div className="max-w-4xl space-y-10">
        <SectionHeader
          eyebrow="ACT 05 // BUILD · ENGINEERING & PRODUCTION"
          titlePrefix="Shipping resilient "
          titleEmphasis="frontends"
          titleSuffix=" and cloud infrastructure."
          subtitle="Production React systems, AWS deployments, NGINX reverse-proxy tuning, Dockerized Open edX platforms, and WebGL performance work."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {web3d && (
            <BlurReveal delay={0.08}>
              <GlassWindow className="flex h-full flex-col justify-between p-6 sm:p-7">
                <div>
                  <p className="mono-label text-accent">{web3d.shortTitle}</p>
                  <h3 className="mt-1.5 font-serif text-2xl text-foreground sm:text-3xl">
                    {web3d.title}
                  </h3>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
                    {web3d.highlights.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 space-y-4">
                  <MetricGrid
                    metrics={web3d.metrics}
                    className="grid-cols-1 sm:grid-cols-1 lg:grid-cols-1"
                  />
                  <div className="flex flex-wrap gap-1.5">
                    {web3d.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-hairline px-2.5 py-0.5 font-mono text-[10px] tracking-[0.1em] uppercase text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </GlassWindow>
            </BlurReveal>
          )}

          {primaryExp && (
            <BlurReveal delay={0.14}>
              <GlassWindow className="flex h-full flex-col justify-between p-6 sm:p-7">
                <div>
                  <p className="mono-label text-accent">
                    Production Engineering · {primaryExp.durationMonths} Months
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl text-foreground sm:text-3xl">
                    {primaryExp.organization}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-muted">
                    {primaryExp.role} ({primaryExp.period})
                    {primaryIntern
                      ? ` · Prior ${primaryIntern.role} (${primaryIntern.durationMonths} Months)`
                      : ""}
                  </p>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
                    {primaryExp.highlights.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  {[
                    ...primaryExp.stack,
                    ...(primaryIntern ? primaryIntern.stack.slice(0, 2) : []),
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-hairline px-2.5 py-0.5 font-mono text-[10px] tracking-[0.1em] uppercase text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </GlassWindow>
            </BlurReveal>
          )}
        </div>
      </div>
    </section>
  );
}
