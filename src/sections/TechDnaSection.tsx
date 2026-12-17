"use client";

import { useState } from "react";
import { BlurReveal } from "@/components/BlurReveal";
import { GlassWindow } from "@/components/GlassWindow";
import { SectionHeader } from "@/components/SectionHeader";
import { resume } from "@/content/resume";
import { COLORS } from "@/lib/constants";
import { cn } from "@/lib/cn";

const ACCENT_HEX = {
  cyan: COLORS.cyan,
  violet: COLORS.violet,
  amber: COLORS.amber,
} as const;

export function TechDnaSection() {
  const [activeGroupId, setActiveGroupId] = useState<string>("all");

  const visibleGroups =
    activeGroupId === "all"
      ? resume.skills
      : resume.skills.filter((g) => g.id === activeGroupId);

  return (
    <section
      id="tech-dna"
      aria-label="Section 06 — Technology DNA"
      className="mx-auto max-w-7xl px-6 py-28 sm:px-10 lg:px-14"
    >
      <div className="space-y-10">
        <SectionHeader
          eyebrow="SECTION 06 // TECHNOLOGY DNA"
          titlePrefix="An interconnected "
          titleEmphasis="constellation"
          titleSuffix=" of tools and disciplines."
          subtitle="Filter by cluster to explore the technologies powering my analytics, finance, operations, AI, and engineering work."
        />

        {/* Interactive Cluster Filter Pills */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveGroupId("all")}
            className={cn(
              "cursor-pointer rounded-full border px-4 py-1.5 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors",
              activeGroupId === "all"
                ? "border-cyan bg-cyan text-background font-medium"
                : "border-hairline bg-surface/50 text-muted hover:border-cyan/50 hover:text-foreground"
            )}
          >
            All Clusters ({resume.skills.length})
          </button>
          {resume.skills.map((group) => {
            const isSelected = activeGroupId === group.id;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => setActiveGroupId(group.id)}
                className={cn(
                  "cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-[11px] tracking-[0.1em] uppercase transition-colors",
                  isSelected
                    ? "border-cyan/70 bg-surface text-cyan"
                    : "border-hairline bg-surface/40 text-muted hover:border-hairline-hover hover:text-foreground"
                )}
              >
                {group.category}
              </button>
            );
          })}
        </div>

        {/* Interactive Orbital Constellation Map + Cluster Nodes (Zero Arbitrary Percentages) */}
        <BlurReveal>
          <GlassWindow disableTilt className="p-6 sm:p-8">
            {/* Constellation Overview Schematic */}
            <div className="mb-8 rounded-xl border border-hairline bg-background/70 p-4">
              <svg
                viewBox="0 0 700 170"
                className="h-36 w-full"
                role="img"
                aria-label="Interactive 7-cluster technology constellation"
              >
                {/* Connecting hub lines */}
                {resume.skills.map((group, idx) => {
                  const angle =
                    (idx / (resume.skills.length - 1)) * Math.PI - Math.PI;
                  const x = 350 + Math.cos(angle) * 285;
                  const y = 142 + Math.sin(angle) * 100;
                  const isHighlighted =
                    activeGroupId === "all" || activeGroupId === group.id;
                  const stroke = ACCENT_HEX[group.accent];

                  return (
                    <g
                      key={group.id}
                      className="cursor-pointer"
                      onClick={() =>
                        setActiveGroupId(
                          activeGroupId === group.id ? "all" : group.id
                        )
                      }
                    >
                      <line
                        x1={350}
                        y1={142}
                        x2={x}
                        y2={y}
                        stroke={isHighlighted ? stroke : "rgba(245,247,250,0.1)"}
                        strokeWidth={isHighlighted ? 1.5 : 1}
                        strokeOpacity={isHighlighted ? 0.65 : 0.35}
                      />
                      <circle
                        cx={x}
                        cy={y}
                        r={isHighlighted ? 8 : 5}
                        fill={isHighlighted ? stroke : "#101522"}
                        stroke={stroke}
                        strokeWidth={1.5}
                      />
                      <text
                        x={x}
                        y={y - 14}
                        textAnchor="middle"
                        fill={isHighlighted ? "#F5F7FA" : "#647084"}
                        fontSize="9"
                        fontFamily="monospace"
                      >
                        {group.category.split(" ")[0].toUpperCase()}
                      </text>
                    </g>
                  );
                })}
                <circle
                  cx={350}
                  cy={142}
                  r={14}
                  fill="#101522"
                  stroke={COLORS.cyan}
                  strokeWidth={2}
                />
                <text
                  x={350}
                  y={145}
                  textAnchor="middle"
                  fill="#F5F7FA"
                  fontSize="8"
                  fontFamily="monospace"
                >
                  DNA
                </text>
              </svg>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visibleGroups.map((group) => {
                const hex = ACCENT_HEX[group.accent];
                return (
                  <div
                    key={group.id}
                    className="rounded-xl border border-hairline bg-background/55 p-5"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: hex }}
                      />
                      <h3
                        className="font-mono text-xs tracking-[0.12em] uppercase"
                        style={{ color: hex }}
                      >
                        {group.category}
                      </h3>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-hairline bg-surface/80 px-2.5 py-1 font-mono text-xs text-foreground/90 transition-colors hover:border-cyan/50 hover:text-cyan"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </GlassWindow>
        </BlurReveal>
      </div>
    </section>
  );
}
