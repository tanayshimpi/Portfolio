"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import { COLORS } from "@/lib/constants";
import { ParticleNebula } from "@/components/canvas/ParticleNebula";
import { ChromeCoreAndMonoliths } from "@/components/canvas/ChromeCoreAndMonoliths";
import { useScrollProgress } from "@/store/useScrollProgress";

interface SignalThreadSceneProps {
  particleCount: number;
  enableBloom: boolean;
}

export function SignalThreadScene({
  particleCount,
  enableBloom,
}: SignalThreadSceneProps) {
  const rigRef = useRef<THREE.Group>(null);
  const { camera } = useThree();

  // Cinematic 3D camera fly-through spline across Prologue -> 5 Acts -> Resolution
  const cameraPath = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.0, 0.25, 7.2),   // Prologue: centered on chrome star & vortex orb
        new THREE.Vector3(-1.35, 0.9, 6.4),  // Act I Signal: elevated sweep over spiral galaxy
        new THREE.Vector3(0.45, -0.35, 6.9), // Act II Capital: framing DuPont rings + skyline
        new THREE.Vector3(1.4, 0.55, 6.2),   // Act III Flow: banking across dark-store streams
        new THREE.Vector3(-0.75, 0.15, 5.9), // Act IV Intelligence: close pass by neural lattice
        new THREE.Vector3(0.85, -0.5, 6.6),  // Act V Build: tilted view along code helix
        new THREE.Vector3(0.0, 0.0, 6.4),    // Resolution: dead-center on lavender TS halo
      ]),
    []
  );

  const lookTarget = useMemo(() => new THREE.Vector3(0, 0, 0), []);
  const desiredCamPos = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const { progress, reducedMotion } = useScrollProgress.getState();

    // Glide camera cleanly along the spline with subtle pointer parallax
    cameraPath.getPointAt(Math.min(1, Math.max(0, progress)), desiredCamPos);
    if (!reducedMotion) {
      desiredCamPos.x += state.pointer.x * 0.45;
      desiredCamPos.y += state.pointer.y * 0.3;
    }

    camera.position.lerp(desiredCamPos, Math.min(1, delta * 3.8));
    camera.lookAt(lookTarget);

    // Subtle global scene tilt responding to pointer
    if (rigRef.current && !reducedMotion) {
      const targetRotY = state.pointer.x * 0.1;
      const targetRotX = -state.pointer.y * 0.06;
      rigRef.current.rotation.y +=
        (targetRotY - rigRef.current.rotation.y) * Math.min(1, delta * 3);
      rigRef.current.rotation.x +=
        (targetRotX - rigRef.current.rotation.x) * Math.min(1, delta * 3);
    }
  });

  return (
    <>
      <color attach="background" args={[COLORS.background]} />
      <fog attach="fog" args={[COLORS.background, 9, 20]} />

      {/* Crisp lavender + bone architectural rim lighting for glass monoliths */}
      <ambientLight intensity={0.28} color={COLORS.foreground} />
      <pointLight
        position={[4.5, 3.5, 5]}
        intensity={28}
        color={COLORS.accent}
        distance={18}
        decay={2}
      />
      <pointLight
        position={[-5, -2.5, 4]}
        intensity={14}
        color={COLORS.foreground}
        distance={16}
        decay={2}
      />

      <group ref={rigRef}>
        <ParticleNebula count={particleCount} />
        <ChromeCoreAndMonoliths />
      </group>

      {enableBloom && (
        <EffectComposer multisampling={0}>
          <Bloom
            mipmapBlur
            luminanceThreshold={0.48}
            luminanceSmoothing={0.32}
            intensity={0.78}
          />
          <Vignette eskil={false} offset={0.22} darkness={0.58} />
        </EffectComposer>
      )}
    </>
  );
}
