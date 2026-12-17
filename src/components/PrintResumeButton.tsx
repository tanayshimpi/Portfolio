"use client";

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="cursor-pointer rounded-full bg-cyan px-5 py-2 font-mono text-xs font-medium tracking-[0.14em] uppercase text-background transition-opacity hover:opacity-90"
    >
      Print / Save PDF
    </button>
  );
}
