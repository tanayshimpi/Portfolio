/**
 * Deterministic 7-stage sculptural morph targets for the Signal-to-Decision
 * GPU particle nebula (Prologue -> 5 Acts -> TS Monogram Resolution).
 */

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

export interface MorphTargetBuffers {
  targets: Float32Array[];
  alertFlags: Float32Array;
  seeds: Float32Array;
}

export function buildMorphTargets(count: number): MorphTargetBuffers {
  const rand = mulberry32(20260529);

  const prologue = new Float32Array(count * 3);
  const signal = new Float32Array(count * 3);
  const capital = new Float32Array(count * 3);
  const flow = new Float32Array(count * 3);
  const intelligence = new Float32Array(count * 3);
  const build = new Float32Array(count * 3);
  const resolution = new Float32Array(count * 3);

  const alertFlags = new Float32Array(count);
  const seeds = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const t = i / count;
    const i3 = i * 3;
    const r1 = rand();
    const r2 = rand();
    const r3 = rand();
    seeds[i] = rand();

    // 0. PROLOGUE — Breathing Vesper vortex orb + outer cosmic halo
    {
      const phi = Math.acos(1 - 2 * r1);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const isHalo = i % 5 === 0;
      const rad = isHalo ? 3.4 + r2 * 2.4 : 1.7 + r2 * 1.15;
      const twist = rad * 0.45;
      prologue[i3] = rad * Math.sin(phi) * Math.cos(theta + twist);
      prologue[i3 + 1] = rad * Math.cos(phi) * (isHalo ? 0.35 : 0.92);
      prologue[i3 + 2] = rad * Math.sin(phi) * Math.sin(theta + twist);
    }

    // 1. ACT I: SIGNAL (Analytics) — Spiral galaxy distribution; 56.3% late orders glow coral
    {
      const isLate = r1 < 0.563;
      alertFlags[i] = isLate ? 1.0 : 0.0;
      const arms = 3;
      const armIndex = i % arms;
      const dist = Math.pow(r2, 0.7) * 5.8;
      const spin = dist * 0.92 + (armIndex * Math.PI * 2) / arms;
      const scatter = (r3 - 0.5) * (0.45 + dist * 0.14);
      signal[i3] = Math.cos(spin) * dist + scatter;
      signal[i3 + 1] =
        (isLate ? -0.35 : 0.35) +
        Math.sin(dist * 1.1) * 0.42 +
        (r3 - 0.5) * 0.55;
      signal[i3 + 2] = Math.sin(spin) * dist * 0.72 + scatter * 0.6;
    }

    // 2. ACT II: CAPITAL (Finance) — Concentric DuPont rings (left) + 3D skyline pillars (right)
    {
      if (i < count * 0.58) {
        const ringIdx = i % 4;
        const radius = 1.15 + ringIdx * 0.62;
        const angle = (i / (count * 0.58)) * Math.PI * 2 * 11;
        const tilt = ringIdx * 0.22;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        capital[i3] = -2.2 + x;
        capital[i3 + 1] = y * Math.cos(tilt) + (r1 - 0.5) * 0.14;
        capital[i3 + 2] = y * Math.sin(tilt) + (ringIdx - 1.5) * 0.35;
      } else {
        const bars = 8;
        const b = i % bars;
        const heights = [1.5, 2.3, 2.0, 3.6, 2.9, 3.2, 2.1, 2.7];
        const h = heights[b];
        capital[i3] = 0.65 + b * 0.54 + (r1 - 0.5) * 0.26;
        capital[i3 + 1] = -1.8 + r2 * h;
        capital[i3 + 2] = (r3 - 0.5) * 0.55;
      }
    }

    // 3. ACT III: FLOW (Operations) — 3 dark-store vortex nodes + high-speed queueing ribbons
    {
      const lane = i % 3;
      const hubX = (lane - 1) * 3.1;
      const hubY = (lane === 1 ? 0.5 : -0.45);
      if (i % 4 === 0) {
        // Dark-store hub vortex
        const a = r1 * Math.PI * 2;
        const rad = 0.45 + r2 * 0.75;
        flow[i3] = hubX + Math.cos(a) * rad;
        flow[i3 + 1] = hubY + Math.sin(a) * rad;
        flow[i3 + 2] = (r3 - 0.5) * 0.6;
      } else {
        // Continuous queueing flow stream across all 3 hubs
        const u = (t - 0.5) * 11.2;
        const laneY = (lane - 1) * 1.45;
        const pinch = 0.18 + 0.45 * Math.exp(-Math.pow((u - hubX) * 0.9, 2));
        flow[i3] = u;
        flow[i3 + 1] = laneY + Math.sin(u * 1.15 + lane * 1.4) * 0.38 + (r1 - 0.5) * pinch;
        flow[i3 + 2] = Math.cos(u * 0.85 + lane) * 0.75 + (r2 - 0.5) * 0.25;
      }
    }

    // 4. ACT IV: INTELLIGENCE (AI) — Volumetric 3D neural brain / cortical lattice
    {
      const hemisphere = i % 2 === 0 ? 1 : -1;
      const u = r1 * Math.PI * 2;
      const v = Math.acos(2 * r2 - 1);
      // Cortical folds via multi-frequency harmonic ripples
      const fold =
        1.0 +
        0.14 * Math.sin(u * 5.0) * Math.sin(v * 4.0) +
        0.08 * Math.cos(u * 9.0 + v * 6.0);
      const rx = 2.45 * fold;
      const ry = 1.95 * fold;
      const rz = 2.15 * fold;
      const shell = 0.78 + r3 * 0.26;
      intelligence[i3] =
        hemisphere * (0.28 + Math.abs(Math.sin(v) * Math.cos(u)) * rx * shell);
      intelligence[i3 + 1] = Math.cos(v) * ry * shell;
      intelligence[i3 + 2] = Math.sin(v) * Math.sin(u) * rz * shell;
    }

    // 5. ACT V: BUILD (Technology) — Double-helix braided code strands + orbital stack ring
    {
      if (i < count * 0.64) {
        const strand = i % 2 === 0 ? 1 : -1;
        const local = i / (count * 0.64);
        const u = local * Math.PI * 7.5;
        const isRung = i % 11 === 0;
        if (isRung) {
          const bridge = (r1 - 0.5) * 2.0;
          build[i3] = (local - 0.5) * 10.2;
          build[i3 + 1] = Math.sin(u) * 1.35 * bridge;
          build[i3 + 2] = Math.cos(u) * 1.35 * bridge;
        } else {
          build[i3] = (local - 0.5) * 10.2;
          build[i3 + 1] = Math.sin(u) * 1.35 * strand + (r1 - 0.5) * 0.14;
          build[i3 + 2] = Math.cos(u) * 1.35 * strand + (r2 - 0.5) * 0.14;
        }
      } else {
        const orbitU = ((i - count * 0.64) / (count * 0.36)) * Math.PI * 2;
        const rad = 3.55 + (r1 - 0.5) * 0.28;
        build[i3] = Math.cos(orbitU) * rad;
        build[i3 + 1] = Math.sin(orbitU) * 1.85 + (r2 - 0.5) * 0.14;
        build[i3 + 2] = Math.sin(orbitU * 2.0) * 1.1;
      }
    }

    // 6. RESOLUTION — Closed luminous lavender halo ring + crisp geometric "TS" monogram
    {
      if (i < count * 0.56) {
        const a = (i / (count * 0.56)) * Math.PI * 2;
        const ringRad = 2.65 + (r1 - 0.5) * 0.14;
        resolution[i3] = Math.cos(a) * ringRad;
        resolution[i3 + 1] = Math.sin(a) * ringRad;
        resolution[i3 + 2] = (r2 - 0.5) * 0.16;
      } else if (i < count * 0.78) {
        // Monogram "T"
        const local = (i - count * 0.56) / (count * 0.22);
        if (local < 0.45) {
          const u = local / 0.45;
          resolution[i3] = -1.55 + u * 1.38;
          resolution[i3 + 1] = 0.95 + (r1 - 0.5) * 0.08;
          resolution[i3 + 2] = (r2 - 0.5) * 0.08;
        } else {
          const u = (local - 0.45) / 0.55;
          resolution[i3] = -0.86 + (r1 - 0.5) * 0.08;
          resolution[i3 + 1] = 0.95 - u * 1.9;
          resolution[i3 + 2] = (r2 - 0.5) * 0.08;
        }
      } else {
        // Monogram "S"
        const u = (i - count * 0.78) / (count * 0.22);
        const sTheta = u * Math.PI * 2.0 - Math.PI * 0.5;
        const curveX = Math.cos(sTheta) * 0.56 * (u < 0.5 ? 1 : -1);
        resolution[i3] = 0.82 + curveX + (r1 - 0.5) * 0.07;
        resolution[i3 + 1] = 0.95 - u * 1.9 + (r2 - 0.5) * 0.06;
        resolution[i3 + 2] = (r3 - 0.5) * 0.08;
      }
    }
  }

  return {
    targets: [prologue, signal, capital, flow, intelligence, build, resolution],
    alertFlags,
    seeds,
  };
}
