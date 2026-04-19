# design/

Public-facing design reference for Symon. This directory contains all the source files behind https://symonsays.run.

## Where to start

Open `landing.html` in a browser. That is the marketing homepage. Everything else (`download.html`, `changelog.html`, `pricing.html`, etc.) links off from there.

## File map

| File | What it is |
|------|-----------|
| `landing.html` | Marketing homepage (served at `/` on symonsays.run) |
| `download.html` | Download surface — hosts the release button and version metadata |
| `changelog.html` | Public changelog feed |
| `pricing.html` | Pricing page |
| `privacy.html` | Privacy policy |
| `terms.html` | Terms of service |
| `eula.html` | End-user license agreement |
| `src/LandingHeroOrb.svelte` | Animated orb component used in the landing hero section |
| `src/landing.ts` | Entry point that mounts the landing page Svelte components |
| `src/lib/orbThemes.ts` | Color theme definitions for the orb (sky, lavender, blush, amber palettes) |
| `src/lib/pillSurfaces.ts` | Surface/glass style tokens for the pill UI shown in screenshots and demos |
| `src/lib/styles/tokens.css` | Design tokens — all CSS custom properties (colors, radii, spacing, glassmorphism variables) |
| `public/release.json` | Static release metadata (version, download URL) served at `/release.json` |

## Design tokens

All color and spacing decisions flow from `src/lib/styles/tokens.css`. The key palette variables are `--sky`, `--lavender`, `--blush`, and `--amber` (the four-color pastel system). Background is `--paper` (#f6f4f0). Text is `--ink` (#141414). Glassmorphism surfaces use `rgba(255,255,255,0.56)` with 1px `--hairline` borders and `backdrop-filter: blur`.

## What is NOT here

No Rust backend code, no `src-tauri/`, no Tauri commands, no SQLite schema, no STT or TTS pipeline code. Those live in the private source repository. This directory is safe to share with external contributors.
