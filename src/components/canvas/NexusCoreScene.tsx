"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { COLORS, NEXUS_ENGINES } from "@/lib/constants";
import { useScrollProgress } from "@/store/useScrollProgress";

interface NexusCoreSceneProps {
  particleCount: number;
  isMobile: boolean;
}

const DATA_VERT = /* glsl */ `
  attribute float aSeed;
  attribute float aBand;

  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uReducedMotion;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec3 pos = position;

    if (uReducedMotion < 0.5) {
      float angle = uTime * (0.08 + aBand * 0.06) * (aSeed > 0.5 ? 1.0 : -1.0);
      float c = cos(angle);
      float s = sin(angle);
      pos.xz = mat2(c, -s, s, c) * pos.xz;
      pos.y += sin(uTime * 0.6 + aSeed * 6.2831) * 0.025;
    }

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;

    vec3 cyan = vec3(0.0, 0.898, 1.0);
    vec3 violet = vec3(0.545, 0.361, 0.965);
    vec3 amber = vec3(1.0, 0.710, 0.278);

    vec3 baseCol = mix(cyan, violet, smoothstep(0.25, 0.75, aSeed));
    vColor = mix(baseCol, amber, step(0.90, aSeed));

    float depthFade = smoothstep(-3.4, 2.6, pos.z);
    vAlpha = mix(0.18, 0.82, depthFade) * (0.85 + 0.15 * sin(uTime * 1.2 + aSeed * 10.0));

    float size = mix(11.0, 21.0, aSeed);
    gl_PointSize = (size * uPixelRatio) * (1.0 / max(2.6, -mvPos.z));
  }
`;

const DATA_FRAG = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;
    float mask = smoothstep(0.5, 0.14, d);
    gl_FragColor = vec4(vColor, mask * vAlpha);
  }
