"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { COLORS } from "@/lib/constants";
import { useScrollProgress } from "@/store/useScrollProgress";

/**
 * Obsidian-Chrome Sculptural Core + Refractive Glass Monoliths (InstancedMesh)
 * + Concentric DuPont Gyro-Rings + Animated GLSL Luminous Lavender Thread.
 */

const CHROME_CORE_VERT = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vWorldPos;

  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPosition.xyz;
    vec4 mvPosition = viewMatrix * worldPosition;
    vViewPosition = -mvPosition.xyz;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const CHROME_CORE_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vWorldPos;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.6);

    // Liquid chrome specular bands
    vec3 reflectDir = reflect(-viewDir, normal);
    float band = sin(reflectDir.y * 8.0 + uTime * 1.1 + reflectDir.x * 4.0) * 0.5 + 0.5;
    float spec = pow(band, 4.0);

    vec3 obsidian = vec3(0.035, 0.028, 0.048);
    vec3 lavender = vec3(0.788, 0.627, 0.941);
    vec3 bone = vec3(0.949, 0.933, 0.910);

    vec3 col = obsidian + lavender * (fresnel * 1.35 + spec * 0.25) + bone * pow(fresnel, 5.0) * 0.9;
    gl_FragColor = vec4(col, uOpacity);
  }
`;

const THREAD_VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const THREAD_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uProgress;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    float fresnel = pow(1.0 - max(dot(normalize(vNormal), normalize(vViewDir)), 0.0), 1.8);
    // Dual travelling energy pulses along the lavender spline
    float pulseA = exp(-pow(fract(vUv.x * 1.5 - uTime * 0.22 - uProgress * 2.0) - 0.5, 2.0) * 42.0);
    float pulseB = exp(-pow(fract(vUv.x * 2.5 - uTime * 0.14) - 0.5, 2.0) * 55.0) * 0.55;

    vec3 lavender = vec3(0.788, 0.627, 0.941);
    vec3 bone = vec3(0.949, 0.933, 0.910);

    vec3 col = lavender * (0.45 + fresnel * 0.85 + pulseA * 1.35 + pulseB) + bone * pulseA * 0.65;
    float alpha = 0.22 + fresnel * 0.35 + pulseA * 0.6 + pulseB * 0.35;
    gl_FragColor = vec4(col, min(1.0, alpha));
  }
`;

const MONOLITH_COUNT = 16;

