import React, { useState, useEffect, useRef, useCallback, lazy, Suspense } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring, animate } from 'framer-motion'

import portraitImg from './assets/portrait.webp'
import HeroObjects from './HeroObjects.jsx'
import PipelineDiagram from './PipelineDiagram.jsx'

import shotRetailShelf from './assets/shots/retailshelf.webp'
import shotQueryCraft from './assets/shots/querycraft.webp'
import shotCallHub from './assets/shots/callhub.webp'
import shotWyniki from './assets/shots/wyniki.webp'


import retailPRD from './docs/retailshelf/PRD.md?raw'
import retailComp from './docs/retailshelf/competitor-analysis.md?raw'
import retailRoadmap from './docs/retailshelf/ROADMAP.md?raw'
import retailStories from './docs/retailshelf/USER_STORIES.md?raw'
import queryCraftPRD from './docs/querycraft/PRD.md?raw'
import callhubDiscovery from './docs/callhub/DISCOVERY.md?raw'
import callhubPRD from './docs/callhub/PRD.md?raw'
import callhubMetrics from './docs/callhub/METRICS.md?raw'
import callhubComp from './docs/callhub/COMPETITIVE_ANALYSIS.md?raw'
import callhubRevenue from './docs/callhub/REVENUE_MODEL.md?raw'
import notifyiqPRD from './docs/notifyiq/PRD.md?raw'
import notifyiqStories from './docs/notifyiq/USER_STORIES.md?raw'
import notifyiqSpec from './docs/notifyiq/TECHNICAL_SPEC.md?raw'
import notifyiqAI from './docs/notifyiq/AI_STRATEGY.md?raw'

import wynikiPRD from './docs/wyniki/PRD.md?raw'
import wynikiDecisions from './docs/wyniki/DECISIONS.md?raw'
import wynikiInstr from './docs/wyniki/INSTRUMENTATION.md?raw'
import jfPRD from './docs/jobfinder/PRD.md?raw'
import jfScoring from './docs/jobfinder/SCORING.md?raw'
import jfDecisions from './docs/jobfinder/DECISIONS.md?raw'

/* ═══════════════════════ DATA ═══════════════════════ */

const NAV = ['About', 'Experience', 'Projects', 'AI Lab', 'Writing', 'Contact']

const RESUME_VIEW_URL = 'https://docs.google.com/document/d/1vd5kddaRJwa67AkSMzy3r4UafkGujuDna0srngf-uxs/view'
const RESUME_DOWNLOAD_URL = 'https://docs.google.com/document/d/1vd5kddaRJwa67AkSMzy3r4UafkGujuDna0srngf-uxs/export?format=pdf'

const CERTS = [
  { name: 'Product Management', issuer: 'Duke Corporate Education', since: 'Aug 2021', url: 'https://www.dukece.com/' },
  { name: 'Product Analytics', issuer: 'Pendo', since: null, url: 'https://www.credly.com/badges/d6abdc09-48e5-4231-8d7d-229041dcc8e4/public_url' },
  { name: 'Product-led Growth', issuer: 'Pendo', since: null, url: 'https://www.credly.com/badges/ac9b854a-db83-4df9-a754-64dd01636be1/linked_in_profile' },
  { name: 'Building a Product Roadmap', issuer: 'LinkedIn Learning', since: null, url: 'https://www.linkedin.com/learning/certificates/f3f323c01f966cbdd84929901856629361e2afc47f75b16d4b805d02be7ed7a7' },
  { name: 'Generative AI for Product Managers', issuer: 'LinkedIn Learning', since: null, url: 'https://www.linkedin.com/learning/certificates/cb4e8f7e6cb17af94007deed5bd38be95705e8962cbeb9966a966d4fe1b3d64e' },
]

const TOOLKIT = [
  { l: 'SQL & Cohort Analysis', d: 'Clickstream queries, cohort segmentation, funnel & retention analysis' },
  { l: 'React & Prototyping', d: 'Functional components, Vite, Tailwind. PM prototypes before eng. handoff' },
  { l: 'A/B Testing', d: 'Large-scale experimentation design and analysis with 100K+ users' },
  { l: 'REST API Design', d: 'Endpoint contracts, EPOCH-based sync patterns, JIRA integration specs' },
  { l: 'Jira & Roadmapping', d: 'Story writing, edge-case decomposition, sprint planning, backlog mgmt' },
  { l: 'Figma & Whimsical', d: 'Wireframing, user flows, prototyping' },
  { l: 'Power BI / Tableau / Mixpanel', d: 'Dashboards, event tracking, data visualization, reporting' },
  { l: 'AI & PM Tools', d: 'Claude Code, Cursor, Vercel, prompt engineering for spec workflows' },
]

const EXP = [
  {
    role: 'Associate Product Manager',
    co: 'Vision Group Retail Technologies',
    loc: 'Noida',
    period: 'June 2024 – Present',
    desc: 'B2B retail intelligence platform for FMCG field teams. Owned notification systems, image quality pipelines, master data management, and authentication flows end-to-end.',
    hl: [
      { t: 'Owned Push Notification Management module end-to-end: trigger configuration, custom assignment layer, approval flow, and Power BI dashboards. Enabled CSMs to self-serve and lifted daily outlet coverage per field user by 40%+', m: '+40%' },
      { t: 'Led attribute suggestion system for Master Data imports, cutting manual error correction by 17% across 1M+ product records processed monthly', m: '-17% errors' },
      { t: 'Launched real-time image quality checks on 7M+ daily field submissions, dropping unusable images from 12% to under 8% and improving downstream AI scene recognition accuracy', m: '7M+ checked' },
      { t: 'Drove SSO adoption across field and client dashboards, reducing login-related support tickets by 30% and improving first-time user onboarding', m: '-30% tickets' },
    ],
  },
  {
    role: 'Product Analyst',
    co: 'Snapdeal',
    loc: 'Gurugram',
    period: 'April 2022 – June 2024',
    desc: 'Consumer e-commerce marketplace: personalization, A/B experimentation, subscriptions, and multilingual expansion across 400K+ monthly users.',
    hl: [
      { t: 'Improved homepage recommendation for 400K+ monthly users. Ran SQL clickstream analysis and cohort-segmented CTR, designed A/B tests with ML team, shipped ranking and layout changes contributing to ~6% conversion lift on target cohorts', m: '~6% conv.' },
      { t: 'Gamified homepage landing experience for first-time visitors by surfacing cashback reward points upfront. Diagnosed drop-off with cohort and event analysis, A/B tested the flow, improved new-user retention on the landing screen', m: 'New user ret.' },
      { t: 'Designed and analysed A/B tests on cart features across 100K+ active users, surfacing friction points that informed iterations and lifted checkout completion rate', m: '100K+ users' },
      { t: 'Supported subscription program launch. Ran cohort analysis on delivery and pricing pain points that informed positioning and contributed to retention gains among early subscribers', m: 'Retention' },
      { t: 'Contributed to vernacular language rollout across 8+ languages, analysing engagement patterns to guide language prioritisation and measure post-launch adoption', m: '8+ languages' },
    ],
  },
  {
    role: 'PM Associate',
    co: 'Dorset Industries',
    loc: 'Gurugram',
    period: 'January 2020 – March 2022',
    desc: 'Digital locks and security hardware. Competitive research, distributor management, and internal tooling across Tier 1 and 2 markets.',
    hl: [
      { t: 'Integrated Scheme Prize Finance system into distributor app, automating incentive logic and eliminating manual calculation errors', m: 'Automated' },
      { t: 'Led competitive and market research across digital locks and security; findings informed roadmap decisions across 3 product lines', m: '3 product lines' },
      { t: 'Managed 20+ distributor relationships with region-tailored bundles, supporting channel-sales growth in Tier 1 and 2 markets', m: '20+ partners' },
    ],
  },
]

const PROJ = [
  {
    tag: 'AI · Retail Tech', title: 'Configurable Notification System',
    problem: '8K+ daily field users missed critical tasks due to no intelligent nudging system.',
    approach: 'Designed configurable notification engine with trigger rules tied to task completion, AI image capture workflows, and outlet coverage goals.',
    outcome: 'Increased daily outlet coverage per user by 40%+. Improved participation in AI-driven image capture workflows.',
    tools: ['Workflow Design', 'Figma', 'Jira', 'API Design'],
  },
  {
    tag: 'Data · Automation', title: 'Master Data Attribute Suggestion Engine',
    problem: '1M+ monthly product records caused frequent import errors requiring significant manual correction.',
    approach: 'Designed attribute suggestion system recommending correct values during import, leveraging master data patterns.',
    outcome: 'Cut manual error correction by 17% across 1M+ records/month. Improved data accuracy for downstream AI pipelines.',
    tools: ['SQL', 'Data Analysis', 'UX Design', 'Jira'],
  },
  {
    tag: 'E-commerce · Growth', title: 'Homepage Recommendation Engine Revamp',
    problem: 'Generic recommendations to 400K monthly users: low engagement, missed personalization.',
    approach: 'Revamped with improved signals: browsing history, purchase patterns, category affinity. Ran large-scale A/B tests.',
    outcome: '6% lift in conversions — estimated 40M annual incremental GMV.',
    tools: ['Mixpanel', 'A/B Testing', 'SQL', 'GA'],
  },
  {
    tag: 'Retention · Subs', title: 'Subscription Program Launch',
    problem: 'Repeat buyers churned due to inconsistent delivery and pricing, with no retention mechanism.',
    approach: 'Launched subscription targeting 15K+ MAUs, solving delivery predictability and pricing pain points.',
    outcome: '12% retention improvement, 1.8M recurring revenue within 6 months.',
    tools: ['Funnel Analysis', 'A/B Testing', 'Jira', 'SQL'],
  },
  {
    tag: 'Computer Vision · QA', title: 'Real-Time Image Quality Pipeline',
    problem: '12% of 7M+ daily field submissions unusable (blurry, poorly lit), degrading AI scene recognition.',
    approach: 'Led real-time quality checks at point of capture, filtering before the review and AI pipeline.',
    outcome: 'Dropped unusable submission rate from 12% to under 8% across 7M+ daily images.',
    tools: ['AI/ML Pipeline', 'Product Spec', 'Jira', 'Figma'],
  },
  {
    tag: 'Localization · Growth', title: 'Vernacular Language Expansion',
    problem: 'Single-language experience excluded millions in Tier 2/3 cities.',
    approach: 'Rolled out 8+ languages. Analysed engagement patterns to guide language prioritisation.',
    outcome: 'Drove measurable increase in user adoption across Tier 2 & 3 cities post-launch.',
    tools: ['User Research', 'Google Analytics', 'Jira'],
  },
]

