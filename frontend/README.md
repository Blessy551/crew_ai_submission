# The Agent Inventory (frontend)

Minecraft-inspired scrolling showcase for the ten CrewAI agents in this repo. Phase 1: foundation, design system and landing page.

## Run

```bash
cd frontend
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the build
npm run lint
```

## Originkit meadow (required, not yet installed)

The hero background is Originkit's **Still Sunset Meadow**. Install it (needs an Originkit sign-in or `ORIGINKIT_API_KEY`):

```bash
cd frontend
bunx --bun originkit@latest add still-sunset-meadow
```

`src/components/effects/MeadowBackground.jsx` finds the component anywhere under `src/components/` named `still-sunset-meadow*` and lazy-loads it. Until it is installed, a static fallback is shown and, in dev only, a label says so. The same fallback is used when WebGL is unavailable or the scene throws.

## Structure

```
src/
├── assets/{icons,items,textures}/   item art and textures (later phases)
├── components/
│   ├── cursor/CustomCursor.jsx      pixel cursor, fine pointers only, pure CSS movement
│   ├── effects/MeadowBackground.jsx Originkit mount point + WebGL/error fallback
│   ├── effects/StaticSunsetFallback.jsx
│   ├── inventory/Hotbar.jsx         10-slot hotbar
│   ├── inventory/InventorySlot.jsx  reusable slot, takes item artwork as children
│   └── layout/Navbar.jsx
├── data/agents.js                   ten agents (route/name/builtWith from the backend README; rest TODO)
├── data/site.js                     site copy and links
├── hooks/                           reduced motion, WebGL detection, scoped GSAP context
├── lib/gsap.js                      registers GSAP + ScrollTrigger once
├── sections/Hero.jsx                landing hero with Anime.js entrance
├── sections/InventoryAnchor.jsx     CTA scroll target, built out in Phase 2
└── styles/{tokens,globals}.css      design tokens mapped into Tailwind v4 theme
```
