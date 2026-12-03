/**
 * ESGReadiness.jsx — Ecoveritas Advisory
 * Landing page → interactive ESG Readiness Score tool.
 * Landing page shows first; CTA button reveals the tool.
 */
import { useState } from 'react'
import { ExternalLink, Leaf, Users, Shield, RefreshCw, X, Check, ChevronRight, CheckCircle, BarChart3, TrendingUp, Building2, Briefcase, Globe, Award, ArrowRight } from 'lucide-react'
import { useIsMobile } from '../../hooks/useIsMobile'
import LanguageToggle from '../../components/ui/LanguageToggle'
import { useTranslation } from 'react-i18next'

const EMERALD = '#2ECC71'
const BG      = '#0A0A0F'
const CARD    = '#111118'
const CARD2   = '#1A1A24'
const BORDER  = '#1E1E2E'
const MUTED   = '#8892A4'
const WHITE   = '#FFFFFF'

const INDUSTRIES = [
  { key: 'technology',    label: 'Technology',    avg: 62 },
  { key: 'manufacturing', label: 'Manufacturing', avg: 48 },
  { key: 'banking',       label: 'Banking',       avg: 58 },
  { key: 'energy',        label: 'Energy',        avg: 45 },
  { key: 'healthcare',    label: 'Healthcare',    avg: 55 },
  { key: 'retail',        label: 'Retail',        avg: 52 },
  { key: 'real_estate',   label: 'Real estate',   avg: 50 },
  { key: 'other',         label: 'Other',         avg: 50 },
]

const SCALE = [
  { label: 'No',       value: 0  },
  { label: 'Planning', value: 25 },
  { label: 'Partial',  value: 50 },
  { label: 'Mostly',   value: 75 },
  { label: 'Yes',      value: 100},
]

const SECTIONS = [
  {
    key: 'environmental', label: 'Environmental', weight: 0.35,
    icon: Leaf, color: EMERALD,
    questions: [
      'Do you measure and report GHG emissions (Scope 1 & 2)?',
      'Do you track Scope 3 (value chain) emissions?',
      'Have you set science-based emission reduction targets?',
      'Do you have an energy efficiency programme in place?',
      'Do you measure and manage water consumption?',
      'Do you have a formal waste reduction programme?',
      'Do you assess and manage biodiversity impacts?',
    ]
  },
  {
    key: 'social', label: 'Social', weight: 0.35,
    icon: Users, color: '#3B82F6',
    questions: [
      'Do you have a formal human rights policy?',
      'Do you track and report workforce diversity metrics?',
      'Do you conduct regular employee wellbeing assessments?',
      'Is executive compensation linked to ESG performance?',
      'Do you publish annual sustainability reports?',
      'Do you have whistleblower protection mechanisms?',
      'Is there a stakeholder engagement and feedback process?',
    ]
  },
  {
    key: 'governance', label: 'Governance', weight: 0.30,
    icon: Shield, color: '#8B5CF6',
    questions: [
      'Does your board have an ESG or sustainability committee?',
      'Do you conduct regular ESG materiality assessments?',
      'Do you have a formal anti-corruption and ethics policy?',
      'Is your ESG data independently verified or assured?',
      'Do you disclose ESG risks in your annual reporting?',
      'Do you align reporting with GRI, IFRS S1/S2, or TCFD?',
      'Do you have a formal climate risk assessment process?',
    ]
  },
]

const TOTAL_Q = SECTIONS.reduce((s, sec) => s + sec.questions.length, 0)

function getMaturity(score) {
  if (score >= 80) return { label: 'Leader',    color: EMERALD,    desc: 'Exceptional ESG performance — industry benchmark.' }
  if (score >= 60) return { label: 'Advanced',  color: '#1ABC9C',  desc: 'Strong ESG foundations with competitive advantage.' }
  if (score >= 40) return { label: 'Developing',color: '#F59E0B',  desc: 'ESG programme in progress — key gaps remain.' }
  if (score >= 20) return { label: 'Initial',   color: '#E67E22',  desc: 'Early-stage ESG awareness — significant opportunity.' }
  return              { label: 'Laggard',    color: '#EF4444',  desc: 'Significant improvements needed across all ESG areas.' }
}

/* ─────────────────────────────────────────────
 * ESG Readiness Landing Page
 * ───────────────────────────────────────────── */

const ESG_ACCENT = EMERALD
const ESG_PURPLE = '#8B5CF6'
const ESG_BLUE   = '#3B82F6'

