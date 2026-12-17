# Design Principles — Signal to Decision

*Extracted from reference studies (**Vesper**, **Relay**, **Helion / AI Studio** via GetLayers) and adapted into an original design system for Tanay Shimpi's portfolio. Nothing is cloned; only structural, optical, and kinetic principles carry over.*

---

## 1. Reference Synthesis (Underlying Principles)

| Reference | Core Principle Extracted | Application in *Signal to Decision* |
| :--- | :--- | :--- |
| **Vesper** | A living particle field in darkness that breathes organically, responds subtly to pointer movement, and resolves from chaos into coherent geometry (orb → spiral → thinking lattice). | The luminous lavender thread begins as noisy tangled particles (raw data) and resolves into structured analytical, financial, operational, neural, and engineering forms as the user scrolls. |
| **Relay** | Editorial SaaS precision: crisp `1px` hairlines, translucent glass windows, disciplined micro-labels, generous negative space, and calm typographic hierarchy where numbers read effortlessly. | Case-study cards, KPI readouts, DuPont/delivery metrics, and technical architecture specs live inside dark frosted glass windows separated by hairline rules. |
| **Helion / AI Studio** | One continuous, cinematic scroll-driven WebGL scene behind the page; restrained violet bloom; camera choreography that flies smoothly through acts without cutting or resetting the canvas. | A single persistent, lazy-loaded `<Canvas>` runs full-bleed behind HTML sections, morphing seamlessly across all five acts before looping into a ring and folding into the `TS` monogram. |

---

## 2. Pacing & Five-Act Scroll Choreography

The entire page is a single continuous narrative (`progress: 0.00 → 1.00`) driven by Lenis smooth scroll and GSAP ScrollTrigger:

1. **Prologue / Hero (`0.00 – 0.12`)**: Noisy, tangled lavender particles representing raw, uncleaned data settle into one luminous, taut thread.
2. **Act I — Signal (`0.12 – 0.28`)**: *Analytics & BI.* Thousands of instanced data points form a structured distribution; late/anomalous orders glow coral (`#FF5C5C`) against the lavender field.
3. **Act II — Capital (`0.28 – 0.45`)**: *Finance.* Concentric DuPont decomposition rings and a crisp 3D bar skyline representing margin, turnover, and valuation comparisons.
4. **Act III — Flow (`0.45 – 0.62`)**: *Operations.* Animated agents moving through discrete queues and dark-store nodes, visibly smoothing bottlenecks under load.
5. **Act IV — Intelligence (`0.62 – 0.78`)**: *AI.* A luminous neural lattice with subtle signal pulses across nodes and edges.
6. **Act V — Build (`0.78 – 0.92`)**: *Technology.* Braided code strands and a calm orbital stack ring.
7. **Resolution (`0.92 – 1.00`)**: The thread loops into a closed lavender ring and folds cleanly into the `TS` monogram above the contact/footer closure.

**Pacing rule:** Never crowd two focal shifts into the same viewport. Each act gets generous vertical runway (`100vh–140vh`) so the user sees the 3D transition complete before reading dense metrics.

---

## 3. One-Accent Color Discipline

Strict restraint signals analytical rigor. No gradients of rainbow neon, no secondary brand hues, no decorative color badges.

| Token | Hex / Value | Role |
| :--- | :--- | :--- |
| `--color-bg` | `#060507` | Primary canvas & page void (near-black with a hint of violet warmth) |
| `--color-surface` | `#0D0B10` | Elevated opaque surface fallback |
| `--color-glass` | `rgba(18, 15, 22, 0.56)` | Translucent glass window fill |
| `--color-fg` | `#F2EEE8` | Primary bone-white typography (contrast > 17:1 on `#060507`) |
| `--color-muted` | `#A39EA8` | Secondary body copy & descriptions (AA >= 7.2:1 on `#060507`) |
| `--color-subtle` | `#6E6974` | Tertiary metadata & captions (AA >= 4.5:1 on `#060507` when used at >= 14px or paired carefully; never use below AA) |
| `--color-accent` | `#C9A0F0` | **Sole brand accent** — the luminous thread, active focus rings, key highlights, primary chart series |
| `--color-coral` | `#FF5C5C` | **Semantic data alert only** — late deliveries, SLA breaches, negative variance. Never used for decoration or buttons |
| `--color-hairline` | `rgba(242, 238, 232, 0.08)` | `1px` glass borders and section dividers |
| `--color-hairline-hover` | `rgba(201, 160, 240, 0.28)` | Subtle lavender edge highlight on interactive hover/focus |

---

## 4. Typography Contrast

Three distinct typographic voices create immediate editorial authority without ornamentation, all self-hosted via `next/font/google`:

- **Display / Editorial Headlines — `Instrument Serif`** (`400` normal + `400` italic):
  - High-contrast serif at large scale (`clamp(2.5rem, 6vw, 5.5rem)`, `line-height: 1.02`, `letter-spacing: -0.02em`).
  - Use *italic* sparingly on 1–2 emphasis words per headline to create cadence (e.g., *"From raw signal to *decisive* action."*).
