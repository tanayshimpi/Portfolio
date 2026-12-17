"use client";

import { BlurReveal } from "@/components/BlurReveal";
import { GlassWindow } from "@/components/GlassWindow";
import { SectionHeader } from "@/components/SectionHeader";
import { resume } from "@/content/resume";

export function JourneySection() {
  const experienceNodes = [...resume.experience, ...resume.internship];

  return (
    <section
      id="journey"
      aria-label="Section 04 — Experience and Education"
      className="mx-auto max-w-7xl px-6 py-28 sm:px-10 lg:px-14"
    >
      <div className="space-y-14">
        <SectionHeader
          eyebrow="SECTION 04 // EXPERIENCE & EDUCATION"
          titlePrefix="A trajectory of "
          titleEmphasis="engineering"
          titleSuffix=" rigor and analytical depth."
        />

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Professional Experience Evolution */}
          <div className="space-y-6 lg:col-span-7">
            <p className="mono-label text-cyan">Professional Experience</p>
            <div className="relative space-y-6 border-l border-cyan/30 pl-6">
              {experienceNodes.map((entry, idx) => (
                <BlurReveal key={entry.id} delay={idx * 0.08}>
                  <div className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-cyan bg-background shadow-[0_0_12px_rgba(0,229,255,0.6)]"
                    />
                    <GlassWindow className="p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-cyan">
                          {entry.organization}
                        </span>
                        <span className="font-mono text-xs text-amber tabular-nums">
                          {entry.period} · {entry.durationMonths} Months
                        </span>
                      </div>
                      <h3 className="mt-1.5 font-serif text-2xl text-foreground sm:text-3xl">
                        {entry.role}
                      </h3>
                      <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted">
                        {entry.highlights.map((bullet) => (
                          <li key={bullet} className="flex gap-2.5">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-5 flex flex-wrap gap-1.5 border-t border-hairline pt-4">
                        {entry.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-hairline px-2.5 py-0.5 font-mono text-[10px] tracking-[0.08em] uppercase text-muted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </GlassWindow>
                  </div>
                </BlurReveal>
              ))}
            </div>
          </div>

          {/* Academic Evolution */}
          <div className="space-y-6 lg:col-span-5">
            <p className="mono-label text-violet">Academic Evolution</p>
            <div className="relative space-y-4 border-l border-violet/35 pl-6">
              {resume.education.map((edu, idx) => (
                <BlurReveal key={edu.id} delay={idx * 0.06}>
                  <div className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[30px] top-5 h-2.5 w-2.5 rounded-full border-2 border-violet bg-background"
                    />
                    <GlassWindow disableTilt className="p-5">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-mono text-[11px] text-violet">
                          {edu.period ?? edu.year}
                        </span>
                        <span className="font-mono text-xs text-foreground tabular-nums">
                          {edu.scoreLabel}:{" "}
                          <span className="text-amber">{edu.scoreValue}</span>
                        </span>
                      </div>
                      <h3 className="mt-1 font-serif text-xl text-foreground">
                        {edu.degree}
                      </h3>
                      <p className="mt-0.5 text-xs text-muted">
                        {edu.institution}
                      </p>
                    </GlassWindow>
                  </div>
                </BlurReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
