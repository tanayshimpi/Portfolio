"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { COLORS } from "@/lib/constants";
import { buildMorphTargets } from "@/components/canvas/morphTargets";
import { useScrollProgress } from "@/store/useScrollProgress";

interface ParticleNebulaProps {
  count: number;
}

const VERTEX_SHADER = /* glsl */ `
  attribute float aAlert;
  attribute float aSeed;

  uniform float uTime;
  uniform float uSignalProximity;
  uniform float uPixelRatio;
  uniform vec3 uPointer;
  uniform float uReducedMotion;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec3 pos = position;

    // Organic curl-like breathing turbulence
    if (uReducedMotion < 0.5) {
      float wave = uTime * 0.65 + aSeed * 6.2831;
      pos.x += sin(wave + pos.y * 0.7) * 0.055;
      pos.y += cos(wave * 0.85 + pos.x * 0.7) * 0.055;
      pos.z += sin(wave * 0.7 + pos.x * 0.5) * 0.045;

      // Interactive cursor repulsion + vortex swirl
      vec3 toCursor = pos - uPointer;
      float dist = length(toCursor.xy);
      float radius = 2.1;
      if (dist < radius && dist > 0.001) {
        float force = (1.0 - dist / radius);
        float push = force * force * 0.85;
        vec2 dir = normalize(toCursor.xy);
        // Radial push + slight tangential vortex swirl
        vec2 swirl = vec2(-dir.y, dir.x);
        pos.xy += dir * push + swirl * push * 0.35;
        pos.z += push * 0.4;
      }
    }

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Color discipline: lavender (#C9A0F0) base, subtle bone highlights,
    // coral (#FF5C5C) strictly for late-order anomalies during Act I Signal
    vec3 lavender = vec3(0.788, 0.627, 0.941);
    vec3 bone = vec3(0.949, 0.933, 0.910);
    vec3 coral = vec3(1.0, 0.361, 0.361);

    float coralMix = aAlert * uSignalProximity;
    float boneMix = (1.0 - coralMix) * step(0.84, aSeed) * 0.55;
    vColor = mix(mix(lavender, bone, boneMix), coral, coralMix);

    // Subtle energy shimmer along the field
    float pulse = 0.72 + 0.28 * sin(uTime * 1.4 + aSeed * 18.0);
    vAlpha = (0.42 + 0.48 * aSeed) * pulse;

    float baseSize = mix(11.0, 26.0, aSeed * aSeed);
    float coralBoost = 1.0 + coralMix * 0.38;
    gl_PointSize = (baseSize * coralBoost * uPixelRatio) * (1.0 / max(1.2, -mvPosition.z));
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    // Soft Gaussian bokeh glow + bright crisp center core
    float glow = exp(-d * d * 14.0);
    float core = smoothstep(0.22, 0.0, d);
    vec3 finalColor = vColor * (glow * 1.15 + core * 0.85);
    float alpha = (glow * 0.85 + core * 0.45) * vAlpha;

    gl_FragColor = vec4(finalColor, alpha);
  }
`;

export function ParticleNebula({ count }: ParticleNebulaProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const pointerWorld = useRef(new THREE.Vector3(99, 99, 0));

  const { targets, alertFlags, seeds } = useMemo(
    () => buildMorphTargets(count),
    [count]
  );

  const positions = useMemo(() => new Float32Array(targets[0]), [targets]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSignalProximity: { value: 0 },
      uPixelRatio: {
        value: typeof window !== "undefined" ? Math.min(window.devicePixelRatio, 2) : 1,
      },
      uPointer: { value: new THREE.Vector3(99, 99, 0) },
      uReducedMotion: { value: 0 },
    }),
    []
  );

  useFrame((state, delta) => {
    const points = pointsRef.current;
    if (!points) return;

    const { progress, reducedMotion } = useScrollProgress.getState();
    const segmentCount = targets.length - 1;
    const scaled = progress * segmentCount;
    const idxA = Math.min(segmentCount - 1, Math.floor(scaled));
    const idxB = idxA + 1;
    const rawMix = scaled - idxA;
    const mix = rawMix * rawMix * (3 - 2 * rawMix);

    const bufA = targets[idxA];
    const bufB = targets[idxB];
    const posAttr = points.geometry.attributes.position as THREE.BufferAttribute;
    const posArr = posAttr.array as Float32Array;

    const lerpSpeed = reducedMotion ? 1 : Math.min(1, delta * 5.8);
    for (let i = 0; i < count * 3; i++) {
      const targetVal = bufA[i] + (bufB[i] - bufA[i]) * mix;
      posArr[i] += (targetVal - posArr[i]) * lerpSpeed;
    }
    posAttr.needsUpdate = true;

    // Project normalized pointer into world plane z=0 for interactive vortex ripple
    pointerWorld.current.set(
      state.pointer.x * 5.2,
      state.pointer.y * 3.2,
      0
    );

    const mat = points.material as THREE.ShaderMaterial;
    mat.uniforms.uTime.value = state.clock.elapsedTime;
    mat.uniforms.uSignalProximity.value = Math.max(
      0,
      1 - Math.abs(scaled - 1.0) * 1.25
    );
    mat.uniforms.uPointer.value.lerp(
      pointerWorld.current,
      Math.min(1, delta * 8)
    );
    mat.uniforms.uReducedMotion.value = reducedMotion ? 1.0 : 0.0;
  });

  return (
    <points ref={pointsRef} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aAlert" args={[alertFlags, 1]} />
        <bufferAttribute attach="attributes-aSeed" args={[seeds, 1]} />
      </bufferGeometry>
      <shaderMaterial
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Keep COLORS imported for semantic parity across canvas modules
void COLORS;
