/**
 * AI Career Agent — pipeline diagram.
 *
 * This project is a local Python pipeline with no web interface, so there is no
 * screenshot to take. A mocked-up "app UI" would imply a product that does not
 * exist; a diagram of the real architecture is both honest and more informative
 * than a screenshot would have been.
 *
 * It renders the seven steps, marks which are deterministic vs. AI-reasoned, and
 * puts the gate — the project's most interesting decision — on the diagram.
 */

const INK = '#1D211D'
const CREAM = '#EEF2E9'
const DIM = '#8F9488'
const ACC = '#256BFF'
const GREEN = '#7FBF8A'
const LINE = 'rgba(238,242,233,.22)'

const ROW1 = [
  { n: '1', label: 'Find' },
  { n: '2', label: 'List' },
  { n: '3', label: 'Rank' },
]
const ROW2 = [
  { n: '5', label: 'Prepare' },
  { n: '6', label: 'Save' },
  { n: '7', label: 'Notify' },
]

function Node({ x, y, n, label, ai }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect width="124" height="52" rx="8"
        fill={ai ? 'rgba(37,107,255,.14)' : 'rgba(238,242,233,.06)'}
        stroke={ai ? ACC : LINE} strokeWidth="1.4" />
      <text x="12" y="20" fontSize="10" fill={ai ? ACC : DIM} fontFamily="JetBrains Mono, monospace">{n}</text>
      <text x="12" y="38" fontSize="15" fill={CREAM} fontFamily="Manrope, sans-serif" fontWeight="500">{label}</text>
    </g>
  )
}

function Arrow({ x1, y1, x2, y2 }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={LINE} strokeWidth="1.4" markerEnd="url(#pd-arrow)" />
}

export default function PipelineDiagram() {
  return (
    <svg viewBox="0 0 640 360" style={{ width: '100%', height: '100%', display: 'block' }} aria-hidden="true">
      <defs>
        <marker id="pd-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 L8 4 L0 8 z" fill={LINE} />
        </marker>
      </defs>

      <rect width="640" height="360" fill={INK} />

      <text x="28" y="36" fontSize="10" fill={ACC} fontFamily="JetBrains Mono, monospace" letterSpacing="1.6">
        DAILY PIPELINE
      </text>
      <text x="28" y="58" fontSize="10" fill={DIM} fontFamily="JetBrains Mono, monospace">
        deterministic, except where marked
      </text>

      {/* Row 1: find -> list -> rank */}
      {ROW1.map((s, i) => <Node key={s.n} x={28 + i * 152} y={86} n={s.n} label={s.label} />)}
      <Arrow x1={156} y1={112} x2={176} y2={112} />
      <Arrow x1={308} y1={112} x2={328} y2={112} />

      {/* The gate — the decision worth putting on the diagram */}
      <g transform="translate(452, 86)">
        <rect width="160" height="52" rx="8" fill="rgba(127,191,138,.12)" stroke="rgba(127,191,138,.45)" strokeWidth="1.4" strokeDasharray="4 3" />
        <text x="12" y="20" fontSize="9" fill={GREEN} fontFamily="JetBrains Mono, monospace">GATE</text>
        <text x="12" y="38" fontSize="13" fill={GREEN} fontFamily="JetBrains Mono, monospace">match &gt; 0.8</text>
      </g>
      <Arrow x1={460} y1={112} x2={448} y2={112} />

      {/* Step 4 is the only AI step */}
      <Node x={452} y={172} n="4" label="Suggest" ai />
      <text x={452} y={240} fontSize="9" fill={ACC} fontFamily="JetBrains Mono, monospace">AI reasoning</text>
      <path d="M532 138 L532 172" stroke="rgba(127,191,138,.45)" strokeWidth="1.4" markerEnd="url(#pd-arrow)" fill="none" />

      {/* Wrap back to row 2 */}
      <path d="M452 198 L420 198 Q404 198 404 214 L404 262 Q404 278 388 278 L308 278"
        stroke={LINE} strokeWidth="1.4" fill="none" markerEnd="url(#pd-arrow)" />

      {/* Row 2: prepare -> save -> notify (rendered right-to-left) */}
      {ROW2.map((s, i) => <Node key={s.n} x={28 + (2 - i) * 152} y={252} n={s.n} label={s.label} />)}
      <Arrow x1={176} y1={278} x2={156} y2={278} />
      <Arrow x1={328} y1={278} x2={308} y2={278} />

      {/* Footer facts */}
      <line x1="28" y1="326" x2="612" y2="326" stroke={LINE} strokeWidth="1" />
      <text x="28" y="345" fontSize="10" fill={DIM} fontFamily="JetBrains Mono, monospace">
        10/day cap
      </text>
      <text x="130" y="345" fontSize="10" fill={DIM} fontFamily="JetBrains Mono, monospace">
        3-level dedup
      </text>
      <text x="252" y="345" fontSize="10" fill={DIM} fontFamily="JetBrains Mono, monospace">
        1-page hard cap
      </text>
      <text x="396" y="345" fontSize="10" fill={DIM} fontFamily="JetBrains Mono, monospace">
        prepare, never submit
      </text>
    </svg>
  )
}
