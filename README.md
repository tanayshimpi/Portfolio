# NEXUS — Intelligence in Motion

Personal 3D command-centre portfolio for **Tanay Nitin Shimpi** (PGDM Research & Business Analytics, WeSchool 2026–28).

## Architecture
- **Persistent 3D Neural Core** (`src/components/canvas/NexusCoreScene.tsx`): Single lazy-loaded R3F canvas (`dpr <= 2`, mobile particle scaling, engine-switch pulse feedback, automatic static fallback for `prefers-reduced-motion` or non-WebGL browsers) synced with the active NEXUS engine via Zustand.
- **Interactive Command Polish**:
  - `CommandPalette` (`⌘K` / `Ctrl+K`) for keyboard navigation across all sections, 5 NEXUS engines, 7 projects, and quick actions.
  - `TelemetryHud` bottom-right desktop pill with active engine indicator, scroll depth %, and one-click **FX On / Low FX** reduced-motion toggle.
  - Printable PII-free executive resume at `/resume` (`@media print` -> Save as PDF).
- **8 Sections** (`src/sections/`):
  1. `HeroSection` — The Intelligence Core
  2. `DnaSection` — Interactive 5-Engine Professional DNA
  3. `ProjectUniverseSection` — Flagship OpsPilot Digital Twin simulation + interactive explorer for all 7 projects
  4. `JourneySection` — Experience & Education evolution timeline
  5. `AchievementsSection` — Hackathons & Design Patent (`202421030713A`)
  6. `TechDnaSection` — Interactive 7-cluster Technology Constellation
  7. `BeyondSection` — Interactive Orbital Interest Compass
  8. `ContactSection` — Direct email, copy-to-clipboard, GitHub, and printable resume link
- **Single Source of Truth**: All copy and verified metrics live in `src/content/resume.ts`.

## Local Development
```bash
npm install --legacy-peer-deps
npm run dev
```
Open [http://localhost:3001](http://localhost:3001).

## Deploy to GitHub & Vercel
1. (Optional) Add your LinkedIn URL or individual project repo URLs in `src/content/resume.ts` (any `"TODO"` links stay cleanly hidden in production).
2. Create a new empty repository on GitHub, then push from this folder:
   ```bash
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```
3. Import the repository in the Vercel dashboard:
   - Framework Preset: **Next.js** (auto-detected)
   - Environment Variable: set `NEXT_PUBLIC_SITE_URL` to your deployed Vercel URL (see `.env.example`)
   - Click **Deploy**.

## Verification
```bash
npm run typecheck
npm run build
```
