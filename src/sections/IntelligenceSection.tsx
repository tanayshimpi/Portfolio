"use client";

import { BlurReveal } from "@/components/BlurReveal";
import { GlassWindow } from "@/components/GlassWindow";
import { MetricGrid } from "@/components/MetricGrid";
import { SectionHeader } from "@/components/SectionHeader";
import { resume } from "@/content/resume";

export function IntelligenceSection() {
  const flagship = resume.projects.find((p) => p.id === "fincoachai-tara");
  const deepLearning = resume.projects.filter(
    (p) =>
      p.id === "image-caption-generator" ||
      p.id === "handwritten-character-recognition"
  );

  return (
    <section
      id="intelligence"
      aria-label="Act 04 — Intelligence: AI and Deep Learning"
      className="mx-auto max-w-7xl px-6 py-28 sm:px-10 lg:px-14"
    >
      <div className="max-w-4xl space-y-10">
        <SectionHeader
          eyebrow="ACT 04 // INTELLIGENCE · AI & DEEP LEARNING"
          titlePrefix="Applied AI built for "
          titleEmphasis="measurable"
          titleSuffix=" human decisions."
          subtitle="From behavioural fintech coaching and portfolio recommendations to vision-language captioning and clinical handwriting OCR."
        />

        {flagship && (
          <BlurReveal delay={0.08}>
            <GlassWindow className="p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="mono-label text-accent">
                    {flagship.shortTitle}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl text-foreground sm:text-3xl">
                    {flagship.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {flagship.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-hairline px-2.5 py-1 font-mono text-[10px] tracking-[0.1em] uppercase text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <ul className="mt-6 space-y-3 text-sm leading-relaxed text-muted">
                {flagship.highlights.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </GlassWindow>
          </BlurReveal>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          {deepLearning.map((project, index) => (
            <BlurReveal key={project.id} delay={0.14 + index * 0.06}>
              <GlassWindow className="flex h-full flex-col justify-between p-6">
                <div>
                  <p className="mono-label text-accent">{project.shortTitle}</p>
                  <h3 className="mt-1.5 font-serif text-2xl text-foreground">
                    {project.title}
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 space-y-4">
                  <MetricGrid
                    metrics={project.metrics}
                    className="grid-cols-1 sm:grid-cols-1 lg:grid-cols-1"
                  />
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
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
          ))}
        </div>
      </div>
    </section>
  );
}
