import React, { useState, useEffect, useRef } from 'react'

/* ═══════════════════════ DATA ═══════════════════════ */

const NAV = ['About', 'Experience', 'Projects', 'AI Lab', 'Contact']

const TOOLKIT = [
  { l: 'SQL & Data Analysis', d: 'Complex queries, funnel analysis, growth metrics' },
  { l: 'Mixpanel', d: 'Event tracking, retention analysis, segmentation' },
  { l: 'A/B Testing', d: 'Large-scale experimentation with 100K+ users' },
  { l: 'API Integrations', d: 'REST APIs, SSO flows, data sync architecture' },
  { l: 'Jira', d: 'Story writing, sprint planning, backlog mgmt' },
  { l: 'Figma & Whimsical', d: 'Wireframing, user flows, prototyping' },
  { l: 'Tableau / Power BI', d: 'Dashboards, data visualization, reporting' },
  { l: 'Google Analytics', d: 'Funnel tracking, conversion optimization' },
]

const EXP = [
  {
    role: 'Associate Product Manager',
    co: 'Vision Group Retail Technologies',
    loc: 'Noida',
    period: 'June 2024 — Present',
    desc: 'Owning AI-driven product modules on a retail intelligence platform serving 8K+ daily field users — notification systems, image quality pipelines, master data management, and authentication flows.',
    hl: [
      { t: 'Designed configurable notification system for 8K+ daily field users, increasing outlet coverage per user by 40%+ through timely task nudges and AI-driven image capture workflows', m: '+40%' },
      { t: 'Built attribute suggestion system for Master Data imports, reducing manual error correction by 30+ hrs/week while processing 1M+ product records monthly', m: '30+ hrs saved' },
      { t: 'Optimized outlet execution survey workflows with guided inputs for trade terms & pricing validation — improved submission time by 20% and completion rates by 15%', m: '+15%' },
      { t: 'Launched real-time image quality checks reducing unusable submissions from 12% to under 8%, filtering ~700K low-quality images monthly', m: '700K filtered' },
      { t: 'Drove SSO adoption across field and client dashboards, reducing login-related support tickets by 30%', m: '-30% tickets' },
    ],
  },
  {
    role: 'Product Analyst',
    co: 'Snapdeal',
    loc: 'Gurugram',
    period: 'April 2022 — June 2024',
    desc: "Led product initiatives on one of India's largest e-commerce platforms with 400K+ monthly users — personalization, subscriptions, multilingual expansion, and conversion optimization.",
    hl: [
      { t: 'Revamped homepage recommendation engine for 400K monthly users — 6% lift in conversions, translating to 40M estimated annual incremental GMV', m: '40M GMV' },
      { t: 'Launched subscription program targeting 15K+ MAUs — 12% retention improvement and 1.8M recurring revenue within 6 months', m: '1.8M rev' },
      { t: 'Rolled out vernacular language support across 8+ languages, driving 15% increase in user adoption across Tier 2 & 3 cities', m: '+15% adoption' },
      { t: 'Redesigned first-time visitor journey by analyzing drop-offs — increased new-user conversion by 14%', m: '+14% conv.' },
      { t: 'Conducted large-scale A/B testing on cart features with 100K+ users — 7% increase in cart-to-checkout completion', m: '+7% checkout' },
    ],
  },
  {
    role: 'PM Associate',
    co: 'Dorset Industries',
    loc: 'Gurugram',
    period: 'January 2020 — March 2022',
    desc: 'Product management across digital locks and security solutions — competitive research, go-to-market strategy, and channel partner management.',
    hl: [
      { t: 'Competitive research contributing to 17% YoY growth in digital adoption across 3 key product lines', m: '+17% YoY' },
      { t: 'Integrated Scheme Prize Finance system — reduced manual incentive errors by 90%, saved 15+ hrs/week', m: '-90% errors' },
      { t: 'Managed 20+ distributor relationships, tailoring bundles that increased channel sales by 22%', m: '+22% sales' },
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
    problem: '1M+ monthly records caused frequent errors, requiring 30+ hrs/week manual correction.',
    approach: 'Designed attribute suggestion system recommending correct values during import, leveraging master data patterns.',
    outcome: 'Reduced manual error correction by 30+ hrs/week. Improved data accuracy across 1M+ records/month.',
    tools: ['SQL', 'Data Analysis', 'UX Design', 'Jira'],
  },
  {
    tag: 'E-commerce · Growth', title: 'Homepage Recommendation Engine Revamp',
    problem: "Generic recommendations to 400K monthly users — low engagement, missed personalization.",
    approach: 'Revamped with improved signals — browsing history, purchase patterns, category affinity. Ran large-scale A/B tests.',
    outcome: '6% lift in conversions → estimated 40M annual incremental GMV.',
    tools: ['Mixpanel', 'A/B Testing', 'SQL', 'GA'],
  },
  {
    tag: 'Retention · Subs', title: 'Subscription Program Launch',
    problem: 'Repeat buyers churned due to inconsistent delivery and pricing — no retention mechanism.',
    approach: 'Launched subscription targeting 15K+ MAUs, solving delivery predictability and pricing pain points.',
    outcome: '12% retention improvement, 1.8M recurring revenue within 6 months.',
    tools: ['Funnel Analysis', 'A/B Testing', 'Jira', 'SQL'],
  },
  {
    tag: 'Computer Vision · QA', title: 'Real-Time Image Quality Pipeline',
    problem: '12% of field images unusable — blurry, poorly lit — causing SLA misses.',
    approach: 'Led real-time quality checks at point of capture — filtering before review pipeline.',
    outcome: 'Reduced unusable submissions from 12% to under 8%. Filtered ~700K images/month.',
    tools: ['AI/ML Pipeline', 'Product Spec', 'Jira', 'Figma'],
  },
  {
    tag: 'Localization · Growth', title: 'Vernacular Language Expansion',
    problem: "Single-language experience excluded millions in Tier 2/3 cities.",
    approach: 'Rolled out 8+ languages. Coordinated translation quality, layout handling, and detection flows.',
    outcome: '15% increase in user adoption across Tier 2 & 3 cities.',
    tools: ['User Research', 'Google Analytics', 'Jira'],
  },
]

const AI_P = [
  { emoji: '🔍', title: 'RetailShelf AI', sub: 'Shelf Compliance Checker', desc: 'Upload a shelf photo → AI identifies SKU placement, planogram compliance, and out-of-stock signals.', why: 'Extends my VGRT image quality work into proactive shelf intelligence.', tech: ['Claude Vision API', 'React', 'Product Spec'], status: 'In Progress' },
  { emoji: '💬', title: 'QueryCraftLab', sub: 'Natural Language → SQL', desc: 'Business users type plain English and get valid SQL queries + formatted results — no SQL knowledge required.', why: 'Combines my deep SQL skills with LLM capabilities — democratizing data access for non-technical teams.', tech: ['Claude API', 'SQL', 'React', 'Vercel'], status: 'Live', url: 'https://querycraftlab.vercel.app/' },
  { emoji: '📲', title: 'NotifyIQ', sub: 'AI Notification Recommender', desc: 'AI suggests copy variants, optimal send times, and target segmentation with confidence scores.', why: 'Extends my notification system work — showing how products can be AI-augmented.', tech: ['Claude API', 'React', 'Structured Outputs'], status: 'Planned' },
  { emoji: '📝', title: 'SpecLint', sub: 'PRD & User Story Reviewer', desc: 'Paste a user story → AI flags missing edge cases, ambiguous criteria, and NFR gaps.', why: 'Codifies rigorous PM craft standards into a reusable tool.', tech: ['Claude API', 'React', 'Prompt Eng.'], status: 'Planned' },
]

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

/* ═══════════════════════ APP ═══════════════════════ */

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const aboutRef = useReveal()
  const expRef = useReveal()
  const projRef = useReveal()
  const aiRef = useReveal()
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
            Product Manager with <strong style={{ color: c.text }}>6+ years</strong> across Retail Tech and E-commerce, building <strong style={{ color: c.text }}>AI-driven products</strong> that improve personalization and user retention. Strong ownership from <strong style={{ color: c.text }}>product discovery through delivery</strong>.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <span onClick={() => scrollTo('projects')} style={{ padding: '12px 24px', background: c.acc, color: c.bg, fontWeight: 600, fontSize: 13, borderRadius: 6, cursor: 'pointer' }}>View My Work ↓</span>
            <span onClick={() => scrollTo('contact')} style={{ padding: '12px 24px', border: `1px solid ${c.brd}`, color: c.text, fontWeight: 500, fontSize: 13, borderRadius: 6, cursor: 'pointer' }}>Get in Touch</span>
          </div>
        </div>
        <div className="hero-stats" style={{ display: 'flex', gap: 'clamp(24px,4vw,48px)', marginTop: 40, paddingTop: 20, borderTop: `1px solid ${c.brd}`, position: 'relative', zIndex: 1, flexWrap: 'wrap' }}>
          {[['6+', 'Years in Product'], ['40M+', 'GMV Impact'], ['8K+', 'Daily Users'], ['1M+', 'Records/Month']].map(([v, l]) => (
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
            <span style={{ width: 18, height: 1, background: c.acc, display: 'inline-block' }} />01 — About
          </div>
          <h2 style={{ fontFamily: `'${F}',serif`, fontSize: 'clamp(28px,4vw,48px)', lineHeight: 1.15, letterSpacing: '-0.02em', fontWeight: 400 }}>Data-driven PM who ships.</h2>
          <p style={{ fontSize: 15, color: c.dim, marginTop: 10, maxWidth: 520 }}>From product discovery through delivery — I own outcomes, not just outputs.</p>
        </div>
        <div className="rv two-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, marginTop: 24, marginBottom: 28 }}>
          <p style={{ fontSize: 14, color: c.dim, lineHeight: 1.85 }}>I build AI-driven products that improve personalization and retention. My approach combines <strong style={{ color: c.text }}>deep data analysis</strong> (SQL, Mixpanel, Tableau) with hands-on prototyping and rigorous experimentation — A/B tests with 100K+ users and systems processing 1M+ records monthly. At <strong style={{ color: c.text }}>Vision Group Retail</strong>, I own modules on a platform serving 8K+ daily field users.</p>
          <p style={{ fontSize: 14, color: c.dim, lineHeight: 1.85 }}>At <strong style={{ color: c.text }}>Snapdeal</strong>, I drove personalization impacting 400K users and 40M+ GMV. Certified in <strong style={{ color: c.text }}>AI for Product Management</strong> (Pendo.io, 2025), currently building AI prototypes for real business problems. Drawn to <strong style={{ color: c.text }}>high-growth environments</strong> where product decisions compound at scale.</p>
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
        <div className="rv edu-bar" style={{ marginTop: 28, padding: '18px 24px', background: c.card, border: `1px solid ${c.brd}`, borderRadius: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <div style={{ fontFamily: `'${M}',monospace`, fontSize: 9, color: c.acc, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>Education</div>
            <div style={{ fontSize: 13, fontWeight: 500 }}>B.Tech (Mechanical Engineering)</div>
            <div style={{ fontSize: 11, color: c.dim }}>GGSIPU · 2016–2020</div>
          </div>
          <div className="edu-divider" style={{ height: 32, width: 1, background: c.brd }} />
          <div>
            <div style={{ fontFamily: `'${M}',monospace`, fontSize: 9, color: c.acc, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>Cert · 2025</div>
            <div style={{ fontSize: 13, fontWeight: 500 }}>AI for Product Management</div>
            <div style={{ fontSize: 11, color: c.dim }}>Pendo.io</div>
          </div>
          <div className="edu-divider" style={{ height: 32, width: 1, background: c.brd }} />
          <div>
            <div style={{ fontFamily: `'${M}',monospace`, fontSize: 9, color: c.acc, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>Cert · 2021</div>
            <div style={{ fontSize: 13, fontWeight: 500 }}>Product Management</div>
            <div style={{ fontSize: 11, color: c.dim }}>DUKE C.E.</div>
          </div>
        </div>
      </section>

      {/* ─── EXPERIENCE ─── */}
      <section id="experience" ref={expRef} style={{ padding: '56px clamp(16px,3vw,48px)', maxWidth: 1100, margin: '0 auto' }}>
        <div className="rv">
          <div style={{ fontFamily: `'${M}',monospace`, fontSize: 11, color: c.acc, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ width: 18, height: 1, background: c.acc, display: 'inline-block' }} />02 — Experience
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
            <span style={{ width: 18, height: 1, background: c.acc, display: 'inline-block' }} />03 — Projects
          </div>
          <h2 style={{ fontFamily: `'${F}',serif`, fontSize: 'clamp(28px,4vw,48px)', lineHeight: 1.15, fontWeight: 400 }}>What I've shipped.</h2>
          <p style={{ fontSize: 14, color: c.dim, marginTop: 10, maxWidth: 520, marginBottom: 20 }}>Real work, real constraints, real outcomes — each with measurable impact.</p>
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
              <span style={{ width: 18, height: 1, background: c.acc, display: 'inline-block' }} />04 — AI Lab
            </div>
            <h2 style={{ fontFamily: `'${F}',serif`, fontSize: 'clamp(28px,4vw,48px)', lineHeight: 1.15, fontWeight: 400 }}>Building with AI.</h2>
            <p style={{ fontSize: 14, color: c.dim, marginTop: 10, maxWidth: 520, marginBottom: 20 }}>Side projects exploring how LLMs and computer vision solve real product problems.</p>
          </div>
          <div className="stg two-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {AI_P.map((p, i) => (
              <div key={i} className="rv ch" style={{ padding: '22px', background: c.card, border: `1px solid ${c.brd}`, borderRadius: 9 }}>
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
                <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginBottom: p.url ? 14 : 0 }}>
                  {p.tech.map((t) => (
                    <span key={t} style={{ fontSize: 9, fontFamily: `'${M}',monospace`, color: c.dim, padding: '2px 7px', background: c.code, borderRadius: 3, border: `1px solid ${c.brd}` }}>{t}</span>
                  ))}
                </div>
                {p.url && (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 11, fontFamily: `'${M}',monospace`, color: c.grn, padding: '6px 12px', border: '1px solid rgba(74,222,128,.3)', borderRadius: 5, background: 'rgba(74,222,128,.05)', textDecoration: 'none', transition: 'background .2s' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(74,222,128,.12)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'rgba(74,222,128,.05)'}
                  >↗ View Live</a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CONTACT ─── */}
      <section id="contact" ref={contactRef} style={{ padding: '56px clamp(16px,3vw,48px) 36px', maxWidth: 1100, margin: '0 auto' }}>
        <div className="rv" style={{ textAlign: 'center', maxWidth: 560, margin: '0 auto' }}>
          <div style={{ fontFamily: `'${M}',monospace`, fontSize: 11, color: c.acc, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
            <span style={{ width: 18, height: 1, background: c.acc, display: 'inline-block' }} />05 — Contact<span style={{ width: 18, height: 1, background: c.acc, display: 'inline-block' }} />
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
    </div>
  )
}
