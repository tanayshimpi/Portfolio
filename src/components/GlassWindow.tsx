"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { useScrollProgress } from "@/store/useScrollProgress";

interface GlassWindowProps {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "article" | "section";
  disableTilt?: boolean;
}

const MAX_TILT_DEG = 2.5;

export function GlassWindow({
  children,
  className,
  as: Component = "div",
  disableTilt = false,
}: GlassWindowProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useScrollProgress((state) => state.reducedMotion);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const allowTilt = !disableTilt && !reducedMotion;

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!allowTilt || e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: -py * MAX_TILT_DEG * 2,
      y: px * MAX_TILT_DEG * 2,
    });
  };

  const handlePointerLeave = () => {
    if (!allowTilt) return;
    setTilt({ x: 0, y: 0 });
  };

  return (
    <Component
      ref={ref as React.RefObject<HTMLDivElement & HTMLElement>}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        allowTilt
          ? {
              transform: `perspective(900px) rotateX(${tilt.x.toFixed(2)}deg) rotateY(${tilt.y.toFixed(2)}deg)`,
              transition: "transform 220ms cubic-bezier(0.16, 1, 0.3, 1), border-color 250ms cubic-bezier(0.16, 1, 0.3, 1)",
              willChange: "transform",
            }
          : undefined
      }
      className={cn("glass-window rounded-xl", className)}
    >
      {children}
    </Component>
  );
}
