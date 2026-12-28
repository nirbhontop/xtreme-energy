# Xtreme Energy Nepal — Unofficial Concept Website

A single-page marketing site concept for Xtreme Energy Drink in Nepal, built as a front-end portfolio project.

> **Not the official website.** This project is unofficial and fan-made. It is not affiliated with, sponsored by, or endorsed by Agro Thai Foods Pvt. Ltd. (ATF) or Xtreme Energy Drink. Brand names, can artwork and logos belong to their respective owners. For official product information, visit [xtreme-energy-drink.com](https://www.xtreme-energy-drink.com/).

Built by **Nirbhaya Shiwakoti**
- Live: [xtreme-energy.vercel.app](https://xtreme-energy.vercel.app/) (deployed on Vercel)
- GitHub: [github.com/nirbhontop](https://github.com/nirbhontop)
- Email: [nirbhayashiwakoti19@gmail.com](mailto:nirbhayashiwakoti19@gmail.com)

---

## Overview

The site presents Xtreme Energy Drink's six flavors, core ingredients, the Nepal manufacturing story, serving moments and one verified retail stockist. It is a single-page React app with no backend, no analytics, no checkout and no user accounts.

The visual direction is "royal-blue night, molten orange": dark navy sections, molten orange accents, oversized condensed display type, official can art and animated scroll interactions.

## Features

- **Hero** — oversized headline, Classic can on a lit plinth, floating bubbles, orange/ice vector props, two flanking cans that drop in on load, and pointer-driven parallax on desktop.
- **Manifesto** — three proof points (1,000 mg taurine, 105 mg caffeine, 330 ml can).
- **Lineup band** — full-bleed molten-orange section with giant "Six flavors. One can." type, all six cans tumbling in, sideways scroll-driven drift and floating bubbles.
- **Flavor reel** — a 6-step scroll-pinned section. Scrolling advances through the six flavors; the can moves along a wave path with tilt, 3D yaw and banking, swaps artwork and copy, and the stage palette cross-fades per flavor. Includes a light sweep, ghost word entrance, animated background blob, flavor tabs (click + keyboard), and previous/next buttons.
- **Formula table** — Classic formula values and a caffeine advisory.
- **Nepal story** — manufacturing story with oversized "NEPAL" type and facts.
- **Charge section** — native interactive Hairline "cradle" figure with pointer/keyboard selection, slider, readout and a guided tour.
- **Moments** — Work, Study, Long drives and Trail use cases.
- **Where to buy** — one verified live stockist (Vhandar) with an external link. No prices, checkout or store locator.
- **Footer** — navigation, manufacturer info, caffeine advisory, unofficial-site notice, and developer GitHub/email links.

## Tech Stack

| Layer | Tool |
| --- | --- |
| Framework | React 19 + TypeScript 6 |
| Build | Vite 8 |
| UI system | Astryx (`@astryxdesign/core` 0.7.36, neutral theme extended as `xtreme`), StyleX |
| Styling | Custom CSS in `src/styles/` (tokens, base, site) |
| Fonts | Self-hosted via `@fontsource`: Barlow Condensed 800 (display), Instrument Sans Variable (body), JetBrains Mono Variable (numbers/labels) |
| Figures | Native Hairline figure bundled in `src/hairline/` |

No remote font, image or script CDNs are loaded at runtime.

## Getting Started

Requirements: Node.js 20+ and npm.

```bash
git clone https://github.com/nirbhontop/xtreme-energy.git
cd xtreme-energy
npm install
npm run dev      # local development server
npm run build    # type-check and production build to dist/
npm run preview  # serve dist/ at http://127.0.0.1:4173/
```

Scripts are defined in `package.json`:

- `dev` — `vite`
- `build` — `tsc -b && vite build`
- `preview` — `vite preview --host 127.0.0.1 --port 4173`

## Deployment

The site is hosted on **Vercel** at <https://xtreme-energy.vercel.app/>.

- Vercel auto-detects the Vite setup; no `vercel.json` is required.
- Build command: `npm run build`
- Output directory: `dist`
- Deployed from this machine with the Vercel CLI:

```bash
npm install -g vercel
vercel login
vercel deploy --prod
```

The repository's `master` branch is the source of truth. Pushing to GitHub does not automatically redeploy unless the repository is connected to a Vercel project in the dashboard or the CLI deploy command is run again. Local Vercel project metadata (`.vercel/`) and build output (`dist/`) are ignored by Git.

## Project Structure

```text
xtreme-energy/
├─ public/
│  ├─ cans/                 WebP can art, manufacturer logo, favicon
│  └─ images/               Vector orange-slice and ice-cube props
├─ source-assets/
│  └─ cans-original/        Original PNG artwork downloaded from the official site
├─ src/
│  ├─ components/           Page sections + SiteIcons.tsx
│  ├─ data/flavors.ts       Flavor and moments content
│  ├─ hairline/             Hairline figure kernel and styling
│  ├─ styles/
│  │  ├─ tokens.css         Colors, spacing, type, motion tokens + flavor palettes
│  │  ├─ base.css           Reset, base typography, reduced-motion rules
│  │  └─ site.css           Section and component styles
│  ├─ themes/xtreme/        Generated Astryx theme files
│  ├─ App.tsx               Section composition
│  └─ main.tsx              Entry point
└─ index.html
```

## Content and Sources

- **Product facts:** Classic formula — 330 ml can, 1,000 mg taurine, 105 mg caffeine, B vitamins, served chilled at 4 °C. These follow the project brief; the public official site displayed conflicting 250 ml / 165 mg figures at the time of research.
- **Flavors:** Xtreme Classic (original), Shrek Attack (muscat grape), Rasp and Furious (raspberry), Green Maniac (green apple), Tropical Orange (grapefruit and pineapple), Xtremely Light (lighter alternative).
- **Can artwork:** Official can images downloaded from the official Xtreme site, preserved as originals in `source-assets/cans-original/` and served as optimized WebP files from `public/cans/`. Nothing is hotlinked at runtime.
- **Stockist:** Vhandar's live product listing for Xtreme Classic 330 ml is the only retailer linked. No price is displayed on the site.
- **Nepal manufacturing:** Agro Thai Foods Pvt. Ltd. (ATF), Kathmandu, Nepal.

## Accessibility and Motion

- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), skip link, accessible names on controls and alt text on content images.
- Flavor tabs use `tablist`/`tab` roles with ArrowLeft, ArrowRight, Home and End support, plus visible focus styles.
- Previous/next buttons disable at the ends.
- `prefers-reduced-motion: reduce` disables ambient animations, scroll reveals and can travel; the flavor reel snaps the can to the active stop.
- The flavor tabs scroll horizontally on narrow screens with a visible fade and the active tab kept in view.
- Text color combinations were checked against the dark and light stage palettes.

## Checks Performed

- `npm run build` — passes. One Vite warning remains for a JavaScript chunk larger than 500 kB.
- `astryx doctor --built dist` — 25 pass, 2 warnings, 0 failures.
- Browser checks in Chrome via Playwright at 320, 360, 390, 768, 1024, 1280, 1440, 1920 px and short landscape (844×390): no console errors, no horizontal overflow, all six reel stops activate, keyboard and button navigation work, reduced-motion path verified.
- Hallmark `sloplint` — remaining findings at last run: 4 fails / 1 reflex.
  - `2a` ×2: hero blue/orange field gradient is flagged as a "purple-to-blue" gradient; the palette is intentional.
  - `6a`: flags the hero `min-height: calc(100svh - clamp(...))` even though it already uses `svh`.
  - `34`: the static check does not see `overflow-x: clip` on `html`/`body` in the minified bundle; the rule exists in `src/styles/base.css` and Chrome reports no overflow.
  - `59` reflex: smallest gap between two section blocks measured at 29 px.
- Taste `look.mjs` — visual pass at 1440, 390, 1024, 768 and 320 px. Remaining review notes: three-line hero headline, a small kicker above a heading, and decorative flavor numbers. These were kept as deliberate editorial choices.
- Production check — `https://xtreme-energy.vercel.app/` returned HTTP 200 in Chrome with no console errors; scroll reel activated correctly and footer GitHub/email links resolved.

## Known Limitations

- This is an unofficial concept and not the official Xtreme website.
- No official brand assets beyond the downloaded can art/logos were supplied; the hero's orange slice and ice cubes are original vector props.
- An image-generation tool was unavailable while building, so all hero visuals are official can art plus CSS and vector props.
- 21st MCP was unavailable in the build environment and was not used.
- Product details come from the brief and may differ from current official packaging or formulations.
- Only one stockist was verified live; no store locator, pricing or e-commerce functionality exists.
- Scroll-driven reveal and lineup animations depend on modern CSS scroll-driven animation support (`animation-timeline: view()`). Browsers without it simply show the content without those reveals.
- The production build is deployed to Vercel; `npm run preview` remains available for local verification.
- Can artwork and brand names remain the property of their respective owners.
