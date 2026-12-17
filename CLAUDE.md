# CLAUDE.md — NEXUS: Intelligence in Motion (Tanay Nitin Shimpi)

## 1. Mission & Identity
Interactive 3D command-centre portfolio for **Tanay Nitin Shimpi**, PGDM Research & Business Analytics (Welingkar Institute of Management Development and Research / WeSchool, 2026–28). Prior experience: 24 months as Frontend Developer + 13 months as Project Intern at OneOpen Educare Federation (React.js, AWS, NGINX, Tutor Open edX).

- **Brand:** `NEXUS` — *Intelligence in Motion.*
- **Philosophy:** *"I build intelligent systems that turn data into decisions and operations into outcomes."*
- **Five Interconnected Engines:** AI (Intelligence Engine) · Operations (Execution Engine) · Analytics (Insight Engine) · Finance (Decision Engine) · Engineering (Infrastructure Engine).

## 2. Tech Stack
- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript (`strict: true`)
- **Styling:** Tailwind CSS v4 (`@theme inline` in `src/app/globals.css`)
- **Typography:** Self-hosted `next/font/local` (Instrument Serif normal + italic) + `geist/font` (`GeistSans`, `GeistMono`) — zero external font requests
- **3D / WebGL:** React Three Fiber v9 + `@react-three/drei` v10 + `three` (`NexusCoreScene.tsx`, single persistent lazy-loaded canvas, `dpr={[1, 2]}`)
- **Motion & Scroll:** GSAP ScrollTrigger + Lenis smooth scroll
- **State:** Zustand (`src/store/useScrollProgress.ts` — `progress`, `stage`, `activeEngine`, `reducedMotion`)
- **Charts:** Recharts (data visualizations for Delivery Analytics)
- **Deploy Target:** Vercel

## 3. Design System
- **Background:** `#080B12` (primary), `#101522` (secondary surface)
- **Accents:** Electric Cyan `#00E5FF`, Violet `#8B5CF6`, Amber `#FFB547`, Coral `#FF5C5C` (alert/late-data only)
- **Text:** `#F5F7FA` (primary), `#929BAA` (secondary), `#647084` (subtle)

## 4. Strict Data & Privacy Rules
1. **Single Source of Truth:** All resume copy, metrics, employers, education, skills, projects, and achievements live in `src/content/resume.ts`. Never hardcode copy or metrics elsewhere.
2. **Zero Fabrication:** Every number matches `TanayMasterResume.pdf` verbatim. Never invent metrics or live deployment URLs. Missing links stay `"TODO"`.
3. **PII Prohibition:** NEVER include date of birth, phone number, or home address anywhere in the codebase, metadata, or JSON-LD.

## 5. Commands & Deployment
- `npm run dev` — local dev server (`PORT=3001`)
- `npm run typecheck` — `tsc --noEmit`
- `npm run build` — production build (`npx next build --webpack` also supported offline)
- Commit after each phase.
