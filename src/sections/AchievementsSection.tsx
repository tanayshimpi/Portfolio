"use client";

import { BlurReveal } from "@/components/BlurReveal";
import { GlassWindow } from "@/components/GlassWindow";
import { SectionHeader } from "@/components/SectionHeader";
import { resume } from "@/content/resume";

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      aria-label="Section 05 — Achievements"
      className="mx-auto max-w-7xl px-6 py-28 sm:px-10 lg:px-14"
    >
      <div className="space-y-12">
        <SectionHeader
          eyebrow="SECTION 05 // ACHIEVEMENTS & PATENT"
          titlePrefix="Recognition for "
          titleEmphasis="original"
          titleSuffix=" systems and applied innovation."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {resume.achievements.map((item, idx) => {
            const isPatent = item.category === "patent";
            const accentHex = isPatent ? "#00E5FF" : "#FFB547";

            return (
              <BlurReveal key={item.id} delay={idx * 0.08}>
                <GlassWindow className="flex h-full flex-col justify-between p-6 sm:p-7">
                  <div>
                    {/* Geometric Holographic Emblem */}
                    <div className="mb-5 flex items-center justify-between">
                      <div
                        className="flex h-12 w-12 items-center justify-center rounded-xl border bg-background/80"
                        style={{ borderColor: `${accentHex}55` }}
                        aria-hidden="true"
                      >
                        <svg
                          viewBox="0 0 32 32"
                          className="h-6 w-6"
                          fill="none"
                          stroke={accentHex}
                          strokeWidth="1.5"
                        >
                          {isPatent ? (
                            <>
                              <polygon points="16,3 28,10 28,22 16,29 4,22 4,10" />
                              <circle cx="16" cy="16" r="4" />
                            </>
                          ) : (
                            <>
                              <path d="M9 6h14v7a7 7 0 0 1-14 0V6Z" />
                              <path d="M9 9H5a3 3 0 0 0 3 3h1" />
                              <path d="M23 9h4a3 3 0 0 1-3 3h-1" />
                              <path d="M16 20v6M11 26h10" />
                            </>
                          )}
                        </svg>
                      </div>
                      <span
                        className="font-mono text-[10px] tracking-[0.14em] uppercase"
                        style={{ color: accentHex }}
                      >
                        {isPatent ? "DESIGN PATENT" : "HACKATHON"}
                      </span>
                    </div>

                    <p className="font-mono text-[11px] text-muted">
                      {item.period}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl leading-snug text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {item.issuer}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted/90">
                      {item.detail}
                    </p>
                  </div>

                  {item.referenceNumber && (
                    <div className="mt-6 border-t border-hairline pt-4">
                      <span className="mono-label block text-[10px]">
                        Application Publication Number
                      </span>
                      <span className="mt-1 inline-block rounded border border-cyan/40 bg-cyan/10 px-2.5 py-1 font-mono text-xs text-cyan">
                        {item.referenceNumber}
                      </span>
                    </div>
                  )}
                </GlassWindow>
              </BlurReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