- **UI & Body — `Geist`** (`400`, `500`, `600`):
  - Clean neo-grotesque for paragraphs, navigation, and structured lists (`1rem` / `16px` base, `line-height: 1.6`, max measure `65ch`).
  - Use `font-variant-numeric: tabular-nums` on KPI counters and tables.
- **Data & Micro-Labels — `Geist Mono`** (`400`, `500`):
  - Small uppercase labels (`0.75rem`, `letter-spacing: 0.12em`), act indices (`ACT 01 / SIGNAL`), timestamps, ratios, and code tags.

---

## 5. Glass Windows, Hairlines & Depth

- **Glass Window Primitive**:
  - `background: rgba(18, 15, 22, 0.56)`
  - `backdrop-filter: blur(18px) saturate(120%)`
  - `border: 1px solid rgba(242, 238, 232, 0.08)`
  - Top specular hairline inset (`inset 0 1px 0 rgba(242, 238, 232, 0.06)`) to catch ambient dark light.
  - **Pointer micro-tilt**: Subtle 3D perspective tilt toward the cursor (`max ±2.5deg`), damped smoothly, disabled on touch devices and under `prefers-reduced-motion`.
- **Hairline Dividers**: `1px solid rgba(242, 238, 232, 0.07)` spanning section boundaries and card internals—no heavy shadows or thick borders.
- **Layering**: WebGL canvas sits fixed at `z-0` (`pointer-events: none`); HTML content flows above at `z-10`; persistent navigation and loader sit at `z-40` / `z-50`.

---

## 6. Motion Grammar & Blur-to-Sharp Reveals

Motion should feel like an optical lens locking focus or a calibrated mechanical instrument—never bouncy or playful.

- **Blur-to-Sharp Entrance**:
  - Initial state: `opacity: 0`, `filter: blur(8px)`, `transform: translateY(18px)`.
  - Settled state: `opacity: 1`, `filter: blur(0px)`, `transform: translateY(0)`.
  - Easing: `cubic-bezier(0.16, 1, 0.3, 1)` over `0.75s–0.9s`. Stagger children by `60–80ms` max.
- **Number Count-Ups**:
  - Trigger once when a metric enters the viewport (`0 → target`, `1.0s–1.4s`, `power3.out`, preserving exact decimal precision and units from `src/content/resume.ts`).
- **Smooth Scroll**:
  - Lenis synchronized with GSAP `ScrollTrigger.update` via a single `requestAnimationFrame` loop; disabled automatically when `prefers-reduced-motion: reduce` is active.
- **Reduced Motion Fallback**:
  - All blur/translate reveals render immediately sharp at `opacity: 1`.
  - Count-ups show final values immediately.
  - Glass tilt is disabled.
  - WebGL switches to a static, low-cost lavender frame or clean CSS radial fallback.

---

## 7. Loader Choreography

1. Full-screen `#060507` veil renders an SVG lavender ring (`#C9A0F0`, `1.5px` stroke) with a `Geist Mono` counter (`00` → `100`, announced via `aria-live="polite"`).
2. As the counter reaches `100`, the ring stroke completes and morphs/folds smoothly via SVG path/transform choreography into the **"TS"** monogram.
3. The veil dissolves out of focus (`opacity: 1 → 0`) into the Hero scene in under `1.8s` total.
4. **Non-blocking & WebGL-independent**: Pure SVG + CSS/GSAP; skipped immediately on `prefers-reduced-motion: reduce` or repeat in-session visits.

---

## 8. Spacing, Grid & Visual Restraint

- **Base Grid**: `4px` micro / `8px` macro rhythm.
- **Container**: `max-w-7xl` (`1280px`) centered, `px-6 sm:px-10 lg:px-16`.
- **Section Rhythm**: `py-24 md:py-36` vertical breathing room so the 3D thread remains visible in negative space alongside editorial blocks.
- **Asymmetric Framing**: Alternate left/right editorial columns over the canvas so the central/offset lavender thread never clashes with body text legibility.

---

## 9. Performance & Accessibility Guardrails

- **One Persistent Canvas**: Lazy-loaded (`next/dynamic` with `ssr: false`); never mount separate `<Canvas>` instances per section.
- **Geometry Budget**: Use `THREE.Points` / `THREE.InstancedMesh` for large particle/dot counts; cap `dpr={[1, 2]}`; apply subtle selective bloom only (`luminanceThreshold` high enough to avoid muddy haze).
- **Targets**: `>= 90` Lighthouse Performance on desktop; steady `60fps` on a mid-tier laptop; simplified low-particle or static fallback on mobile.
- **Accessibility**: Semantic landmarks (`<header>`, `<main>`, `<section>`, `<footer>`), skip-to-content link, full keyboard navigation with visible `#C9A0F0` focus rings, WCAG AA contrast across all text, and 100% content readability if WebGL is unavailable.
