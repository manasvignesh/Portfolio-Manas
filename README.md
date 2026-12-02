# AFTER HOURS — Personal Portfolio of Y. Manas Vignesh Varma

Independent portfolio website for **Y. Manas Vignesh Varma** built with React, TypeScript, Vite, React Router, and GSAP (`ScrollTrigger`).

## Architecture

- **Design System**: Semantic CSS token architecture (`src/styles/tokens.css`, `src/styles/global.css`) built around `#101116` midnight charcoal, `#152D46` deep blue, `#FF171D` signal red, `#D58B43` warm tungsten, and `#E0DDD7` warm ivory.
- **Typography**: `Anton` condensed display headings, `Plus Jakarta Sans` UI/body copy, `JetBrains Mono` metadata & live IST clock, and `Caveat` handwritten hero/pinboard notes.
- **Centralized Content**: All project case studies, workspace hotspots, experiments, research notes, and verified contact/repository URLs live in `src/data/portfolio.ts`.
- **Interactive Modules**:
  - **Screen 01 — Cinematic Hero**: Masked GSAP entrance reveal with isolated real portrait studio lighting and scroll-driven transition into the workspace.
  - **Screen 03 — Projects Hub Workspace**: Multi-layered desk environment with animated window rain (`RainCanvas`), `Building Now` pinboard note, optional muted-by-default ambient rain synthesis, interactive object hotspots, and accessible quick-navigation bar.
  - **Screen 04 — Breakpoint**: Dual angled device showcase loaded with authentic Google Play screenshots and interactive screen switching.
  - **Screen 05 — Pen Fight (The Aura Wars)**: Toggleable Classroom Scene, real gameplay capture video, unlockable pen roster, and an embedded HTML5 canvas physics pen-flick sandbox (`PenFlickDemo`).
  - **Screen 06 — More Work Exhibition**: Perspective-angled horizontal exhibition gallery with keyboard, scroll-arrow, touch, and wheel navigation linking to dedicated `/work/:slug` case studies.
  - **Subpages**: `/work`, `/work/:slug`, `/experiments`, `/research`, `/about`.

## Local Development & Build

```bash
npm install
npm run dev       # Development server on http://127.0.0.1:5173
npm run typecheck # Strict TypeScript check
npm run lint      # ESLint validation
npm run build     # Production build into ./dist
npm run preview   # Preview production bundle locally
```

## Deployment

Build outputs a static single-page application in `dist/` compatible with Vercel, Cloudflare Pages, or Netlify. Ensure SPA fallback rewrites (`/* -> /index.html`) are enabled on your static host so direct deep links like `/work/breakpoint` resolve cleanly.

See [ASSET_MANIFEST.md](./ASSET_MANIFEST.md) for full provenance and licensing notes.
