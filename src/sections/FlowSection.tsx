"use client";

import {
  Bar,
  BarChart,
  Cell,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { BlurReveal } from "@/components/BlurReveal";
import { GlassWindow } from "@/components/GlassWindow";
import { MetricGrid } from "@/components/MetricGrid";
import { SectionHeader } from "@/components/SectionHeader";
import { resume } from "@/content/resume";
import { COLORS } from "@/lib/constants";

export function FlowSection() {
  const project = resume.projects.find((p) => p.id === "opspilot");
  if (!project) return null;

  // Derived strictly from resume: Lean package cut simulated SLA breaches 8.6% -> 4.8% (target 10%)
  const slaData = [
    { stage: "Before Lean", breach: 8.6, isAlert: true },
    { stage: "After Lean", breach: 4.8, isAlert: false },
  ];

  return (
    <section
      id="flow"
      aria-label="Act 03 — Flow: Operations and Digital Twin"
      className="mx-auto max-w-7xl px-6 py-28 sm:px-10 lg:px-14"
    >
      <div className="max-w-3xl space-y-10">
        <SectionHeader
          eyebrow="ACT 03 // FLOW · OPERATIONS & DIGITAL TWIN"
          titlePrefix="Simulating queues before committing "
          titleEmphasis="real"
          titleSuffix=" staffing cost."
          subtitle={project.summary}
        />

        <BlurReveal delay={0.1}>
          <GlassWindow className="p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="mono-label text-accent">
                  20 SKUs · 3 Dark Stores · 60 fps Discrete-Event Twin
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

            {/* Minimalist SLA Breach Reduction Chart */}
            <div className="mt-6 rounded-lg border border-hairline bg-background/60 p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="mono-label text-[10px]">
                  Simulated SLA Breach Rate (%) · Lean Intervention
                </span>
                <span className="font-mono text-[11px] text-accent">
                  8.6% → 4.8% (Target 10%)
                </span>
              </div>
              <div className="h-32 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={slaData}
                    layout="vertical"
                    margin={{ top: 4, right: 24, left: 16, bottom: 4 }}
                  >
                    <XAxis
                      type="number"
                      domain={[0, 12]}
                      tick={{ fill: COLORS.muted, fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                      unit="%"
                    />
                    <YAxis
                      type="category"
                      dataKey="stage"
                      width={86}
                      tick={{ fill: COLORS.foreground, fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      cursor={{ fill: "rgba(242,238,232,0.03)" }}
                      contentStyle={{
                        backgroundColor: COLORS.surface,
                        border: "1px solid rgba(242,238,232,0.12)",
                        borderRadius: "8px",
                        fontSize: "12px",
                        color: COLORS.foreground,
                      }}
                      formatter={(val) => [`${val}%`, "SLA Breach"]}
                    />
                    <ReferenceLine
                      x={10}
                      stroke={COLORS.foreground}
                      strokeDasharray="3 3"
                      strokeOpacity={0.45}
                    />
                    <Bar dataKey="breach" radius={[0, 4, 4, 0]} barSize={20}>
                      {slaData.map((entry) => (
                        <Cell
                          key={entry.stage}
                          fill={entry.isAlert ? COLORS.coral : COLORS.accent}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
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
