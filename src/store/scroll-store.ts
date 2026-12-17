import { create } from "zustand";
import type { StationId } from "@/content/resume";
import { STATIONS } from "@/lib/constants";
import { clamp } from "@/lib/utils";

interface ScrollState {
  progress: number;
  activeStation: StationId;
  stationProgress: number;
  reducedMotion: boolean;
  loaderDone: boolean;
  setProgress: (progress: number) => void;
  setReducedMotion: (reducedMotion: boolean) => void;
  setLoaderDone: (loaderDone: boolean) => void;
}

function resolveStation(progress: number): {
  activeStation: StationId;
  stationProgress: number;
} {
  const clamped = clamp(progress, 0, 1);

  for (const station of STATIONS) {
    if (
      clamped >= station.scrollStart &&
      (clamped < station.scrollEnd || station.id === "build")
    ) {
      const span = Math.max(0.0001, station.scrollEnd - station.scrollStart);
      return {
        activeStation: station.id,
        stationProgress: clamp((clamped - station.scrollStart) / span, 0, 1),
      };
    }
  }

  return { activeStation: "hero", stationProgress: 0 };
}

export const useScrollStore = create<ScrollState>((set) => ({
  progress: 0,
  activeStation: "hero",
  stationProgress: 0,
  reducedMotion: false,
  loaderDone: false,
  setProgress: (rawProgress) => {
    const progress = clamp(rawProgress, 0, 1);
    const { activeStation, stationProgress } = resolveStation(progress);
    set({ progress, activeStation, stationProgress });
  },
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
  setLoaderDone: (loaderDone) => set({ loaderDone }),
}));
