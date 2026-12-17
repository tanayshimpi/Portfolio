# NEXUS — Intelligence in Motion

Personal 3D command-centre portfolio for **Tanay Nitin Shimpi** (PGDM Research & Business Analytics, WeSchool 2026–28).

## Architecture
- **Persistent 3D Neural Core** (`src/components/canvas/NexusCoreScene.tsx`): Single lazy-loaded R3F canvas (`dpr <= 2`, mobile particle scaling, automatic static fallback for `prefers-reduced-motion` or non-WebGL browsers) synced with the active NEXUS engine via Zustand.
- **8 Sections** (`src/sections/`):
  1. `HeroSection` — The Intelligence Core
  2. `DnaSection` — Interactive 5-Engine Professional DNA
  3. `ProjectUniverseSection` — Flagship OpsPilot Digital Twin simulation + interactive explorer for all 7 projects
  4. `JourneySection` — Experience & Education evolution timeline
  5. `AchievementsSection` — Hackathons & Design Patent (`202421030713A`)
  6. `TechDnaSection` — Interactive 7-cluster Technology Constellation
  7. `BeyondSection` — Interactive Orbital Interest Compass
  8. `ContactSection` — Direct email, copy-to-clipboard, and social links
- **Single Source of Truth**: All copy and verified metrics live in `src/content/resume.ts`.

## Local Development
```bash
npm install --legacy-peer-deps
npm run dev
```
Open [http://localhost:3001](http://localhost:3001).

## Before Deploying to Vercel
1. Open `src/content/resume.ts` and replace `"TODO"` in `profile.links` (`linkedin`, `github`, `resumePdf`) and any verified `projects[*].repoUrl` / `liveUrl`.
2. Optionally set `NEXT_PUBLIC_SITE_URL` in your Vercel project environment variables (used for OpenGraph, `robots.txt`, and `sitemap.xml`).
3. Deploy via Vercel CLI (`npx vercel --prod`) or connect the Git repository in the Vercel dashboard.

## Verification
```bash
npm run typecheck
npm run build
```
