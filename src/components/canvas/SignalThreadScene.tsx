"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import * as THREE from "three";
import { COLORS } from "@/lib/constants";
import { useScrollProgress } from "@/store/useScrollProgress";

interface SignalThreadSceneProps {
  particleCount: number;
  enableBloom: boolean;
}

/** Deterministic PRNG (Mulberry32) so particle layouts are stable across renders. */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildMorphTargets(count: number) {
  const rand = mulberry32(202605);

  const prologue = new Float32Array(count * 3);
  const signal = new Float32Array(count * 3);
  const capital = new Float32Array(count * 3);
  const flow = new Float32Array(count * 3);
  const intelligence = new Float32Array(count * 3);
  const build = new Float32Array(count * 3);
  const resolution = new Float32Array(count * 3);
  const alertFlags = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const t = i / count;
    const i3 = i * 3;
    const r1 = rand();
    const r2 = rand();
    const r3 = rand();

    // 0. Prologue: noisy tangled cloud condensing toward a clean central S-thread
    const angleP = t * Math.PI * 10 + (r1 - 0.5) * 2.4;
    const spreadP = 0.45 + r2 * 2.2;
    prologue[i3] = (t - 0.5) * 9.5 + Math.cos(angleP) * spreadP * 0.45;
    prologue[i3 + 1] = Math.sin(t * Math.PI * 2.2) * 1.1 + Math.sin(angleP) * spreadP * 0.65;
    prologue[i3 + 2] = (r3 - 0.5) * 3.2;

    // 1. Act I — Signal (Analytics): structured distribution; ~56.3% late orders glow coral
    const isLate = r1 < 0.563;
    alertFlags[i] = isLate ? 1 : 0;
    const colS = (t - 0.5) * 10.0;
    const bell = Math.exp(-Math.pow((r2 - 0.5) * 2.4, 2)) * 2.6;
    signal[i3] = colS + (r3 - 0.5) * 0.55;
    signal[i3 + 1] = isLate
      ? -0.35 - r2 * 1.9 + Math.sin(colS * 0.8) * 0.35
      : 0.25 + bell * 0.75 + (r3 - 0.5) * 0.4;
    signal[i3 + 2] = (r2 - 0.5) * 2.4;

    // 2. Act II — Capital (Finance): concentric DuPont rings (left) + bar skyline (right)
    if (i < count * 0.55) {
      const ringIdx = i % 3;
      const radius = 1.0 + ringIdx * 0.68;
      const theta = (i / (count * 0.55)) * Math.PI * 2 * 6;
      capital[i3] = -2.1 + Math.cos(theta) * radius;
      capital[i3 + 1] = Math.sin(theta) * radius * 0.85;
      capital[i3 + 2] = (ringIdx - 1) * 0.45 + (r3 - 0.5) * 0.14;
    } else {
      const barCount = 8;
      const barIdx = i % barCount;
      const barHeights = [1.4, 2.2, 1.9, 3.1, 2.6, 2.8, 1.8, 2.4];
      const maxH = barHeights[barIdx];
      capital[i3] = 0.7 + barIdx * 0.52 + (r1 - 0.5) * 0.22;
      capital[i3 + 1] = -1.6 + r2 * maxH;
      capital[i3 + 2] = (r3 - 0.5) * 0.35;
    }

    // 3. Act III — Flow (Operations): 3 dark-store queueing lanes & agent streams
    const lane = i % 3;
    const laneY = (lane - 1) * 1.45;
    const flowX = (t - 0.5) * 10.5;
    const bottleneck = Math.exp(-Math.pow((flowX - (lane - 1) * 1.6) * 0.85, 2));
    flow[i3] = flowX;
    flow[i3 + 1] = laneY + Math.sin(flowX * 1.3 + lane) * 0.28 + (r1 - 0.5) * (0.22 + bottleneck * 0.45);
    flow[i3 + 2] = Math.cos(flowX * 0.9 + lane) * 0.45 + (r2 - 0.5) * 0.25;

    // 4. Act IV — Intelligence (AI): 3D neural lattice across 4 layers
    const layer = i % 4;
    const layerX = (layer - 1.5) * 2.35;
    const nodeIdx = Math.floor((i / 4) % 12);
    const phi = (nodeIdx / 12) * Math.PI * 2;
    const radN = 1.6 + (layer === 1 || layer === 2 ? 0.55 : -0.15);
    intelligence[i3] = layerX + (r1 - 0.5) * 0.45;
    intelligence[i3 + 1] = Math.sin(phi) * radN + (r2 - 0.5) * 0.25;
    intelligence[i3 + 2] = Math.cos(phi) * radN * 0.7 + (r3 - 0.5) * 0.25;

    // 5. Act V — Build (Technology): braided code helix + orbital stack ring
    if (i < count * 0.65) {
      const strand = i % 2 === 0 ? 1 : -1;
      const u = (i / (count * 0.65)) * Math.PI * 6;
      build[i3] = ((i / (count * 0.65)) - 0.5) * 9.2;
      build[i3 + 1] = Math.sin(u) * 1.15 * strand + (r1 - 0.5) * 0.14;
      build[i3 + 2] = Math.cos(u) * 1.15 * strand + (r2 - 0.5) * 0.14;
    } else {
      const orbitA = ((i - count * 0.65) / (count * 0.35)) * Math.PI * 2;
      build[i3] = Math.cos(orbitA) * 3.1 + (r1 - 0.5) * 0.16;
      build[i3 + 1] = Math.sin(orbitA) * 1.65 + (r2 - 0.5) * 0.16;
      build[i3 + 2] = Math.sin(orbitA * 2) * 0.75;
    }

    // 6. Resolution: outer lavender ring framing geometric "TS" monogram strokes
    if (i < count * 0.52) {
      const ringA = (i / (count * 0.52)) * Math.PI * 2;
      resolution[i3] = Math.cos(ringA) * 2.45;
      resolution[i3 + 1] = Math.sin(ringA) * 2.45;
      resolution[i3 + 2] = (r3 - 0.5) * 0.12;
    } else if (i < count * 0.76) {
      // Letter "T" (left half)
      const local = (i - count * 0.52) / (count * 0.24);
      if (local < 0.45) {
        // Top bar of T
        const u = local / 0.45;
        resolution[i3] = -1.45 + u * 1.25;
        resolution[i3 + 1] = 0.85 + (r1 - 0.5) * 0.08;
        resolution[i3 + 2] = (r2 - 0.5) * 0.08;
      } else {
        // Stem of T
        const u = (local - 0.45) / 0.55;
        resolution[i3] = -0.825 + (r1 - 0.5) * 0.08;
        resolution[i3 + 1] = 0.85 - u * 1.75;
        resolution[i3 + 2] = (r2 - 0.5) * 0.08;
      }
    } else {
      // Letter "S" (right half, smooth cubic wave)
      const u = (i - count * 0.76) / (count * 0.24);
      const sAngle = u * Math.PI * 2 - Math.PI * 0.5;
      resolution[i3] = 0.75 + Math.cos(sAngle) * 0.52 * (u < 0.5 ? 1 : -1);
      resolution[i3 + 1] = 0.85 - u * 1.7;
      resolution[i3 + 2] = (r3 - 0.5) * 0.08;
    }
  }

  return {
    targets: [prologue, signal, capital, flow, intelligence, build, resolution],
    alertFlags,
  };
}

