"use client";

import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { PERFORMANCE } from "@/lib/constants";
import { useScrollProgress } from "@/store/useScrollProgress";
import { SignalThreadScene } from "@/components/canvas/SignalThreadScene";

function detectWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export function WebGLCanvas() {
  const reducedMotion = useScrollProgress((state) => state.reducedMotion);
  const [webglReady, setWebglReady] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setWebglReady(detectWebGL());
    const checkMobile = () => {
      setIsMobile(window.innerWidth < PERFORMANCE.mobileBreakpointPx);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile, { passive: true });
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  if (!webglReady || reducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(50% 45% at 72% 45%, rgba(201, 160, 240, 0.11) 0%, rgba(6, 5, 7, 0) 70%)",
        }}
      />
    );
  }

  const particleCount = isMobile ? 1100 : 3200;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        dpr={[1, PERFORMANCE.maxDpr]}
        camera={{ position: [0, 0, 7.6], fov: 40, near: 0.1, far: 40 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <SignalThreadScene
          particleCount={particleCount}
          isMobile={isMobile}
        />
      </Canvas>
    </div>
  );
}
