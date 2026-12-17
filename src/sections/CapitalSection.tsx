"use client";

import { BlurReveal } from "@/components/BlurReveal";
import { GlassWindow } from "@/components/GlassWindow";
import { MetricGrid } from "@/components/MetricGrid";
import { SectionHeader } from "@/components/SectionHeader";
import { resume } from "@/content/resume";

export function CapitalSection() {
  const project = resume.projects.find((p) => p.id === "hal-fra");
  if (!project) return null;

  return (
    <section
      id="capital"
      aria-label="Act 02 — Capital: Finance and Equity Research"
      className="mx-auto max-w-7xl px-6 py-28 sm:px-10 lg:px-14"
    >
      <div className="max-w-3xl space-y-10">
        <SectionHeader
          eyebrow="ACT 02 // CAPITAL · FINANCE & EQUITY RESEARCH"
          titlePrefix="Decomposing returns beyond "
          titleEmphasis="headline"
          titleSuffix=" margins."
          subtitle={project.summary}
        />

        <BlurReveal delay={0.1}>
          <GlassWindow className="p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="mono-label text-accent">
                  HNAL IN Equity · Bloomberg &amp; FY26 Annual Report
                </p>
                <h3 className="mt-1.5 font-serif text-2xl text-foreground sm:text-3xl">
                  {project.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-hairline px-2.5 py-1 font-mono text-[10px] tracking-[0.1em] uppercase text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Clean DuPont Decomposition Strip */}
            <div className="mt-6 grid gap-3 rounded-lg border border-hairline bg-background/60 p-4 sm:grid-cols-3">
              <div className="space-y-1">
                <span className="mono-label text-[10px]">
                  Net Margin vs Peers
                </span>
                <p className="font-mono text-xl text-accent tabular-nums">
                  27.5%
                </p>
                <p className="text-xs text-muted">
                  vs BEL, BDL, L&amp;T (6.6–22.0%)
                </p>
              </div>
              <div className="space-y-1 border-t border-hairline pt-3 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4">
                <span className="mono-label text-[10px]">Asset Turnover</span>
                <p className="font-mono text-xl text-foreground tabular-nums">
                  0.34x → 0.28x
                </p>
                <p className="text-xs text-muted">
                  Cash &amp; WIP build-up drove ROE 26% → 24%
                </p>
              </div>
              <div className="space-y-1 border-t border-hairline pt-3 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4">
                <span className="mono-label text-[10px]">
                  Balance Sheet &amp; Multiple
                </span>
                <p className="font-mono text-xl text-foreground tabular-nums">
                  ~31x FY27E P/E
                </p>
                <p className="text-xs text-muted">
                  Debt-free · Interest cover &gt;2,000x
                </p>
              </div>
            </div>

            <ul className="mt-6 space-y-3 text-sm leading-relaxed text-muted">
              {project.highlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <MetricGrid metrics={project.metrics} className="mt-7" />
          </GlassWindow>
        </BlurReveal>
      </div>
    </section>
  );
}
