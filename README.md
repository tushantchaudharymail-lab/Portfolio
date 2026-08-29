# Tushant Chaudhary — Portfolio

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white&style=flat-square)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white&style=flat-square)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)

Dark editorial-style personal portfolio. Built with React + Vite. No UI component library; every section is hand-coded. Framer Motion is used only for animation physics (tilt, parallax, spring transitions).


---

## Stack

| Layer | Tech |
|---|---|
| Framework | React 18 |
| Build tool | Vite 5 |
| Fonts | Manrope (variable 200-800); JetBrains Mono for code only |
| Animations | Intersection Observer API + Framer Motion (tilt, parallax, spring physics) |
| Dependencies | React + Framer Motion. No UI component library, no CSS files. |

---

## Deploy

### Vercel (Recommended — Free, ~60 sec)
1. Go to [vercel.com](https://vercel.com) → New Project → Import this repo
2. Vite is auto-detected — click Deploy
3. Get a `*.vercel.app` URL instantly

---

## Customization

All content is in `src/App.jsx`. Edit the data arrays at the top:

| Array | What it controls |
|---|---|
| `EXP` | Work experience timeline |
| `PROJ` | Product case studies |
| `AI_P` | Building with AI projects |
| `PM_ARTIFACTS` | PM docs shown in the doc viewer, keyed by project title |
| `TOOLKIT` | Skills grid |

Contact info — search `tushant4902@gmail.com` in `App.jsx`.

---

## Project Structure

```
Portfolio/
├── index.html          # Entry point, meta tags, fonts
├── vite.config.js      # Vite config
├── package.json
├── src/
│   ├── App.jsx              # All sections, data arrays, theme objects
│   ├── HeroObjects.jsx      # Floating PM-artefact cluster in the hero
│   ├── PipelineDiagram.jsx  # AI Career Agent architecture diagram
│   ├── assets/              # Portrait and project screenshots (WebP)
│   ├── docs/                # PM artefacts, imported via Vite ?raw
│   └── main.jsx             # React root mount
└── CLAUDE.md                # Project guidance + knowledge-base pointer
```

---

## License

MIT — use freely, attribution appreciated.
