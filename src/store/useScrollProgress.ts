"use client";

import { create } from "zustand";
import type { ActId } from "@/content/resume";
import type { EngineId } from "@/lib/constants";

export type NarrativeStage = "prologue" | ActId | "resolution";

export interface ScrollProgressState {
  /** Normalized global scroll progress from 0.0 to 1.0 */
  progress: number;
  /** Current scroll stage */
  stage: NarrativeStage;
  /** Normalized progress within the active stage */
  stageProgress: number;
  /** Active/hovered NEXUS engine driving the 3D Intelligence Core accent */
  activeEngine: EngineId;
  /** Tracks user prefers-reduced-motion media query */
  reducedMotion: boolean;
  setProgress: (progress: number) => void;
  setStage: (stage: NarrativeStage, stageProgress?: number) => void;
  setActiveEngine: (engine: EngineId) => void;
  setReducedMotion: (reducedMotion: boolean) => void;
  reset: () => void;
}

export const useScrollProgress = create<ScrollProgressState>((set) => ({
  progress: 0,
  stage: "prologue",
  stageProgress: 0,
  activeEngine: "intelligence",
  reducedMotion: false,
  setProgress: (progress) =>
    set({ progress: Math.min(1, Math.max(0, progress)) }),
  setStage: (stage, stageProgress = 0) =>
    set({
      stage,
      stageProgress: Math.min(1, Math.max(0, stageProgress)),
    }),
  setActiveEngine: (activeEngine) => set({ activeEngine }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
  reset: () =>
    set({
      progress: 0,
      stage: "prologue",
      stageProgress: 0,
      activeEngine: "intelligence",
    }),
}));