export function SignalThreadScene({
  particleCount,
  enableBloom,
}: SignalThreadSceneProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const groupRef = useRef<THREE.Group>(null);
  const { camera } = useThree();

  const { targets, alertFlags } = useMemo(
    () => buildMorphTargets(particleCount),
    [particleCount]
  );

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(targets[0]);
    const col = new Float32Array(particleCount * 3);
    const baseLavender = new THREE.Color(COLORS.accent);
    for (let i = 0; i < particleCount; i++) {
      col[i * 3] = baseLavender.r;
      col[i * 3 + 1] = baseLavender.g;
      col[i * 3 + 2] = baseLavender.b;
    }
    return { positions: pos, colors: col };
  }, [particleCount, targets]);

  const lavenderColor = useMemo(() => new THREE.Color(COLORS.accent), []);
  const boneColor = useMemo(() => new THREE.Color(COLORS.foreground), []);
  const coralColor = useMemo(() => new THREE.Color(COLORS.coral), []);

  // Continuous luminous core thread along the scene
  const threadLine = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 80; i++) {
      const t = i / 80;
      const x = (t - 0.5) * 11;
      const y = Math.sin(t * Math.PI * 2.5) * 0.85;
      const z = Math.cos(t * Math.PI * 2) * 0.45;
      pts.push(new THREE.Vector3(x, y, z));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const geom = new THREE.BufferGeometry().setFromPoints(curve.getPoints(120));
    const mat = new THREE.LineBasicMaterial({
      color: COLORS.accent,
      transparent: true,
      opacity: 0.28,
    });
    return new THREE.Line(geom, mat);
  }, []);

  useFrame((state, delta) => {
    const points = pointsRef.current;
    const group = groupRef.current;
    if (!points || !group) return;

    const { progress, reducedMotion } = useScrollProgress.getState();
    const elapsed = state.clock.elapsedTime;

    // Map progress [0, 1] across the 7 morph keyframes (6 segments)
    const segmentCount = targets.length - 1;
    const scaled = progress * segmentCount;
    const idxA = Math.min(segmentCount - 1, Math.floor(scaled));
    const idxB = idxA + 1;
    const rawMix = scaled - idxA;
    // Smoothstep easing between acts
    const mix = rawMix * rawMix * (3 - 2 * rawMix);

    const bufA = targets[idxA];
    const bufB = targets[idxB];
    const posAttr = points.geometry.attributes.position as THREE.BufferAttribute;
    const colAttr = points.geometry.attributes.color as THREE.BufferAttribute;
    const posArr = posAttr.array as Float32Array;
    const colArr = colAttr.array as Float32Array;

    // Coral highlight intensity peaks ONLY during Act I — Signal (stage index ~1)
    const signalProximity = Math.max(0, 1 - Math.abs(scaled - 1) * 1.35);
    const lerpSpeed = reducedMotion ? 1 : Math.min(1, delta * 6.5);
    const driftAmp = reducedMotion ? 0 : 0.055;

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const tx = bufA[i3] + (bufB[i3] - bufA[i3]) * mix;
      const ty = bufA[i3 + 1] + (bufB[i3 + 1] - bufA[i3 + 1]) * mix;
      const tz = bufA[i3 + 2] + (bufB[i3 + 2] - bufA[i3 + 2]) * mix;

      const breath =
        driftAmp * Math.sin(elapsed * 0.9 + i * 0.017);

      posArr[i3] += (tx - posArr[i3]) * lerpSpeed;
      posArr[i3 + 1] += (ty + breath - posArr[i3 + 1]) * lerpSpeed;
      posArr[i3 + 2] += (tz - posArr[i3 + 2]) * lerpSpeed;

      // Color discipline: lavender base, subtle bone highlight, coral ONLY for late Signal dots
      const coralWeight = alertFlags[i] * signalProximity;
      const boneWeight = (1 - coralWeight) * (i % 7 === 0 ? 0.35 : 0);

      const r =
        lavenderColor.r * (1 - coralWeight - boneWeight) +
        coralColor.r * coralWeight +
        boneColor.r * boneWeight;
      const g =
        lavenderColor.g * (1 - coralWeight - boneWeight) +
        coralColor.g * coralWeight +
        boneColor.g * boneWeight;
      const b =
        lavenderColor.b * (1 - coralWeight - boneWeight) +
        coralColor.b * coralWeight +
        boneColor.b * boneWeight;

      colArr[i3] = r;
      colArr[i3 + 1] = g;
      colArr[i3 + 2] = b;
    }

    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;

    // Subtle pointer parallax & gentle breathing rotation
    if (!reducedMotion) {
      const targetRotY = state.pointer.x * 0.14 + Math.sin(elapsed * 0.18) * 0.06;
      const targetRotX = -state.pointer.y * 0.09;
      group.rotation.y += (targetRotY - group.rotation.y) * Math.min(1, delta * 3);
      group.rotation.x += (targetRotX - group.rotation.x) * Math.min(1, delta * 3);
    }

    // Subtle camera glide along scroll depth
    const targetCamZ = 6.8 - Math.sin(progress * Math.PI) * 0.6;
    camera.position.z += (targetCamZ - camera.position.z) * Math.min(1, delta * 4);
  });

  return (
    <>
      <color attach="background" args={[COLORS.background]} />
      <group ref={groupRef}>
        <primitive object={threadLine} />
        <points ref={pointsRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={particleCount}
              array={positions}
              itemSize={3}
            />
            <bufferAttribute
              attach="attributes-color"
              count={particleCount}
              array={colors}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.055}
            sizeAttenuation
            vertexColors
            transparent
            opacity={0.9}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>
      </group>

      {enableBloom && (
        <EffectComposer multisampling={0}>
          <Bloom
            mipmapBlur
            luminanceThreshold={0.72}
            luminanceSmoothing={0.3}
            intensity={0.42}
          />
        </EffectComposer>
      )}
    </>
  );
}
