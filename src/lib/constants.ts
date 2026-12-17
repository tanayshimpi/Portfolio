import type { ActId } from "@/content/resume";

export const COLORS = {
  background: "#060507",
  surface: "#0D0B10",
  foreground: "#F2EEE8",
  muted: "#A39EA8",
  subtle: "#6E6974",
  accent: "#C9A0F0",
  coral: "#FF5C5C",
} as const;

export const PERFORMANCE = {
  maxDpr: 2,
  targetFps: 60,
  mobileBreakpointPx: 768,
} as const;

export interface ActDefinition {
  id: ActId;
  indexLabel: string;
  label: string;
  domain: string;
  scrollStart: number;
  scrollEnd: number;
}

export const ACTS: readonly ActDefinition[] = [
  {
    id: "signal",
    indexLabel: "ACT 01",
    label: "Signal",
    domain: "Analytics",
    scrollStart: 0.12,
    scrollEnd: 0.28,
  },
  {
    id: "capital",
    indexLabel: "ACT 02",
    label: "Capital",
    domain: "Finance",
    scrollStart: 0.28,
    scrollEnd: 0.45,
  },
  {
    id: "flow",
    indexLabel: "ACT 03",
    label: "Flow",
    domain: "Operations",
    scrollStart: 0.45,
    scrollEnd: 0.62,
  },
  {
    id: "intelligence",
    indexLabel: "ACT 04",
    label: "Intelligence",
    domain: "AI",
    scrollStart: 0.62,
    scrollEnd: 0.78,
  },
  {
    id: "build",
    indexLabel: "ACT 05",
    label: "Build",
    domain: "Technology",
    scrollStart: 0.78,
    scrollEnd: 0.92,
  },
] as const;