export function ChromeCoreAndMonoliths() {
  const coreRef = useRef<THREE.Mesh>(null);
  const coreWireRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const monolithRef = useRef<THREE.InstancedMesh>(null);
  const threadMatRef = useRef<THREE.ShaderMaterial>(null);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Continuous sweeping 3D lavender thread spline
  const threadGeometry = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 36; i++) {
      const t = i / 36;
      const x = (t - 0.5) * 14.0;
      const y = Math.sin(t * Math.PI * 3.0) * 1.35 + Math.cos(t * Math.PI * 1.5) * 0.35;
      const z = Math.cos(t * Math.PI * 2.5) * 1.45 - 0.5;
      pts.push(new THREE.Vector3(x, y, z));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    return new THREE.TubeGeometry(curve, 180, 0.024, 8, false);
  }, []);

  const chromeUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uOpacity: { value: 0.92 },
    }),
    []
  );

  const threadUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uProgress: { value: 0 },
    }),
    []
  );

  useFrame((state, delta) => {
    const { progress, reducedMotion } = useScrollProgress.getState();
    const t = state.clock.elapsedTime;
    const scaled = progress * 6.0;

    // 1. Update Obsidian-Chrome Prism Core
    if (coreRef.current && coreWireRef.current) {
      // Prominent in Prologue (0) and Resolution (6), sleekly scaled down during mid data acts
      const heroWeight = Math.max(0, 1 - scaled * 0.9);
      const endWeight = Math.max(0, (scaled - 4.8) / 1.2);
      const targetScale = 0.28 + heroWeight * 0.92 + endWeight * 0.42;
      coreRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        Math.min(1, delta * 4)
      );
      coreWireRef.current.scale.copy(coreRef.current.scale).multiplyScalar(1.06);

      if (!reducedMotion) {
        coreRef.current.rotation.y = t * 0.24 + progress * Math.PI * 2.2;
        coreRef.current.rotation.x = Math.sin(t * 0.35) * 0.22 + progress * 0.8;
        coreWireRef.current.rotation.copy(coreRef.current.rotation);
      }

      const mat = coreRef.current.material as THREE.ShaderMaterial;
      mat.uniforms.uTime.value = t;
    }

    // 2. Update 3 Concentric DuPont Gyro-Rings
    const capitalProximity = Math.max(0, 1 - Math.abs(scaled - 2.0) * 0.95);
    const ringScale = 0.88 + capitalProximity * 0.32;
    if (ring1Ref.current && ring2Ref.current && ring3Ref.current) {
      ring1Ref.current.scale.setScalar(ringScale);
      ring2Ref.current.scale.setScalar(ringScale);
      ring3Ref.current.scale.setScalar(ringScale);

      if (!reducedMotion) {
        ring1Ref.current.rotation.z = t * 0.12 + progress * 1.8;
        ring1Ref.current.rotation.x = Math.PI * 0.32 + Math.sin(t * 0.2) * 0.08;

        ring2Ref.current.rotation.z = -t * 0.16 + progress * 2.4;
        ring2Ref.current.rotation.y = Math.PI * 0.26 + Math.cos(t * 0.25) * 0.1;

        ring3Ref.current.rotation.z = t * 0.09 - progress * 1.5;
        ring3Ref.current.rotation.x = -Math.PI * 0.18;
      }
    }

    // 3. Update 16 Instanced Obsidian Glass Monoliths (orbital shards -> Capital skyline -> Flow gates -> Build orbit)
    if (monolithRef.current) {
      const barHeights = [0.9, 1.45, 1.2, 2.25, 1.8, 2.05, 1.35, 1.7];
      for (let i = 0; i < MONOLITH_COUNT; i++) {
        const a = (i / MONOLITH_COUNT) * Math.PI * 2 + (reducedMotion ? 0 : t * 0.08);
        // Default architectural orbital ring of floating glass monoliths
        const orbX = Math.cos(a) * 4.35;
        const orbY = Math.sin(a * 2.0) * 1.15 + Math.sin(t * 0.5 + i) * 0.12;
        const orbZ = Math.sin(a) * 2.2 - 1.2;

        // Capital skyline layout for first 8 monoliths, peripheral frame for next 8
        const isSkyline = i < 8;
        const capX = isSkyline ? 0.65 + i * 0.54 : -3.4 + (i - 8) * 0.9;
        const capY = isSkyline ? -1.8 + barHeights[i] * 0.5 : 2.35;
        const capZ = isSkyline ? -0.35 : -2.6;

        const x = THREE.MathUtils.lerp(orbX, capX, capitalProximity);
        const y = THREE.MathUtils.lerp(orbY, capY, capitalProximity);
        const z = THREE.MathUtils.lerp(orbZ, capZ, capitalProximity);

        dummy.position.set(x, y, z);
        dummy.rotation.set(
          (1 - capitalProximity) * (0.3 + i * 0.2),
          (1 - capitalProximity) * (a + t * 0.1),
          0
        );

        const sy = THREE.MathUtils.lerp(
          0.65 + (i % 3) * 0.28,
          isSkyline ? barHeights[i] : 0.35,
          capitalProximity
        );
        const sx = THREE.MathUtils.lerp(0.24, isSkyline ? 0.28 : 0.18, capitalProximity);
        const sz = THREE.MathUtils.lerp(0.06, isSkyline ? 0.28 : 0.06, capitalProximity);
        dummy.scale.set(sx, sy, sz);
        dummy.updateMatrix();
        monolithRef.current.setMatrixAt(i, dummy.matrix);
      }
      monolithRef.current.instanceMatrix.needsUpdate = true;
    }

    // 4. Update Luminous Thread Pulse
    if (threadMatRef.current) {
      threadMatRef.current.uniforms.uTime.value = t;
      threadMatRef.current.uniforms.uProgress.value = progress;
    }
  });

  return (
    <group>
      {/* Obsidian-Chrome Sculpted Core */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.15, 1]} />
        <shaderMaterial
          vertexShader={CHROME_CORE_VERT}
          fragmentShader={CHROME_CORE_FRAG}
          uniforms={chromeUniforms}
          transparent
        />
      </mesh>
      <mesh ref={coreWireRef}>
        <icosahedronGeometry args={[1.15, 1]} />
        <meshBasicMaterial
          color={COLORS.accent}
          wireframe
          transparent
          opacity={0.22}
        />
      </mesh>

      {/* Concentric DuPont Gyro-Rings */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[2.35, 0.009, 12, 128]} />
        <meshBasicMaterial color={COLORS.accent} transparent opacity={0.34} />
      </mesh>
      <mesh ref={ring2Ref}>
        <torusGeometry args={[3.15, 0.007, 12, 128]} />
        <meshBasicMaterial color={COLORS.foreground} transparent opacity={0.16} />
      </mesh>
      <mesh ref={ring3Ref}>
        <torusGeometry args={[3.95, 0.006, 12, 128]} />
        <meshBasicMaterial color={COLORS.accent} transparent opacity={0.18} />
      </mesh>

      {/* 16 Instanced Refractive Obsidian Glass Monoliths (1 draw call) */}
      <instancedMesh
        ref={monolithRef}
        args={[undefined, undefined, MONOLITH_COUNT]}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshPhysicalMaterial
          color="#120d18"
          emissive={COLORS.accent}
          emissiveIntensity={0.18}
          metalness={0.85}
          roughness={0.16}
          clearcoat={1}
          clearcoatRoughness={0.1}
          transparent
          opacity={0.62}
        />
      </instancedMesh>

      {/* Continuous Extruded Luminous Lavender Thread */}
      <mesh geometry={threadGeometry}>
        <shaderMaterial
          ref={threadMatRef}
          vertexShader={THREAD_VERT}
          fragmentShader={THREAD_FRAG}
          uniforms={threadUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}
