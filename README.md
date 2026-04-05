# Tushant Chaudhary — Portfolio

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white&style=flat-square)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white&style=flat-square)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)

Dark editorial-style personal portfolio. Built with React + Vite. Zero UI libraries — everything is hand-coded.


---

## Stack

| Layer | Tech |
|---|---|
| Framework | React 18 |
| Build tool | Vite 5 |
| Fonts | Instrument Serif · DM Sans · JetBrains Mono |
| Animations | Intersection Observer API |
| Dependencies | Only React — nothing else |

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
| `AI_P` | AI Lab projects |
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
│   ├── App.jsx         # All sections + data arrays
│   └── main.jsx        # React root mount
└── public/             # Static assets
```

---

## License

MIT — use freely, attribution appreciated.
