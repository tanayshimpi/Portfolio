/**
 * Clean, geometrically pure 6-stage morph targets for "The Quantitative Instrument".
 * Designed to sit calmly off-center (right viewport on desktop) with zero distortion
 * or overlapping clutter.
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

export interface InstrumentBuffers {
  targets: Float32Array[];
  alertFlags: Float32Array;
  seeds: Float32Array;
}

export function buildInstrumentTargets(count: number): InstrumentBuffers {
  const rand = mulberry32(20260529);

  const hero = new Float32Array(count * 3);
  const signal = new Float32Array(count * 3);
  const capital = new Float32Array(count * 3);
  const flow = new Float32Array(count * 3);
  const intelligence = new Float32Array(count * 3);
  const build = new Float32Array(count * 3);

  const alertFlags = new Float32Array(count);
  const seeds = new Float32Array(count);

  const gridSide = Math.ceil(Math.sqrt(count));

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const t = i / count;
    const r1 = rand();
    const r2 = rand();
    seeds[i] = r1;

    // 0. HERO — Precision Fibonacci orbital sphere + clean equatorial meridian
    {
      if (i < count * 0.82) {
        const idx = i;
        const total = count * 0.82;
        const y = 1 - (idx / (total - 1)) * 2;
        const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
        const theta = Math.PI * (3 - Math.sqrt(5)) * idx;
        const R = 2.05;
        hero[i3] = Math.cos(theta) * radiusAtY * R;
        hero[i3 + 1] = y * R;
        hero[i3 + 2] = Math.sin(theta) * radiusAtY * R;
      } else {
        // Crisp tilted meridian ring
        const a = ((i - count * 0.82) / (count * 0.18)) * Math.PI * 2;
        const R = 2.55;
        hero[i3] = Math.cos(a) * R;
        hero[i3 + 1] = Math.sin(a) * R * 0.32;
        hero[i3 + 2] = Math.sin(a) * R * 0.94;
      }
    }

    // 1. ACT I: SIGNAL (Analytics) — Clean 3D topographic wave; 56.3% late orders in coral trough
    {
      const gx = (i % gridSide) / gridSide - 0.5;
      const gz = Math.floor(i / gridSide) / gridSide - 0.5;
      const x = gx * 4.8;
      const z = gz * 3.6;
      const wave =
        Math.sin(x * 1.15) * Math.cos(z * 1.15) * 0.65 +
        Math.sin((x + z) * 0.8) * 0.28;
      // Clean deterministic split: 56.3% of points lie in the coral "late" zone
      const isLate = gx + 0.5 < 0.563;
      alertFlags[i] = isLate ? 1.0 : 0.0;
      signal[i3] = x;
      signal[i3 + 1] = wave + (isLate ? -0.35 : 0.35);
      signal[i3 + 2] = z * 0.85;
    }

    // 2. ACT II: CAPITAL (Finance) — 3 clean concentric tilted DuPont rings (Margin · Turnover · Leverage)
    {
      const ring = i % 3;
      const radius = 1.1 + ring * 0.68;
      const angle = (i / count) * Math.PI * 2 * 18;
      const tiltX = 0.42 + ring * 0.14;
      const px = Math.cos(angle) * radius;
      const py = Math.sin(angle) * radius;
      capital[i3] = px;
      capital[i3 + 1] = py * Math.cos(tiltX);
      capital[i3 + 2] = py * Math.sin(tiltX) + (ring - 1) * 0.25;
    }

    // 3. ACT III: FLOW (Operations) — 3 clean parallel laminar streams (3 dark stores)
    {
      const lane = i % 3;
      const u = (t - 0.5) * 5.4;
      const laneY = (lane - 1) * 1.15;
      const spread = (r2 - 0.5) * 0.16;
      flow[i3] = u;
      flow[i3 + 1] = laneY + Math.sin(u * 1.25 + lane * 1.1) * 0.26 + spread;
      flow[i3 + 2] = Math.cos(u * 0.9 + lane) * 0.45 + (r1 - 0.5) * 0.14;
    }

    // 4. ACT IV: INTELLIGENCE (AI) — Structured geodesic latitude/longitude neural sphere
    {
      const rings = 14;
      const ringIdx = i % rings;
      const v = ((ringIdx + 0.5) / rings) * Math.PI;
      const u = (Math.floor(i / rings) / Math.ceil(count / rings)) * Math.PI * 2;
      const R = 2.0 + 0.12 * Math.sin(u * 6.0) * Math.sin(v * 4.0);
      intelligence[i3] = R * Math.sin(v) * Math.cos(u);
      intelligence[i3 + 1] = R * Math.cos(v);
      intelligence[i3 + 2] = R * Math.sin(v) * Math.sin(u);
    }

    // 5. ACT V: BUILD & CLOSING — Minimal architectural concentric halo rings
    {
      const tier = i % 4;
      const R = 1.05 + tier * 0.48;
      const a = (i / count) * Math.PI * 2 * 14;
      build[i3] = Math.cos(a) * R;
      build[i3 + 1] = Math.sin(a) * R;
      build[i3 + 2] = (tier - 1.5) * 0.35;
    }
  }

  return {
    targets: [hero, signal, capital, flow, intelligence, build],
    alertFlags,
    seeds,
  };
}
