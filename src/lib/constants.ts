import type { StationId } from "@/content/resume";

export const COLORS = {
  background: "#060507",
  surface: "#0D0B10",
  foreground: "#F2EEE8",
  muted: "#A39EA8",
  subtle: "#6E6974",
  accent: "#C9A0F0",
  coral: "#FF5C5C",
} as const;

export interface StationConfig {
  id: StationId;
  index: string;
  label: string;
  scrollStart: number;
  scrollEnd: number;
}

export const STATIONS: readonly StationConfig[] = [
  {
    id: "hero",
    index: "00",
    label: "Origin",
    scrollStart: 0.0,
    scrollEnd: 0.14,
  },
  {
    id: "signal",
    index: "01",
    label: "Signal",
    scrollStart: 0.14,
    scrollEnd: 0.31,
  },
  {
    id: "capital",
    index: "02",
    label: "Capital",
    scrollStart: 0.31,
    scrollEnd: 0.48,
  },
  {
    id: "flow",
    index: "03",
    label: "Flow",
    scrollStart: 0.48,
    scrollEnd: 0.67,
  },
  {
    id: "intelligence",
    index: "04",
    label: "Intelligence",
    scrollStart: 0.67,
    scrollEnd: 0.84,
  },
  {
    id: "build",
    index: "05",
    label: "Build",
    scrollStart: 0.84,
    scrollEnd: 1.0,
  },
] as const;

export const PERFORMANCE = {
  maxDpr: 2,
  mobileMaxDpr: 1.5,
  desktopParticles: 1800,
  mobileParticles: 700,
  threadTubularSegments: 240,
  threadRadialSegments: 10,
} as const;