const ESG_PILLARS = [
  {
    key: 'environmental', label: 'Environmental Readiness', icon: Leaf, color: ESG_ACCENT,
    desc: 'Capability to manage environmental risks, climate impacts, resource efficiency, emissions, biodiversity, and circularity.',
    bullets: [
      'GHG emissions measurement and reduction targets',
      'Energy efficiency and renewable energy transition',
      'Water and waste management programmes',
      'Biodiversity and circular economy practices',
    ],
  },
  {
    key: 'social', label: 'Social Readiness', icon: Users, color: ESG_BLUE,
    desc: 'Workforce management, human capital development, health & safety, diversity, community engagement, and human rights.',
    bullets: [
      'Human rights policy and supply chain due diligence',
      'Workforce diversity metrics and inclusion programmes',
      'Employee wellbeing and health & safety systems',
      'Stakeholder engagement and community impact',
    ],
  },
  {
    key: 'governance', label: 'Governance Readiness', icon: Shield, color: ESG_PURPLE,
    desc: 'Governance structures, board oversight, ethics, risk management, compliance, transparency, and strategic leadership.',
    bullets: [
      'Board-level ESG committee and oversight',
      'Anti-corruption and ethics policy frameworks',
      'ESG risk disclosure and assurance readiness',
      'Alignment with GRI, IFRS S1/S2, or TCFD',
    ],
  },
  {
    key: 'strategic', label: 'Strategic Integration', icon: TrendingUp, color: '#F59E0B',
    desc: 'ESG integration into corporate strategy, investment decisions, innovation, operational planning, and long-term value creation.',
    bullets: [
      'ESG embedded in corporate strategy and KPIs',
      'ESG-linked financing and investor readiness',
      'Innovation and competitive resilience through ESG',
      'Long-term sustainable value creation framework',
    ],
  },
  {
    key: 'reporting', label: 'Reporting & Disclosure', icon: BarChart3, color: '#10B981',
    desc: 'ESG data management, KPI systems, reporting capability, disclosure frameworks, assurance readiness, and reporting quality.',
    bullets: [
      'ESG data collection and management systems',
      'Sustainability reporting aligned to GRI, IFRS S1/S2',
      'ESG KPIs with consistent measurement methodology',
      'Third-party assurance and verification readiness',
    ],
  },
]

const ESG_MATURITY = [
  { range: '0–19%',  level: 'Critical Exposure',           color: '#EF4444', meaning: 'Very high operational, regulatory, financial, and reputational vulnerability' },
  { range: '20–34%', level: 'Reactive Compliance',         color: '#F97316', meaning: 'Organization responds to pressure rather than managing ESG strategically' },
  { range: '35–49%', level: 'Emerging Readiness',          color: '#F59E0B', meaning: 'Moderate risk exposure and limited long-term resilience' },
  { range: '50–64%', level: 'Operational ESG Integration', color: '#84CC16', meaning: 'Organization demonstrates structured ESG capability' },
  { range: '65–79%', level: 'Strategic ESG Maturity',      color: '#22C55E', meaning: 'Strong investor, stakeholder, and regulatory readiness' },
  { range: '80–89%', level: 'Advanced ESG Leadership',     color: '#10B981', meaning: 'Highly resilient, future-ready, and competitively positioned' },
  { range: '90–100%',level: 'Transformational Excellence', color: '#06B6D4', meaning: 'Industry-leading ESG intelligence and long-term value creation' },
]

const ESG_BENEFITS = [
  'Access capital and sustainable finance',
  'Strengthen investor confidence',
  'Improve regulatory compliance',
  'Reduce operational and reputational risks',
  'Enhance stakeholder trust',
  'Drive innovation and competitiveness',
  'Improve resilience and adaptability',
  'Create long-term enterprise value',
]

const ESG_AUDIENCE = [
  { icon: Building2,  label: 'Corporations & SMEs',         desc: 'Benchmark ESG maturity and identify gaps before investor or regulatory scrutiny.' },
  { icon: Briefcase,  label: 'Financial Institutions',      desc: 'Assess ESG readiness for sustainable finance eligibility and ESG-linked lending.' },
  { icon: Globe,      label: 'Government & SOEs',           desc: 'Align with ESG expectations from regulators, development banks, and partners.' },
  { icon: Award,      label: 'ESG & Sustainability Teams',  desc: 'Prioritize investments, strengthen governance, and improve reporting readiness.' },
  { icon: TrendingUp, label: 'Investors & Lenders',         desc: 'Screen portfolio companies and borrowers against structured ESG readiness criteria.' },
  { icon: Users,      label: 'ESG Consultants',             desc: 'Provide clients with an evidence-based starting point for ESG transformation.' },
]

