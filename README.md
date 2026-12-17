# SIGNAL TO DECISION — Tanay Nitin Shimpi

Editorial, scroll-driven 3D personal portfolio built around a single continuous luminous lavender thread inside one persistent WebGL canvas.

> *"From raw data to meaningful impact."*  
> *"I think like an analyst and ship like an engineer."*

## Architecture
- **Framework**: Next.js 16 (App Router) + React 19 + TypeScript (strict)
- **Styling**: Tailwind CSS v4 with custom design tokens (`#060507`, `#0D0B10`, `#F2EEE8`, `#C9A0F0`, coral `#FF5C5C` strictly for bad/late data)
- **Typography**: Self-hosted `Instrument Serif` (normal + italic) + `Geist` + `Geist Mono`
- **3D & Motion**: Three.js, React Three Fiber v9, Drei v10, Postprocessing, GSAP + ScrollTrigger, Lenis, Zustand
- **Single Source of Truth**: `src/content/resume.ts`
- **Design System & Reference Analysis**: `docs/design-principles.md`

## Local Development
```bash
npm run dev
```
Opens on `http://localhost:3001`.

## Verification Commands
```bash
npm run typecheck
NEXT_TELEMETRY_DISABLED=1 npx next build --webpack
```