const RETROS = [
  {
    num: '01',
    date: 'Apr 2026',
    readTime: '6 min read',
    title: 'We Built a Feature That Did Exactly What We Designed. We Still Killed It.',
    hook: 'A failed A/B test on an e-commerce product page. The difference between making decisions quickly and making good decisions.',
    quote: 'The user who reads 7 reviews, pauses on the one mentioning durability, and then adds to cart is not inefficient. That user is building the confidence required to keep the purchase.',
    learnings: [
      'Null results with moving secondary metrics prove more informative than clean wins. A 1.5% positive shift would have shipped, with return-rate damage surfacing later and staying unattributed.',
      'Optimising for decision speed is not the same as decision quality. Our feature destroyed conviction-building while preserving information transfer. We only knew because we looked at secondary metrics.',
    ],
    tags: ['A/B Testing', 'E-commerce', 'Null Result', 'Product Decision'],
    url: 'https://medium.com/@tushantchaudharymail/we-built-a-feature-that-did-exactly-what-we-designed-we-still-killed-it-e5f3e6ce89e2',
  },
]

const AI_P = [
  { emoji: '🧴', title: 'Wyniki — D2C Storefront', sub: 'Single-SKU commerce, instrumented',
    desc: 'A direct-to-consumer storefront specced around four hard requirements: compliant Indian payments, a valid GST invoice per order, attribution back to the ad that produced the sale, and unattended fulfilment.',
    why: 'Several decisions exist purely to make a number trustworthy: the confirmation page is a real URL because a conversion that never changes the URL is invisible to the ad platform. A silent email failure that let three paid orders ship no confirmation was closed structurally.',
    tech: ['PRD', 'Decision Log', 'Instrumentation', 'GST Compliance'], status: 'Live', url: 'https://wyniki.in',
    shot: shotWyniki, fit: 'wide' },
  { emoji: '🎯', title: 'AI Career Agent', sub: 'Job discovery, ranking & tailoring pipeline',
    desc: 'A 7-step pipeline — find, list, rank, suggest, prepare, save, notify — built under a zero-marginal-cost constraint, splitting deterministic work from the narrow slice that genuinely needs judgement.',
    why: 'The instructive part was the metric: the original score topped out at 0.61, so its own 0.8 gate selected zero jobs. The fix was a second, interpretable metric — not a lower bar. An anti-fabrication validator hard-fails any resume claim it cannot trace to source.',
    tech: ['PRD', 'Metric Design', 'Decision Log', 'Python'], status: 'Live',
    diagram: 'pipeline' },
  { emoji: '🔍', title: 'RetailShelf AI', sub: 'Shelf Compliance Checker', desc: 'Upload a shelf photo — AI identifies SKU placement, planogram compliance, and out-of-stock signals.', why: 'Extends my VGRT image quality work into proactive shelf intelligence.', tech: ['Claude Vision API', 'React', 'Product Spec'], status: 'Live', url: 'https://retailshelfai.vercel.app/#/login', shot: shotRetailShelf, fit: 'phone' },
  { emoji: '💬', title: 'QueryCraftLab', sub: 'Natural Language to SQL', desc: 'Business users type plain English and get valid SQL queries + formatted results. No SQL knowledge required.', why: 'Combines my deep SQL skills with LLM capabilities, democratizing data access for non-technical teams.', tech: ['Claude API', 'SQL', 'React', 'Vercel'], status: 'Live', url: 'https://querycraftlab.vercel.app/', shot: shotQueryCraft, fit: 'wide' },
  { emoji: '📞', title: 'CallHub AI Layer', sub: 'Outbound Campaign Intelligence', desc: 'React prototype adding 6 AI features to a call centre platform: automated QA scoring (100% call coverage vs 2% manual), predictive contact ordering (+11.4pp answer rate), and post-campaign reports in 30 min against a 2-5 day baseline.', why: 'Most PM candidates spec features. This pairs a working prototype with discovery research, a 13-competitor teardown, an OKR framework, and a per-call revenue model. The full PM loop, documented.', tech: ['React', 'AI/LLM', 'Competitive Research', 'Revenue Modelling', 'OKR Framework'], status: 'Live', url: 'https://callhub-ai-prototype.vercel.app/', shot: shotCallHub, fit: 'wide' },
  { emoji: '📲', title: 'NotifyIQ', sub: 'AI Notification Recommender', desc: 'AI suggests copy variants, optimal send times, and target segmentation with confidence scores.', why: 'Extends my notification system work, showing how products can be AI-augmented.', tech: ['Claude API', 'React', 'Structured Outputs'], status: 'Planned' },
  { emoji: '📝', title: 'SpecLint', sub: 'PRD & User Story Reviewer', desc: 'Paste a user story — AI flags missing edge cases, ambiguous criteria, and NFR gaps.', why: 'Codifies rigorous PM craft standards into a reusable tool.', tech: ['Claude API', 'React', 'Prompt Eng.'], status: 'Planned' },
]

const PM_ARTIFACTS = {
  'Wyniki — D2C Storefront': [
    { key: 'prd',       label: 'PRD',               chipLabel: 'PRD',             content: wynikiPRD },
    { key: 'decisions', label: 'Decision Log',      chipLabel: 'Decision Log',    content: wynikiDecisions },
    { key: 'instr',     label: 'Instrumentation',   chipLabel: 'Instrumentation', content: wynikiInstr },
  ],
  'AI Career Agent': [
    { key: 'prd',       label: 'PRD',                       chipLabel: 'PRD',           content: jfPRD },
    { key: 'scoring',   label: 'Scoring & Gate Design',     chipLabel: 'Metric Design', content: jfScoring },
    { key: 'decisions', label: 'Decision Log',              chipLabel: 'Decision Log',  content: jfDecisions },
  ],
  'RetailShelf AI': [
    { key: 'prd',     label: 'PRD',                chipLabel: 'PRD',            content: retailPRD },
    { key: 'comp',    label: 'Competitor Analysis', chipLabel: 'Comp. Analysis', content: retailComp },
    { key: 'roadmap', label: 'Roadmap',             chipLabel: 'Roadmap',        content: retailRoadmap },
    { key: 'stories', label: 'User Stories',        chipLabel: 'User Stories',   content: retailStories },
  ],
  'QueryCraftLab': [
    { key: 'prd', label: 'PRD', chipLabel: 'PRD', content: queryCraftPRD },
  ],
  'CallHub AI Layer': [
    { key: 'discovery', label: 'Discovery',            chipLabel: 'Discovery',      content: callhubDiscovery },
    { key: 'prd',       label: 'PRD',                  chipLabel: 'PRD',            content: callhubPRD },
    { key: 'metrics',   label: 'Metrics & OKRs',       chipLabel: 'Metrics',        content: callhubMetrics },
    { key: 'comp',      label: 'Competitive Analysis', chipLabel: 'Comp. Analysis', content: callhubComp },
    { key: 'revenue',   label: 'Revenue Model',        chipLabel: 'Revenue Model',  content: callhubRevenue },
  ],
  'NotifyIQ': [
    { key: 'prd',     label: 'PRD',              chipLabel: 'PRD',           content: notifyiqPRD },
    { key: 'stories', label: 'User Stories',     chipLabel: 'User Stories',  content: notifyiqStories },
    { key: 'spec',    label: 'Technical Spec',   chipLabel: 'Tech Spec',     content: notifyiqSpec },
    { key: 'ai',      label: 'AI Strategy',      chipLabel: 'AI Strategy',   content: notifyiqAI },
  ],
}

/* ═══════════════════════ HOOKS ═══════════════════════ */

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handle = () => setReduced(mq.matches)
    mq.addEventListener('change', handle)
    return () => mq.removeEventListener('change', handle)
  }, [])
  return reduced
}

function usesFinePointer() {
  return typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches
}

function useTilt(maxDeg = 4) {
  const reduced = usePrefersReducedMotion()
  const fineRef = useRef(usesFinePointer())
  const enabled = fineRef.current && !reduced
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const rotateX = useSpring(rx, { stiffness: 300, damping: 28 })
  const rotateY = useSpring(ry, { stiffness: 300, damping: 28 })

  const onMouseMove = (e) => {
    if (!enabled) return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    ry.set(px * maxDeg * 2)
    rx.set(-py * maxDeg * 2)
  }
  const onMouseLeave = () => { rx.set(0); ry.set(0) }

  return {
    onMouseMove,
    onMouseLeave,
    hoverEnabled: enabled,
    style: enabled ? { rotateX, rotateY, transformPerspective: 800 } : {},
  }
}

function useMagnetic(strength = 0.25) {
  const reduced = usePrefersReducedMotion()
  const fineRef = useRef(usesFinePointer())
  const enabled = fineRef.current && !reduced
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 15, mass: 0.3 })
  const sy = useSpring(y, { stiffness: 200, damping: 15, mass: 0.3 })

  const onMouseMove = (e) => {
    if (!enabled) return
    const rect = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - rect.left - rect.width / 2) * strength)
    y.set((e.clientY - rect.top - rect.height / 2) * strength)
  }
  const onMouseLeave = () => { x.set(0); y.set(0) }

  return { onMouseMove, onMouseLeave, style: enabled ? { x: sx, y: sy } : {} }
}