function ESGLandingPage({ onStart }) {
  const isMobile = useIsMobile()
  const { t } = useTranslation()
  return (
    <div style={{ minHeight: '100vh', backgroundColor: BG, fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* Header */}
      <div style={{ borderBottom: `1px solid ${BORDER}`, padding: isMobile ? '12px 16px' : '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, backgroundColor: ESG_ACCENT, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Leaf style={{ width: 18, height: 18, color: '#000' }} />
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: WHITE }}>ESG READINESS <span style={{ color: ESG_ACCENT }}>SCORE</span></div>
            <div style={{ fontSize: 10, color: MUTED, letterSpacing: '0.1em' }}>ECOVERITAS ADVISORY</div>
          </div>
        </div>
        <LanguageToggle />
      </div>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: isMobile ? '32px 16px 60px' : '48px 32px 80px' }}>

        {/* Hero */}
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, backgroundColor: CARD2, border: `1px solid ${BORDER}`, borderRadius: 24, padding: '6px 16px', marginBottom: 24 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: ESG_ACCENT }} />
            <span style={{ fontSize: 12, color: MUTED, letterSpacing: '0.08em' }}>{t('common.no_signup')}</span>
          </div>

          <h1 style={{ fontSize: isMobile ? 28 : 42, fontWeight: 900, color: WHITE, margin: '0 0 20px', lineHeight: 1.15 }}>
            {t('esg_tool.landing.hero_title')}<br />
            <span style={{ color: ESG_ACCENT }}>{t('esg_tool.landing.hero_title_accent')}</span>
          </h1>

          <p style={{ fontSize: 17, color: MUTED, maxWidth: 660, margin: '0 auto 36px', lineHeight: 1.7 }}>
            {t('esg_tool.landing.hero_subtitle')}
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 36 }}>
            {[t('esg_tool.landing.badges.time'), t('esg_tool.landing.badges.questions'), t('esg_tool.landing.badges.free'), t('esg_tool.landing.badges.instant')].map(label => (
              <div key={label} style={{ backgroundColor: CARD2, border: `1px solid ${BORDER}`, borderRadius: 24, padding: '8px 20px', fontSize: 13, color: WHITE, fontWeight: 600 }}>{label}</div>
            ))}
          </div>

          <button
            onClick={onStart}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              padding: '16px 40px', borderRadius: 12, border: 'none',
              background: `linear-gradient(135deg, ${ESG_ACCENT}, #1ABC9C)`,
              color: '#000', fontSize: 16, fontWeight: 800, cursor: 'pointer',
              width: isMobile ? '100%' : undefined, justifyContent: isMobile ? 'center' : undefined,
            }}>
            {t('common.start_free_assessment')} <ArrowRight style={{ width: 16, height: 16 }} />
          </button>
        </div>

        {/* What it covers */}
        <section style={{ marginBottom: 64 }}>
          <h2 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>{t('common.what_it_covers')}</h2>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 32px' }}>
            {t('esg_tool.landing.covers_subtitle')}
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
            {ESG_PILLARS.map(pillar => {
              const Icon = pillar.icon
              return (
                <div key={pillar.key} style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 16, overflow: 'hidden' }}>
                  <div style={{ backgroundColor: pillar.color + '15', borderBottom: `1px solid ${pillar.color}30`, padding: '18px 24px', display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: pillar.color + '25', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon style={{ width: 18, height: 18, color: pillar.color }} />
                    </div>
                    <span style={{ fontSize: 14, fontWeight: 700, color: pillar.color }}>{pillar.label}</span>
                  </div>
                  <div style={{ padding: '16px 24px' }}>
                    <p style={{ fontSize: 12.5, color: MUTED, lineHeight: 1.6, margin: '0 0 14px' }}>{pillar.desc}</p>
                    {pillar.bullets.map((b, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: i < pillar.bullets.length - 1 ? 10 : 0 }}>
                        <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: pillar.color, marginTop: 6, flexShrink: 0 }} />
                        <span style={{ fontSize: 12.5, color: MUTED, lineHeight: 1.6 }}>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Maturity scale */}
        <section style={{ marginBottom: 64 }}>
          <h2 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>ESG Readiness Maturity Scale</h2>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 28px' }}>
            The scoring model communicates organisational reality and strategic direction; not just a number.
          </p>
          <div style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 16, overflow: 'hidden' }}>
            {ESG_MATURITY.map((row, i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '110px 1fr', gap: 0, borderBottom: i < ESG_MATURITY.length - 1 ? `1px solid ${BORDER}` : 'none', padding: '14px 24px', alignItems: 'center' }}>
                <div>
                  <span style={{ fontSize: 12, fontWeight: 800, color: row.color, backgroundColor: row.color + '15', padding: '3px 10px', borderRadius: 20 }}>{row.range}</span>
                </div>
                <div style={{ paddingLeft: 16 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 700, color: row.color, marginBottom: 2 }}>{row.level}</div>
                  <div style={{ fontSize: 12, color: MUTED }}>{row.meaning}</div>
                </div>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 12.5, color: MUTED, marginTop: 14, lineHeight: 1.6 }}>
            Organisations seeking sustainable finance, ESG-linked financing, international partnerships, or advanced ESG reporting should generally target scores above 75.
          </p>
        </section>

        {/* Why it matters */}
        <section style={{ marginBottom: 64 }}>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: 24 }}>
            <div>
              <h2 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 800, color: WHITE, margin: '0 0 16px' }}>Why ESG Readiness matters</h2>
              <p style={{ fontSize: 14, color: MUTED, lineHeight: 1.7, margin: '0 0 20px' }}>
                ESG has evolved from a compliance exercise into a strategic business imperative. Investors, regulators, customers, lenders, insurers, employees, and supply chain partners increasingly expect organisations to demonstrate ESG capability, transparency, resilience, and accountability.
              </p>
              <p style={{ fontSize: 14, color: MUTED, lineHeight: 1.7, margin: 0 }}>
                Unlike traditional ESG performance assessments that focus on outcomes, the ESG Readiness Score evaluates your organisation's ability to consistently achieve ESG outcomes in the future.
              </p>
            </div>
            <div style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 16, padding: '28px 24px' }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: WHITE, marginBottom: 16 }}>Strong ESG readiness enables organisations to:</div>
              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: 10 }}>
                {ESG_BENEFITS.map((b, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                    <CheckCircle style={{ width: 14, height: 14, color: ESG_ACCENT, flexShrink: 0, marginTop: 2 }} />
                    <span style={{ fontSize: 12.5, color: MUTED, lineHeight: 1.5 }}>{b}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Who it's for */}
        <section style={{ marginBottom: 64 }}>
          <h2 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>Who it's for</h2>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 28px' }}>
            Any organisation that needs to understand, benchmark, or improve its ESG capability; from startups to large enterprises.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(230px, 1fr))', gap: 16 }}>
            {ESG_AUDIENCE.map((aud, i) => {
              const Icon = aud.icon
              return (
                <div key={i} style={{ backgroundColor: CARD2, border: `1px solid ${BORDER}`, borderRadius: 14, padding: '22px 20px' }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, backgroundColor: ESG_ACCENT + '15', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                    <Icon style={{ width: 20, height: 20, color: ESG_ACCENT }} />
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: WHITE, marginBottom: 8 }}>{aud.label}</div>
                  <div style={{ fontSize: 13, color: MUTED, lineHeight: 1.6 }}>{aud.desc}</div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Bottom CTA */}
        <section>
          <div style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 20, padding: isMobile ? '32px 20px' : '48px 40px', textAlign: 'center' }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: ESG_ACCENT, letterSpacing: '0.12em', marginBottom: 16 }}>
              FREE · 21 QUESTIONS · INSTANT SCORE
            </div>
            <h2 style={{ fontSize: isMobile ? 22 : 32, fontWeight: 900, color: WHITE, margin: '0 0 16px', lineHeight: 1.2 }}>
              Know your ESG Readiness Score
            </h2>
            <p style={{ fontSize: 15, color: MUTED, maxWidth: 520, margin: '0 auto 36px', lineHeight: 1.7 }}>
              Answer 21 questions across five domains and get your weighted ESG Readiness Score with maturity level, domain breakdown, and recommended next steps; entirely free.
            </p>
            <button
              onClick={onStart}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 10,
                padding: '18px 40px', borderRadius: 12, border: 'none',
                background: `linear-gradient(135deg, ${ESG_ACCENT}, #1ABC9C)`,
                color: '#000', fontSize: 16, fontWeight: 800, cursor: 'pointer',
                width: isMobile ? '100%' : undefined, justifyContent: isMobile ? 'center' : undefined,
              }}>
              Start Free Assessment <ArrowRight style={{ width: 16, height: 16 }} />
            </button>
          </div>
        </section>

      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────
 * Main export — gate between landing page and tool
 * ───────────────────────────────────────────── */
