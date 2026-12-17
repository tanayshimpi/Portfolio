export const MOTION = {
  easePrecision: "power3.out",
  easePrecisionCss: "cubic-bezier(0.16, 1, 0.3, 1)",
  blurRevealDuration: 0.85,
  blurRevealStagger: 0.08,
  blurRevealOffsetY: 16,
  blurRevealFromPx: 8,
  hoverTransitionMs: 250,
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