function useReveal() {
  const ref = useRef()
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((x) => { if (x.isIntersecting) x.target.classList.add('vis') }),
      { threshold: 0.06 }
    )
    if (ref.current) ref.current.querySelectorAll('.rv').forEach((c) => obs.observe(c))
    return () => obs.disconnect()
  }, [])
  return ref
}

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

/* ═══════════════════════ MOTION ═══════════════════════ */

function ScrollProgress({ c }) {
  const reduced = usePrefersReducedMotion()
  const [pct, setPct] = useState(0)
  useEffect(() => {
    const handle = () => {
      const h = document.documentElement
      const scrollTop = h.scrollTop || document.body.scrollTop
      const height = h.scrollHeight - h.clientHeight
      setPct(height > 0 ? (scrollTop / height) * 100 : 0)
    }
    window.addEventListener('scroll', handle, { passive: true })
    handle()
    return () => window.removeEventListener('scroll', handle)
  }, [])
  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, height: 2, width: `${pct}%`,
      background: c.acc, zIndex: 101, pointerEvents: 'none',
      transition: reduced ? 'none' : 'width .1s linear',
    }} />
  )
}

/* ═══════════════════════ HERO ═══════════════════════ */

// Hero objects drift and fade over this much scroll before the section is gone.
const HERO_FADE_PX = 520

function CountUpStat({ value }) {
  const reduced = usePrefersReducedMotion()
  const match = value.match(/^([\d.]+)(.*)$/)
  const [display, setDisplay] = useState(!match ? value : reduced ? value : `0${match[2]}`)

  useEffect(() => {
    if (reduced || !match) return
    const target = parseFloat(match[1])
    const suffix = match[2]
    const isInt = Number.isInteger(target)
    const controls = animate(0, target, {
      duration: 0.8, ease: 'easeOut',
      onUpdate: (v) => setDisplay(`${isInt ? Math.round(v) : v.toFixed(1)}${suffix}`),
    })
    return () => controls.stop()
  }, [])

  return display
}

function ExpRail({ active, count, c }) {
  return (
    <div className="exp-rail" style={{ position: 'sticky', top: 120, alignSelf: 'flex-start', width: 3, height: 200, flexShrink: 0 }}>
      <div style={{ position: 'relative', width: 3, height: '100%', background: c.brd, borderRadius: 2 }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, width: 3, borderRadius: 2, background: c.acc,
          height: `${((active + 1) / count) * 100}%`, transition: 'height .4s cubic-bezier(.16,1,.3,1)',
        }} />
      </div>
    </div>
  )
}

/* ═══════════════════════ MARKDOWN ═══════════════════════ */

