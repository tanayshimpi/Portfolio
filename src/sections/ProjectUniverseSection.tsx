"use client";

import { useState } from "react";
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
import { cn } from "@/lib/cn";
import { useScrollProgress } from "@/store/useScrollProgress";

export function ProjectUniverseSection() {
  const setActiveEngine = useScrollProgress((state) => state.setActiveEngine);
  const flagship = resume.projects.find((p) => p.id === "opspilot");
  const otherProjects = resume.projects.filter((p) => p.id !== "opspilot");

  // Interactive OpsPilot simulation mode: Baseline vs Lean + Staffing Optimiser
  const [opsMode, setOpsMode] = useState<"baseline" | "optimized">("optimized");
  const [selectedId, setSelectedId] = useState<string>(
    otherProjects[0]?.id ?? "fincoachai-tara"
  );

  const selectedProject =
    otherProjects.find((p) => p.id === selectedId) ?? otherProjects[0];

  const deliveryChartData = [
    { name: "Late Orders", value: 56.3, isAlert: true },
    { name: "On-Time", value: 43.7, isAlert: false },
  ];

  const darkStores = [
    {
      name: "Dark Store 01",
      queueLoad: opsMode === "optimized" ? "4.6% SLA" : "8.9% SLA",
      status: opsMode === "optimized" ? "Balanced" : "Queue Bottleneck",
    },
    {
      name: "Dark Store 02",
      queueLoad: opsMode === "optimized" ? "4.8% SLA" : "8.6% SLA",
      status: opsMode === "optimized" ? "Lean Flow" : "Peak Congestion",
    },
    {
      name: "Dark Store 03",
      queueLoad: opsMode === "optimized" ? "5.0% SLA" : "8.3% SLA",
      status: opsMode === "optimized" ? "Staff Optimised" : "Overstaffed Shift",
    },
  ];

  return (
    <section
      id="projects"
      aria-label="Section 03 — Project Universe"
      className="mx-auto max-w-7xl px-6 py-28 sm:px-10 lg:px-14"
    >
      <div className="space-y-14">
        <SectionHeader
          eyebrow="SECTION 03 // PROJECT UNIVERSE"
          titlePrefix="Interactive systems built for "
          titleEmphasis="measurable"
          titleSuffix=" outcomes."
          subtitle="Explore the flagship OpsPilot digital twin simulation and switch across six additional analytics, finance, AI, and 3D engineering environments."
        />

        {/* FLAGSHIP PROJECT 01 — OPSPILOT INTERACTIVE COMMAND DECK */}
        {flagship && (
          <BlurReveal>
            <GlassWindow disableTilt className="p-6 sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-hairline pb-6">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-full border border-amber/50 bg-amber/15 px-3 py-0.5 font-mono text-[10px] tracking-[0.16em] uppercase text-amber">
                      FLAGSHIP // PROJECT {flagship.number}
                    </span>
                    <span className="font-mono text-[11px] text-cyan">
                      60 FPS DIGITAL TWIN · 14 MODULES · 20 SKUS · 3 DARK STORES
                    </span>
                  </div>
                  <h3 className="font-serif text-3xl text-foreground sm:text-4xl">
                    {flagship.title}
                  </h3>
                </div>

                {/* Interactive Simulation Mode Toggle */}
                <div
                  role="group"
                  aria-label="OpsPilot simulation mode"
                  className="inline-flex rounded-full border border-hairline bg-background/80 p-1"
                >
                  <button
                    type="button"
                    onClick={() => setOpsMode("baseline")}
                    className={cn(
                      "cursor-pointer rounded-full px-4 py-1.5 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors",
                      opsMode === "baseline"
                        ? "bg-coral/20 text-coral"
                        : "text-muted hover:text-foreground"
                    )}
                  >
                    Baseline
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpsMode("optimized")}
                    className={cn(
                      "cursor-pointer rounded-full px-4 py-1.5 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors",
                      opsMode === "optimized"
                        ? "bg-cyan text-background font-medium"
                        : "text-muted hover:text-foreground"
                    )}
                  >
                    Lean + Optimiser
                  </button>
                </div>
              </div>

              {/* Interactive Dark-Store Telemetry Environment */}
              <div className="mt-6 grid gap-6 lg:grid-cols-12">
                <div className="space-y-4 rounded-xl border border-hairline bg-background/70 p-5 lg:col-span-7">
                  <div className="flex items-center justify-between">
                    <span className="mono-label text-[10px] text-cyan">
                      Simulated Dark-Store Control Tower
                    </span>
                    <span className="font-mono text-[11px] text-muted">
                      M/M/c Queue Match: Within 12%
                    </span>
                  </div>

                  {/* 3 Dark Store Station Nodes */}
                  <div className="grid gap-3 sm:grid-cols-3">
                    {darkStores.map((store) => (
                      <div
                        key={store.name}
                        className="rounded-lg border border-hairline bg-surface/75 p-3.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] uppercase text-muted">
                            {store.name}
                          </span>
                          <span
                            className={cn(
                              "h-2 w-2 rounded-full",
                              opsMode === "optimized" ? "bg-cyan" : "bg-coral"
                            )}
                          />
                        </div>
                        <p
                          className={cn(
                            "mt-2 font-mono text-base font-medium tabular-nums",
                            opsMode === "optimized"
                              ? "text-foreground"
                              : "text-coral"
                          )}
                        >
                          {store.queueLoad}
                        </p>
                        <p className="mt-0.5 font-mono text-[10px] text-muted">
                          {store.status}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Live Outcome Telemetry */}
                  <div className="grid grid-cols-2 gap-3 border-t border-hairline pt-4 sm:grid-cols-4">
                    <div>
                      <span className="mono-label block text-[10px]">
                        Lean SLA Breach
                      </span>
                      <span
                        className={cn(
                          "mt-1 block font-mono text-xl tabular-nums",
                          opsMode === "optimized" ? "text-cyan" : "text-coral"
                        )}
                      >
                        {opsMode === "optimized" ? "4.8%" : "8.6%"}
                      </span>
                    </div>
                    <div>
                      <span className="mono-label block text-[10px]">
                        Staffing SLA (Target 10%)
                      </span>
                      <span className="mt-1 block font-mono text-xl text-foreground tabular-nums">
                        {opsMode === "optimized" ? "9.7%" : "10.0%+"}
                      </span>
                    </div>
                    <div>
                      <span className="mono-label block text-[10px]">
                        Labour Saved / Day
                      </span>
                      <span className="mt-1 block font-mono text-xl text-amber tabular-nums">
                        {opsMode === "optimized" ? "₹9,720" : "₹0"}
                      </span>
                    </div>
                    <div>
                      <span className="mono-label block text-[10px]">
                        Automated Tests
                      </span>
                      <span className="mt-1 block font-mono text-xl text-foreground tabular-nums">
                        23
                      </span>
                    </div>
                  </div>

                  {/* Claude Ops Copilot Bar */}
                  <div className="rounded-lg border border-violet/35 bg-violet/10 px-4 py-3 font-mono text-xs text-foreground/90">
                    <span className="text-violet">CLAUDE OPS COPILOT // </span>
                    Translates plain-English what-if scenarios into live
                    simulation parameter shifts and generates a one-page S&amp;OP
                    brief.
                  </div>
                </div>

                {/* Problem, Approach & Verified Highlights */}
                <div className="flex flex-col justify-between space-y-5 lg:col-span-5">
                  <div className="space-y-4">
                    <div>
                      <p className="mono-label text-[10px] text-amber">
                        Problem Statement
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        {flagship.problem}
                      </p>
                    </div>
                    <div>
                      <p className="mono-label text-[10px] text-cyan">
                        Approach &amp; Architecture
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        {flagship.approach}
                      </p>
                    </div>
                    <ul className="space-y-2 text-xs leading-relaxed text-muted">
                      {flagship.highlights.map((bullet) => (
                        <li key={bullet} className="flex gap-2.5">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyan" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-1.5 border-t border-hairline pt-4">
                    {flagship.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-hairline px-2.5 py-0.5 font-mono text-[10px] tracking-[0.08em] uppercase text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </GlassWindow>
          </BlurReveal>
        )}

        {/* INTERACTIVE COMMAND EXPLORER FOR PROJECTS 02–07 */}
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Selector Rail */}
          <div className="space-y-2.5 lg:col-span-4">
            <p className="mono-label mb-3 text-[10px]">
              Select Environment (02–07)
            </p>
            {otherProjects.map((project) => {
              const isSelected = project.id === selectedProject?.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(project.id);
                    setActiveEngine(project.engine);
                  }}
                  className={cn(
                    "w-full cursor-pointer rounded-xl border p-4 text-left transition-all",
                    isSelected
                      ? "border-cyan/55 bg-surface/90"
                      : "border-hairline bg-surface/40 hover:border-hairline-hover hover:bg-surface/65"
                  )}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase">
                    <span className={isSelected ? "text-cyan" : "text-muted"}>
                      PROJECT {project.number}
                    </span>
                    <span className="text-subtle">{project.engine}</span>
                  </div>
                  <p className="mt-1 font-serif text-xl text-foreground">
                    {project.shortTitle}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Project Deep-Dive Environment */}
          {selectedProject && (
            <BlurReveal className="lg:col-span-8">
              <GlassWindow className="flex h-full flex-col justify-between p-6 sm:p-8">
                <div className="space-y-6">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-hairline pb-4">
                    <div>
                      <p className="mono-label text-[10px] text-cyan">
                        PROJECT {selectedProject.number} //{" "}
                        {selectedProject.engine} ENGINE
                      </p>
                      <h3 className="mt-1.5 font-serif text-2xl text-foreground sm:text-3xl">
                        {selectedProject.title}
                      </h3>
                    </div>
                    <span className="rounded-full border border-hairline px-3 py-1 font-mono text-[10px] uppercase text-muted">
                      Case Study Environment
                    </span>
                  </div>

                  {/* Domain-specific visual module */}
                  {selectedProject.id === "powerbi-delivery-analytics" && (
                    <div className="rounded-lg border border-hairline bg-background/70 p-4">
                      <div className="mb-2 flex items-center justify-between">
                        <span className="mono-label text-[10px]">
                          50,000 Simulated Orders · Delivery Split vs 80% Target
                        </span>
                        <span className="font-mono text-[11px] text-coral">
                          56.3% Late · 76% of Returns
                        </span>
                      </div>
                      <div className="h-28 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart
                            data={deliveryChartData}
                            layout="vertical"
                            margin={{ top: 4, right: 20, left: 10, bottom: 4 }}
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
                              width={82}
                              tick={{ fill: COLORS.foreground, fontSize: 11 }}
                              axisLine={false}
                              tickLine={false}
                            />
                            <Tooltip
                              cursor={{ fill: "rgba(245,247,250,0.03)" }}
                              contentStyle={{
                                backgroundColor: COLORS.surface,
                                border: "1px solid rgba(245,247,250,0.12)",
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
                            <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={18}>
                              {deliveryChartData.map((entry) => (
                                <Cell
                                  key={entry.name}
                                  fill={entry.isAlert ? COLORS.coral : COLORS.cyan}
                                />
                              ))}
                            </Bar>
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  )}

                  {selectedProject.id === "hal-fra" && (
                    <div className="grid gap-3 rounded-lg border border-hairline bg-background/70 p-4 sm:grid-cols-3">
                      <div>
                        <span className="mono-label text-[10px]">
                          Net Margin vs Peers
                        </span>
                        <p className="mt-1 font-mono text-xl text-amber">27.5%</p>
                        <p className="text-xs text-muted">
                          BEL, BDL, L&amp;T: 6.6–22.0%
                        </p>
                      </div>
                      <div className="border-t border-hairline pt-2 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4">
                        <span className="mono-label text-[10px]">
                          DuPont Asset Turnover
                        </span>
                        <p className="mt-1 font-mono text-xl text-foreground">
                          0.34x → 0.28x
                        </p>
                        <p className="text-xs text-muted">
                          ROE 26% → 24% · Cash &amp; WIP build-up
                        </p>
                      </div>
                      <div className="border-t border-hairline pt-2 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4">
                        <span className="mono-label text-[10px]">
                          Debt &amp; Multiple
                        </span>
                        <p className="mt-1 font-mono text-xl text-cyan">
                          ~31x FY27E P/E
                        </p>
                        <p className="text-xs text-muted">
                          Debt-free · Interest cover &gt;2,000x
                        </p>
                      </div>
                    </div>
                  )}

                  {selectedProject.id === "handwritten-character-recognition" && (
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-hairline bg-background/70 px-4 py-3 font-mono text-[11px]">
                      <span className="text-muted">Thresholding</span>
                      <span className="text-cyan">→</span>
                      <span className="text-muted">Denoising</span>
                      <span className="text-cyan">→</span>
                      <span className="text-muted">Morphology</span>
                      <span className="text-cyan">→</span>
                      <span className="text-violet">CNN Classifier</span>
                      <span className="text-cyan">→</span>
                      <span className="text-foreground">10,000+ Medical Terms</span>
                    </div>
                  )}

                  {selectedProject.id === "image-caption-generator" && (
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-hairline bg-background/70 px-4 py-3 font-mono text-[11px]">
                      <span className="text-muted">Input Image</span>
                      <span className="text-cyan">→</span>
                      <span className="text-violet">VGG16 CNN Encoder</span>
                      <span className="text-cyan">→</span>
                      <span className="text-violet">LSTM Sequence Decoder</span>
                      <span className="text-cyan">→</span>
                      <span className="text-amber">BLEU-1: 0.519</span>
                    </div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="mono-label text-[10px] text-amber">
                        Problem Statement
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        {selectedProject.problem}
                      </p>
                    </div>
                    <div>
                      <p className="mono-label text-[10px] text-cyan">
                        Approach
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        {selectedProject.approach}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="mono-label mb-2 text-[10px]">
                      Key Features &amp; Verified Outcomes
                    </p>
                    <ul className="space-y-2 text-sm leading-relaxed text-muted">
                      {selectedProject.highlights.map((item) => (
                        <li key={item} className="flex gap-2.5">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <MetricGrid metrics={selectedProject.metrics} />
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-hairline px-2.5 py-0.5 font-mono text-[10px] tracking-[0.08em] uppercase text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="font-mono text-[10px] uppercase text-subtle">
                    Repository / Walkthrough available on request
                  </span>
                </div>
              </GlassWindow>
            </BlurReveal>
          )}
        </div>
      </div>
    </section>
  );
}
