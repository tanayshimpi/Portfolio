"use client";

import { NEXUS_ENGINES } from "@/lib/constants";
import { useScrollProgress } from "@/store/useScrollProgress";

export function TelemetryHud() {
  const progress = useScrollProgress((state) => state.progress);
  const activeEngine = useScrollProgress((state) => state.activeEngine);
  const reducedMotion = useScrollProgress((state) => state.reducedMotion);
  const setReducedMotion = useScrollProgress((state) => state.setReducedMotion);

  const engineDef =
    NEXUS_ENGINES.find((e) => e.id === activeEngine) ?? NEXUS_ENGINES[0];

  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent("nexus:open-command-palette"));
  };

  return (
    <aside
      aria-label="NEXUS Telemetry Controls"
      className="no-print fixed right-5 bottom-5 z-30 hidden items-center gap-3 rounded-full border border-hairline bg-surface/85 px-3.5 py-2 font-mono text-[11px] backdrop-blur-md md:flex"
    >
      <span className="sr-only" aria-live="polite">
        Active engine: {engineDef.engineName}
      </span>

      <span className="flex items-center gap-2 text-foreground">
        <span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: engineDef.color }}
        />
        <span className="tracking-[0.12em] uppercase">
          {engineDef.engineName.replace(" Engine", "")}
        </span>
      </span>

      <span className="h-3 w-px bg-hairline" aria-hidden="true" />

      <span className="tabular-nums text-muted">
        {String(Math.round(progress * 100)).padStart(2, "0")}%
      </span>

      <span className="h-3 w-px bg-hairline" aria-hidden="true" />

      <button
        type="button"
        onClick={() => setReducedMotion(!reducedMotion)}
        aria-pressed={reducedMotion}
        title="Toggle reduced motion / low-power mode"
        className="cursor-pointer rounded-full px-2 py-0.5 text-[10px] tracking-[0.12em] uppercase text-muted transition-colors hover:text-cyan"
      >
        {reducedMotion ? "Low FX" : "FX On"}
      </button>

      <button
        type="button"
        onClick={openCommandPalette}
        title="Open Command Palette (Cmd+K)"
        className="cursor-pointer rounded-full border border-cyan/35 bg-cyan/10 px-2.5 py-0.5 text-[10px] tracking-[0.12em] text-cyan transition-colors hover:bg-cyan hover:text-background"
      >
        ⌘K
      </button>
    </aside>
  );
}