function renderMarkdown(raw, c, MONO = 'JetBrains Mono') {
  const M = 'JetBrains Mono'
  const F = 'Instrument Serif'
  const lines = raw.split('\n')
  const elements = []
  let key = 0
  let i = 0

  function inlineFormat(text) {
    const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/)
    return parts.map((part, idx) => {
      if (!part) return null
      if (part.startsWith('**') && part.endsWith('**'))
        return <strong key={idx} style={{ color: c.text, fontWeight: 600 }}>{part.slice(2, -2)}</strong>
      if (part.startsWith('`') && part.endsWith('`'))
        return <code key={idx} style={{ fontFamily: `'${MONO}',monospace`, fontSize: '0.88em', color: c.acc, background: c.code, padding: '1px 5px', borderRadius: 3 }}>{part.slice(1, -1)}</code>
      return part
    }).filter(Boolean)
  }

  while (i < lines.length) {
    const line = lines[i]

    if (line.trim().startsWith('```')) {
      const codeLines = []
      i++
      while (i < lines.length && !lines[i].trim().startsWith('```')) { codeLines.push(lines[i]); i++ }
      elements.push(
        <pre key={key++} style={{ background: c.code, border: `1px solid ${c.brd}`, borderRadius: 6, padding: '14px 16px', overflowX: 'auto', margin: '14px 0', fontSize: 13, lineHeight: 1.6, fontFamily: `'${MONO}',monospace`, color: c.text, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
          <code>{codeLines.join('\n')}</code>
        </pre>
      )
      i++; continue
    }

    if (line.startsWith('|')) {
      const tableLines = []
      while (i < lines.length && lines[i].startsWith('|')) { tableLines.push(lines[i]); i++ }
      const rows = tableLines.map(l => l.split('|').slice(1, -1).map(cell => cell.trim()))
      const isSep = (row) => row.every(cell => /^:?-+:?$/.test(cell))
      const headerRow = rows[0]
      const bodyRows = rows.filter((r, idx) => idx > 0 && !isSep(r))
      elements.push(
        <div key={key++} style={{ overflowX: 'auto', margin: '14px 0' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr>{headerRow.map((cell, ci) => <th key={ci} style={{ padding: '8px 12px', borderBottom: `1px solid ${c.acc}`, textAlign: 'left', fontFamily: `'${M}',sans-serif`, fontWeight: 500, fontSize: 12, color: c.acc, letterSpacing: '0.06em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{cell}</th>)}</tr>
            </thead>
            <tbody>
              {bodyRows.map((row, ri) => (
                <tr key={ri} style={{ borderBottom: `1px solid ${c.brd}` }}>
                  {row.map((cell, ci) => <td key={ci} style={{ padding: '8px 12px', fontSize: 13, color: ci === 0 ? c.text : c.dim, lineHeight: 1.55, verticalAlign: 'top' }}>{inlineFormat(cell)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
      continue
    }

    if (/^(-{3,}|\*{3,}|_{3,})$/.test(line.trim())) {
      elements.push(<hr key={key++} style={{ border: 'none', borderTop: `1px solid ${c.brd}`, margin: '20px 0' }} />)
      i++; continue
    }

    if (line.startsWith('> ')) {
      const qLines = []
      while (i < lines.length && lines[i].startsWith('> ')) { qLines.push(lines[i].slice(2)); i++ }
      elements.push(
        <blockquote key={key++} style={{ margin: '12px 0', padding: '10px 16px', borderLeft: `3px solid ${c.acc}`, background: 'rgba(37,107,255,.04)', borderRadius: '0 5px 5px 0', color: c.dim, fontSize: 15, lineHeight: 1.65, fontStyle: 'italic' }}>
          {qLines.map((ql, qi) => <p key={qi}>{inlineFormat(ql)}</p>)}
        </blockquote>
      )
      continue
    }

    const h4 = line.match(/^#### (.+)/); if (h4) { elements.push(<p key={key++} style={{ fontFamily: `'${M}',sans-serif`, fontWeight: 500, fontSize: 12, color: c.acc, letterSpacing: '0.12em', textTransform: 'uppercase', margin: '18px 0 6px' }}>{h4[1]}</p>); i++; continue }
    const h3 = line.match(/^### (.+)/);  if (h3) { elements.push(<h4 key={key++} style={{ fontSize: 15, fontWeight: 600, color: c.text, margin: '20px 0 8px', lineHeight: 1.3 }}>{inlineFormat(h3[1])}</h4>); i++; continue }
    const h2 = line.match(/^## (.+)/);   if (h2) { elements.push(<h3 key={key++} style={{ fontFamily: `'${F}',sans-serif`, fontSize: 22, fontWeight: 700, color: c.text, margin: '28px 0 10px', lineHeight: 1.2 }}>{inlineFormat(h2[1])}</h3>); i++; continue }
    const h1 = line.match(/^# (.+)/);    if (h1) { elements.push(<h2 key={key++} style={{ fontFamily: `'${F}',sans-serif`, fontSize: 26, fontWeight: 700, color: c.text, margin: '0 0 16px', lineHeight: 1.15 }}>{inlineFormat(h1[1])}</h2>); i++; continue }

    if (line.startsWith('- ') || line.startsWith('* ')) {
      const items = []
      while (i < lines.length && (lines[i].startsWith('- ') || lines[i].startsWith('* '))) { items.push(lines[i].slice(2)); i++ }
      elements.push(
        <ul key={key++} style={{ margin: '8px 0', paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 5 }}>
          {items.map((item, ii) => <li key={ii} style={{ fontSize: 15, color: c.dim, lineHeight: 1.65 }}>{inlineFormat(item)}</li>)}
        </ul>
      )
      continue
    }

    if (/^\d+\.\s/.test(line)) {
      const items = []
      while (i < lines.length && /^\d+\.\s/.test(lines[i])) { items.push(lines[i].replace(/^\d+\.\s/, '')); i++ }
      elements.push(
        <ol key={key++} style={{ margin: '8px 0', paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 5 }}>
          {items.map((item, ii) => <li key={ii} style={{ fontSize: 15, color: c.dim, lineHeight: 1.65 }}>{inlineFormat(item)}</li>)}
        </ol>
      )
      continue
    }

    if (line.trim() === '') { i++; continue }

    elements.push(<p key={key++} style={{ fontSize: 15, color: c.dim, lineHeight: 1.75, margin: '5px 0' }}>{inlineFormat(line)}</p>)
    i++
  }

  return elements
}

/* ═══════════════════════ DOC MODAL ═══════════════════════ */

function DocModal({ activeDoc, setActiveDoc, allDocs, c }) {
  const M = 'JetBrains Mono'
  const reduced = usePrefersReducedMotion()
  const scrollRef = useRef()

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') setActiveDoc(null) }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [setActiveDoc])

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0
  }, [activeDoc.key])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.2 }}
      style={{ position: 'fixed', inset: 0, zIndex: 300, background: 'rgba(32,34,31,.72)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', padding: '24px 16px', overflowY: 'auto' }}
      onClick={() => setActiveDoc(null)}
    >
      <motion.div
        initial={{ opacity: 0, y: reduced ? 0 : 16, scale: reduced ? 1 : 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: reduced ? 0 : 12, scale: reduced ? 1 : 0.98 }}
        transition={{ duration: reduced ? 0 : 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="doc-modal-panel"
        style={{ width: '100%', maxWidth: 860, background: c.card, border: `1px solid ${c.brd}`, borderRadius: 12, display: 'flex', flexDirection: 'column', maxHeight: 'calc(100vh - 48px)', overflow: 'hidden' }}
        onClick={e => e.stopPropagation()}
      >
        <div style={{ padding: '14px 20px', borderBottom: `1px solid ${c.brd}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, flexShrink: 0, background: c.card }}>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {allDocs.map((d) => (
              <span
                key={d.key}
                onClick={() => setActiveDoc(prev => ({ ...prev, ...d }))}
                style={{ fontSize: 12, fontFamily: `'${M}',sans-serif`, fontWeight: 500, padding: '3px 9px', borderRadius: 3, cursor: 'pointer', border: `1px solid ${d.key === activeDoc.key ? c.acc : c.brd}`, color: d.key === activeDoc.key ? c.acc : c.dim, background: d.key === activeDoc.key ? 'rgba(37,107,255,.1)' : 'transparent', transition: 'all .15s' }}
              >{d.chipLabel}</span>
            ))}
          </div>
          <span
            onClick={() => setActiveDoc(null)}
            style={{ fontFamily: `'${M}',sans-serif`, fontWeight: 500, fontSize: 12, color: c.dim, cursor: 'pointer', padding: '4px 10px', border: `1px solid ${c.brd}`, borderRadius: 4, flexShrink: 0 }}
          >ESC ×</span>
        </div>
        <div ref={scrollRef} className="doc-modal-scroll" style={{ overflowY: 'auto', padding: '28px 32px', flexGrow: 1 }}>
          <div style={{ fontFamily: `'${M}',sans-serif`, fontWeight: 500, fontSize: 12, color: c.acc, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ width: 14, height: 1, background: c.acc, display: 'inline-block' }} />{activeDoc.label}
          </div>
          {renderMarkdown(activeDoc.content, c)}
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ═══════════════════════ PROJECT ROW / AI CARD ═══════════════════════ */

function ProjectRow({ p, i, c, F, M, docs, setActiveDoc }) {
  const tilt = useTilt(4)
  return (
    <div className="rv proj-row" style={{ borderBottom: `1px solid ${c.brd}` }}>
      <motion.div
        className="proj-cols"
        style={{ display: 'grid', gridTemplateColumns: '52px 1fr 180px', gap: '0 36px', padding: '32px 0', alignItems: 'start', ...tilt.style }}
        onMouseMove={tilt.onMouseMove}
        onMouseLeave={tilt.onMouseLeave}
        whileHover={tilt.hoverEnabled ? { scale: 1.006 } : undefined}
      >
        <span style={{ fontFamily: `'${M}',sans-serif`, fontWeight: 500, fontSize: 13, color: c.dim, paddingTop: 5 }}>{String(i + 1).padStart(2, '0')}</span>
        <div>
          <h3 style={{ fontFamily: `'${F}',sans-serif`, fontSize: 'clamp(22px,1.9vw,26px)', fontWeight: 650, marginBottom: 10, lineHeight: 1.25 }}>{p.title}</h3>
          <p style={{ fontSize: 15, color: c.dim, lineHeight: 1.75, marginBottom: 8 }}>{p.problem}</p>
          <p style={{ fontSize: 15, color: c.text, lineHeight: 1.75, marginBottom: 14 }}>{p.outcome}</p>
          {p.approach && (
            <p style={{ fontSize: 15, color: c.dim, lineHeight: 1.75, marginBottom: 14 }}>{p.approach}</p>
          )}
          <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
            {p.tools.map((t) => (
              <span key={t} style={{ fontSize: 12, fontFamily: `'${M}',sans-serif`, fontWeight: 500, color: c.dim, padding: '2px 7px', background: c.code, borderRadius: 3, border: `1px solid ${c.brd}` }}>{t}</span>
            ))}
          </div>

          {/* Reuses the AI Lab doc viewer: the artefacts ARE the deliverable here,
              so they get the same first-class treatment rather than a link-out. */}
          {(docs?.length > 0 || p.live) && (
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center', marginTop: 16 }}>
              {docs?.length > 0 && (
                <span style={{ fontFamily: `'${M}',sans-serif`, fontWeight: 500, fontSize: 12, color: c.dim, letterSpacing: '0.1em', textTransform: 'uppercase', marginRight: 4 }}>PM Docs</span>
              )}
              {docs?.map((d) => (
                <span key={d.key} className="doc-chip"
                  onClick={(e) => { e.stopPropagation(); setActiveDoc({ projectTitle: p.title, ...d }) }}
                  style={{
                    fontFamily: `'${M}',sans-serif`, fontWeight: 500, fontSize: 12, color: c.acc, cursor: 'pointer',
                    padding: '3px 9px', borderRadius: 4, border: `1px solid ${c.acc}44`,
                    background: 'rgba(37,107,255,.05)',
                  }}
                >{d.chipLabel}</span>
              ))}
              {p.live && (
                <a href={p.live} target="_blank" rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  style={{
                    fontFamily: `'${M}',sans-serif`, fontWeight: 500, fontSize: 12, color: c.grn, textDecoration: 'none',
                    padding: '3px 9px', borderRadius: 4, border: '1px solid rgba(63,125,79,.3)',
                    background: 'rgba(63,125,79,.07)', marginLeft: 4,
                  }}
                >Live ↗</a>
              )}
            </div>
          )}
        </div>
        <div className="proj-tag-col" style={{ textAlign: 'right', paddingTop: 5 }}>
          <span style={{ fontFamily: `'${M}',sans-serif`, fontWeight: 500, fontSize: 12, color: c.acc, letterSpacing: '0.05em' }}>{p.tag}</span>
        </div>
      </motion.div>
    </div>
  )
}

function AiLabCard({ p, i, c, F, M, docs, setActiveDoc }) {
  const tilt = useTilt(5)
  const MotionTag = p.url ? motion.a : motion.div
  // height:100% down the whole chain — the grid stretches the cell, but a
  // block-level card ignores that and leaves a ragged bottom edge.
  return (
    <div className="rv" style={{ height: '100%' }}>
      <MotionTag
        className="ai-card"
        {...(p.url ? { href: p.url, target: '_blank', rel: 'noopener noreferrer' } : {})}
        style={{ padding: 0, background: c.card, border: `1px solid ${c.brd}`, borderRadius: 10, overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '100%', textDecoration: 'none', color: 'inherit', cursor: p.url ? 'pointer' : 'default', ...tilt.style }}
        onMouseMove={tilt.onMouseMove}
        onMouseLeave={tilt.onMouseLeave}
        whileHover={tilt.hoverEnabled ? { scale: 1.012, y: -4 } : undefined}
      >
        <div className="ai-shot" style={{
          aspectRatio: '16 / 9', position: 'relative', overflow: 'hidden',
          background: p.fit === 'phone'
            ? `linear-gradient(150deg, ${c.card} 0%, ${c.soft}55 100%)`
            : `linear-gradient(155deg, ${c.bg} 0%, ${c.soft}40 100%)`,
          borderBottom: `1px solid ${c.brd}`,
          display: 'flex', alignItems: p.fit === 'phone' ? 'flex-start' : 'center', justifyContent: 'center',
        }}>
          {p.diagram === 'pipeline' ? (
            <div style={{ position: 'absolute', inset: 0 }}><PipelineDiagram /></div>
          ) : p.shot ? (
            p.fit === 'phone' ? (
              /* A tall mobile capture: show it whole, standing in the card on a
                 tinted ground, rather than cropping it to a meaningless band. */
              <img src={p.shot} alt={`${p.title} screenshot`} loading="lazy" decoding="async"
                style={{
                  height: '114%', width: 'auto', marginTop: '8%', display: 'block',
                  borderRadius: 10, border: `1px solid ${c.brd}`,
                  boxShadow: '0 18px 40px rgba(32,34,31,.28)',
                }} />
            ) : (
              <img src={p.shot} alt={`${p.title} screenshot`} loading="lazy" decoding="async"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center', display: 'block' }} />
            )
          ) : (
            <span style={{ fontFamily: `'${M}',sans-serif`, fontWeight: 500, fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: c.dim }}>
              {p.shotNote || (p.status === 'Planned' ? 'Concept — not yet built' : `Product screenshot — ${p.title}`)}
            </span>
          )}
        </div>
        <div className="ai-card-body" style={{ padding: '24px 28px 28px', flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 }}>
            <div>
              <h3 style={{ fontFamily: `'${F}',sans-serif`, fontSize: 23, fontWeight: 650, marginBottom: 5 }}>{p.title}</h3>
              <div style={{ fontFamily: `'${M}',sans-serif`, fontWeight: 500, fontSize: 12, color: c.acc }}>{p.sub}</div>
            </div>
            <span style={{
              fontFamily: `'${M}',sans-serif`, fontWeight: 500, fontSize: 12, letterSpacing: '0.06em',
              padding: '3px 10px', borderRadius: 20, flexShrink: 0, marginLeft: 16,
              background: p.status === 'Live' ? 'rgba(63,125,79,.1)' : p.status === 'In Progress' ? 'rgba(37,107,255,.1)' : `rgba(111,112,103,.1)`,
              color: p.status === 'Live' ? c.grn : p.status === 'In Progress' ? c.acc : c.dim,
              border: p.status === 'Live' ? '1px solid rgba(63,125,79,.25)' : `1px solid ${c.brd}`,
            }}>{p.status === 'Live' ? '● Live' : p.status}</span>
          </div>
          <p className="ai-desc" style={{ fontSize: 15, color: c.dim, lineHeight: 1.75, marginBottom: 18 }}>{p.desc}</p>
          <div className="ai-why" style={{ padding: '10px 16px', background: 'rgba(37,107,255,.04)', borderLeft: `2px solid ${c.acc}`, borderRadius: '0 6px 6px 0', marginBottom: 18 }}>
            <div style={{ fontFamily: `'${M}',sans-serif`, fontWeight: 500, fontSize: 12, color: c.acc, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 5 }}>Why this project</div>
            <p style={{ fontSize: 13, color: c.text, lineHeight: 1.65 }}>{p.why}</p>
          </div>
          <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginBottom: docs ? 16 : 0, marginTop: 'auto', paddingTop: 4 }}>
            {p.tech.map((t) => (
              <span key={t} style={{ fontSize: 12, fontFamily: `'${M}',sans-serif`, fontWeight: 500, color: c.dim, padding: '2px 7px', background: c.code, borderRadius: 3, border: `1px solid ${c.brd}` }}>{t}</span>
            ))}
          </div>
          {docs && (
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', paddingTop: 14, borderTop: `1px solid ${c.brd}`, alignItems: 'center' }}>
              <span style={{ fontSize: 12, fontFamily: `'${M}',sans-serif`, fontWeight: 500, color: c.dim, letterSpacing: '0.08em', textTransform: 'uppercase', marginRight: 2 }}>PM Docs</span>
              {docs.map((doc) => (
                <span key={doc.key}
                  onClick={(e) => { e.preventDefault(); e.stopPropagation(); setActiveDoc({ projectTitle: p.title, ...doc }) }}
                  style={{ fontSize: 12, fontFamily: `'${M}',sans-serif`, fontWeight: 500, color: c.acc, padding: '3px 9px', background: 'rgba(37,107,255,.08)', borderRadius: 3, border: '1px solid rgba(37,107,255,.2)', cursor: 'pointer', transition: 'background .15s' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(37,107,255,.18)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(37,107,255,.08)'}
                >{doc.chipLabel}</span>
              ))}
            </div>
          )}
        </div>
      </MotionTag>
    </div>
  )
}

/* ═══════════════════════ APP ═══════════════════════ */

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [activeDoc, setActiveDoc] = useState(null)
  const [activeExp, setActiveExp] = useState(0)
  const aboutRef   = useReveal()
  const resumeRef  = useReveal()
  const expRef     = useReveal()
  const projRef    = useReveal()
  const aiRef      = useReveal()
  const writingRef = useReveal()
  const contactRef = useReveal()
  const expRowRefs = useRef([])
  const contactMag = useMagnetic(0.25)

  // Drives the hero objects' parallax/fade. A ref, not state: it updates on
  // every scroll frame and must never re-render this component.
  const heroProgress = useRef({ p: 0 })
  useEffect(() => {
    const h = () => { heroProgress.current.p = Math.min(1, window.scrollY / HERO_FADE_PX) }
    h()
    window.addEventListener('scroll', h, { passive: true })
    return () => window.removeEventListener('scroll', h)
  }, [])

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', h)
    return () => window.removeEventListener('scroll', h)
  }, [])

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveExp(Number(entry.target.dataset.expIdx))
      }),
      { threshold: 0.5, rootMargin: '-96px 0px -40% 0px' }
    )
    expRowRefs.current.forEach((el) => el && obs.observe(el))
    return () => obs.disconnect()
  }, [])

  // One family across the interface. MONO is retained ONLY for genuine code
  // (inline code, fenced blocks) — setting code in a proportional face makes
  // alignment and character disambiguation worse, which is the whole point of it.
  const F = 'Manrope'   // display
  const S = 'Manrope'   // body
  const M = 'Manrope'   // metadata / labels
  const MONO = 'JetBrains Mono'
  // Light theme (default — all sections except hero)
  const c = { bg: '#EAEDE5', card: '#D9DDCE', text: '#20221F', dim: '#6F7067', acc: '#256BFF', primary: '#5E5C50', brd: '#CED4C3', code: '#DFE3D7', grn: '#3F7D4F', warm: '#784D40', soft: '#D6B8A7' }
  // Dark theme (hero only)
  const hc = { bg: '#1D211D', card: 'rgba(238,242,233,.06)', text: '#EEF2E9', dim: 'rgba(238,242,233,.62)', acc: '#256BFF', primary: '#B8B6A0', brd: 'rgba(238,242,233,.16)', code: 'rgba(0,0,0,.3)', grn: '#7FBF8A', warm: '#C79A85', soft: '#D6B8A7' }
  // Nav sits transparent over the dark hero until scrolled, then over the light page
  const navFg  = scrolled ? c.text : hc.text
  const navDim = scrolled ? c.dim : hc.dim

  return (
    <div style={{ fontFamily: `'${S}',sans-serif`, background: c.bg, color: c.text, lineHeight: 1.65, minHeight: '100vh', overflowX: 'hidden', position: 'relative' }}>
      <div style={{
        position: 'fixed', inset: 0, zIndex: 1, pointerEvents: 'none',
        opacity: 0.05, mixBlendMode: 'overlay',
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
      }} />
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        ::selection { background: ${c.acc}; color: ${c.bg}; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: ${c.bg}; }
        ::-webkit-scrollbar-thumb { background: #BFC7B6; border-radius: 2px; }
        a { color: ${c.acc}; text-decoration: none; transition: opacity .2s; }
        a:hover { opacity: .75; }
        .rv { opacity: 0; transform: translateY(22px); transition: opacity .75s cubic-bezier(.16,1,.3,1), transform .75s cubic-bezier(.16,1,.3,1); }
        .rv.vis { opacity: 1; transform: translateY(0); }
        .stg > .rv:nth-child(1) { transition-delay: 0ms; }
        .stg > .rv:nth-child(2) { transition-delay: 80ms; }
        .stg > .rv:nth-child(3) { transition-delay: 160ms; }
        .stg > .rv:nth-child(4) { transition-delay: 240ms; }
        .stg > .rv:nth-child(5) { transition-delay: 320ms; }
        .stg > .rv:nth-child(6) { transition-delay: 400ms; }
        .stg > .rv:nth-child(7) { transition-delay: 480ms; }
        .stg > .rv:nth-child(8) { transition-delay: 560ms; }
        .nav-link { transition: color .2s; }
        .nav-link:hover { color: ${c.text} !important; }
        .proj-row { transition: background .18s; }
        .proj-row:hover { background: rgba(37,107,255,.028); }
        .ai-card { transition: border-color .2s; }
        .ai-card:hover { border-color: ${c.acc} !important; }
        .doc-chip { transition: background .18s, border-color .18s; }
        .doc-chip:hover { background: rgba(37,107,255,.13) !important; border-color: ${c.acc} !important; }
        .cert-card { transition: border-color .2s; }
        .cert-card:hover { border-color: ${c.acc} !important; }
        .ghost-btn { transition: border-color .2s; }
        .ghost-btn:hover { border-color: ${c.dim} !important; }
        @media (max-width: 900px) {
          .hero-objects { display: none !important; }
        }
        @media (max-width: 768px) {
          /* ── Vertical density ──────────────────────────────────────────
             The page ran to ~16,400px on a phone. Everything below trims
             chrome, not content: section gaps, heading margins, card padding
             and row padding. Measured contributors, largest first:
             AI Lab 5,404px (7 cards) · Projects 2,618 · Experience 1,962. */
          #about, #experience, #projects, #ai-lab, #writing, #contact {
            padding-top: 36px !important; padding-bottom: 36px !important;
          }
          #resume { padding-bottom: 32px !important; }
          #hero { min-height: 0 !important; padding-top: 76px !important; padding-bottom: 36px !important; }
          .sec-label { margin-bottom: 10px !important; }
          .sec-h2 { margin-bottom: 18px !important; }
          .about-hero { margin-bottom: 32px !important; }

          .toolkit-row { flex-direction: column !important; gap: 3px !important; padding: 9px 0 !important; }
          .proj-cols { padding: 18px 0 !important; }
          /* 16:9 costs 257px of every card before a word is read; 2:1 is wider,
             therefore shorter. (16:10 is TALLER than 16:9 — smaller ratio, more height.) */
          .ai-card-body { padding: 14px 16px 14px !important; }
          .ai-card-body > div:first-child { margin-bottom: 10px !important; }
          .ai-card-body > div:nth-last-child(2) { margin-bottom: 10px !important; }
          .ai-card-body > div:last-child { padding-top: 10px !important; }
          .ai-shot { aspect-ratio: 21 / 9 !important; }
          .ai-desc { margin-bottom: 12px !important; line-height: 1.6 !important; }
          .ai-why { padding: 8px 12px !important; margin-bottom: 10px !important; }
          .ai-desc { margin-bottom: 10px !important; }
          .footer-row { margin-top: 36px !important; padding-top: 20px !important; }
          .stg { row-gap: 12px !important; }
          /* Leading is the largest remaining lever: the page is mostly text, and
             1.75-1.9 is set for a 700px desktop measure. At a phone measure 1.6
             is still comfortable and removes ~15% of every text block's height
             without deleting a single word. */
          p { line-height: 1.6 !important; }
          .proj-cols p { margin-bottom: 8px !important; }
          .proj-cols h3 { margin-bottom: 6px !important; }
          .exp-row { gap: 8px !important; }
          .exp-row p { margin-bottom: 6px !important; }
          /* A 220px fixed label column plus a 40px gap eats 260px of a 335px
             content width, leaving the description to wrap in ~75px. Stack it. */
          .toolkit-label { min-width: 0 !important; }
          .about-hero { grid-template-columns: 1fr !important; gap: 32px !important; }
          /* The photo is a 8:13 head-and-shoulders crop. Forcing it to 16/10 and
             covering cuts a band straight through the face — keep it portrait. */
          /* max-height + aspect-ratio fight each other: once the height clamps,
             the width stays full-column and the box turns into a wide letterbox,
             so the photo gets cover-cropped instead of sitting as a portrait.
             Constrain the WIDTH instead and centre it in the column. */
          .about-portrait { aspect-ratio: 4 / 5 !important; order: -1;
                            max-height: none !important;
                            width: 100% !important; max-width: 320px !important;
                            margin-left: auto !important; margin-right: auto !important; }
          /* Four stats in a flex row overflow at phone widths; 2x2 instead. */
          .hero-stats { display: grid !important; grid-template-columns: 1fr 1fr !important;
                        gap: 22px 16px !important; margin-top: 36px !important; }
          .cert-grid { grid-template-columns: 1fr 1fr !important; }
          .exp-row { grid-template-columns: 1fr !important; gap: 12px !important; }
          .exp-rail { display: none !important; }
          .proj-cols { grid-template-columns: 40px 1fr !important; }
          .proj-tag-col { display: none !important; }
          .proj-header { display: none !important; }
          .ai-grid { grid-template-columns: 1fr !important; }
          .hero-stats { gap: 28px !important; margin-top: 48px !important; }
          .hero-objects { display: none !important; }
          .contact-links { flex-direction: column !important; align-items: stretch !important; }
          .contact-links a { text-align: center !important; }
          .footer-row { flex-direction: column !important; align-items: flex-start !important; gap: 14px !important; }
          .resume-bar { flex-direction: column !important; align-items: flex-start !important; gap: 20px !important; }
          .resume-bar-btns { justify-content: flex-start !important; }
          nav .nav-links { gap: 14px !important; }
          nav .nav-links span { font-size: 13px !important; white-space: nowrap; }
        }
        /* Below this the links genuinely cannot fit beside the CTA. */
        @media (max-width: 560px) {
          nav .nav-links span { display: none; }
          .cert-grid { grid-template-columns: 1fr !important; }
          .hero-stats { gap: 18px 12px !important; }
          .doc-chip, .ai-card { font-size: 12px; }
        }
        .doc-modal-scroll::-webkit-scrollbar { width: 3px; }
        .doc-modal-scroll::-webkit-scrollbar-thumb { background: #BFC7B6; border-radius: 2px; }
        @media (max-width: 768px) {
          .doc-modal-panel { border-radius: 8px !important; }
          .doc-modal-scroll { padding: 20px 16px !important; }
        }
      `}</style>

      <ScrollProgress c={c} />


      {/* ─── NAV ─── */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        padding: '0 clamp(20px,4vw,64px)', height: 56,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: scrolled ? 'rgba(244,240,230,.94)' : 'transparent',
        backdropFilter: scrolled ? 'blur(18px)' : 'none',
        borderBottom: `1px solid ${scrolled ? c.brd : 'transparent'}`,
        transition: 'all .35s',
      }}>
        <span onClick={() => scrollTo('hero')} style={{ fontFamily: `'${F}',sans-serif`, fontWeight: 700, fontSize: 24, color: navFg, cursor: 'pointer', letterSpacing: '-0.02em' }}>
          TC<span style={{ color: c.acc }}>.</span>
        </span>
        <div className="nav-links" style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
          {NAV.map((n) => (
            <span key={n} className="nav-link"
              onClick={() => scrollTo(n.toLowerCase().replace(' ', '-'))}
              style={{ fontSize: 13, fontWeight: 400, color: navDim, cursor: 'pointer' }}
            >{n}</span>
          ))}
          <a href="mailto:tushant4902@gmail.com"
            style={{ padding: '8px 18px', background: c.acc, color: '#fff', fontWeight: 600, fontSize: 13, borderRadius: 5, letterSpacing: '0.02em' }}
          >Hire Me</a>
        </div>
      </nav>

      {/* ─── HERO ─── */}
      <section id="hero" style={{
        // 88vh reserved more height than the content needs, and flex-end sent
        // every spare pixel to the TOP as dead space (146px on a 932px screen).
        // A smaller floor plus an explicit top pad that clears the 56px fixed
        // nav means the height is set by content, not by an arbitrary fraction.
        minHeight: '70vh', display: 'flex', flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: 'clamp(84px,10vh,112px) clamp(20px,4vw,64px) 56px',
        position: 'relative', overflow: 'hidden',
        background: hc.bg,
      }}>
        {/* Every other section is a centred 1320 band; the hero was full-bleed,
            which is what opened a growing gulf between the copy and the
            artefacts on wide screens. Same band here closes it. */}
        <div style={{ position: 'relative', width: '100%', maxWidth: 1320, margin: '0 auto' }}>
        {/* The artefacts of the job, floating in the hero's right-hand space.
            Absolutely positioned so they cannot reflow the copy or the stats. */}
        <div className="hero-objects" style={{
          position: 'absolute', top: '5%', right: '1.5%',
          width: 'min(58%, 880px)', height: '77%',
          pointerEvents: 'none', zIndex: 0,
        }}>
          <HeroObjects progressRef={heroProgress} />
        </div>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ fontFamily: `'${M}',sans-serif`, fontWeight: 500, fontSize: 13, color: hc.acc, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 32 }}>
            Product Manager · AI Products · Growth
          </div>
          <h1 style={{
            fontFamily: `'${F}',sans-serif`, fontWeight: 700,
            fontSize: 'clamp(42px,6.4vw,84px)',
            lineHeight: 0.96,
            letterSpacing: '-0.035em',
            marginBottom: 36,
            color: hc.text,
          }}>
            Tushant<br />
            <span style={{ color: hc.acc }}>Chaudhary</span>
          </h1>
          <p style={{ fontSize: 17, lineHeight: 1.85, color: hc.dim, maxWidth: 500, marginBottom: 40 }}>
            Product Manager with <strong style={{ color: hc.text, fontWeight: 500 }}>6+ years</strong> across B2B SaaS, retail-tech, and consumer e-commerce.{' '}
            Technical PM who <strong style={{ color: hc.text, fontWeight: 500 }}>writes SQL, prototypes in React, and designs APIs</strong>.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <span onClick={() => scrollTo('projects')}
              style={{ padding: '14px 30px', background: hc.acc, color: hc.bg, fontWeight: 600, fontSize: 15, borderRadius: 6, cursor: 'pointer' }}
            >View My Work</span>
            <span onClick={() => scrollTo('contact')} className="ghost-btn"
              style={{ padding: '14px 30px', border: `1px solid ${hc.brd}`, color: hc.text, fontWeight: 600, fontSize: 15, borderRadius: 6, cursor: 'pointer' }}
            >Get in Touch</span>
          </div>
        </div>

        <div className="hero-stats" style={{
          display: 'flex', gap: 'clamp(32px,5vw,64px)',
          marginTop: 72, paddingTop: 36,
          borderTop: `1px solid ${hc.brd}`,
          flexWrap: 'wrap', position: 'relative', zIndex: 1,
        }}>
          {[['6+', 'Years in Product'], ['7M+', 'Daily Submissions'], ['B2B + B2C', 'Domains'], ['1M+', 'Records / Month']].map(([v, l]) => (
            <div key={l}>
              <div style={{ fontFamily: `'${F}',sans-serif`, fontWeight: 700, fontSize: 32, color: hc.acc, lineHeight: 1.1, letterSpacing: '-0.02em' }}><CountUpStat value={v} /></div>
              <div style={{ fontSize: 13, color: hc.dim, marginTop: 5, letterSpacing: '0.02em' }}>{l}</div>
            </div>
          ))}
        </div>
        </div>
      </section>

      {/* ─── ABOUT ─── */}
      <section id="about" ref={aboutRef} style={{ padding: '72px clamp(20px,4vw,64px)', maxWidth: 1320, margin: '0 auto' }}>
        <div className="rv about-hero" style={{ display: 'grid', gridTemplateColumns: '1.35fr 0.85fr', gap: 56, marginBottom: 64, alignItems: 'start' }}>
          <div>
            <div className="sec-label" style={{ fontFamily: `'${M}',sans-serif`, fontWeight: 500, fontSize: 12, color: c.acc, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 18 }}>About</div>
            <h2 className="sec-h2" style={{ fontFamily: `'${F}',sans-serif`, fontSize: 'clamp(28px,3.9vw,52px)', lineHeight: 1.05, letterSpacing: '-0.03em', fontWeight: 700, marginBottom: 36 }}>
              Data-driven PM<br />who ships.
            </h2>
            <div className="two-col-bio" style={{ display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 640 }}>
              <p style={{ fontSize: 16, color: c.dim, lineHeight: 1.9 }}>
                Strongest on <strong style={{ color: c.text, fontWeight: 500 }}>workflow products</strong> with tight requirements, edge-case rigour, and data instrumentation. I write SQL, build React prototypes, and design APIs, moving from spec to working prototype before engineering handoff. At <strong style={{ color: c.text, fontWeight: 500 }}>Vision Group Retail</strong>, I own B2B SaaS modules handling 7M+ daily field submissions for FMCG teams.
              </p>
              <p style={{ fontSize: 16, color: c.dim, lineHeight: 1.9 }}>
                At <strong style={{ color: c.text, fontWeight: 500 }}>Snapdeal</strong>, I ran SQL clickstream analysis, designed large-scale A/B tests, and shipped personalization changes across 400K+ monthly users. Certified in <strong style={{ color: c.text, fontWeight: 500 }}>Product Analytics and Product-led Growth</strong> (Pendo), Generative AI for PMs (LinkedIn), and Product Management (Duke CE). Drawn to <strong style={{ color: c.text, fontWeight: 500 }}>high-growth environments</strong> where product decisions compound at scale.
              </p>
            </div>
          </div>

          <div className="about-portrait" style={{
            position: 'relative', aspectRatio: '5 / 6', borderRadius: 16, overflow: 'hidden',
            background: `linear-gradient(155deg, ${c.card} 0%, ${c.soft}55 100%)`,
            border: `1px solid ${c.brd}`,
          }}>
            <img
              src={portraitImg} alt="Tushant Chaudhary"
              width="900" height="1462" loading="lazy" decoding="async"
              style={{
                position: 'absolute', inset: 0, width: '100%', height: '100%',
                objectFit: 'cover', objectPosition: 'center 18%',
              }}
            />
            <div style={{
              position: 'absolute', left: 18, bottom: 18, right: 18,
              display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 12,
            }}>
              <span style={{ fontFamily: `'${F}',sans-serif`, fontWeight: 700, fontSize: 16, color: '#fff', textShadow: '0 1px 10px rgba(0,0,0,.55)' }}>Tushant Chaudhary</span>
              <span style={{ fontFamily: `'${M}',sans-serif`, fontWeight: 500, fontSize: 12, color: 'rgba(255,255,255,.85)', letterSpacing: '0.06em', textShadow: '0 1px 10px rgba(0,0,0,.55)' }}>NOIDA, IN</span>
            </div>
          </div>
        </div>

        {/* Toolkit */}
        <div className="rv" style={{ marginBottom: 72 }}>
          <div style={{ fontFamily: `'${M}',sans-serif`, fontWeight: 500, fontSize: 12, color: c.acc, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 24 }}>Technical Toolkit</div>
          <div>
            {TOOLKIT.map((t) => (
              <div key={t.l} className="toolkit-row" style={{ display: 'flex', alignItems: 'baseline', gap: 40, padding: '17px 0', borderBottom: `1px solid ${c.brd}` }}>
                <div className="toolkit-label" style={{ fontWeight: 500, fontSize: 15, color: c.text, minWidth: 220, flexShrink: 0 }}>{t.l}</div>
                <div style={{ fontSize: 15, color: c.dim, lineHeight: 1.6 }}>{t.d}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="rv" style={{ marginBottom: 48 }}>
          <div style={{ fontFamily: `'${M}',sans-serif`, fontWeight: 500, fontSize: 12, color: c.acc, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 20 }}>Education</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 40, padding: '20px 0', borderBottom: `1px solid ${c.brd}`, flexWrap: 'wrap' }}>
            <div style={{ fontSize: 15, fontWeight: 500 }}>B.Tech, Mechanical Engineering</div>
            <div style={{ fontSize: 15, color: c.dim }}>GGSIPU</div>
            <div style={{ fontFamily: `'${M}',sans-serif`, fontWeight: 500, fontSize: 13, color: c.dim }}>2016 – 2020</div>
          </div>
        </div>

        {/* Certifications */}
        <div className="rv">
          <div style={{ fontFamily: `'${M}',sans-serif`, fontWeight: 500, fontSize: 12, color: c.acc, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 20 }}>Certifications</div>
          <div className="cert-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10 }}>
            {CERTS.map((cert) => (
              <a key={cert.name} href={cert.url} target="_blank" rel="noopener noreferrer" className="cert-card"
                style={{ padding: '18px 16px', background: c.card, border: `1px solid ${c.brd}`, borderRadius: 8, display: 'flex', flexDirection: 'column', gap: 8, color: 'inherit', textDecoration: 'none' }}
              >
                <div style={{ fontSize: 13, fontWeight: 500, lineHeight: 1.4, color: c.text }}>{cert.name}</div>
                <div style={{ fontFamily: `'${M}',sans-serif`, fontWeight: 500, fontSize: 12, color: c.acc }}>{cert.issuer}</div>
                <div style={{ fontSize: 12, color: c.dim, fontFamily: `'${M}',sans-serif`, fontWeight: 500, marginTop: 'auto' }}>
                  {cert.since ? `Since ${cert.since}` : 'Verified'}
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ─── RESUME ─── */}
      <section id="resume" ref={resumeRef} style={{ padding: '0 clamp(20px,4vw,64px) 56px', maxWidth: 1320, margin: '0 auto' }}>
        <div className="rv resume-bar" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '28px 32px', background: c.card, border: `1px solid ${c.brd}`, borderRadius: 10, borderLeft: `3px solid ${c.acc}` }}>
          <div>
            <div style={{ fontFamily: `'${M}',sans-serif`, fontWeight: 500, fontSize: 12, color: c.acc, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 8 }}>Resume / CV</div>
            <div style={{ fontFamily: `'${F}',sans-serif`, fontSize: 24, fontWeight: 700, lineHeight: 1.2 }}>Tushant Chaudhary</div>
            <div style={{ fontSize: 13, color: c.dim, marginTop: 4 }}>Product Manager · 6+ yrs · AI Products · Growth · Retail Tech</div>
          </div>
          <div className="resume-bar-btns" style={{ display: 'flex', gap: 10, flexShrink: 0 }}>
            <a href={RESUME_VIEW_URL} target="_blank" rel="noopener noreferrer"
              style={{ padding: '10px 22px', background: c.acc, color: c.bg, fontWeight: 600, fontSize: 13, borderRadius: 6, textDecoration: 'none' }}>View Resume ↗</a>
            <a href={RESUME_DOWNLOAD_URL} target="_blank" rel="noopener noreferrer" className="ghost-btn"
              style={{ padding: '10px 18px', border: `1px solid ${c.brd}`, color: c.text, fontWeight: 400, fontSize: 13, borderRadius: 6, textDecoration: 'none' }}>↓ Download</a>
          </div>
        </div>
      </section>

      {/* ─── EXPERIENCE ─── */}
      <section id="experience" ref={expRef} style={{ padding: '72px clamp(20px,4vw,64px)', maxWidth: 1320, margin: '0 auto' }}>
        <div className="rv" style={{ marginBottom: 60 }}>
          <div className="sec-label" style={{ fontFamily: `'${M}',sans-serif`, fontWeight: 500, fontSize: 12, color: c.acc, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 18 }}>Experience</div>
          <h2 className="sec-h2" style={{ fontFamily: `'${F}',sans-serif`, fontSize: 'clamp(28px,3.9vw,52px)', lineHeight: 1.05, fontWeight: 700, letterSpacing: '-0.03em' }}>Where I've built.</h2>
        </div>
        <div style={{ display: 'flex', gap: 32 }}>
          <ExpRail active={activeExp} count={EXP.length} c={c} />
          <div className="stg" style={{ flex: 1, minWidth: 0 }}>
          {EXP.map((e, i) => (
            <div key={i} ref={(el) => (expRowRefs.current[i] = el)} data-exp-idx={i} className="rv" style={{ padding: '48px 0', borderBottom: `1px solid ${c.brd}` }}>
              <div className="exp-row" style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: '0 48px' }}>
                <div>
                  <div style={{ fontFamily: `'${M}',sans-serif`, fontWeight: 500, fontSize: 12, color: c.acc, marginBottom: 12 }}>{e.period}</div>
                  <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 5 }}>{e.role}</div>
                  <div style={{ fontSize: 15, color: c.dim }}>{e.co}</div>
                  <div style={{ fontSize: 13, color: c.dim, marginTop: 3 }}>{e.loc}</div>
                </div>
                <div>
                  <p style={{ fontSize: 15, color: c.dim, lineHeight: 1.85, marginBottom: 22 }}>{e.desc}</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    {e.hl.map((h, j) => (
                      <div key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                        <span style={{ fontFamily: `'${M}',sans-serif`, fontWeight: 500, fontSize: 12, color: c.acc, background: 'rgba(37,107,255,.09)', padding: '3px 9px', borderRadius: 3, whiteSpace: 'nowrap', marginTop: 3, minWidth: 82, textAlign: 'center', flexShrink: 0 }}>{h.m}</span>
                        <span style={{ fontSize: 15, color: c.text, lineHeight: 1.7 }}>{h.t}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
          </div>
        </div>
      </section>

      {/* ─── PROJECTS ─── */}
      <section id="projects" ref={projRef} style={{ padding: '72px clamp(20px,4vw,64px)', maxWidth: 1320, margin: '0 auto' }}>
        <div className="rv" style={{ marginBottom: 60 }}>
          <div className="sec-label" style={{ fontFamily: `'${M}',sans-serif`, fontWeight: 500, fontSize: 12, color: c.acc, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 18 }}>Projects</div>
          <h2 className="sec-h2" style={{ fontFamily: `'${F}',sans-serif`, fontSize: 'clamp(28px,3.9vw,52px)', lineHeight: 1.05, fontWeight: 700, letterSpacing: '-0.03em' }}>What I've shipped.</h2>
          <p style={{ fontSize: 15, color: c.dim, marginTop: 14, maxWidth: 480 }}>Real work, real constraints, real outcomes. Each with measurable impact.</p>
        </div>

        {/* Column headers */}
        <div className="proj-header" style={{ display: 'grid', gridTemplateColumns: '52px 1fr 180px', gap: '0 36px', padding: '0 0 14px', borderBottom: `1px solid ${c.brd}` }}>
          <span style={{ fontFamily: `'${M}',sans-serif`, fontWeight: 500, fontSize: 12, color: c.dim, letterSpacing: '0.1em', textTransform: 'uppercase' }}>#</span>
          <span style={{ fontFamily: `'${M}',sans-serif`, fontWeight: 500, fontSize: 12, color: c.dim, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Project</span>
          <span style={{ fontFamily: `'${M}',sans-serif`, fontWeight: 500, fontSize: 12, color: c.dim, letterSpacing: '0.1em', textTransform: 'uppercase', textAlign: 'right' }}>Domain</span>
        </div>

        <div className="stg">
          {PROJ.map((p, i) => <ProjectRow key={i} p={p} i={i} c={c} F={F} M={M} docs={PM_ARTIFACTS[p.title]} setActiveDoc={setActiveDoc} />)}
        </div>
      </section>

      {/* ─── AI LAB ─── */}
      <section id="ai-lab" ref={aiRef} style={{ padding: '72px clamp(20px,4vw,64px)', background: `linear-gradient(180deg,${c.bg} 0%,rgba(37,107,255,.025) 50%,${c.bg} 100%)` }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <div className="rv" style={{ marginBottom: 60 }}>
            <div className="sec-label" style={{ fontFamily: `'${M}',sans-serif`, fontWeight: 500, fontSize: 12, color: c.acc, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 18 }}>AI Lab</div>
            <h2 className="sec-h2" style={{ fontFamily: `'${F}',sans-serif`, fontSize: 'clamp(28px,3.9vw,52px)', lineHeight: 1.05, fontWeight: 700, letterSpacing: '-0.03em' }}>Building with AI.</h2>
            <p style={{ fontSize: 15, color: c.dim, marginTop: 14, maxWidth: 480 }}>Side projects exploring how LLMs and computer vision solve real product problems.</p>
          </div>
          <div className="stg ai-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {AI_P.map((p, i) => (
              <AiLabCard key={i} p={p} i={i} c={c} F={F} M={M} docs={PM_ARTIFACTS[p.title]} setActiveDoc={setActiveDoc} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── WRITING ─── */}
      <section id="writing" ref={writingRef} style={{ padding: '72px clamp(20px,4vw,64px)' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <div className="rv" style={{ marginBottom: 60 }}>
            <div className="sec-label" style={{ fontFamily: `'${M}',sans-serif`, fontWeight: 500, fontSize: 12, color: c.acc, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 18 }}>Writing</div>
            <h2 className="sec-h2" style={{ fontFamily: `'${F}',sans-serif`, fontSize: 'clamp(28px,3.9vw,52px)', lineHeight: 1.05, fontWeight: 700, letterSpacing: '-0.03em' }}>Failure Retrospectives.</h2>
            <p style={{ fontSize: 15, color: c.dim, marginTop: 14, maxWidth: 480 }}>The tests that failed, the features we killed, and what the data actually said. Published on Medium.</p>
          </div>
          <div className="stg">
            {RETROS.map((r) => (
              <div key={r.num} className="rv" style={{ padding: '48px 0', borderBottom: `1px solid ${c.brd}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                    <span style={{ fontFamily: `'${M}',sans-serif`, fontWeight: 500, fontSize: 12, color: c.acc, background: 'rgba(37,107,255,.1)', padding: '3px 9px', borderRadius: 3 }}>RETRO {r.num}</span>
                    {r.tags.map((tag) => (
                      <span key={tag} style={{ fontFamily: `'${M}',sans-serif`, fontWeight: 500, fontSize: 12, color: c.dim, background: c.code, padding: '2px 7px', borderRadius: 3, border: `1px solid ${c.brd}` }}>{tag}</span>
                    ))}
                  </div>
                  <span style={{ fontFamily: `'${M}',sans-serif`, fontWeight: 500, fontSize: 12, color: c.dim }}>{r.date} · {r.readTime}</span>
                </div>
                <h3 style={{ fontFamily: `'${F}',sans-serif`, fontSize: 'clamp(22px,2.5vw,30px)', lineHeight: 1.2, fontWeight: 700, marginBottom: 16, maxWidth: 760 }}>{r.title}</h3>
                <p style={{ fontSize: 15, color: c.dim, lineHeight: 1.85, marginBottom: 26, maxWidth: 720 }}>{r.hook}</p>
                <blockquote style={{ margin: '0 0 26px', padding: '14px 20px', borderLeft: `2px solid ${c.acc}`, background: 'rgba(37,107,255,.03)', borderRadius: '0 6px 6px 0', maxWidth: 720 }}>
                  <p style={{ fontSize: 15, color: c.text, lineHeight: 1.8, fontStyle: 'italic' }}>"{r.quote}"</p>
                </blockquote>
                <div style={{ marginBottom: 32 }}>
                  <div style={{ fontFamily: `'${M}',sans-serif`, fontWeight: 500, fontSize: 12, color: c.acc, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 16 }}>Key Learnings</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 720 }}>
                    {r.learnings.map((l, i) => (
                      <div key={i} style={{ display: 'flex', gap: 18, alignItems: 'flex-start' }}>
                        <span style={{ fontFamily: `'${M}',sans-serif`, fontWeight: 500, fontSize: 12, color: c.acc, flexShrink: 0, paddingTop: 2 }}>{String(i + 1).padStart(2, '0')}</span>
                        <p style={{ fontSize: 15, color: c.dim, lineHeight: 1.75 }}>{l}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <a href={r.url} target="_blank" rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '10px 22px', border: `1px solid ${c.acc}`, color: c.acc, fontFamily: `'${M}',sans-serif`, fontWeight: 500, fontSize: 13, borderRadius: 6, textDecoration: 'none', transition: 'background .2s, color .2s' }}
                  onMouseEnter={e => { e.currentTarget.style.background = c.acc; e.currentTarget.style.color = c.bg }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = c.acc }}
                >Read on Medium ↗</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CONTACT ─── */}
      <section id="contact" ref={contactRef} style={{ padding: '72px clamp(20px,4vw,64px) 64px', maxWidth: 1320, margin: '0 auto' }}>
        <div className="rv" style={{ maxWidth: 680 }}>
          <div className="sec-label" style={{ fontFamily: `'${M}',sans-serif`, fontWeight: 500, fontSize: 12, color: c.acc, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 24 }}>Contact</div>
          <h2 className="sec-h2" style={{ fontFamily: `'${F}',sans-serif`, fontSize: 'clamp(38px,5.4vw,64px)', lineHeight: 0.98, fontWeight: 700, letterSpacing: '-0.035em', marginBottom: 32 }}>
            Let's build<br />something<br /><span style={{ color: c.acc }}>together.</span>
          </h2>
          <p style={{ fontSize: 16, color: c.dim, lineHeight: 1.85, marginBottom: 48, maxWidth: 440 }}>
            Actively exploring PM roles in high-growth companies. Open to conversations about product, AI, or interesting problems.
          </p>
          <div className="contact-links" style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <motion.a href="mailto:tushant4902@gmail.com"
              onMouseMove={contactMag.onMouseMove}
              onMouseLeave={contactMag.onMouseLeave}
              style={{ padding: '13px 28px', background: c.acc, color: c.bg, fontWeight: 600, fontSize: 15, borderRadius: 6, textDecoration: 'none', ...contactMag.style }}
            >tushant4902@gmail.com</motion.a>
            <a href="https://linkedin.com/in/tushant08" target="_blank" rel="noopener noreferrer" className="ghost-btn"
              style={{ padding: '13px 28px', border: `1px solid ${c.brd}`, color: c.text, fontWeight: 400, fontSize: 15, borderRadius: 6, textDecoration: 'none' }}
            >LinkedIn →</a>
            <a href="tel:+918287633257" className="ghost-btn"
              style={{ padding: '13px 28px', border: `1px solid ${c.brd}`, color: c.text, fontWeight: 400, fontSize: 15, borderRadius: 6, textDecoration: 'none' }}
            >+91-8287633257</a>
          </div>
        </div>

        <div className="footer-row" style={{ marginTop: 80, paddingTop: 28, borderTop: `1px solid ${c.brd}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <span style={{ fontFamily: `'${F}',sans-serif`, fontWeight: 700, fontSize: 18, color: c.dim }}>TC<span style={{ color: c.acc }}>.</span></span>
          <div style={{ display: 'flex', gap: 24 }}>
            <a href="mailto:tushant4902@gmail.com"
              style={{ fontSize: 13, color: c.dim, fontFamily: `'${M}',sans-serif`, fontWeight: 500, textDecoration: 'none', transition: 'color .2s' }}
              onMouseEnter={e => e.currentTarget.style.color = c.text}
              onMouseLeave={e => e.currentTarget.style.color = c.dim}
            >Email</a>
            <a href="https://linkedin.com/in/tushant08"
              style={{ fontSize: 13, color: c.dim, fontFamily: `'${M}',sans-serif`, fontWeight: 500, textDecoration: 'none', transition: 'color .2s' }}
              onMouseEnter={e => e.currentTarget.style.color = c.text}
              onMouseLeave={e => e.currentTarget.style.color = c.dim}
            >LinkedIn</a>
          </div>
          <span style={{ fontSize: 12, color: c.dim, fontFamily: `'${M}',sans-serif` }}>© 2026 Tushant Chaudhary</span>
        </div>
      </section>

      {/* ─── DOC MODAL ─── */}
      <AnimatePresence>
        {activeDoc && (
          <DocModal
            key="doc-modal"
            activeDoc={activeDoc}
            setActiveDoc={setActiveDoc}
            allDocs={PM_ARTIFACTS[activeDoc.projectTitle]}
            c={c}
          />
        )}
      </AnimatePresence>

      {/* ─── FLOATING RESUME BUTTON ─── */}
      <a
        href={RESUME_VIEW_URL}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          position: 'fixed', bottom: 28, right: 24, zIndex: 200,
          display: 'flex', alignItems: 'center', gap: 7,
          padding: '10px 20px',
          background: c.card,
          border: `1px solid ${c.acc}`,
          borderRadius: 8,
          color: c.acc,
          fontFamily: `'${M}',sans-serif`,
          fontSize: 13,
          fontWeight: 600,
          letterSpacing: '0.06em',
          textDecoration: 'none',
          boxShadow: '0 4px 20px rgba(32,34,31,.18)',
          opacity: scrolled ? 1 : 0,
          pointerEvents: scrolled ? 'auto' : 'none',
          transition: 'opacity .35s, transform .2s',
        }}
        onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
      >
        ↓ Resume
      </a>
    </div>
  )
}
