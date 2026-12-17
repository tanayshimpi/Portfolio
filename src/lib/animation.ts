import { MOTION } from "./motion";

export interface RevealPreset {
  from: {
    opacity: number;
    y: number;
    filter: string;
  };
  to: {
    opacity: number;
    y: number;
    filter: string;
    duration: number;
    ease: string;
  };
}

export const BLUR_TO_SHARP_REVEAL: RevealPreset = {
  from: {
    opacity: 0,
    y: MOTION.blurRevealOffsetY,
    filter: `blur(${MOTION.blurRevealFromPx}px)`,
  },
  to: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    duration: MOTION.blurRevealDuration,
    ease: MOTION.easePrecision,
  },
};
