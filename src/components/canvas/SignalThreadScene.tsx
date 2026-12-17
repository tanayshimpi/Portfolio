"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { COLORS } from "@/lib/constants";
import { ParticleNebula } from "@/components/canvas/ParticleNebula";
import { useScrollProgress } from "@/store/useScrollProgress";

interface SignalThreadSceneProps {
  particleCount: number;
  isMobile: boolean;
}

export function SignalThreadScene({
  particleCount,
  isMobile,
}: SignalThreadSceneProps) {
  const instrumentRef = useRef<THREE.Group>(null);
  const outerArcRef = useRef<THREE.Mesh>(null);
  const innerArcRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const { progress, reducedMotion } = useScrollProgress.getState();
    const t = state.clock.elapsedTime;

    if (instrumentRef.current) {
      // Offset cleanly to the right on desktop so left editorial copy sits over pure #060507
      const targetX = isMobile ? 0 : 1.95;
      const targetY = isMobile ? 0.25 : 0.0;
      instrumentRef.current.position.x = THREE.MathUtils.lerp(
        instrumentRef.current.position.x,
        targetX,
        Math.min(1, delta * 4)
      );
      instrumentRef.current.position.y = THREE.MathUtils.lerp(
        instrumentRef.current.position.y,
        targetY,
        Math.min(1, delta * 4)
      );

      if (!reducedMotion) {
        const baseRotY = t * 0.08 + progress * Math.PI * 1.4;
        const targetRotY = baseRotY + state.pointer.x * 0.16;
        const targetRotX = 0.16 - state.pointer.y * 0.12;
        instrumentRef.current.rotation.y +=
          (targetRotY - instrumentRef.current.rotation.y) * Math.min(1, delta * 3);
        instrumentRef.current.rotation.x +=
          (targetRotX - instrumentRef.current.rotation.x) * Math.min(1, delta * 3);
      }
    }

    if (!reducedMotion) {
      if (outerArcRef.current) {
        outerArcRef.current.rotation.z = t * 0.05;
        outerArcRef.current.rotation.x = Math.PI * 0.38;
      }
      if (innerArcRef.current) {
        innerArcRef.current.rotation.z = -t * 0.07;
        innerArcRef.current.rotation.y = Math.PI * 0.24;
      }
    }
  });

  return (
    <>
      <color attach="background" args={[COLORS.background]} />
      <group
        ref={instrumentRef}
        position={[isMobile ? 0 : 1.95, isMobile ? 0.25 : 0, 0]}
        scale={isMobile ? 0.72 : 1.0}
      >
        <ParticleNebula count={particleCount} />

        {/* Two razor-thin hairline instrument arcs */}
        <mesh ref={outerArcRef}>
          <torusGeometry args={[2.55, 0.0045, 12, 160]} />
          <meshBasicMaterial
            color={COLORS.accent}
            transparent
            opacity={0.22}
          />
        </mesh>
        <mesh ref={innerArcRef}>
          <torusGeometry args={[2.28, 0.0035, 12, 160]} />
          <meshBasicMaterial
            color={COLORS.foreground}
            transparent
            opacity={0.1}
          />
        </mesh>
      </group>
    </>
  );
}
