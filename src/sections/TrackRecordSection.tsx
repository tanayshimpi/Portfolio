"use client";

import { BlurReveal } from "@/components/BlurReveal";
import { GlassWindow } from "@/components/GlassWindow";
import { SectionHeader } from "@/components/SectionHeader";
import { resume } from "@/content/resume";

export function TrackRecordSection() {
  const careerEntries = [...resume.experience, ...resume.internship];

  return (
    <section
      id="track-record"
      aria-label="Experience, Skills, Education, and Achievements"
      className="mx-auto max-w-7xl px-6 py-28 sm:px-10 lg:px-14"
    >
      <div className="space-y-16">
        <SectionHeader
          eyebrow="TRACK RECORD // CREDENTIALS & CAPABILITIES"
          titlePrefix="Built on "
          titleEmphasis="verified"
          titleSuffix=" work, academics, and recognition."
        />

        {/* 1. Experience & Internship Timeline */}
        <div className="space-y-5">
          <p className="mono-label">Work Experience &amp; Internship</p>
          <div className="grid gap-6 lg:grid-cols-2">
            {careerEntries.map((entry, idx) => (
              <BlurReveal key={entry.id} delay={idx * 0.06}>
                <GlassWindow className="flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="mono-label text-[10px] text-accent">
                        {entry.contextLabel}
                      </span>
                      <span className="font-mono text-xs text-muted tabular-nums">
                        {entry.period} · {entry.durationMonths} Months
                      </span>
                    </div>
                    <h3 className="mt-2 font-serif text-2xl text-foreground">
                      {entry.role}
                    </h3>
                    <p className="mt-0.5 text-sm text-muted">
                      {entry.organization}
                    </p>
                    <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted">
                      {entry.highlights.map((bullet) => (
                        <li key={bullet} className="flex gap-2.5">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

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
              </BlurReveal>
            ))}
          </div>
        </div>

        {/* 2. Grouped Skills Matrix */}
        <div className="space-y-5">
          <p className="mono-label">Technical &amp; Analytical Skills</p>
          <BlurReveal>
            <GlassWindow disableTilt className="p-6 sm:p-8">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {resume.skills.map((group) => (
                  <div
                    key={group.id}
                    className="space-y-2.5 border-t border-hairline pt-3"
                  >
                    <h3 className="font-mono text-[11px] tracking-[0.12em] uppercase text-accent">
                      {group.category}
                    </h3>
                    <ul className="space-y-1 text-sm text-foreground/90">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </GlassWindow>
          </BlurReveal>
        </div>

        {/* 3. Academic Profile & Achievements */}
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-5">
            <p className="mono-label">Academic Profile</p>
            <BlurReveal>
              <GlassWindow disableTilt className="divide-y divide-hairline p-6">
                {resume.education.map((edu) => (
                  <div
                    key={edu.id}
                    className="flex flex-wrap items-baseline justify-between gap-2 py-4 first:pt-0 last:pb-0"
                  >
                    <div className="max-w-sm">
                      <p className="font-mono text-[11px] text-accent">
                        {edu.period ?? edu.year}
                      </p>
                      <h3 className="mt-0.5 font-serif text-xl text-foreground">
                        {edu.degree}
                      </h3>
                      <p className="mt-0.5 text-xs text-muted">
                        {edu.institution}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="mono-label block text-[10px]">
                        {edu.scoreLabel}
                      </span>
                      <span className="font-mono text-sm text-foreground tabular-nums">
                        {edu.scoreValue}
                      </span>
                    </div>
                  </div>
                ))}
              </GlassWindow>
            </BlurReveal>
          </div>

          <div className="space-y-5">
            <p className="mono-label">Achievements &amp; Patent</p>
            <BlurReveal delay={0.08}>
              <GlassWindow disableTilt className="divide-y divide-hairline p-6">
                {resume.achievements.map((item) => (
                  <div
                    key={item.id}
                    className="space-y-1.5 py-4 first:pt-0 last:pb-0"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-accent">
                        {item.category === "patent" ? "Design Patent" : "Hackathon"}{" "}
                        · {item.period}
                      </span>
                      {item.referenceNumber && (
                        <span className="rounded border border-accent/35 px-2 py-0.5 font-mono text-[10px] text-accent">
                          {item.referenceNumber}
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif text-xl text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-xs text-muted">
                      {item.issuer} — {item.detail}
                    </p>
                  </div>
                ))}
              </GlassWindow>
            </BlurReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
