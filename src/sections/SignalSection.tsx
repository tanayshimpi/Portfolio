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

export function SignalSection() {
  const project = resume.projects.find(
    (p) => p.id === "powerbi-delivery-analytics"
  );
  if (!project) return null;

  // Derived strictly from resume: 56.3% late orders vs 80% on-time target (43.7% on-time)
  const latePct = 56.3;
  const onTimePct = Number((100 - latePct).toFixed(1));
  const chartData = [
    { name: "Late Orders", value: latePct, isAlert: true },
    { name: "On-Time", value: onTimePct, isAlert: false },
  ];

  return (
    <section
      id="signal"
      aria-label="Act 01 — Signal: Analytics and Business Intelligence"
      className="mx-auto max-w-7xl px-6 py-28 sm:px-10 lg:px-14"
    >
      <div className="max-w-3xl space-y-10">
        <SectionHeader
          eyebrow="ACT 01 // SIGNAL · ANALYTICS & BI"
          titlePrefix="Finding the bottleneck inside "
          titleEmphasis="noisy"
          titleSuffix=" operational data."
          subtitle={project.summary}
        />

        <BlurReveal delay={0.1}>
          <GlassWindow className="p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="mono-label text-accent">{project.shortTitle}</p>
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

            {/* Minimalist Recharts visualization — coral strictly for late orders */}
            <div className="mt-6 rounded-lg border border-hairline bg-background/60 p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="mono-label text-[10px]">
                  Order Delivery Split (%) vs 80% On-Time Target
                </span>
                <span className="font-mono text-[11px] text-coral">
                  56.3% Late · 76% of Returns
                </span>
              </div>
              <div className="h-32 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={chartData}
                    layout="vertical"
                    margin={{ top: 4, right: 24, left: 16, bottom: 4 }}
                  >
                    <XAxis
                      type="number"
                      domain={[0, 100]}
                      tick={{ fill: COLORS.muted, fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                      unit="%"
                    />
                    <YAxis
                      type="category"
                      dataKey="name"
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
                      formatter={(val) => [`${val}%`, "Share"]}
                    />
                    <ReferenceLine
                      x={80}
                      stroke={COLORS.foreground}
                      strokeDasharray="3 3"
                      strokeOpacity={0.45}
                    />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
                      {chartData.map((entry) => (
                        <Cell
                          key={entry.name}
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
