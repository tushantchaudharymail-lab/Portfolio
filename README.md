# Tushant Chaudhary — Portfolio

Dark editorial-style portfolio built with React + Vite.

## Quick Start

```bash
npm install
npm run dev
```

Opens at [http://localhost:5173](http://localhost:5173)

## Build & Deploy

```bash
npm run build
```

Output goes to `dist/` folder.

### Deploy to Vercel (Recommended — Free)
1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import repo
3. It auto-detects Vite — just click Deploy
4. Get a free `*.vercel.app` URL instantly

### Deploy to Netlify (Also Free)
1. Push to GitHub
2. Go to [netlify.com](https://netlify.com) → New Site from Git
3. Build command: `npm run build` | Publish directory: `dist`

### Deploy to GitHub Pages
1. Run `npm run build`
2. Push the `dist/` folder to a `gh-pages` branch
3. Enable Pages in repo Settings → Pages → Source: `gh-pages`

## Customization

All content lives in `src/App.jsx` — edit the data arrays at the top:
- `EXP` — work experience
- `PROJ` — project case studies
- `AI_P` — AI Lab projects
- `TOOLKIT` — skills grid
- Contact info — search for `tushant4902@gmail.com`

## Tech Stack
- React 18 + Vite 5
- Instrument Serif + DM Sans + JetBrains Mono (Google Fonts)
- Scroll-reveal animations (Intersection Observer)
- Zero dependencies beyond React