`;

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

export function NexusCoreScene({
  particleCount,
  isMobile,
}: NexusCoreSceneProps) {
  const coreGroupRef = useRef<THREE.Group>(null);
  const ringCyanRef = useRef<THREE.Mesh>(null);
  const ringVioletRef = useRef<THREE.Mesh>(null);
  const ringAmberRef = useRef<THREE.Mesh>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const innerMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const edgeMatRef = useRef<THREE.LineBasicMaterial>(null);
  const satelliteGroupRef = useRef<THREE.Group>(null);
  const satelliteMeshRefs = useRef<Array<THREE.Mesh | null>>([]);
  const dataMatRef = useRef<THREE.ShaderMaterial>(null);

  const targetCoreColor = useMemo(() => new THREE.Color(COLORS.violet), []);
  const targetEdgeColor = useMemo(() => new THREE.Color(COLORS.cyan), []);
  const lastEngineRef = useRef<string>("intelligence");
  const switchPulseRef = useRef<number>(0);

  const { nodePositions, edgeGeometry } = useMemo(() => {
    const nodeCount = 72;
    const R = 1.78;
    const nodes: THREE.Vector3[] = [];
    const nPos = new Float32Array(nodeCount * 3);

    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = Math.PI * (3 - Math.sqrt(5)) * i;
      const x = Math.cos(theta) * rAtY * R;
      const z = Math.sin(theta) * rAtY * R;
      nodes.push(new THREE.Vector3(x, y * R, z));
      nPos[i * 3] = x;
      nPos[i * 3 + 1] = y * R;
      nPos[i * 3 + 2] = z;
    }

    const edgeCoords: number[] = [];
    const maxDist = 0.92;
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        if (nodes[i].distanceTo(nodes[j]) < maxDist) {
          edgeCoords.push(
            nodes[i].x,
            nodes[i].y,
            nodes[i].z,
            nodes[j].x,
            nodes[j].y,
            nodes[j].z
          );
        }
      }
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(edgeCoords, 3)
    );
    return { nodePositions: nPos, edgeGeometry: geom };
  }, []);

  const { particlePositions, particleSeeds, particleBands } = useMemo(() => {
    const rand = mulberry32(20260529);
    const pos = new Float32Array(particleCount * 3);
    const seeds = new Float32Array(particleCount);
    const bands = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const r1 = rand();
      const r2 = rand();
      const r3 = rand();
      seeds[i] = r1;

      if (i < particleCount * 0.65) {
        const phi = Math.acos(1 - 2 * r2);
        const theta = r3 * Math.PI * 2;
        const rad = 1.85 + r1 * 0.65;
        pos[i3] = rad * Math.sin(phi) * Math.cos(theta);
        pos[i3 + 1] = rad * Math.cos(phi);
        pos[i3 + 2] = rad * Math.sin(phi) * Math.sin(theta);
        bands[i] = 0.0;
      } else {
        const a = r2 * Math.PI * 2;
        const rad = 2.45 + (r3 - 0.5) * 0.45;
        pos[i3] = Math.cos(a) * rad;
        pos[i3 + 1] = (r1 - 0.5) * 0.24;
        pos[i3 + 2] = Math.sin(a) * rad;
        bands[i] = 1.0;
      }
    }

    return {
      particlePositions: pos,
      particleSeeds: seeds,
      particleBands: bands,
    };
  }, [particleCount]);

  const engineSatellites = useMemo(
    () =>
      NEXUS_ENGINES.map((engine, idx) => {
        const angle = (idx / NEXUS_ENGINES.length) * Math.PI * 2;
        return {
          id: engine.id,
          color: engine.color,
          position: [
            Math.cos(angle) * 2.55,
            Math.sin(angle * 2) * 0.35,
            Math.sin(angle) * 2.55,
          ] as [number, number, number],
        };
      }),
    []
  );

  const dataUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: {
        value:
          typeof window !== "undefined"
            ? Math.min(window.devicePixelRatio, 2)
            : 1,
      },
      uReducedMotion: { value: 0 },
    }),
    []
  );

  useFrame((state, delta) => {
    const { progress, activeEngine, reducedMotion } =
      useScrollProgress.getState();
    const t = state.clock.elapsedTime;
    const smooth = Math.min(1, delta * 3.5);

    if (lastEngineRef.current !== activeEngine) {
      lastEngineRef.current = activeEngine;
      switchPulseRef.current = 1.0;
    } else if (switchPulseRef.current > 0.001) {
      switchPulseRef.current = Math.max(0, switchPulseRef.current - delta * 2.2);
    }

    // Sync core & lattice accent tint with active NEXUS engine
    const activeDef =
      NEXUS_ENGINES.find((e) => e.id === activeEngine) ?? NEXUS_ENGINES[0];
    targetCoreColor.set(activeDef.color);
    targetEdgeColor.set(
      activeEngine === "operations" || activeEngine === "finance"
        ? COLORS.amber
        : activeEngine === "intelligence"
          ? COLORS.violet
          : COLORS.cyan
    );

    if (innerMatRef.current) {
      innerMatRef.current.color.lerp(targetCoreColor, smooth);
      innerMatRef.current.opacity = 0.16 + switchPulseRef.current * 0.22;
    }
    if (edgeMatRef.current) {
      edgeMatRef.current.color.lerp(targetEdgeColor, smooth);
      edgeMatRef.current.opacity = 0.22 + switchPulseRef.current * 0.18;
    }

    // Highlight active engine satellite node smoothly
    engineSatellites.forEach((sat, idx) => {
      const mesh = satelliteMeshRefs.current[idx];
      if (!mesh) return;
      const isActive = sat.id === activeEngine;
      const desired = isActive ? 1.85 + Math.sin(t * 3.2) * 0.18 : 0.9;
      mesh.scale.setScalar(THREE.MathUtils.lerp(mesh.scale.x, desired, smooth));
    });

    if (coreGroupRef.current) {
      const heroBlend = Math.max(0, 1 - progress * 4.2);
      const targetX = isMobile ? 0 : 1.75 + (1 - heroBlend) * 0.75;
      const targetZ = -(1 - heroBlend) * 1.45;
      const targetScale = (isMobile ? 0.68 : 1.0) * (0.86 + heroBlend * 0.14);

      coreGroupRef.current.position.x = THREE.MathUtils.lerp(
        coreGroupRef.current.position.x,
        targetX,
        smooth
      );
      coreGroupRef.current.position.z = THREE.MathUtils.lerp(
        coreGroupRef.current.position.z,
        targetZ,
        smooth
      );
      coreGroupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(coreGroupRef.current.scale.x, targetScale, smooth)
      );

      if (!reducedMotion) {
        const targetRotY =
          t * 0.08 + progress * Math.PI * 1.2 + state.pointer.x * 0.22;
        const targetRotX = 0.14 - state.pointer.y * 0.15;
        coreGroupRef.current.rotation.y +=
          (targetRotY - coreGroupRef.current.rotation.y) *
          Math.min(1, delta * 3);
        coreGroupRef.current.rotation.x +=
          (targetRotX - coreGroupRef.current.rotation.x) *
          Math.min(1, delta * 3);
      }
    }

    if (!reducedMotion) {
      if (ringCyanRef.current) {
        ringCyanRef.current.rotation.z = t * 0.09;
        ringCyanRef.current.rotation.x = Math.PI * 0.36;
      }
      if (ringVioletRef.current) {
        ringVioletRef.current.rotation.z = -t * 0.07;
        ringVioletRef.current.rotation.y = Math.PI * 0.28;
      }
      if (ringAmberRef.current) {
        ringAmberRef.current.rotation.z = t * 0.05;
        ringAmberRef.current.rotation.x = -Math.PI * 0.22;
      }
      if (satelliteGroupRef.current) {
        satelliteGroupRef.current.rotation.y = -t * 0.11;
      }
      if (innerCoreRef.current) {
        const pulse = 1 + Math.sin(t * 1.5) * 0.05;
        innerCoreRef.current.scale.setScalar(pulse);
      }
    }

    if (dataMatRef.current) {
      dataMatRef.current.uniforms.uTime.value = t;
      dataMatRef.current.uniforms.uReducedMotion.value = reducedMotion
        ? 1.0
        : 0.0;
    }
  });

  return (
    <>
      <color attach="background" args={[COLORS.background]} />
      <fog attach="fog" args={[COLORS.background, 9, 20]} />

      <group
        ref={coreGroupRef}
        position={[isMobile ? 0 : 1.75, 0, 0]}
        scale={isMobile ? 0.68 : 1.0}
      >
        <mesh ref={innerCoreRef}>
          <sphereGeometry args={[0.56, 32, 32]} />
          <meshBasicMaterial
            ref={innerMatRef}
            color={COLORS.violet}
            transparent
            opacity={0.16}
          />
        </mesh>

        <lineSegments geometry={edgeGeometry}>
          <lineBasicMaterial
            ref={edgeMatRef}
            color={COLORS.cyan}
            transparent
            opacity={0.22}
          />
        </lineSegments>

        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[nodePositions, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            color={COLORS.cyan}
            size={0.055}
            sizeAttenuation
            transparent
            opacity={0.85}
          />
        </points>

        <points frustumCulled={false}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[particlePositions, 3]}
            />
            <bufferAttribute
              attach="attributes-aSeed"
              args={[particleSeeds, 1]}
            />
            <bufferAttribute
              attach="attributes-aBand"
              args={[particleBands, 1]}
            />
          </bufferGeometry>
          <shaderMaterial
            ref={dataMatRef}
            vertexShader={DATA_VERT}
            fragmentShader={DATA_FRAG}
            uniforms={dataUniforms}
            transparent
            depthWrite={false}
          />
        </points>

        <mesh ref={ringCyanRef}>
          <torusGeometry args={[2.25, 0.005, 12, 160]} />
          <meshBasicMaterial color={COLORS.cyan} transparent opacity={0.32} />
        </mesh>
        <mesh ref={ringVioletRef}>
          <torusGeometry args={[2.55, 0.004, 12, 160]} />
          <meshBasicMaterial color={COLORS.violet} transparent opacity={0.26} />
        </mesh>
        <mesh ref={ringAmberRef}>
          <torusGeometry args={[2.85, 0.0035, 12, 160]} />
          <meshBasicMaterial color={COLORS.amber} transparent opacity={0.2} />
        </mesh>

        <group ref={satelliteGroupRef}>
          {engineSatellites.map((sat, idx) => (
            <mesh
              key={sat.id}
              ref={(el) => {
                satelliteMeshRefs.current[idx] = el;
              }}
              position={sat.position}
            >
              <sphereGeometry args={[0.052, 16, 16]} />
              <meshBasicMaterial color={sat.color} transparent opacity={0.92} />
            </mesh>
          ))}
        </group>
      </group>
    </>
  );
}
