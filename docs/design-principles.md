# Design Principles — SIGNAL TO DECISION

*Foundational design system for Tanay Nitin Shimpi's portfolio ("From raw data to meaningful impact").*

> **Reference Audit Note:** No local `/references` screenshot directory was present on disk during Phase 0, and `getlayers.ai` blocks direct automated page inspection. Rather than fabricating observations from unviewed screenshots, the principles below synthesize the accessible GetLayers descriptions for **Vesper**, **Relay**, and **AI Studio / Helion** alongside the explicit visual and motion specifications in the Master Creative Development Brief.

---

## 1. Ten Core Design Principles

1. **Pacing & Visual Storytelling:** Every viewport holds one clear focal idea. Each of the five acts (**Signal → Capital → Flow → Intelligence → Build**) gets generous scroll runway so the lavender thread visibly transforms before the visitor reads metrics.
2. **One-Accent-Colour Discipline:** Near-black `#060507` ground, bone-white `#F2EEE8` ink, neutral greys for hierarchy, and **one brand accent: lavender `#C9A0F0`**. Coral `#FF5C5C` is strictly a semantic data exception for late, bad, or problematic values—never decorative.
3. **Glass Windows & Translucent Surfaces:** Frosted dark glass (`rgba(16, 13, 20, 0.58)`, `backdrop-filter: blur(18px)`), `1px` hairline border (`rgba(242, 238, 232, 0.08)`), subtle specular top edge, and damped cursor micro-tilt (`<= 2.5deg`). Used selectively so typography remains razor-sharp.
4. **Blur-to-Sharp Content Reveals:** Sections enter slightly defocused (`blur(8px)`, `opacity: 0`, `translateY(18px)`) and lock into sharp focus (`cubic-bezier(0.16, 1, 0.3, 1)`), echoing an optical lens resolving raw noise into clarity.
5. **Scroll-Driven 3D Storytelling:** One persistent WebGL canvas runs behind the entire site. One physical lavender thread travels through six connected camera stations along a `CatmullRomCurve3`—never separate disconnected 3D widgets per section.
6. **Editorial Typography Contrast:** High-contrast `Instrument Serif` display headlines (italic lavender for selected emphasis words) paired with neo-grotesque `Geist` body copy (`tabular-nums`) and `Geist Mono` uppercase micro-labels.
7. **Loader Choreography:** A thin lavender circular SVG ring counts `0 → 100`, contracts, and folds into the `TS` monogram before dissolving into the Hero—never artificially delaying ready content, and bypassed under `prefers-reduced-motion`.
8. **Whitespace & Spacing Rhythm:** 4px/8px spatial grid, `max-w-7xl` container (`px-6 sm:px-10 lg:px-14`), generous `py-28` section cadence, and max `65ch` body measure.
9. **Motion Hierarchy:** Motion feels like a calibrated mechanical instrument, not a showcase of springs or bounces. The 3D thread carries primary motion; HTML overlays remain calm and predictable.
10. **Interaction Subtlety:** Cursor parallax, hover border highlights (`rgba(201, 160, 240, 0.3)`), and interactive analytical controls (staffing slider, Ops Copilot demo, node expansion) reward exploration without compromising readability.

---

## 2. Colour System & Contrast

| Token | Value | Role |
| :--- | :--- | :--- |
| `--color-background` | `#060507` | Primary page & WebGL void |
| `--color-surface` | `#0D0B10` | Elevated dark surface |
| `--color-foreground` | `#F2EEE8` | Primary bone-white text (>17:1 contrast on `#060507`) |
| `--color-muted` | `#A39EA8` | Secondary copy (WCAG AA compliant) |
| `--color-subtle` | `#6E6974` | Tertiary metadata & indices |
| `--color-accent` | `#C9A0F0` | **Sole primary accent** (lavender thread, active states, emphasis) |
| `--color-coral` | `#FF5C5C` | **Semantic data exception only** (late orders, SLA breaches, negative variance) |
| `--color-hairline` | `rgba(242, 238, 232, 0.08)` | `1px` structural borders & dividers |

---

## 3. Typography System (`next/font`)
- **Display:** `Instrument Serif` (400 normal + 400 italic, self-hosted via `next/font/local`).
- **UI & Body:** `Geist` (`geist/font/sans`, weights 400–600, `tabular-nums` for metrics).
- **Data Labels:** `Geist Mono` (`geist/font/mono`, uppercase `0.72rem`, `0.14em` tracking).

---

## 4. Scroll Choreography & 6 Stations
1. **Hero (`0.00 – 0.14`)**: Turbulent 20k GPU particle cloud organizing into the lavender thread.
2. **Act 01 — Signal (`0.14 – 0.30`)**: 50,000-order dataset universe; `56.3%` late orders glow coral `#FF5C5C`.
3. **Act 02 — Capital (`0.30 – 0.46`)**: Interlocking 3D DuPont rings + HAL peer benchmarking skyline.
4. **Act 03 — Flow (`0.46 – 0.64`)**: Flagship OpsPilot 3D dark-store twin with branching moving agents.
5. **Act 04 — Intelligence (`0.64 – 0.80`)**: Neural lattice branching into 4 interactive AI nodes.
6. **Act 05 — Build (`0.80 – 0.92`)**: Code strands & 3D technology constellation + OneOpen experience.
7. **Finale (`0.92 – 1.00`)**: Thread loops into a ring and folds into the `TS` monogram.

---

## 5. What We Deliberately Avoid
- Stacking multiple competing 3D primitives at the origin or using oversized additive blobs that blow out into white distortion.
- Generic space-themed starfields, gaming neon gradients, or unrelated per-section WebGL canvases.
- Arbitrary skill percentage bars, fabricated metrics, invented bull/bear arguments, or unverified live URLs.
- Locking essential resume information exclusively inside WebGL without an accessible HTML equivalent.
- Any personal PII (date of birth, phone number, home address) anywhere in code, metadata, or public assets.
