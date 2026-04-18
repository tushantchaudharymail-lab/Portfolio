import React, { useState, useEffect, useRef } from 'react'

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

/* ═══════════════════════ DATA ═══════════════════════ */

const NAV = ['About', 'Experience', 'Projects', 'AI Lab', 'Writing', 'Contact']

const RESUME_VIEW_URL = 'https://drive.google.com/file/d/1kbcpwYXKm4u2vWdE3JhhQeVOEBGgQmw9/view?usp=sharing'
const RESUME_DOWNLOAD_URL = 'https://drive.google.com/uc?export=download&id=1kbcpwYXKm4u2vWdE3JhhQeVOEBGgQmw9'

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
    period: 'June 2024 - Present',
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
    period: 'April 2022 - June 2024',
    desc: "Consumer e-commerce marketplace: personalization, A/B experimentation, subscriptions, and multilingual expansion across 400K+ monthly users.",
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
    period: 'January 2020 - March 2022',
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
    problem: "Generic recommendations to 400K monthly users: low engagement, missed personalization.",
    approach: 'Revamped with improved signals: browsing history, purchase patterns, category affinity. Ran large-scale A/B tests.',
    outcome: '6% lift in conversions → estimated 40M annual incremental GMV.',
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
    outcome: 'Dropped unusable submission rate from 12% to under 8% across 7M+ daily images, improving downstream AI accuracy.',
    tools: ['AI/ML Pipeline', 'Product Spec', 'Jira', 'Figma'],
  },
  {
    tag: 'Localization · Growth', title: 'Vernacular Language Expansion',
    problem: "Single-language experience excluded millions in Tier 2/3 cities.",
    approach: 'Rolled out 8+ languages. Analysed engagement patterns to guide language prioritisation and measure post-launch adoption.',
    outcome: 'Drove measurable increase in user adoption across Tier 2 & 3 cities post-launch.',
    tools: ['User Research', 'Google Analytics', 'Jira'],
  },
  {
    tag: 'E-commerce · Spec', title: 'Single-SKU DIY E-commerce Spec',
    problem: 'Freelance client needed a complete product spec for a single-SKU storefront before developer handoff.',
    approach: 'Authored full requirements document covering user flows, admin panel, payments, and inventory management.',
    outcome: 'Handed off production-ready spec to freelance developer. Zero ambiguity on scope, edge cases, and API contracts.',
    tools: ['Spec Writing', 'User Flows', 'API Design', 'Jira'],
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
  { emoji: '🔍', title: 'RetailShelf AI', sub: 'Shelf Compliance Checker', desc: 'Upload a shelf photo → AI identifies SKU placement, planogram compliance, and out-of-stock signals.', why: 'Extends my VGRT image quality work into proactive shelf intelligence.', tech: ['Claude Vision API', 'React', 'Product Spec'], status: 'Live', url: 'https://retailshelfai.vercel.app/#/login' },
  { emoji: '💬', title: 'QueryCraftLab', sub: 'Natural Language → SQL', desc: 'Business users type plain English and get valid SQL queries + formatted results. No SQL knowledge required.', why: 'Combines my deep SQL skills with LLM capabilities, democratizing data access for non-technical teams.', tech: ['Claude API', 'SQL', 'React', 'Vercel'], status: 'Live', url: 'https://querycraftlab.vercel.app/' },
  { emoji: '📞', title: 'CallHub AI Layer', sub: 'Outbound Campaign Intelligence', desc: 'React prototype adding 6 AI features to an existing call center platform: automated QA scoring (100% call coverage vs 2% manual), predictive contact ordering (+11.4pp answer rate lift), real-time TCPA compliance coaching, and auto-generated post-campaign reports in 30 min vs a 2-5 day manual baseline.', why: 'Most PM candidates spec features. This project pairs a working prototype with discovery research, a 13-competitor market teardown, an OKR framework with a defined North Star metric, and a per-call revenue model with unit economics. The full PM loop, documented.', tech: ['React', 'AI/LLM', 'Competitive Research', 'Revenue Modelling', 'OKR Framework'], status: 'Live', url: 'https://callhub-ai-prototype.vercel.app/' },
  { emoji: '📲', title: 'NotifyIQ', sub: 'AI Notification Recommender', desc: 'AI suggests copy variants, optimal send times, and target segmentation with confidence scores.', why: 'Extends my notification system work, showing how products can be AI-augmented.', tech: ['Claude API', 'React', 'Structured Outputs'], status: 'Planned' },
  { emoji: '📝', title: 'SpecLint', sub: 'PRD & User Story Reviewer', desc: 'Paste a user story → AI flags missing edge cases, ambiguous criteria, and NFR gaps.', why: 'Codifies rigorous PM craft standards into a reusable tool.', tech: ['Claude API', 'React', 'Prompt Eng.'], status: 'Planned' },
]

const PM_ARTIFACTS = {
  'RetailShelf AI': [
    { key: 'prd',     label: 'PRD',                chipLabel: 'PRD',            content: retailPRD },
    { key: 'comp',    label: 'Competitor Analysis', chipLabel: 'Comp. Analysis', content: retailComp },
    { key: 'roadmap', label: 'Roadmap',             chipLabel: 'Roadmap',        content: retailRoadmap },
    { key: 'stories', label: 'User Stories',        chipLabel: 'User Stories',   content: retailStories },
  ],
  'QueryCraftLab': [
    { key: 'prd',     label: 'PRD',                chipLabel: 'PRD',            content: queryCraftPRD },
  ],
  'CallHub AI Layer': [
    { key: 'discovery', label: 'Discovery',           chipLabel: 'Discovery',      content: callhubDiscovery },
    { key: 'prd',       label: 'PRD',                 chipLabel: 'PRD',            content: callhubPRD },
    { key: 'metrics',   label: 'Metrics & OKRs',      chipLabel: 'Metrics',        content: callhubMetrics },
    { key: 'comp',      label: 'Competitive Analysis', chipLabel: 'Comp. Analysis', content: callhubComp },
    { key: 'revenue',   label: 'Revenue Model',        chipLabel: 'Revenue Model',  content: callhubRevenue },
  ],
}

