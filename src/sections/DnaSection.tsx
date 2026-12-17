"use client";

import { BlurReveal } from "@/components/BlurReveal";
import { GlassWindow } from "@/components/GlassWindow";
import { SectionHeader } from "@/components/SectionHeader";
import { NEXUS_ENGINES } from "@/lib/constants";
import { cn } from "@/lib/cn";
import { useScrollProgress } from "@/store/useScrollProgress";

export function DnaSection() {
  const activeEngineId = useScrollProgress((state) => state.activeEngine);
  const setActiveEngine = useScrollProgress((state) => state.setActiveEngine);

  const activeEngine =
    NEXUS_ENGINES.find((e) => e.id === activeEngineId) ?? NEXUS_ENGINES[0];

  return (
    <section
      id="dna"
      aria-label="Section 02 — My Professional DNA"
      className="mx-auto max-w-7xl px-6 py-28 sm:px-10 lg:px-14"
    >
      <div className="space-y-12">
        <SectionHeader
          eyebrow="SECTION 02 // MY PROFESSIONAL DNA"
          titlePrefix="Five interconnected "
          titleEmphasis="engines"
          titleSuffix=" powering one core."
          subtitle="Select or hover any domain engine to inspect how AI, Operations, Analytics, Finance, and Software Engineering connect."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Interactive 5-Engine Selector Column */}
          <div className="space-y-3 lg:col-span-5">
            {NEXUS_ENGINES.map((engine, idx) => {
              const isSelected = engine.id === activeEngine.id;
              return (
                <button
                  key={engine.id}
                  type="button"
                  onMouseEnter={() => setActiveEngine(engine.id)}
                  onFocus={() => setActiveEngine(engine.id)}
                  onClick={() => setActiveEngine(engine.id)}
                  className={cn(
                    "w-full cursor-pointer rounded-xl border p-4 text-left transition-all duration-200",
                    isSelected
                      ? "border-cyan/55 bg-surface/90 shadow-[0_0_24px_-8px_rgba(0,229,255,0.28)]"
                      : "border-hairline bg-surface/40 hover:border-hairline-hover hover:bg-surface/65"
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: engine.color }}
                      />
                      <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-muted">
                        0{idx + 1} · {engine.engineName}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-subtle">
                      {engine.capabilities.length} nodes
                    </span>
                  </div>
                  <p className="mt-1.5 font-serif text-2xl text-foreground">
                    {engine.domainTitle}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Expanded Engine Command Panel + Live SVG Hub Diagram */}
          <BlurReveal className="lg:col-span-7">
            <GlassWindow className="flex h-full flex-col justify-between p-6 sm:p-8">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
                  <div>
                    <p
                      className="font-mono text-[11px] tracking-[0.16em] uppercase"
                      style={{ color: activeEngine.color }}
                    >
                      ACTIVE MODULE // {activeEngine.engineName}
                    </p>
                    <h3 className="mt-1 font-serif text-3xl text-foreground sm:text-4xl">
                      {activeEngine.domainTitle}
                    </h3>
                  </div>
                  <span className="rounded-full border border-hairline bg-background/70 px-3 py-1 font-mono text-[10px] tracking-[0.14em] uppercase text-muted">
                    NEXUS CORE SYNCED
                  </span>
                </div>

                {/* Visual Ecosystem Connection Schematic */}
                <div className="rounded-lg border border-hairline bg-background/60 p-4">
                  <svg
                    viewBox="0 0 560 130"
                    className="h-28 w-full"
                    role="img"
                    aria-label={`${activeEngine.engineName} connected to NEXUS Core`}
                  >
                    {/* Connecting paths from 5 engines to central NEXUS node */}
                    {NEXUS_ENGINES.map((eng, i) => {
                      const x = 56 + i * 112;
                      const isCurrent = eng.id === activeEngine.id;
                      return (
                        <g key={eng.id}>
                          <line
                            x1={x}
                            y1={96}
                            x2={280}
                            y2={30}
                            stroke={isCurrent ? eng.color : "rgba(245,247,250,0.14)"}
                            strokeWidth={isCurrent ? 2 : 1}
                            strokeDasharray={isCurrent ? undefined : "3 4"}
                          />
                          <circle
                            cx={x}
                            cy={96}
                            r={isCurrent ? 9 : 5.5}
                            fill={isCurrent ? eng.color : "#101522"}
                            stroke={eng.color}
                            strokeWidth={1.5}
                          />
                          <text
                            x={x}
                            y={120}
                            textAnchor="middle"
                            fill={isCurrent ? "#F5F7FA" : "#929BAA"}
                            fontSize="9"
                            fontFamily="monospace"
                          >
                            {eng.engineName.split(" ")[0].toUpperCase()}
                          </text>
                        </g>
                      );
                    })}
                    {/* Central Intelligence Core node */}
                    <circle
                      cx={280}
                      cy={30}
                      r={15}
                      fill="#101522"
                      stroke={activeEngine.color}
                      strokeWidth={2}
                    />
                    <text
                      x={280}
                      y={33}
                      textAnchor="middle"
                      fill="#F5F7FA"
                      fontSize="8.5"
                      fontFamily="monospace"
                    >
                      NEXUS
                    </text>
                  </svg>
                </div>

                <div className="space-y-2">
                  <p className="font-mono text-xs text-foreground/90">
                    {activeEngine.metaphor}
                  </p>
                  <p className="text-sm leading-relaxed text-muted">
                    {activeEngine.summary}
                  </p>
                </div>

                <div>
                  <p className="mono-label mb-3 text-[10px]">
                    Verified Capabilities &amp; Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeEngine.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="rounded-lg border border-hairline bg-background/70 px-3 py-1.5 font-mono text-xs text-foreground"
                        style={{
                          borderColor: `${activeEngine.color}44`,
                        }}
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </GlassWindow>
          </BlurReveal>
        </div>
      </div>
    </section>
  );
}
