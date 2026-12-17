# CLAUDE.md — Tanay Shimpi Portfolio ("Signal to Decision")

## 1. Mission & Identity
Personal portfolio for **Tanay Nitin Shimpi**, PGDM Research & Business Analytics (Welingkar Institute of Management Development and Research / WeSchool, 2026–28). Prior experience: 24 months as Frontend Developer + 13 months as Project Intern at OneOpen Educare Federation (React.js, AWS, NGINX, Tutor Open edX).

- **Career Tracks:** Finance & Analytics, Operations, AI, Technology
- **Goal:** Summer Placements 2026–27 in Analytics, Consulting, Ops-Tech, and AI Product
- **Core Positioning:** *Think like an analyst. Ship like an engineer.*

## 2. Concept — "Signal to Decision"
One luminous lavender thread (`#C9A0F0`) runs the full length of the site inside a single fixed WebGL `<Canvas>` behind the page:
- **Prologue:** Noisy tangled particles (raw data) resolving into a clean line.
- **Act I — Signal (Analytics):** Thousands of dots; late orders glow coral (`#FF5C5C`).
- **Act II — Capital (Finance):** DuPont rings and bar skyline.
- **Act III — Flow (Operations):** Agents moving through queues and dark-store nodes.
- **Act IV — Intelligence (AI):** Neural lattice.
- **Act V — Build (Technology):** Code strands and stack orbit.
- **Resolution:** Loops into a ring and folds into the `TS` monogram.

HTML sections overlay the canvas with high legibility and semantic structure.

## 3. Tech Stack
- **Framework:** Next.js (App Router) + TypeScript (`strict: true`)
- **Styling:** Tailwind CSS v4 (`@theme` tokens in `src/app/globals.css`)
- **Typography:** `next/font/google` — Instrument Serif (normal + italic), Geist, Geist Mono
- **3D / WebGL:** React Three Fiber + `@react-three/drei` + `@react-three/postprocessing` (light bloom only)
- **Motion & Scroll:** GSAP ScrollTrigger + Lenis smooth scroll
- **State:** Zustand (`src/store/useScrollProgress.ts`)
- **Charts:** Recharts (only where an interactive/data chart adds real analytical clarity)
- **Deploy Target:** Vercel

## 4. Directory Structure
```text
docs/
  design-principles.md       # Reference-extracted visual & motion rules
src/
  app/
    fonts.ts                 # next/font/google declarations
    globals.css              # Tailwind v4 @theme tokens & base styles
    layout.tsx               # Root layout, font variables, metadata, skip link
    page.tsx                 # Main page entry
  components/
    canvas/                  # Persistent WebGLCanvas, thread/act scenes, bloom
  sections/                  # Narrative HTML sections (built in later phases)
  content/
    resume.ts                # SINGLE SOURCE OF TRUTH for all resume copy & metrics
  lib/
    constants.ts             # Tokens, act scroll ranges, performance caps
    cn.ts                    # Classname merge helper
  store/
    useScrollProgress.ts     # Global Zustand scroll & act state
```

## 5. Strict Content & Privacy Rules
1. **Single Source of Truth:** ALL resume copy, dates, employers, projects, skills, and metrics live in `src/content/resume.ts` (strictly typed). Components MUST read from it—never hardcode copy or numbers inside JSX/TSX.
2. **Zero Fabrication:** Every number must match the resume verbatim. Never invent metrics, employers, dates, or projects. Any missing URL or detail MUST be marked `"TODO"`.
3. **PII Prohibition:** NEVER include Tanay's date of birth, phone number, or home address anywhere in the codebase, metadata, or comments.

## 6. Design System Rules
- **Palette:** Background `#060507`, foreground `#F2EEE8`, muted greys (`#A39EA8`, `#6E6974`), sole accent lavender `#C9A0F0`, semantic alert coral `#FF5C5C` ONLY for "bad/late" data. No other accent colors.
- **Components:** Glass windows (`backdrop-blur`, `1px` hairline border, subtle cursor tilt <= 2.5deg), hairline dividers, mono micro-labels, large Instrument Serif headlines (italic for emphasis words).
- **Motion:** Blur-to-sharp section reveals, number count-ups, Lenis smooth scroll. No gratuitous bounce or decorative motion.
- **Loader:** Lavender SVG ring counting `0–100`, folding into `"TS"` monogram.

## 7. Performance & Accessibility Rules
- **WebGL:** One persistent lazy-loaded canvas (`ssr: false`), instancing/`THREE.Points` for large counts, `dpr={[1, 2]}`, light bloom only.
- **Targets:** Lighthouse Performance >= 90 on desktop; 60fps on a mid-tier laptop. Mobile and `prefers-reduced-motion` receive a simplified static or low-particle version.
- **Accessibility:** Semantic HTML5 landmarks, keyboard navigation, visible `#C9A0F0` focus outlines, WCAG AA contrast, and 100% content readability when WebGL is disabled.

## 8. Commands & Git Workflow
- `npm run dev` — start local dev server (`PORT=3001`)
- `npm run typecheck` — `tsc --noEmit`
- `npm run build` — production Next.js build
- **Commit after each phase** with clear conventional commit messages (e.g., `chore(phase-1): scaffold design system, docs, and typed resume data`).
