"use client";

import { useState } from "react";
import { BlurReveal } from "@/components/BlurReveal";
import { GlassWindow } from "@/components/GlassWindow";
import { SectionHeader } from "@/components/SectionHeader";
import { resume } from "@/content/resume";
import { COLORS } from "@/lib/constants";
import { cn } from "@/lib/cn";

export function BeyondSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const hobbies = resume.profile.hobbies;
  const activeHobby = hobbies[selectedIdx] ?? hobbies[0];

  return (
    <section
      id="beyond"
      aria-label="Section 07 — Beyond the Code"
      className="mx-auto max-w-7xl px-6 py-28 sm:px-10 lg:px-14"
    >
      <div className="space-y-12">
        <SectionHeader
          eyebrow="SECTION 07 // BEYOND THE CODE"
          titlePrefix="Curiosity and "
          titleEmphasis="momentum"
          titleSuffix=" outside the screen."
        />

        <BlurReveal>
          <GlassWindow disableTilt className="p-6 sm:p-10">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              {/* Interactive Orbital Interest Compass */}
              <div className="flex justify-center lg:col-span-6">
                <svg
                  viewBox="0 0 320 320"
                  className="h-72 w-72 sm:h-80 sm:w-80"
                  role="img"
                  aria-label="Interactive orbital compass of personal interests"
                >
                  <circle
                    cx="160"
                    cy="160"
                    r="116"
                    fill="none"
                    stroke="rgba(245,247,250,0.1)"
                    strokeWidth="1"
                  />
                  <circle
                    cx="160"
                    cy="160"
                    r="72"
                    fill="none"
                    stroke="rgba(0,229,255,0.2)"
                    strokeDasharray="3 5"
                    strokeWidth="1"
                  />

                  {hobbies.map((hobby, idx) => {
                    const angle =
                      (idx / hobbies.length) * Math.PI * 2 - Math.PI / 2;
                    const x = 160 + Math.cos(angle) * 116;
                    const y = 160 + Math.sin(angle) * 116;
                    const isSelected = idx === selectedIdx;

                    return (
                      <g
                        key={hobby.name}
                        className="cursor-pointer"
                        onClick={() => setSelectedIdx(idx)}
                        onMouseEnter={() => setSelectedIdx(idx)}
                      >
                        <line
                          x1="160"
                          y1="160"
                          x2={x}
                          y2={y}
                          stroke={
                            isSelected
                              ? COLORS.cyan
                              : "rgba(245,247,250,0.08)"
                          }
                          strokeWidth={isSelected ? 1.75 : 1}
                        />
                        <circle
                          cx={x}
                          cy={y}
                          r={isSelected ? 12 : 7}
                          fill={isSelected ? COLORS.cyan : "#101522"}
                          stroke={isSelected ? COLORS.cyan : COLORS.violet}
                          strokeWidth="1.5"
                        />
                      </g>
                    );
                  })}

                  <circle
                    cx="160"
                    cy="160"
                    r="34"
                    fill="#080B12"
                    stroke={COLORS.cyan}
                    strokeWidth="1.5"
                  />
                  <text
                    x="160"
                    y="157"
                    textAnchor="middle"
                    fill={COLORS.cyan}
                    fontSize="11"
                    fontFamily="monospace"
                  >
                    0{selectedIdx + 1}
                  </text>
                  <text
                    x="160"
                    y="172"
                    textAnchor="middle"
                    fill="#929BAA"
                    fontSize="8"
                    fontFamily="monospace"
                  >
                    ORBIT
                  </text>
                </svg>
              </div>

              {/* Active Interest Focus + Selector */}
              <div className="space-y-6 lg:col-span-6">
                <div className="space-y-2 border-b border-hairline pb-5">
                  <p className="mono-label text-[10px] text-amber">
                    ACTIVE ORBIT // 0{selectedIdx + 1} OF 0{hobbies.length}
                  </p>
                  <h3 className="font-serif text-4xl text-foreground">
                    {activeHobby.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {activeHobby.lens}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {hobbies.map((hobby, idx) => (
                    <button
                      key={hobby.name}
                      type="button"
                      onClick={() => setSelectedIdx(idx)}
                      className={cn(
                        "cursor-pointer rounded-full border px-4 py-1.5 font-mono text-xs transition-colors",
                        idx === selectedIdx
                          ? "border-cyan bg-cyan/15 text-cyan"
                          : "border-hairline bg-background/60 text-muted hover:border-hairline-hover hover:text-foreground"
                      )}
                    >
                      {hobby.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </GlassWindow>
        </BlurReveal>
      </div>
    </section>
  );
}
