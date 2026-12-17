"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { buildInstrumentTargets } from "@/components/canvas/morphTargets";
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
  uniform float uReducedMotion;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec3 pos = position;

    // Subtle, calm precision breathing (zero chaotic jitter)
    if (uReducedMotion < 0.5) {
      float phase = uTime * 0.45 + aSeed * 6.2831;
      pos.y += sin(phase) * 0.022;
      pos.x += cos(phase * 0.8) * 0.014;
    }

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Strict palette discipline: lavender (#C9A0F0), muted bone (#F2EEE8),
    // and coral (#FF5C5C) strictly for late orders during Act I Signal
    vec3 lavender = vec3(0.788, 0.627, 0.941);
    vec3 bone = vec3(0.949, 0.933, 0.910);
    vec3 coral = vec3(1.0, 0.361, 0.361);

    float coralMix = aAlert * uSignalProximity;
    float boneMix = (1.0 - coralMix) * step(0.76, aSeed) * 0.65;
    vColor = mix(mix(lavender, bone, boneMix), coral, coralMix);

    // Subtle depth fade so front hemisphere pops cleanly over back hemisphere
    float depthFade = smoothstep(-3.2, 2.2, pos.z);
    vAlpha = mix(0.22, 0.86, depthFade) * (0.85 + 0.15 * sin(uTime + aSeed * 12.0));

    // Fine-grain precision dots (crisp 3px-6.5px, never blown-out blobs)
    float baseSize = mix(14.0, 26.0, aSeed);
    gl_PointSize = (baseSize * uPixelRatio) * (1.0 / max(2.5, -mvPosition.z));
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    // Crisp anti-aliased circular dot with gentle inner edge
    float mask = smoothstep(0.5, 0.14, d);
    gl_FragColor = vec4(vColor, mask * vAlpha);
  }
`;

export function ParticleNebula({ count }: ParticleNebulaProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const { targets, alertFlags, seeds } = useMemo(
    () => buildInstrumentTargets(count),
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

    const lerpSpeed = reducedMotion ? 1 : Math.min(1, delta * 5.0);
    for (let i = 0; i < count * 3; i++) {
      const targetVal = bufA[i] + (bufB[i] - bufA[i]) * mix;
      posArr[i] += (targetVal - posArr[i]) * lerpSpeed;
    }
    posAttr.needsUpdate = true;

    const mat = points.material as THREE.ShaderMaterial;
    mat.uniforms.uTime.value = state.clock.elapsedTime;
    mat.uniforms.uSignalProximity.value = Math.max(
      0,
      1 - Math.abs(scaled - 1.0) * 1.15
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
      />
    </points>
  );
}
