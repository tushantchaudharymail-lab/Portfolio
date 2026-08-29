import { useRef, useEffect } from 'react'

/**
 * The hero's story, told in objects: the artefacts a PM actually produces.
 * No character — each card is a miniature of real work (roadmap, kanban,
 * metrics, an experiment readout, a spec), drifting at its own rate.
 *
 * These are geometric UI shapes rather than illustration, which is why they
 * hold up at this size: no anatomy to get wrong, and they read instantly as
 * "product work" even at a glance.
 *
 * Motion is layered so nothing beats in lockstep:
 *   - each card floats on its own duration/delay
 *   - depth drives parallax on scroll (far cards move less)
 *   - the whole cluster drifts up and fades as the hero leaves
 */

const C = {
  card: '#EEF2E9',
  line: '#CED4C3',
  ink: '#20221F',
  dim: '#6F7067',
  accent: '#256BFF',
  green: '#3F7D4F',
  amber: '#C99A3F',
  red: '#B4553F',
  purple: '#6E5AA8',
}

/* ── individual artefacts ─────────────────────────────────────────── */

function Roadmap() {
  const bars = [
    { x: 6, w: 34, c: C.accent }, { x: 22, w: 30, c: C.red },
    { x: 34, w: 38, c: C.green }, { x: 48, w: 26, c: C.amber },
    { x: 58, w: 32, c: C.purple },
  ]
  return (
    <svg viewBox="0 0 120 76" style={{ width: '100%', height: '100%' }}>
      <rect x="0" y="0" width="120" height="76" rx="5" fill={C.card} />
      <rect x="8" y="8" width="40" height="3.5" rx="1.75" fill={C.ink} opacity=".8" />
      <rect x="8" y="16" width="22" height="2.5" rx="1.25" fill={C.line} />
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1={8 + i * 26} y1="24" x2={8 + i * 26} y2="70" stroke={C.line} strokeWidth=".6" />
      ))}
      {bars.map((b, i) => (
        <rect key={i} x={b.x + 6} y={28 + i * 8} width={b.w} height="5" rx="2.5" fill={b.c} />
      ))}
    </svg>
  )
}

function Kanban() {
  const cols = [
    { c: C.dim, n: 3 }, { c: C.accent, n: 2 }, { c: C.green, n: 2 },
  ]
  return (
    <svg viewBox="0 0 104 78" style={{ width: '100%', height: '100%' }}>
      <rect x="0" y="0" width="104" height="78" rx="5" fill={C.card} />
      {cols.map((col, i) => (
        <g key={i} transform={`translate(${8 + i * 30}, 10)`}>
          <rect x="0" y="0" width="24" height="3" rx="1.5" fill={col.c} />
          {Array.from({ length: col.n }).map((_, j) => (
            <g key={j} transform={`translate(0, ${8 + j * 17})`}>
              <rect x="0" y="0" width="24" height="14" rx="2.5" fill="#DFE3D7" stroke={C.line} strokeWidth=".6" />
              <rect x="3" y="3.5" width="14" height="2" rx="1" fill={C.line} />
              <rect x="3" y="8" width="9" height="2" rx="1" fill={col.c} opacity=".75" />
            </g>
          ))}
        </g>
      ))}
    </svg>
  )
}

function Metrics() {
  return (
    <svg viewBox="0 0 100 72" style={{ width: '100%', height: '100%' }}>
      <rect x="0" y="0" width="100" height="72" rx="5" fill={C.card} />
      <rect x="8" y="9" width="26" height="3" rx="1.5" fill={C.line} />
      <text x="8" y="26" fontSize="13" fontWeight="600" fill={C.ink} fontFamily="Manrope, sans-serif">+40%</text>
      <polyline points="8,60 24,52 38,55 54,40 70,44 92,24"
        fill="none" stroke={C.accent} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="92" cy="24" r="3.4" fill={C.accent} />
      <line x1="8" y1="64" x2="92" y2="64" stroke={C.line} strokeWidth=".8" />
    </svg>
  )
}