/* ═══════════════════════ HOOKS ═══════════════════════ */

function useReveal() {
  const ref = useRef()
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((x) => { if (x.isIntersecting) x.target.classList.add('vis') }),
      { threshold: 0.08 }
    )
    if (ref.current) ref.current.querySelectorAll('.rv').forEach((c) => obs.observe(c))
    return () => obs.disconnect()
  }, [])
  return ref
}

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

/* ═══════════════════════ MARKDOWN ═══════════════════════ */

function renderMarkdown(raw, c) {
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
        return <code key={idx} style={{ fontFamily: `'${M}',monospace`, fontSize: '0.88em', color: c.acc, background: c.code, padding: '1px 5px', borderRadius: 3 }}>{part.slice(1, -1)}</code>
      return part
    }).filter(Boolean)
  }

  while (i < lines.length) {
    const line = lines[i]

    // Fenced code block
    if (line.trim().startsWith('```')) {
      const codeLines = []
      i++
      while (i < lines.length && !lines[i].trim().startsWith('```')) { codeLines.push(lines[i]); i++ }
      elements.push(
        <pre key={key++} style={{ background: c.code, border: `1px solid ${c.brd}`, borderRadius: 6, padding: '14px 16px', overflowX: 'auto', margin: '14px 0', fontSize: 12, lineHeight: 1.6, fontFamily: `'${M}',monospace`, color: '#a8b5c8', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
          <code>{codeLines.join('\n')}</code>
        </pre>
      )
      i++; continue
    }

    // Table
    if (line.startsWith('|')) {
      const tableLines = []
      while (i < lines.length && lines[i].startsWith('|')) { tableLines.push(lines[i]); i++ }
      const rows = tableLines.map(l => l.split('|').slice(1, -1).map(cell => cell.trim()))
      const isSep = (row) => row.every(cell => /^:?-+:?$/.test(cell))
      const headerRow = rows[0]
      const bodyRows = rows.filter((r, idx) => idx > 0 && !isSep(r))
      elements.push(
        <div key={key++} style={{ overflowX: 'auto', margin: '14px 0' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
            <thead>
              <tr>{headerRow.map((cell, ci) => <th key={ci} style={{ padding: '8px 12px', borderBottom: `1px solid ${c.acc}`, textAlign: 'left', fontFamily: `'${M}',monospace`, fontSize: 10, color: c.acc, letterSpacing: '0.06em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{cell}</th>)}</tr>
            </thead>
            <tbody>
              {bodyRows.map((row, ri) => (
                <tr key={ri} style={{ borderBottom: `1px solid ${c.brd}` }}>
                  {row.map((cell, ci) => <td key={ci} style={{ padding: '8px 12px', fontSize: 12, color: ci === 0 ? c.text : c.dim, lineHeight: 1.55, verticalAlign: 'top' }}>{inlineFormat(cell)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
      continue
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(line.trim())) {
      elements.push(<hr key={key++} style={{ border: 'none', borderTop: `1px solid ${c.brd}`, margin: '20px 0' }} />)
      i++; continue
    }

    // Blockquote
    if (line.startsWith('> ')) {
      const qLines = []
      while (i < lines.length && lines[i].startsWith('> ')) { qLines.push(lines[i].slice(2)); i++ }
      elements.push(
        <blockquote key={key++} style={{ margin: '12px 0', padding: '10px 16px', borderLeft: `3px solid ${c.acc}`, background: 'rgba(212,168,83,.04)', borderRadius: '0 5px 5px 0', color: c.dim, fontSize: 13, lineHeight: 1.65, fontStyle: 'italic' }}>
          {qLines.map((ql, qi) => <p key={qi}>{inlineFormat(ql)}</p>)}
        </blockquote>
      )
      continue
    }

    // Headings
    const h4 = line.match(/^#### (.+)/); if (h4) { elements.push(<p key={key++} style={{ fontFamily: `'${M}',monospace`, fontSize: 9, color: c.acc, letterSpacing: '0.12em', textTransform: 'uppercase', margin: '18px 0 6px' }}>{h4[1]}</p>); i++; continue }
    const h3 = line.match(/^### (.+)/);  if (h3) { elements.push(<h4 key={key++} style={{ fontSize: 14, fontWeight: 600, color: c.text, margin: '20px 0 8px', lineHeight: 1.3 }}>{inlineFormat(h3[1])}</h4>); i++; continue }
    const h2 = line.match(/^## (.+)/);   if (h2) { elements.push(<h3 key={key++} style={{ fontFamily: `'${F}',serif`, fontSize: 20, fontWeight: 400, color: c.text, margin: '28px 0 10px', lineHeight: 1.2 }}>{inlineFormat(h2[1])}</h3>); i++; continue }
    const h1 = line.match(/^# (.+)/);    if (h1) { elements.push(<h2 key={key++} style={{ fontFamily: `'${F}',serif`, fontSize: 26, fontWeight: 400, color: c.text, margin: '0 0 16px', lineHeight: 1.15 }}>{inlineFormat(h1[1])}</h2>); i++; continue }

    // Unordered list
    if (line.startsWith('- ') || line.startsWith('* ')) {
      const items = []
      while (i < lines.length && (lines[i].startsWith('- ') || lines[i].startsWith('* '))) { items.push(lines[i].slice(2)); i++ }
      elements.push(
        <ul key={key++} style={{ margin: '8px 0', paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 5 }}>
          {items.map((item, ii) => <li key={ii} style={{ fontSize: 13, color: c.dim, lineHeight: 1.65 }}>{inlineFormat(item)}</li>)}
        </ul>
      )
      continue
    }

    // Ordered list
    if (/^\d+\.\s/.test(line)) {
      const items = []
      while (i < lines.length && /^\d+\.\s/.test(lines[i])) { items.push(lines[i].replace(/^\d+\.\s/, '')); i++ }
      elements.push(
        <ol key={key++} style={{ margin: '8px 0', paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 5 }}>
          {items.map((item, ii) => <li key={ii} style={{ fontSize: 13, color: c.dim, lineHeight: 1.65 }}>{inlineFormat(item)}</li>)}
        </ol>
      )
      continue
    }

    // Empty line
    if (line.trim() === '') { i++; continue }

    // Paragraph
    elements.push(<p key={key++} style={{ fontSize: 13, color: c.dim, lineHeight: 1.75, margin: '5px 0' }}>{inlineFormat(line)}</p>)
    i++
  }

  return elements
}

/* ═══════════════════════ DOC MODAL ═══════════════════════ */

function DocModal({ activeDoc, setActiveDoc, allDocs, c }) {
  const M = 'JetBrains Mono'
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
    <div
      style={{ position: 'fixed', inset: 0, zIndex: 300, background: 'rgba(12,11,9,.88)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', padding: '24px 16px', overflowY: 'auto' }}
      onClick={() => setActiveDoc(null)}
    >
      <div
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
                style={{ fontSize: 9, fontFamily: `'${M}',monospace`, padding: '3px 9px', borderRadius: 3, cursor: 'pointer', border: `1px solid ${d.key === activeDoc.key ? c.acc : c.brd}`, color: d.key === activeDoc.key ? c.acc : c.dim, background: d.key === activeDoc.key ? 'rgba(212,168,83,.1)' : 'transparent', transition: 'all .15s' }}
              >{d.chipLabel}</span>
            ))}
          </div>
          <span
            onClick={() => setActiveDoc(null)}
            style={{ fontFamily: `'${M}',monospace`, fontSize: 10, color: c.dim, cursor: 'pointer', padding: '4px 10px', border: `1px solid ${c.brd}`, borderRadius: 4, flexShrink: 0 }}
          >ESC ×</span>
        </div>
        <div ref={scrollRef} className="doc-modal-scroll" style={{ overflowY: 'auto', padding: '28px 32px', flexGrow: 1 }}>
          <div style={{ fontFamily: `'${M}',monospace`, fontSize: 9, color: c.acc, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ width: 14, height: 1, background: c.acc, display: 'inline-block' }} />{activeDoc.label}
          </div>
          {renderMarkdown(activeDoc.content, c)}
        </div>
      </div>
    </div>
  )
}

/* ═══════════════════════ APP ═══════════════════════ */

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [activeDoc, setActiveDoc] = useState(null)
  const aboutRef = useReveal()
  const resumeRef = useReveal()
  const expRef = useReveal()
  const projRef = useReveal()
  const aiRef = useReveal()
  const writingRef = useReveal()
  const contactRef = useReveal()

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', h)
    return () => window.removeEventListener('scroll', h)
  }, [])

  const F = 'Instrument Serif'
  const S = 'DM Sans'
  const M = 'JetBrains Mono'
  const c = { bg: '#0C0B09', card: '#151412', text: '#E8E2D6', dim: '#9A9385', acc: '#D4A853', brd: '#2A2722', code: '#1A1916', grn: '#4ade80' }

  return (
    <div style={{ fontFamily: `'${S}',sans-serif`, background: c.bg, color: c.text, lineHeight: 1.65, minHeight: '100vh', overflowX: 'hidden' }}>
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        ::selection { background: ${c.acc}; color: ${c.bg}; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: ${c.bg}; }
        ::-webkit-scrollbar-thumb { background: ${c.brd}; border-radius: 3px; }
        a { color: ${c.acc}; text-decoration: none; transition: opacity .2s; }
        a:hover { opacity: .8; }
        .rv { opacity: 0; transform: translateY(28px); transition: opacity .65s cubic-bezier(.16,1,.3,1), transform .65s cubic-bezier(.16,1,.3,1); }
        .rv.vis { opacity: 1; transform: translateY(0); }
        .stg > .rv:nth-child(1) { transition-delay: 0ms; }
        .stg > .rv:nth-child(2) { transition-delay: 70ms; }
        .stg > .rv:nth-child(3) { transition-delay: 140ms; }
        .stg > .rv:nth-child(4) { transition-delay: 210ms; }
        .stg > .rv:nth-child(5) { transition-delay: 280ms; }
        .stg > .rv:nth-child(6) { transition-delay: 350ms; }
        .stg > .rv:nth-child(7) { transition-delay: 420ms; }
        .stg > .rv:nth-child(8) { transition-delay: 490ms; }
        .ch { transition: border-color .25s, transform .25s; }
        .ch:hover { border-color: ${c.acc} !important; transform: translateY(-3px); }
        @media (max-width: 768px) {
          nav > div:last-child > span { display: none; }
          nav > div:last-child { gap: 10px !important; }
          .two-col { grid-template-columns: 1fr !important; }
          .four-col { grid-template-columns: 1fr 1fr !important; }
          .exp-row { grid-template-columns: 1fr !important; gap: 10px !important; }
          .edu-bar { flex-direction: column !important; align-items: flex-start !important; gap: 14px !important; }
          .edu-divider { display: none !important; }
          .hero-stats { gap: 20px !important; margin-top: 28px !important; }
          .contact-links { flex-direction: column !important; align-items: stretch !important; }
          .contact-links a { text-align: center !important; }
          .footer-row { flex-direction: column !important; align-items: flex-start !important; gap: 12px !important; }
          #hero { padding-top: 72px !important; padding-bottom: 24px !important; min-height: auto !important; }
          #about, #experience, #projects, #contact { padding-top: 36px !important; padding-bottom: 36px !important; }
          #ai-lab { padding-top: 36px !important; padding-bottom: 36px !important; }
          .cert-grid { grid-template-columns: 1fr 1fr !important; }
          .resume-bar { flex-direction: column !important; align-items: flex-start !important; gap: 16px !important; }
          .resume-bar-btns { justify-content: flex-start !important; }
          #contact { padding-bottom: 88px !important; }
        }
        .doc-modal-scroll::-webkit-scrollbar { width: 4px; }
        .doc-modal-scroll::-webkit-scrollbar-thumb { background: #2A2722; border-radius: 2px; }
        @media (max-width: 768px) {
          .doc-modal-panel { border-radius: 8px !important; }
          .doc-modal-scroll { padding: 20px 16px !important; }
        }
      `}</style>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        padding: '0 clamp(16px,3vw,48px)', height: 52,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: scrolled ? 'rgba(12,11,9,.94)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? `1px solid ${c.brd}` : '1px solid transparent',
        transition: 'all .3s',
      }}>
        <span onClick={() => scrollTo('hero')} style={{ fontFamily: `'${F}',serif`, fontSize: 22, color: c.text, cursor: 'pointer' }}>
          TC<span style={{ color: c.acc }}>.</span>
        </span>
        <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
          {NAV.map((n) => (
            <span
              key={n}
              onClick={() => scrollTo(n.toLowerCase().replace(' ', '-'))}
              style={{ fontFamily: `'${S}',sans-serif`, fontSize: 11, fontWeight: 500, color: c.dim, letterSpacing: '0.05em', textTransform: 'uppercase', cursor: 'pointer' }}
            >{n}</span>
          ))}
          <a href="mailto:tushant4902@gmail.com" style={{ padding: '7px 16px', background: c.acc, color: c.bg, fontWeight: 600, fontSize: 11, borderRadius: 5, textDecoration: 'none' }}>Hire Me</a>
        </div>
      </nav>

      {/* ─── HERO ─── */}
      <section id="hero" style={{ minHeight: '20vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '80px clamp(16px,3vw,48px) 36px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, right: 0, width: '45%', height: '100%', backgroundImage: `radial-gradient(circle at 1px 1px,${c.brd} 1px,transparent 0)`, backgroundSize: '36px 36px', opacity: .3 }} />
        <div style={{ position: 'absolute', top: '15%', right: '8%', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle,rgba(212,168,83,.07) 0%,transparent 70%)', filter: 'blur(50px)' }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: 840 }}>
          <div style={{ fontFamily: `'${M}',monospace`, fontSize: 12, color: c.acc, letterSpacing: '0.1em', marginBottom: 20, textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ width: 24, height: 1, background: c.acc, display: 'inline-block' }} />Product Manager · AI Products · Growth
          </div>
          <h1 style={{ fontFamily: `'${F}',serif`, fontSize: 'clamp(42px,7vw,80px)', lineHeight: 1.05, letterSpacing: '-0.03em', marginBottom: 24, fontWeight: 400 }}>
            Tushant<br /><span style={{ color: c.acc }}>Chaudhary</span>
          </h1>
          <p style={{ fontSize: 17, lineHeight: 1.75, color: c.dim, maxWidth: 560, marginBottom: 32 }}>
            Product Manager with <strong style={{ color: c.text }}>6+ years</strong> across B2B SaaS, retail-tech, and consumer e-commerce. Technical PM who <strong style={{ color: c.text }}>writes SQL, prototypes in React, and designs APIs</strong>. Comfortable moving from spec to working prototype before engineering handoff.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <span onClick={() => scrollTo('projects')} style={{ padding: '12px 24px', background: c.acc, color: c.bg, fontWeight: 600, fontSize: 13, borderRadius: 6, cursor: 'pointer' }}>View My Work ↓</span>
            <span onClick={() => scrollTo('contact')} style={{ padding: '12px 24px', border: `1px solid ${c.brd}`, color: c.text, fontWeight: 500, fontSize: 13, borderRadius: 6, cursor: 'pointer' }}>Get in Touch</span>
          </div>
        </div>
        <div className="hero-stats" style={{ display: 'flex', gap: 'clamp(24px,4vw,48px)', marginTop: 40, paddingTop: 20, borderTop: `1px solid ${c.brd}`, position: 'relative', zIndex: 1, flexWrap: 'wrap' }}>
          {[['6+', 'Years in Product'], ['7M+', 'Daily Submissions'], ['B2B+B2C', 'Domains'], ['1M+', 'Records/Month']].map(([v, l]) => (
            <div key={l}>
              <div style={{ fontFamily: `'${F}',serif`, fontSize: 26, color: c.acc, lineHeight: 1.2 }}>{v}</div>
              <div style={{ fontSize: 10, color: c.dim, marginTop: 3 }}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── ABOUT ─── */}
      <section id="about" ref={aboutRef} style={{ padding: '56px clamp(16px,3vw,48px)', maxWidth: 1100, margin: '0 auto' }}>
        <div className="rv">
          <div style={{ fontFamily: `'${M}',monospace`, fontSize: 11, color: c.acc, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ width: 18, height: 1, background: c.acc, display: 'inline-block' }} />01: About
          </div>
          <h2 style={{ fontFamily: `'${F}',serif`, fontSize: 'clamp(28px,4vw,48px)', lineHeight: 1.15, letterSpacing: '-0.02em', fontWeight: 400 }}>Data-driven PM who ships.</h2>
          <p style={{ fontSize: 15, color: c.dim, marginTop: 10, maxWidth: 520 }}>From product discovery through delivery. I own outcomes, not just outputs.</p>
        </div>
        <div className="rv two-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, marginTop: 24, marginBottom: 28 }}>
          <p style={{ fontSize: 14, color: c.dim, lineHeight: 1.85 }}>Strongest on <strong style={{ color: c.text }}>workflow products</strong> with tight requirements, edge-case rigour, and data instrumentation. I write SQL, build React prototypes, and design APIs, moving from spec to working prototype before engineering handoff. At <strong style={{ color: c.text }}>Vision Group Retail</strong>, I own B2B SaaS modules handling 7M+ daily field submissions for FMCG teams.</p>
          <p style={{ fontSize: 14, color: c.dim, lineHeight: 1.85 }}>At <strong style={{ color: c.text }}>Snapdeal</strong>, I ran SQL clickstream analysis, designed large-scale A/B tests, and shipped personalization changes across 400K+ monthly users. Certified in <strong style={{ color: c.text }}>Product Analytics and Product-led Growth</strong> (Pendo), Generative AI for PMs (LinkedIn), and Product Management (Duke CE). Drawn to <strong style={{ color: c.text }}>high-growth environments</strong> where product decisions compound at scale.</p>
        </div>
        <div className="rv">
          <div style={{ fontFamily: `'${M}',monospace`, fontSize: 11, color: c.acc, letterSpacing: '0.08em', marginBottom: 16, textTransform: 'uppercase' }}>Technical Toolkit</div>
          <div className="stg four-col" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
            {TOOLKIT.map((t) => (
              <div key={t.l} className="rv ch" style={{ padding: '14px 16px', background: c.card, border: `1px solid ${c.brd}`, borderRadius: 7, cursor: 'default' }}>
                <div style={{ fontWeight: 600, fontSize: 12, marginBottom: 4 }}>{t.l}</div>
                <div style={{ fontSize: 10, color: c.dim, lineHeight: 1.5 }}>{t.d}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="rv" style={{ marginTop: 28, padding: '18px 24px', background: c.card, border: `1px solid ${c.brd}`, borderRadius: 8, display: 'inline-flex', alignItems: 'center', gap: 12 }}>
          <div style={{ fontFamily: `'${M}',monospace`, fontSize: 9, color: c.acc, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Education</div>
          <div style={{ width: 1, height: 28, background: c.brd }} />
          <div>
            <div style={{ fontSize: 13, fontWeight: 500 }}>B.Tech (Mechanical Engineering)</div>
            <div style={{ fontSize: 11, color: c.dim }}>GGSIPU · 2016–2020</div>
          </div>
        </div>
        <div className="rv" style={{ marginTop: 20 }}>
          <div style={{ fontFamily: `'${M}',monospace`, fontSize: 11, color: c.acc, letterSpacing: '0.08em', marginBottom: 14, textTransform: 'uppercase' }}>Certifications</div>
          <div className="stg cert-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8 }}>
            {CERTS.map((cert) => (
              <a key={cert.name} href={cert.url} target="_blank" rel="noopener noreferrer"
                className="rv ch"
                style={{ padding: '14px 14px', background: c.card, border: `1px solid ${c.brd}`, borderRadius: 7, textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div style={{ fontSize: 11, fontWeight: 600, lineHeight: 1.4, color: c.text }}>{cert.name}</div>
                <div style={{ fontFamily: `'${M}',monospace`, fontSize: 9, color: c.acc }}>{cert.issuer}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 'auto' }}>
                  <span style={{ fontSize: 9, color: c.dim, fontFamily: `'${M}',monospace` }}>{cert.since ? `Since ${cert.since}` : 'Verified'}</span>
                  <span style={{ fontSize: 8, color: '#4ade80', background: 'rgba(74,222,128,.1)', padding: '1px 5px', borderRadius: 3, fontFamily: `'${M}',monospace`, marginLeft: 'auto' }}>No Expiry</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ─── RESUME ─── */}
      <section id="resume" ref={resumeRef} style={{ padding: '0 clamp(16px,3vw,48px) 36px', maxWidth: 1100, margin: '0 auto' }}>
        <div className="rv resume-bar" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 28px', background: c.card, border: `1px solid ${c.brd}`, borderRadius: 10, borderLeft: `3px solid ${c.acc}` }}>
          <div>
            <div style={{ fontFamily: `'${M}',monospace`, fontSize: 9, color: c.acc, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 6 }}>Resume / CV</div>
            <div style={{ fontFamily: `'${F}',serif`, fontSize: 20, fontWeight: 400, lineHeight: 1.2 }}>Tushant Chaudhary</div>
            <div style={{ fontSize: 12, color: c.dim, marginTop: 3 }}>Product Manager · 6+ yrs · AI Products · Growth · Retail Tech</div>
          </div>
          <div className="resume-bar-btns" style={{ display: 'flex', gap: 10, flexShrink: 0 }}>
            <a
              href={RESUME_VIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{ padding: '10px 20px', background: c.acc, color: c.bg, fontWeight: 600, fontSize: 12, borderRadius: 6, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 6 }}
            >View Resume ↗</a>
            <a
              href={RESUME_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{ padding: '10px 16px', border: `1px solid ${c.brd}`, color: c.text, fontWeight: 500, fontSize: 12, borderRadius: 6, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 5 }}
            >↓ Download</a>
          </div>
        </div>
      </section>

      {/* ─── EXPERIENCE ─── */}
      <section id="experience" ref={expRef} style={{ padding: '56px clamp(16px,3vw,48px)', maxWidth: 1100, margin: '0 auto' }}>
        <div className="rv">
          <div style={{ fontFamily: `'${M}',monospace`, fontSize: 11, color: c.acc, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ width: 18, height: 1, background: c.acc, display: 'inline-block' }} />02: Experience
          </div>
          <h2 style={{ fontFamily: `'${F}',serif`, fontSize: 'clamp(28px,4vw,48px)', lineHeight: 1.15, fontWeight: 400, marginBottom: 20 }}>Where I've built.</h2>
        </div>
        <div className="stg">
          {EXP.map((e, i) => (
            <div key={i} className="rv" style={{ padding: '28px 0', borderBottom: `1px solid ${c.brd}` }}>
              <div className="exp-row" style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 32 }}>
                <div>
                  <div style={{ fontFamily: `'${M}',monospace`, fontSize: 11, color: c.acc, marginBottom: 6 }}>{e.period}</div>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{e.role}</div>
                  <div style={{ fontSize: 13, color: c.dim }}>{e.co}</div>
                  <div style={{ fontSize: 11, color: c.dim, marginTop: 2 }}>{e.loc}</div>
                </div>
                <div>
                  <p style={{ fontSize: 14, color: c.dim, lineHeight: 1.7, marginBottom: 14 }}>{e.desc}</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {e.hl.map((h, j) => (
                      <div key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                        <span style={{ fontFamily: `'${M}',monospace`, fontSize: 10, color: c.acc, background: 'rgba(212,168,83,.08)', padding: '2px 7px', borderRadius: 3, whiteSpace: 'nowrap', marginTop: 2, minWidth: 82, textAlign: 'center' }}>{h.m}</span>
                        <span style={{ fontSize: 13, color: c.text, lineHeight: 1.6 }}>{h.t}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── PROJECTS ─── */}
      <section id="projects" ref={projRef} style={{ padding: '56px clamp(16px,3vw,48px)', maxWidth: 1100, margin: '0 auto' }}>
        <div className="rv">
          <div style={{ fontFamily: `'${M}',monospace`, fontSize: 11, color: c.acc, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ width: 18, height: 1, background: c.acc, display: 'inline-block' }} />03: Projects
          </div>
          <h2 style={{ fontFamily: `'${F}',serif`, fontSize: 'clamp(28px,4vw,48px)', lineHeight: 1.15, fontWeight: 400 }}>What I've shipped.</h2>
          <p style={{ fontSize: 14, color: c.dim, marginTop: 10, maxWidth: 520, marginBottom: 20 }}>Real work, real constraints, real outcomes. Each with measurable impact.</p>
        </div>
        <div className="stg two-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          {PROJ.map((p, i) => (
            <div key={i} className="rv ch" style={{ background: c.card, border: `1px solid ${c.brd}`, borderRadius: 9, padding: '24px 22px', display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <span style={{ fontFamily: `'${M}',monospace`, fontSize: 9, color: c.acc, letterSpacing: '0.08em', padding: '3px 8px', background: 'rgba(212,168,83,.1)', borderRadius: 3, textTransform: 'uppercase' }}>{p.tag}</span>
                <span style={{ fontFamily: `'${M}',monospace`, fontSize: 12, color: c.dim }}>{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 style={{ fontFamily: `'${F}',serif`, fontSize: 19, lineHeight: 1.25, marginBottom: 14, fontWeight: 400 }}>{p.title}</h3>
              {[['Problem', p.problem], ['Approach', p.approach], ['Outcome', p.outcome]].map(([l, t]) => (
                <div key={l} style={{ marginBottom: 9 }}>
                  <div style={{ fontFamily: `'${M}',monospace`, fontSize: 8, color: c.acc, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 2 }}>{l}</div>
                  <p style={{ fontSize: 12, color: c.dim, lineHeight: 1.6 }}>{t}</p>
                </div>
              ))}
              <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginTop: 'auto', paddingTop: 8 }}>
                {p.tools.map((t) => (
                  <span key={t} style={{ fontSize: 9, fontFamily: `'${M}',monospace`, color: c.dim, padding: '2px 7px', background: c.code, borderRadius: 3, border: `1px solid ${c.brd}` }}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── AI LAB ─── */}
      <section id="ai-lab" ref={aiRef} style={{ padding: '56px clamp(16px,3vw,48px)', background: 'linear-gradient(180deg,#0C0B09 0%,rgba(212,168,83,.03) 50%,#0C0B09 100%)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div className="rv">
            <div style={{ fontFamily: `'${M}',monospace`, fontSize: 11, color: c.acc, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ width: 18, height: 1, background: c.acc, display: 'inline-block' }} />04: AI Lab
            </div>
            <h2 style={{ fontFamily: `'${F}',serif`, fontSize: 'clamp(28px,4vw,48px)', lineHeight: 1.15, fontWeight: 400 }}>Building with AI.</h2>
            <p style={{ fontSize: 14, color: c.dim, marginTop: 10, maxWidth: 520, marginBottom: 20 }}>Side projects exploring how LLMs and computer vision solve real product problems.</p>
          </div>
          <div className="stg two-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {AI_P.map((p, i) => {
              const Tag = p.url ? 'a' : 'div'
              return (
                <Tag key={i} className="rv ch"
                  {...(p.url ? { href: p.url, target: '_blank', rel: 'noopener noreferrer' } : {})}
                  style={{ padding: '22px', background: c.card, border: `1px solid ${c.brd}`, borderRadius: 9, display: 'block', textDecoration: 'none', color: 'inherit', cursor: p.url ? 'pointer' : 'default' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                    <span style={{ fontSize: 26 }}>{p.emoji}</span>
                    <span style={{ fontFamily: `'${M}',monospace`, fontSize: 9, letterSpacing: '0.08em', padding: '3px 8px', borderRadius: 3, textTransform: 'uppercase', background: p.status === 'Live' ? 'rgba(74,222,128,.15)' : p.status === 'In Progress' ? 'rgba(212,168,83,.1)' : 'rgba(154,147,133,.1)', color: p.status === 'Live' ? c.grn : p.status === 'In Progress' ? c.acc : c.dim, border: p.status === 'Live' ? '1px solid rgba(74,222,128,.3)' : 'none' }}>{p.status === 'Live' ? '⬤ Live' : p.status}</span>
                  </div>
                  <h3 style={{ fontFamily: `'${F}',serif`, fontSize: 18, marginBottom: 2, fontWeight: 400 }}>{p.title}</h3>
                  <div style={{ fontSize: 11, color: c.acc, marginBottom: 12, fontFamily: `'${M}',monospace` }}>{p.sub}</div>
                  <p style={{ fontSize: 12, color: c.dim, lineHeight: 1.6, marginBottom: 14 }}>{p.desc}</p>
                  <div style={{ padding: '8px 12px', background: 'rgba(212,168,83,.04)', borderLeft: `2px solid ${c.acc}`, borderRadius: '0 5px 5px 0', marginBottom: 14 }}>
                    <div style={{ fontFamily: `'${M}',monospace`, fontSize: 8, color: c.acc, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 3 }}>Why this project</div>
                    <p style={{ fontSize: 11, color: c.text, lineHeight: 1.5 }}>{p.why}</p>
                  </div>
                  <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                    {p.tech.map((t) => (
                      <span key={t} style={{ fontSize: 9, fontFamily: `'${M}',monospace`, color: c.dim, padding: '2px 7px', background: c.code, borderRadius: 3, border: `1px solid ${c.brd}` }}>{t}</span>
                    ))}
                  </div>
                  {PM_ARTIFACTS[p.title] && (
                    <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginTop: 10, paddingTop: 10, borderTop: `1px solid ${c.brd}`, alignItems: 'center' }}>
                      <span style={{ fontSize: 8, fontFamily: `'${M}',monospace`, color: c.dim, letterSpacing: '0.08em', textTransform: 'uppercase', marginRight: 4, flexShrink: 0 }}>PM Docs</span>
                      {PM_ARTIFACTS[p.title].map((doc) => (
                        <span
                          key={doc.key}
                          onClick={(e) => { e.preventDefault(); e.stopPropagation(); setActiveDoc({ projectTitle: p.title, ...doc }) }}
                          style={{ fontSize: 9, fontFamily: `'${M}',monospace`, color: c.acc, padding: '3px 8px', background: 'rgba(212,168,83,.08)', borderRadius: 3, border: '1px solid rgba(212,168,83,.25)', cursor: 'pointer', transition: 'background .15s' }}
                          onMouseEnter={e => e.currentTarget.style.background = 'rgba(212,168,83,.18)'}
                          onMouseLeave={e => e.currentTarget.style.background = 'rgba(212,168,83,.08)'}
                        >{doc.chipLabel}</span>
                      ))}
                    </div>
                  )}
                </Tag>
              )
            })}
          </div>
        </div>
      </section>

      {/* ─── WRITING ─── */}
      <section id="writing" ref={writingRef} style={{ padding: '56px clamp(16px,3vw,48px)', background: 'linear-gradient(180deg,#0C0B09 0%,rgba(212,168,83,.02) 50%,#0C0B09 100%)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div className="rv">
            <div style={{ fontFamily: `'${M}',monospace`, fontSize: 11, color: c.acc, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ width: 18, height: 1, background: c.acc, display: 'inline-block' }} />05: Writing
            </div>
            <h2 style={{ fontFamily: `'${F}',serif`, fontSize: 'clamp(28px,4vw,48px)', lineHeight: 1.15, fontWeight: 400 }}>Failure Retrospectives.</h2>
            <p style={{ fontSize: 14, color: c.dim, marginTop: 10, maxWidth: 520, marginBottom: 28 }}>The tests that failed, the features we killed, and what the data actually said. Published on Medium.</p>
          </div>
          <div className="stg" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {RETROS.map((r) => (
              <div key={r.num} className="rv" style={{ background: c.card, border: `1px solid ${c.brd}`, borderRadius: 10, overflow: 'hidden' }}>
                <div style={{ borderLeft: `3px solid ${c.acc}`, padding: '28px 28px 24px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
                    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                      <span style={{ fontFamily: `'${M}',monospace`, fontSize: 10, color: c.acc, background: 'rgba(212,168,83,.1)', padding: '2px 8px', borderRadius: 3 }}>RETRO {r.num}</span>
                      {r.tags.map((tag) => (
                        <span key={tag} style={{ fontFamily: `'${M}',monospace`, fontSize: 9, color: c.dim, background: c.code, padding: '2px 7px', borderRadius: 3, border: `1px solid ${c.brd}` }}>{tag}</span>
                      ))}
                    </div>
                    <span style={{ fontFamily: `'${M}',monospace`, fontSize: 10, color: c.dim }}>{r.date} · {r.readTime}</span>
                  </div>
                  <h3 style={{ fontFamily: `'${F}',serif`, fontSize: 'clamp(18px,2.5vw,26px)', lineHeight: 1.25, fontWeight: 400, marginBottom: 10 }}>{r.title}</h3>
                  <p style={{ fontSize: 13, color: c.dim, lineHeight: 1.7, marginBottom: 20, maxWidth: 720 }}>{r.hook}</p>
                  <blockquote style={{ margin: '0 0 20px', padding: '12px 18px', borderLeft: `2px solid ${c.acc}`, background: 'rgba(212,168,83,.04)', borderRadius: '0 6px 6px 0' }}>
                    <p style={{ fontSize: 13, color: c.text, lineHeight: 1.65, fontStyle: 'italic' }}>"{r.quote}"</p>
                  </blockquote>
                  <div style={{ marginBottom: 22 }}>
                    <div style={{ fontFamily: `'${M}',monospace`, fontSize: 9, color: c.acc, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>Key Learnings</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {r.learnings.map((l, i) => (
                        <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                          <span style={{ fontFamily: `'${M}',monospace`, fontSize: 10, color: c.acc, marginTop: 2, flexShrink: 0 }}>{String(i + 1).padStart(2, '0')}</span>
                          <p style={{ fontSize: 13, color: c.dim, lineHeight: 1.6 }}>{l}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <a href={r.url} target="_blank" rel="noopener noreferrer"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '9px 18px', border: `1px solid ${c.acc}`, color: c.acc, fontFamily: `'${M}',monospace`, fontSize: 11, borderRadius: 6, textDecoration: 'none', transition: 'background .2s, color .2s' }}
                    onMouseEnter={e => { e.currentTarget.style.background = c.acc; e.currentTarget.style.color = c.bg }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = c.acc }}
                  >Read on Medium ↗</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CONTACT ─── */}
      <section id="contact" ref={contactRef} style={{ padding: '56px clamp(16px,3vw,48px) 36px', maxWidth: 1100, margin: '0 auto' }}>
        <div className="rv" style={{ textAlign: 'center', maxWidth: 560, margin: '0 auto' }}>
          <div style={{ fontFamily: `'${M}',monospace`, fontSize: 11, color: c.acc, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
            <span style={{ width: 18, height: 1, background: c.acc, display: 'inline-block' }} />06: Contact<span style={{ width: 18, height: 1, background: c.acc, display: 'inline-block' }} />
          </div>
          <h2 style={{ fontFamily: `'${F}',serif`, fontSize: 'clamp(30px,5vw,52px)', lineHeight: 1.15, fontWeight: 400, marginBottom: 16 }}>
            Let's build something<br /><span style={{ color: c.acc }}>together.</span>
          </h2>
          <p style={{ fontSize: 15, color: c.dim, lineHeight: 1.7, marginBottom: 30 }}>Actively exploring PM roles in high-growth companies. Open to conversations about product, AI, or interesting problems.</p>
          <div className="contact-links" style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="mailto:tushant4902@gmail.com" style={{ padding: '12px 28px', background: c.acc, color: c.bg, fontWeight: 600, fontSize: 13, borderRadius: 6, textDecoration: 'none' }}>tushant4902@gmail.com</a>
            <a href="https://linkedin.com/in/tushant08" target="_blank" rel="noopener noreferrer" style={{ padding: '12px 28px', border: `1px solid ${c.brd}`, color: c.text, fontWeight: 500, fontSize: 13, borderRadius: 6, textDecoration: 'none' }}>LinkedIn →</a>
            <a href="tel:+918287633257" style={{ padding: '12px 28px', border: `1px solid ${c.brd}`, color: c.text, fontWeight: 500, fontSize: 13, borderRadius: 6, textDecoration: 'none' }}>+91-8287633257</a>
          </div>
        </div>
        <div className="footer-row" style={{ marginTop: 44, paddingTop: 20, borderTop: `1px solid ${c.brd}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <span style={{ fontFamily: `'${F}',serif`, fontSize: 16, color: c.dim }}>TC<span style={{ color: c.acc }}>.</span></span>
          <div style={{ display: 'flex', gap: 20 }}>
            <a href="mailto:tushant4902@gmail.com" style={{ fontSize: 11, color: c.dim, fontFamily: `'${M}',monospace`, textDecoration: 'none' }}>Email</a>
            <a href="https://linkedin.com/in/tushant08" style={{ fontSize: 11, color: c.dim, fontFamily: `'${M}',monospace`, textDecoration: 'none' }}>LinkedIn</a>
          </div>
          <span style={{ fontSize: 10, color: c.dim, fontFamily: `'${M}',monospace` }}>© 2026 Tushant Chaudhary</span>
        </div>
      </section>
      {activeDoc && (
        <DocModal
          activeDoc={activeDoc}
          setActiveDoc={setActiveDoc}
          allDocs={PM_ARTIFACTS[activeDoc.projectTitle]}
          c={c}
        />
      )}

      {/* ─── FLOATING RESUME BUTTON ─── */}
      <a
        href={RESUME_VIEW_URL}
        target="_blank"
        rel="noopener noreferrer"
        title="View / Download Resume"
        style={{
          position: 'fixed', bottom: 28, right: 24, zIndex: 200,
          display: 'flex', alignItems: 'center', gap: 7,
          padding: '10px 18px',
          background: c.card,
          border: `1px solid ${c.acc}`,
          borderRadius: 8,
          color: c.acc,
          fontFamily: `'${M}',monospace`,
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: '0.06em',
          textDecoration: 'none',
          boxShadow: '0 4px 20px rgba(0,0,0,.4)',
          opacity: scrolled ? 1 : 0,
          pointerEvents: scrolled ? 'auto' : 'none',
          transition: 'opacity .35s, transform .2s',
          transform: 'translateY(0)',
        }}
        onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
      >
        <span style={{ fontSize: 14 }}>↓</span> Resume
      </a>
    </div>
  )
}