export default function ESGReadiness() {
  const [showTool, setShowTool] = useState(false)

  if (!showTool) {
    return <ESGLandingPage onStart={() => { setShowTool(true); window.scrollTo(0, 0) }} />
  }

  return <ESGReadinessTool />
}

function ESGReadinessTool() {
  const [industry,  setIndustry]  = useState(null)
  const [answers,   setAnswers]   = useState({})   // { 'environmental_0': 50, ... }
  const [submitted,    setSubmitted]    = useState(false)
  const [showLeadForm, setShowLeadForm] = useState(false)
  const [leadSending,  setLeadSending]  = useState(false)
  const [leadSent,     setLeadSent]     = useState(false)
  const [lead, setLead] = useState({ firstName: '', lastName: '', email: '', role: '', consent: false })
  const isMobile = useIsMobile()
  const { t } = useTranslation()

  const answered = Object.keys(answers).length
  const progress = Math.round((answered / TOTAL_Q) * 100)

  // Live score calculation
  const sectionScores = SECTIONS.map(sec => {
    const vals = sec.questions.map((_, qi) => answers[`${sec.key}_${qi}`] ?? null).filter(v => v !== null)
    const avg = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 0
    const count = vals.length
    return { key: sec.key, label: sec.label, score: Math.round(avg), answered: count, total: sec.questions.length, weight: sec.weight, color: sec.color }
  })

  const totalScore = Math.round(
    sectionScores.reduce((sum, s) => sum + s.score * s.weight, 0)
  )

  const industryAvg = industry ? (INDUSTRIES.find(i => i.key === industry)?.avg || 50) : 50
  const vsAvg = totalScore - industryAvg
  const maturity = getMaturity(totalScore)
  const maturityKey = totalScore >= 80 ? 'leader' : totalScore >= 60 ? 'advanced' : totalScore >= 40 ? 'developing' : totalScore >= 20 ? 'initial' : 'laggard'

  const setAnswer = (secKey, qi, value) => {
    setAnswers(prev => ({ ...prev, [`${secKey}_${qi}`]: value }))
  }

  const reset = () => { setAnswers({}); setIndustry(null); setSubmitted(false) }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: BG, fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* Header */}
      <div style={{ borderBottom: `1px solid ${BORDER}`, padding: isMobile ? '12px 16px' : '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, backgroundColor: EMERALD, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Leaf style={{ width: 18, height: 18, color: '#000' }} />
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: WHITE }}>{t('esg_tool.title')} <span style={{ color: EMERALD }}>{t('esg_tool.title_accent')}</span></div>
            <div style={{ fontSize: 10, color: MUTED, letterSpacing: '0.1em' }}>{t('common.ecoveritas_advisory')}</div>
          </div>
        </div>
        <LanguageToggle />
      </div>

      {/* Main layout */}
      <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: 0, maxWidth: 1400, margin: '0 auto' }}>

        {/* Score panel (above questions on mobile) */}
        {isMobile && (
          <div style={{ padding: '16px 16px 0', order: -1 }}>
            {/* Mobile score summary */}
            <div style={{ backgroundColor: CARD, borderRadius: 16, border: `1px solid ${BORDER}`, padding: 16, marginBottom: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontWeight: 700, color: WHITE, fontSize: 14 }}>{t('common.progress')}</span>
                <span style={{ color: MUTED, fontSize: 13 }}>{answered}/{TOTAL_Q}</span>
              </div>
              <div style={{ height: 6, backgroundColor: CARD2, borderRadius: 3, marginBottom: 4 }}>
                <div style={{ height: 6, width: `${progress}%`, backgroundColor: EMERALD, borderRadius: 3, transition: 'width 0.3s ease' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
                <span style={{ fontSize: 12, color: MUTED }}>{progress}% {t('common.complete')}</span>
                <span style={{ fontSize: 20, fontWeight: 900, color: maturity.color }}>{totalScore} <span style={{ fontSize: 11, fontWeight: 600, color: maturity.color }}>{t(`esg_tool.tool.maturity.${maturityKey}.label`)}</span></span>
              </div>
            </div>
          </div>
        )}

        {/* Left: questions */}
        <div style={{ flex: 1, padding: isMobile ? '16px 16px' : '32px 40px', minWidth: 0 }}>
          <h1 style={{ fontSize: 26, fontWeight: 900, color: WHITE, margin: '0 0 6px' }}>{t('esg_tool.tool.title')}</h1>
          <p style={{ color: MUTED, fontSize: 14, margin: '0 0 28px', lineHeight: 1.6 }}>
            {t('esg_tool.tool.subtitle')}
          </p>

          {/* Industry selector */}
          <div style={{ backgroundColor: CARD, borderRadius: 16, border: `1px solid ${BORDER}`, padding: 24, marginBottom: 24 }}>
            <h3 style={{ color: WHITE, fontWeight: 700, fontSize: 16, margin: '0 0 16px' }}>{t('esg_tool.tool.select_industry')}</h3>
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)', gap: 10 }}>
              {INDUSTRIES.map(ind => (
                <button key={ind.key}
                  onClick={() => setIndustry(ind.key)}
                  style={{
                    padding: '12px 8px', borderRadius: 10, border: `1px solid ${industry === ind.key ? EMERALD : BORDER}`,
                    backgroundColor: industry === ind.key ? EMERALD + '15' : CARD2,
                    cursor: 'pointer', textAlign: 'center',
                  }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: industry === ind.key ? EMERALD : WHITE }}>{t(`esg_tool.tool.industries.${ind.key}`)}</div>
                  <div style={{ fontSize: 11, color: MUTED, marginTop: 2 }}>{t('esg_tool.tool.avg')}: {ind.avg}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Question sections */}
          {SECTIONS.map(sec => {
            const Icon = sec.icon
            const secAnswered = sec.questions.filter((_, qi) => answers[`${sec.key}_${qi}`] !== undefined).length
            return (
              <div key={sec.key} style={{ backgroundColor: CARD, borderRadius: 16, border: `1px solid ${BORDER}`, padding: 24, marginBottom: 20 }}>
                {/* Section header */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: sec.color + '20', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Icon style={{ width: 18, height: 18, color: sec.color }} />
                    </div>
                    <div>
                      <div style={{ fontSize: 18, fontWeight: 800, color: WHITE }}>{t(`esg_tool.tool.sections.${sec.key}.label`)}</div>
                      <div style={{ fontSize: 12, color: MUTED }}>{Math.round(sec.weight * 100)}% {t('common.of_total_score')}</div>
                    </div>
                  </div>
                  <div style={{ fontSize: 13, color: MUTED }}>{secAnswered}/{sec.questions.length} {t('common.answered')}</div>
                </div>

                {/* Questions */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  {sec.questions.map((q, qi) => {
                    const answerKey = `${sec.key}_${qi}`
                    const selected = answers[answerKey]
                    return (
                      <div key={qi}>
                        <div style={{ fontSize: 14, color: WHITE, marginBottom: 10, lineHeight: 1.5 }}>
                          <span style={{ color: MUTED, marginRight: 8 }}>{qi + 1}.</span>{t(`esg_tool.tool.sections.${sec.key}.questions.${qi}`)}
                        </div>
                        <div style={isMobile ? { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 } : { display: 'flex', gap: 8 }}>
                          {SCALE.map(opt => (
                            <button
                              key={opt.label}
                              onClick={() => setAnswer(sec.key, qi, opt.value)}
                              style={{
                                flex: 1, padding: '10px 4px', borderRadius: 8, fontSize: 13,
                                border: `1px solid ${selected === opt.value ? sec.color : BORDER}`,
                                backgroundColor: selected === opt.value ? sec.color + '20' : CARD2,
                                color: selected === opt.value ? sec.color : MUTED,
                                fontWeight: selected === opt.value ? 700 : 400,
                                cursor: 'pointer', transition: 'all 0.15s',
                              }}>
                              {t(`esg_tool.tool.scale.${opt.label.toLowerCase()}`)}
                            </button>
                          ))}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}

          {/* Bottom action bar */}
          <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
            <button
              onClick={() => setShowLeadForm(true)}
              style={{
                flex: 1, padding: '16px 24px', borderRadius: 12,
                background: `linear-gradient(135deg, ${EMERALD}, #1ABC9C)`,
                border: 'none', color: '#000', fontSize: 15, fontWeight: 800,
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              }}>
              {t('common.see_my_result')}
            </button>
            <button onClick={reset}
              style={{ padding: '16px 18px', borderRadius: 12, backgroundColor: CARD2, border: `1px solid ${BORDER}`, cursor: 'pointer' }}>
              <RefreshCw style={{ width: 18, height: 18, color: MUTED }} />
            </button>
          </div>
        </div>

        {/* Right: sticky score panel (desktop only) */}
        {!isMobile && (
        <div style={{ width: 340, flexShrink: 0, padding: '32px 24px 32px 0' }}>
          <div style={{ position: 'sticky', top: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>

            {/* Progress */}
            <div style={{ backgroundColor: CARD, borderRadius: 16, border: `1px solid ${BORDER}`, padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <span style={{ fontWeight: 700, color: WHITE, fontSize: 15 }}>{t('common.progress')}</span>
                <span style={{ color: MUTED, fontSize: 13 }}>{answered}/{TOTAL_Q}</span>
              </div>
              <div style={{ height: 6, backgroundColor: CARD2, borderRadius: 3, marginBottom: 6 }}>
                <div style={{ height: 6, width: `${progress}%`, backgroundColor: EMERALD, borderRadius: 3, transition: 'width 0.3s ease' }} />
              </div>
              <div style={{ fontSize: 12, color: MUTED }}>{progress}% {t('common.complete')}</div>
            </div>

            {/* Live score */}
            <div style={{ backgroundColor: CARD, borderRadius: 16, border: `1px solid ${BORDER}`, padding: 20 }}>
              <div style={{ fontWeight: 700, color: WHITE, fontSize: 15, marginBottom: 14 }}>{t('esg_tool.tool.your_esg_score')}</div>
              {/* Score ring */}
              <div style={{ background: `linear-gradient(135deg, #1a0a2e, #0a1a2e)`, borderRadius: 14, padding: '24px 20px', textAlign: 'center', marginBottom: 16 }}>
                <div style={{ fontSize: 56, fontWeight: 900, color: WHITE, lineHeight: 1 }}>{totalScore}</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: maturity.color, margin: '8px 0 6px' }}>{t(`esg_tool.tool.maturity.${maturityKey}.label`)}</div>
                <div style={{ fontSize: 12, color: MUTED, lineHeight: 1.5 }}>{t(`esg_tool.tool.maturity.${maturityKey}.desc`)}</div>
              </div>

              {/* vs industry */}
              {industry && (
                <div style={{ backgroundColor: CARD2, borderRadius: 10, padding: 14, marginBottom: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <span style={{ fontSize: 13, color: MUTED }}>{t('esg_tool.tool.vs_other_average')}</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: vsAvg >= 0 ? EMERALD : '#EF4444' }}>
                      {vsAvg >= 0 ? '+' : ''}{vsAvg} {t('esg_tool.tool.points')}
                    </span>
                  </div>
                  <div style={{ position: 'relative', height: 6, backgroundColor: '#374151', borderRadius: 3 }}>
                    <div style={{ position: 'absolute', left: 0, top: 0, height: 6, width: `${totalScore}%`, backgroundColor: EMERALD, borderRadius: 3, transition: 'width 0.3s' }} />
                    {/* Industry marker */}
                    <div style={{ position: 'absolute', top: -3, left: `${industryAvg}%`, width: 2, height: 12, backgroundColor: '#9CA3AF', borderRadius: 1 }} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, fontSize: 11, color: '#6B7280' }}>
                    <span>0</span>
                    <span>Industry: {industryAvg}</span>
                    <span>100</span>
                  </div>
                </div>
              )}

              {/* Category scores */}
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: WHITE, marginBottom: 12 }}>{t('esg_tool.tool.category_scores')}</div>
                {sectionScores.map(s => (
                  <div key={s.key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: s.color }} />
                      <span style={{ fontSize: 13, color: WHITE }}>{t(`esg_tool.tool.sections.${s.key}.label`)}</span>
                    </div>
                    <span style={{ fontSize: 13, fontWeight: 700, color: s.answered > 0 ? s.color : MUTED }}>{s.score}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div style={{ backgroundColor: CARD, borderRadius: 16, border: `1px solid ${BORDER}`, padding: 20 }}>
              <div style={{ fontSize: 13, color: MUTED, marginBottom: 14, lineHeight: 1.6 }}>
                {t('esg_tool.tool.cta_note')}
              </div>
              <button
                onClick={() => setShowLeadForm(true)}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                  width: '100%', padding: '13px 0', borderRadius: 10, border: 'none',
                  background: `linear-gradient(135deg, ${EMERALD}, #1ABC9C)`,
                  color: '#000', fontWeight: 800, fontSize: 14, cursor: 'pointer',
                }}>
                {t('common.see_my_result')}
              </button>
            </div>

          </div>
        </div>
        )}
      </div>

      {/* Lead capture modal */}
      {showLeadForm && !submitted && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 50, backgroundColor: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <div style={{ backgroundColor: '#F5F0E8', borderRadius: 20, padding: 40, maxWidth: 520, width: '100%', position: 'relative', fontFamily: 'Inter, system-ui, sans-serif' }}>
            <button onClick={() => setShowLeadForm(false)}
              style={{ position: 'absolute', top: 16, right: 16, width: 28, height: 28, borderRadius: '50%', backgroundColor: '#E5E0D8', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <X style={{ width: 14, height: 14, color: '#374151' }} />
            </button>

            <div style={{ fontSize: 11, fontWeight: 700, color: EMERALD, letterSpacing: '0.12em', marginBottom: 12 }}>{t('esg_tool.tool.result_badge')}</div>
            <h2 style={{ fontSize: 26, fontWeight: 900, color: '#1F2937', margin: '0 0 12px', lineHeight: 1.2 }}>{t('esg_tool.tool.result_title')}</h2>
            <p style={{ fontSize: 14, color: '#6B7280', margin: '0 0 28px', lineHeight: 1.6 }}>
              {t('esg_tool.tool.result_body')}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
              <div>
                <label style={{ fontSize: 11, fontWeight: 700, color: '#374151', letterSpacing: '0.08em', display: 'block', marginBottom: 8 }}>{t('esg_tool.tool.first_name')}</label>
                <input value={lead.firstName} onChange={e => setLead(p => ({...p, firstName: e.target.value}))}
                  placeholder="Jane"
                  style={{ width: '100%', padding: '12px 16px', borderRadius: 10, border: `2px solid ${lead.firstName ? EMERALD : '#D1D5DB'}`, backgroundColor: '#fff', fontSize: 14, outline: 'none', boxSizing: 'border-box' }}
                  onFocus={e => e.target.style.borderColor = EMERALD}
                  onBlur={e => e.target.style.borderColor = lead.firstName ? EMERALD : '#D1D5DB'} />
              </div>
              <div>
                <label style={{ fontSize: 11, fontWeight: 700, color: '#374151', letterSpacing: '0.08em', display: 'block', marginBottom: 8 }}>{t('esg_tool.tool.last_name')}</label>
                <input value={lead.lastName} onChange={e => setLead(p => ({...p, lastName: e.target.value}))}
                  placeholder="Smith"
                  style={{ width: '100%', padding: '12px 16px', borderRadius: 10, border: '2px solid #D1D5DB', backgroundColor: '#fff', fontSize: 14, outline: 'none', boxSizing: 'border-box' }}
                  onFocus={e => e.target.style.borderColor = EMERALD}
                  onBlur={e => e.target.style.borderColor = '#D1D5DB'} />
              </div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 11, fontWeight: 700, color: '#374151', letterSpacing: '0.08em', display: 'block', marginBottom: 8 }}>{t('esg_tool.tool.work_email')}</label>
              <input type="email" value={lead.email} onChange={e => setLead(p => ({...p, email: e.target.value}))}
                placeholder="you@company.com"
                style={{ width: '100%', padding: '12px 16px', borderRadius: 10, border: '2px solid #D1D5DB', backgroundColor: '#fff', fontSize: 14, outline: 'none', boxSizing: 'border-box' }}
                onFocus={e => e.target.style.borderColor = EMERALD}
                onBlur={e => e.target.style.borderColor = '#D1D5DB'} />
            </div>

            <div style={{ marginBottom: 24 }}>
              <label style={{ fontSize: 11, fontWeight: 700, color: '#374151', letterSpacing: '0.08em', display: 'block', marginBottom: 8 }}>{t('esg_tool.tool.your_role')}</label>
              <select value={lead.role} onChange={e => setLead(p => ({...p, role: e.target.value}))}
                style={{ width: '100%', padding: '12px 16px', borderRadius: 10, border: '2px solid #D1D5DB', backgroundColor: '#fff', fontSize: 14, outline: 'none', appearance: 'none', cursor: 'pointer', boxSizing: 'border-box' }}>
                <option value="">{t('esg_tool.tool.select')}</option>
                <option value="CEO/MD">{t('esg_tool.tool.roles.ceo')}</option>
                <option value="CFO">{t('esg_tool.tool.roles.cfo')}</option>
                <option value="CSO">{t('esg_tool.tool.roles.cso')}</option>
                <option value="ESG Manager">{t('esg_tool.tool.roles.esg_manager')}</option>
                <option value="Compliance">{t('esg_tool.tool.roles.compliance')}</option>
                <option value="Consultant">{t('esg_tool.tool.roles.consultant')}</option>
                <option value="Investor">{t('esg_tool.tool.roles.investor')}</option>
                <option value="Other">{t('esg_tool.tool.roles.other')}</option>
              </select>
            </div>

            <button
              disabled={leadSending || !lead.firstName || !lead.email}
              onClick={async () => {
                setLeadSending(true)
                const scoreText = sectionScores.map(s => `${s.label}: ${s.score}%`).join(' | ')
                const body = `ESG Readiness Result\n\nName: ${lead.firstName} ${lead.lastName}\nEmail: ${lead.email}\nRole: ${lead.role}\nIndustry: ${industry || 'Not selected'}\n\nTotal Score: ${totalScore}/100\nMaturity: ${maturity.label}\n\n${scoreText}`

                // 1. Send email via FormSubmit
                try {
                  await fetch('https://formsubmit.co/ajax/ecoreporting.org@gmail.com', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                    body: JSON.stringify({
                    _subject: `ESG Readiness Result — ${lead.firstName} ${lead.lastName} (${totalScore}/100)`,
                    message: body,
                    email: lead.email,
                    name: `${lead.firstName} ${lead.lastName}`,
                    _replyto: lead.email,
                    _autoresponse: `Hi ${lead.firstName},\n\nThank you for completing the Ecoveritas ESG Readiness Assessment.\n\nYour Score: ${totalScore}/100\nMaturity Level: ${maturity.label}\n\n${scoreText}\n\n${maturity.desc}\n\nTo get the full report with recommendations and next steps, visit Ecoveritas Advisory:\nhttps://ecoveritas-advisory.vercel.app\n\nBest regards,\nEcoveritas Advisory Team`,
                  }),
                  })
                } catch(e) { /* best effort */ }

                // 2. Save to Google Sheet
                try {
                  await fetch('https://script.google.com/macros/s/AKfycbwxo4FPEk1BrnPv_ff3d5wCkRFLYylVz85C3dtxueNTt-551WqYZtkp2jh3sEt7DaKlgQ/exec', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                      firstName: lead.firstName,
                      lastName: lead.lastName,
                      email: lead.email,
                      role: lead.role,
                      industry: industry || 'Not selected',
                      score: totalScore,
                      maturity: maturity.label,
                      consent: lead.consent,
                    }),
                  })
                } catch(e) { /* best effort */ }

                setLeadSending(false)
                setShowLeadForm(false)
                setSubmitted(true)
              }}
              style={{
                width: '100%', padding: '15px 0', borderRadius: 12, border: 'none',
                backgroundColor: (!lead.firstName || !lead.email) ? '#9CA3AF' : '#1F2937',
                color: '#fff', fontSize: 15, fontWeight: 800, cursor: (!lead.firstName || !lead.email) ? 'not-allowed' : 'pointer',
                marginBottom: 16,
              }}>
              {leadSending ? t('esg_tool.tool.sending') : t('esg_tool.tool.see_result_btn')}
            </button>

            <label style={{ display: 'flex', alignItems: 'flex-start', gap: 12, cursor: 'pointer' }}>
              <div
                onClick={() => setLead(p => ({...p, consent: !p.consent}))}
                style={{ width: 18, height: 18, borderRadius: 4, border: `2px solid ${lead.consent ? EMERALD : '#D1D5DB'}`, backgroundColor: lead.consent ? EMERALD : '#fff', flexShrink: 0, marginTop: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                {lead.consent && <Check style={{ width: 11, height: 11, color: '#000' }} />}
              </div>
              <span style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.5 }}>
                {t('esg_tool.tool.consent')}
              </span>
            </label>
          </div>
        </div>
      )}

      {/* Result overlay — shown after lead form submitted */}
      {submitted && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 50, backgroundColor: 'rgba(0,0,0,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <div style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 24, padding: 40, maxWidth: 520, width: '100%', textAlign: 'center' }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: EMERALD, letterSpacing: '0.12em', marginBottom: 16 }}>{t('esg_tool.tool.your_esg_readiness_score')}</div>
            <div style={{ fontSize: 64, fontWeight: 900, color: maturity.color, marginBottom: 4 }}>{totalScore}</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: maturity.color, marginBottom: 8 }}>{t(`esg_tool.tool.maturity.${maturityKey}.label`)}</div>
            <div style={{ fontSize: 14, color: MUTED, marginBottom: 24, lineHeight: 1.6 }}>{t(`esg_tool.tool.maturity.${maturityKey}.desc`)}</div>

            <div style={{ backgroundColor: CARD2, borderRadius: 14, padding: 20, marginBottom: 20 }}>
              {sectionScores.map(s => (
                <div key={s.key} style={{ marginBottom: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontSize: 13, color: WHITE, fontWeight: 600 }}>{t(`esg_tool.tool.sections.${s.key}.label`)}</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: s.color }}>{s.score}%</span>
                  </div>
                  <div style={{ height: 6, backgroundColor: '#374151', borderRadius: 3 }}>
                    <div style={{ height: 6, width: `${s.score}%`, backgroundColor: s.color, borderRadius: 3 }} />
                  </div>
                </div>
              ))}
            </div>

            <div style={{ backgroundColor: EMERALD + '10', border: `1px solid ${EMERALD}30`, borderRadius: 12, padding: 14, marginBottom: 20, fontSize: 13, color: MUTED }}>
              {t('esg_tool.tool.score_sent')} <strong style={{ color: WHITE }}>{lead.email}</strong>
            </div>

            <button onClick={() => { setSubmitted(false); reset() }}
              style={{ fontSize: 13, color: MUTED, background: 'none', border: 'none', cursor: 'pointer' }}>
              {t('esg_tool.tool.take_again')}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}