function Experiment() {
  return (
    <svg viewBox="0 0 96 66" style={{ width: '100%', height: '100%' }}>
      <rect x="0" y="0" width="96" height="66" rx="5" fill={C.card} />
      <rect x="8" y="8" width="30" height="3" rx="1.5" fill={C.ink} opacity=".75" />
      <text x="8" y="30" fontSize="7" fill={C.dim} fontFamily="JetBrains Mono, monospace">A</text>
      <rect x="18" y="24" width="30" height="7" rx="3.5" fill={C.line} />
      <text x="8" y="46" fontSize="7" fill={C.dim} fontFamily="JetBrains Mono, monospace">B</text>
      <rect x="18" y="40" width="54" height="7" rx="3.5" fill={C.green} />
      <text x="76" y="46" fontSize="7" fill={C.green} fontFamily="JetBrains Mono, monospace">win</text>
      <line x1="8" y1="56" x2="88" y2="56" stroke={C.line} strokeWidth=".7" strokeDasharray="2 2" />
    </svg>
  )
}

function Spec() {
  return (
    <svg viewBox="0 0 86 74" style={{ width: '100%', height: '100%' }}>
      <rect x="0" y="0" width="86" height="74" rx="5" fill={C.card} />
      <rect x="9" y="9" width="34" height="3" rx="1.5" fill={C.ink} opacity=".75" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(9, ${20 + i * 13})`}>
          <rect x="0" y="0" width="8" height="8" rx="2" fill={i < 3 ? C.accent : 'none'} stroke={i < 3 ? 'none' : C.line} strokeWidth="1" />
          {i < 3 && <path d="M2 4 L3.4 5.6 L6 2.4" stroke="#fff" strokeWidth="1.3" fill="none" strokeLinecap="round" strokeLinejoin="round" />}
          <rect x="13" y="2.5" width={i === 3 ? 34 : 52} height="3" rx="1.5" fill={C.line} />
        </g>
      ))}
    </svg>
  )
}

function Query() {
  return (
    <svg viewBox="0 0 108 56" style={{ width: '100%', height: '100%' }}>
      <rect x="0" y="0" width="108" height="56" rx="5" fill="#20221F" />
      <circle cx="10" cy="10" r="2.2" fill="#B4553F" />
      <circle cx="18" cy="10" r="2.2" fill="#C99A3F" />
      <circle cx="26" cy="10" r="2.2" fill="#3F7D4F" />
      <text x="9" y="28" fontSize="7.5" fill="#7FBF8A" fontFamily="JetBrains Mono, monospace">SELECT</text>
      <text x="42" y="28" fontSize="7.5" fill="#F4F0E6" fontFamily="JetBrains Mono, monospace">cohort,</text>
      <text x="9" y="40" fontSize="7.5" fill="#7FBF8A" fontFamily="JetBrains Mono, monospace">FROM</text>
      <text x="34" y="40" fontSize="7.5" fill="#F4F0E6" fontFamily="JetBrains Mono, monospace">retention</text>
      <rect x="9" y="46" width="30" height="2" rx="1" fill="#256BFF" opacity=".7" />
    </svg>
  )
}

/* ── layout ───────────────────────────────────────────────────────────
 * x/y are percentages of the cluster box; w is a fraction of its width.
 * depth 0 = far (small parallax, dimmer), 1 = near.
 */
const ITEMS = [
  // Positions solved so that every pair keeps a >=40px gap even at full drift
  // amplitude — the cards must not collide mid-animation, not just at rest.
  // fx/fy/fr are drift and wobble frequencies, ax/ay amplitudes in px, wob the
  // rotation wobble in degrees, ph a phase offset so nothing ever syncs up.
  { Cmp: Query,      x: 0, y: 2.0, w: 0.207, rot: -7, depth: 0.65,
    fx: 0.19, fy: 0.26, fr: 0.15, ax: 9, ay: 9, wob: 2.6, ph: 0.0 },
  { Cmp: Roadmap,    x: 42, y: 0.0, w: 0.244, rot: -4, depth: 1.0,
    fx: 0.24, fy: 0.17, fr: 0.11, ax: 10, ay: 10, wob: 2.0, ph: 1.7 },
  { Cmp: Kanban,     x: 2, y: 33.3, w: 0.215, rot: 5,  depth: 0.8,
    fx: 0.15, fy: 0.22, fr: 0.18, ax: 9, ay: 9, wob: 3.0, ph: 3.1 },
  { Cmp: Spec,       x: 70, y: 37.2, w: 0.126, rot: 8,  depth: 0.55,
    fx: 0.29, fy: 0.13, fr: 0.21, ax: 10, ay: 10, wob: 3.8, ph: 4.6 },
  { Cmp: Metrics,    x: 40, y: 66.6, w: 0.2, rot: 6,  depth: 0.9,
    fx: 0.13, fy: 0.28, fr: 0.16, ax: 10, ay: 10, wob: 2.4, ph: 2.3 },
  { Cmp: Experiment, x: 0, y: 72.5, w: 0.192, rot: -6, depth: 0.7,
    fx: 0.21, fy: 0.15, fr: 0.13, ax: 8, ay: 8, wob: 3.2, ph: 5.5 },
]

export default function HeroObjects({ progressRef }) {
  const rootRef = useRef(null)
  const itemRefs = useRef([])
  const inner = useRef([])
  const mouse = useRef({ x: 0, y: 0, tx: 0, ty: 0 })

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const fine = window.matchMedia('(pointer: fine)').matches

    const onMove = (e) => {
      mouse.current.tx = e.clientX / window.innerWidth - 0.5
      mouse.current.ty = e.clientY / window.innerHeight - 0.5
    }
    if (fine && !reduced) window.addEventListener('mousemove', onMove, { passive: true })

    let raf = 0
    const start = performance.now()
    const tick = (now) => {
      raf = requestAnimationFrame(tick)
      const root = rootRef.current
      if (!root) return

      const p = progressRef.current.p
      root.style.opacity = String(Math.max(0, 1 - p * 1.6))
      // Once the hero has scrolled away there is nothing to animate.
      if (p >= 1) return

      const t = (now - start) / 1000
      // Ease the cursor so the cluster glides rather than snapping to the pointer.
      const m = mouse.current
      m.x += (m.tx - m.x) * 0.045
      m.y += (m.ty - m.y) * 0.045

      for (let i = 0; i < ITEMS.length; i++) {
        const el = itemRefs.current[i]
        const it = ITEMS[i]
        if (!el) continue

        // Two different frequencies on x and y trace an open ellipse, so the
        // card never retraces the same path — that is what stops it reading
        // as a loop.
        const dx = reduced ? 0 : Math.sin(t * it.fx * 6.283 + it.ph) * it.ax
        const dy = reduced ? 0 : Math.cos(t * it.fy * 6.283 + it.ph * 1.3) * it.ay
        const rw = reduced ? 0 : Math.sin(t * it.fr * 6.283 + it.ph) * it.wob

        // Cursor parallax and scroll parallax both scale with depth.
        const px = m.x * -70 * it.depth
        const py = m.y * -44 * it.depth
        const sy = -110 * p * it.depth

        el.style.transform =
          `translate3d(${(dx + px).toFixed(2)}px, ${(dy + py + sy).toFixed(2)}px, 0)` +
          ` rotate(${(it.rot + rw).toFixed(2)}deg)`
      }
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
    }
  }, [progressRef])

  return (
    <div ref={rootRef} aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      {ITEMS.map((it, i) => (
        <div key={i} ref={(el) => { itemRefs.current[i] = el }} style={{
          position: 'absolute', left: `${it.x}%`, top: `${it.y}%`,
          width: `${it.w * 100}%`, willChange: 'transform',
        }}>
          <div ref={(el) => { inner.current[i] = el }} style={{
            filter: `drop-shadow(0 ${10 + it.depth * 14}px ${16 + it.depth * 20}px rgba(0,0,0,${0.22 + it.depth * 0.22}))`,
            opacity: 0.45 + it.depth * 0.55,
          }}>
            <it.Cmp />
          </div>
        </div>
      ))}
    </div>
  )
}
