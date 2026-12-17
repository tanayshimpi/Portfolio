# CLAUDE.md — SIGNAL TO DECISION (Tanay Nitin Shimpi)

## 1. Identity & Positioning
Editorial, scroll-driven 3D portfolio for **Tanay Nitin Shimpi** — PGDM Research & Business Analytics (WeSchool, 2026–2028) & B.E. Artificial Intelligence & Data Science (K.K. Wagh, 2024). Prior experience: Frontend Developer (May 2024 – May 2026) and Project Intern (March 2023 – April 2024) at OneOpen Educare Federation.

- **Concept:** `SIGNAL TO DECISION` — *"From raw data to meaningful impact."*
- **Core Philosophy:** *"I think like an analyst and ship like an engineer."*
- **Positioning:** Finance & Analytics | Operations | Artificial Intelligence | Technology.

## 2. Visual System (Strict Discipline)
- **Background:** `#060507` (surface `#0D0B10`)
- **Primary Text:** `#F2EEE8` (muted `#A39EA8`, subtle `#6E6974`)
- **Sole Primary Accent:** Lavender `#C9A0F0` (the luminous thread)
- **Semantic Exception:** Coral `#FF5C5C` ONLY for bad, late, or problematic data. Zero other decorative accents.
- **Typography (`next/font`):** `Instrument Serif` (normal + italic for emphasis words), `Geist` (`geist/font/sans`), `Geist Mono` (`geist/font/mono`).

## 3. Architecture
```text
docs/design-principles.md
public/{images,models,icons,resume}
src/
  app/{layout.tsx,page.tsx,globals.css,fonts.ts,styleguide/page.tsx}
  components/
    ui/          # GlassWindow, SectionHeader, BlurReveal, StatCounter, MonoLabel, Button, Tag, HairlineDivider
    navigation/  # TopNav, Loader
    layout/      # SmoothScrollProvider
    canvas/      # ThreadCanvas, ThreadGeometry, SceneRegistry, scenes/{Signal,Capital,Flow,Intelligence,Build}Scene
  sections/      # Hero, Signal, Capital, Flow, Intelligence, Build, Journey, Achievements, Contact
  content/resume.ts
  lib/{animation.ts,motion.ts,constants.ts,utils.ts}
  store/scroll-store.ts
```

## 4. Strict Data, Privacy & Integrity Rules
1. **Single Source of Truth:** ALL resume facts live in `src/content/resume.ts` (`profile`, `education`, `experience`, `internship`, `skills`, `projects`, `achievements`, `contact`). Never hardcode copy or numbers in components.
2. **Zero Fabrication:** Never invent metrics, employers, dates, URLs, or bull/bear arguments. Preserve both `"40+ ratios computed"` and `"39 of 59 matched Bloomberg within rounding"` with an explicit `TODO` to validate the full reconciliation table. Mark simulated results explicitly as simulated. Represent `202421030713A` as a published **Design Patent Application** (not awarded).
3. **PII Prohibition:** NEVER include date of birth, phone number, or home address anywhere.

## 5. Performance & Accessibility
- **One persistent lazy-loaded WebGL canvas** (`ThreadCanvas.tsx`, `ssr: false`, `dpr <= 2`, GPU points/instancing, adaptive mobile counts, static gradient thread under `prefers-reduced-motion` or missing WebGL).
- **Accessibility:** Semantic HTML, keyboard nav, visible `#C9A0F0` focus rings, WCAG AA contrast, full HTML fallbacks for interactive 3D scenes.

## 6. Phased Workflow (Plan Mode Required Before Each Phase)
- Phase 0: Design Research & Foundation (current)
- Phase 1: Design System, Layout Shell, Loader & `/styleguide`
- Phase 2: The Thread Engine (`ThreadCanvas`, `ThreadGeometry`, `SceneRegistry`, 6 stations, Dev HUD)
- Phase 3: Hero (20k GPU particle cloud + OpsPilot mini panel)
- Phase 4: Five Acts (4A Signal → 4B Capital → 4C Flow → 4D Intelligence → 4E Build)
- Phase 5: Journey & Finale (chronological milestones, Achievements, ring-to-`TS` fold, Contact)
- Phase 6: Audit & Deployment (Lighthouse, bundle, a11y, SEO, Vercel docs)
- **Commit after every phase.**
