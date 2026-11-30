/**
 * QSEAlignment.jsx — Ecoveritas Advisory
 * QSE ESG Alignment & Readiness — full interactive assessment tool.
 * Landing page → interactive tool (same pattern as ESGReadiness).
 */
import { useState } from 'react'
import { BarChart2, RefreshCw, X, ArrowRight, CheckCircle, Building2, Briefcase, Users, Shield, TrendingUp, Leaf } from 'lucide-react'
import { useIsMobile } from '../../hooks/useIsMobile'
import LanguageToggle from '../../components/ui/LanguageToggle'
import { useTranslation } from 'react-i18next'

const ACCENT = '#0FA3B1'
const BG     = '#0A0A0F'
const CARD   = '#111118'
const CARD2  = '#1A1A24'
const BORDER = '#1E1E2E'
const MUTED  = '#8892A4'
const WHITE  = '#FFFFFF'

const SCALE = [
  { value: 0, label: 'Not Available' },
  { value: 1, label: 'Initial Stage' },
  { value: 2, label: 'Developing Stage' },
  { value: 3, label: 'Moderate Maturity' },
  { value: 4, label: 'Strong Maturity' },
  { value: 5, label: 'Leading Practice' },
]

/* ─────────────── Sections ─────────────── */
const SECTIONS = [
  {
    key: 'environmental',
    label: 'Environmental',
    weight: 0.35,
    color: '#2ECC71',
    icon: Leaf,
    questions: [
      'Does the organisation maintain a formally approved environmental sustainability or climate policy?',
      'Does the organisation identify, assess, and manage material environmental impacts arising from its operations and activities?',
      'Does the organisation monitor and disclose energy consumption across operational activities and facilities?',
      'Does the organisation implement measurable initiatives to improve energy efficiency and reduce energy intensity?',
      'Does the organisation measure, monitor, and disclose greenhouse gas emissions across relevant operational scopes?',
      'Does the organisation utilise cleaner, low-carbon, or sustainable energy sources within its operations?',
      'Does the organisation implement renewable energy initiatives or increase renewable energy utilisation within operations?',
      'Does the organisation implement water efficiency, conservation, or water management initiatives?',
      'Does the organisation implement waste reduction, recycling, or circular economy practices?',
    ],
  },
  {
    key: 'social',
    label: 'Social',
    weight: 0.35,
    color: '#3B82F6',
    icon: Users,
    questions: [
      'Does the organisation monitor and disclose workforce composition and full-time employee statistics?',
      'Does the organisation provide employee benefits, welfare support, and workforce wellbeing programs?',
      'Does the organisation monitor employee turnover, workforce retention, and talent stability indicators?',
      'Does the organisation provide structured employee training and professional development programs?',
      'Does the organisation implement employee health and wellbeing initiatives?',
      'Does the organisation monitor occupational health, workplace safety, and injury performance indicators?',
      'Does the organisation maintain a formal human rights policy aligned with national or international standards?',
      'Does the organisation maintain systems to identify, prevent, and address human rights violations across operations and supply chains?',
      'Does the organisation implement measures to prevent child labour, forced labour, and unethical labour practices?',
      'Does the organisation promote gender diversity and female workforce participation across operational and leadership levels?',
      'Does the organisation maintain measurable Qatarisation or national workforce development initiatives?',
      'Does the organisation invest in community development, social impact, or national contribution initiatives?',
      'Does the organisation prioritise local procurement and support local suppliers, SMEs, or national value creation initiatives?',
    ],
  },
  {
    key: 'governance',
    label: 'Governance',
    weight: 0.30,
    color: '#8B5CF6',
    icon: Shield,
    questions: [
      'Does the organisation maintain Board diversity policies and diversity within governance structures?',
      'Does the organisation maintain an appropriate proportion of independent Board members?',
      'Are the roles of Board Chairperson and Chief Executive Officer separated within the organisation?',
      'Does the organisation disclose shareholder voting outcomes and governance transparency information?',
      'Does the organisation monitor gender pay equity and workforce compensation fairness?',
      'Does the organisation disclose executive remuneration and compensation governance practices?',
      'Is executive compensation linked to ESG, sustainability, or long-term organisational performance objectives?',
      'Does the organisation maintain and enforce a formal code of ethics and business conduct?',
      'Does the organisation maintain supplier codes of conduct or responsible procurement governance systems?',
      'Does the organisation maintain anti-bribery, anti-corruption, and whistleblowing systems and controls?',
    ],
  },
]

const TOTAL_Q = SECTIONS.reduce((s, sec) => s + sec.questions.length, 0)

function getMaturity(score) {
  if (score >= 81) return { label: 'Leading Disclosure',    color: '#10B981', desc: 'Exceeds QSE requirements — industry-leading ESG transparency and integration.' }
  if (score >= 61) return { label: 'Compliant',             color: '#22C55E', desc: 'Meets core QSE ESG disclosure requirements across E, S, and G pillars.' }
  if (score >= 41) return { label: 'Developing',            color: '#F59E0B', desc: 'Partial QSE compliance — key metrics missing in one or more pillars.' }
  if (score >= 21) return { label: 'Early Stage',           color: '#F97316', desc: 'Limited ESG disclosure in place — significant gaps across all pillars.' }
  return              { label: 'Critical Deficiency',    color: '#EF4444', desc: 'Minimal ESG disclosure — non-compliant with QSE mandatory requirements.' }
}

/* ─────────────────────────────────────────────
 * Landing Page
 * ───────────────────────────────────────────── */
const DIMENSIONS = [
  {
    key: 'environmental', label: 'Environmental Performance', icon: Leaf, color: '#2ECC71', weight: '35%',
    bullets: [
      'Scope 1 and Scope 2 GHG emissions disclosed per QSE ESG guidelines',
      'Energy consumption and energy intensity tracked and disclosed',
      'Water consumption and recycling rates measured and reported',
      'Waste generation, disposal methods, and recycling rates disclosed',
    ],
  },
  {
    key: 'social', label: 'Social Performance', icon: Users, color: '#3B82F6', weight: '35%',
    bullets: [
      'Workforce diversity data: gender and nationality breakdown disclosed',
      'Qatarisation (nationalisation) ratio tracked and publicly reported',
      'Health and safety performance including LTIFR and fatality data',
      'Employee training hours, investment per employee, and turnover rate',
    ],
  },
  {
    key: 'governance', label: 'Governance Performance', icon: Shield, color: '#8B5CF6', weight: '30%',
    bullets: [
      'Board-level ESG committee or sustainability oversight function',
      'ESG performance linked to executive remuneration targets',
      'Board-approved ESG strategy with formal KPI tracking and reporting',
      'Anti-corruption policy and ESG stakeholder materiality assessment',
    ],
  },
]

const MATURITY_SCALE = [
  { range: '0–20%',  level: 'Critical Deficiency',  color: '#EF4444', desc: 'Minimal ESG disclosure; non-compliant with QSE mandatory requirements' },
  { range: '21–40%', level: 'Early Stage',           color: '#F97316', desc: 'Limited ESG disclosure in place; significant gaps across all pillars' },
  { range: '41–60%', level: 'Developing',            color: '#F59E0B', desc: 'Partial QSE compliance; key metrics missing in one or more pillars' },
  { range: '61–80%', level: 'Compliant',             color: '#22C55E', desc: 'Meets core QSE ESG disclosure requirements across Environmental, Social, and Governance' },
  { range: '81–100%',level: 'Leading Disclosure',    color: '#10B981', desc: 'Exceeds QSE requirements; strong E/S/G integration and investor-grade transparency' },
]

const OUTPUTS = [
  'QSE ESG compliance score with overall readiness rating',
  'Disclosure gap analysis by pillar with specific filing requirements',
  'IFRS Sustainability Standards and GRI alignment check',
  'QSE-specific ESG filing checklist with status per line item',
  'Improvement prioritisation roadmap by pillar',
]

const AUDIENCE = [
  { icon: Building2,  label: 'QSE-listed Companies',              desc: 'Confirm compliance with QSE mandatory ESG disclosure guidelines.' },
  { icon: TrendingUp, label: 'Companies Preparing for QSE Listing', desc: 'Establish an ESG disclosure baseline before IPO readiness reviews.' },
  { icon: Briefcase,  label: 'Sustainability Officers',           desc: 'Identify specific disclosure gaps and prioritise data collection programmes.' },
  { icon: Users,      label: 'Investor Relations Teams',          desc: 'Understand what institutional investors see when reviewing your QSE ESG score.' },
  { icon: Shield,     label: 'Board ESG Committees',              desc: 'Get a board-level view of ESG compliance status and governance obligations.' },
]

const STATS = [
  { value: 'QSE Mandatory',      label: 'QSE ESG Disclosure Guidelines are mandatory for all Qatar Stock Exchange-listed companies' },
  { value: 'IFRS & GRI Aligned', label: 'Assessment criteria mapped to IFRS Sustainability Standards and GRI framework disclosure requirements' },
  { value: '3 Pillars',          label: 'Environmental (35%), Social (35%), Governance (30%); the full QSE ESG reporting scope with exact QSE weights' },
]

function QSELandingPage({ onStart }) {
  const isMobile = useIsMobile()
  const { t } = useTranslation()
  return (
    <div style={{ minHeight: '100vh', backgroundColor: BG, fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* Header */}
      <div style={{ borderBottom: `1px solid ${BORDER}`, padding: isMobile ? '12px 16px' : '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, backgroundColor: ACCENT, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <BarChart2 style={{ width: 18, height: 18, color: '#000' }} />
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: WHITE }}>QSE ESG <span style={{ color: ACCENT }}>ALIGNMENT & READINESS</span></div>
            <div style={{ fontSize: 10, color: MUTED, letterSpacing: '0.1em' }}>ECOVERITAS ADVISORY</div>
          </div>
        </div>
        <LanguageToggle />
      </div>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: isMobile ? '32px 16px 60px' : '48px 32px 80px' }}>

        {/* Hero */}
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, backgroundColor: CARD2, border: `1px solid ${BORDER}`, borderRadius: 24, padding: '6px 16px', marginBottom: 24 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: ACCENT }} />
            <span style={{ fontSize: 12, color: MUTED, letterSpacing: '0.08em' }}>Free · No sign-up required · Instant results</span>
          </div>
          <h1 style={{ fontSize: isMobile ? 28 : 42, fontWeight: 900, color: WHITE, margin: '0 0 20px', lineHeight: 1.15 }}>
            Check your readiness for<br />
            <span style={{ color: ACCENT }}>QSE ESG Disclosure Guidelines</span>
          </h1>
          <p style={{ fontSize: 17, color: MUTED, maxWidth: 660, margin: '0 auto 36px', lineHeight: 1.7 }}>
            Qatar Stock Exchange ESG Disclosure Guidelines are now mandatory for listed companies. This free assessment scores your organisation's ESG disclosure readiness across all three reporting pillars; Environmental (35%), Social (35%), and Governance (30%); and shows exactly what is missing before your next annual submission.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 36 }}>
            {['~10 min', '32 questions', 'Free', 'QSE aligned'].map(label => (
              <div key={label} style={{ backgroundColor: CARD2, border: `1px solid ${BORDER}`, borderRadius: 24, padding: '8px 20px', fontSize: 13, color: WHITE, fontWeight: 600 }}>{label}</div>
            ))}
          </div>
          <button onClick={onStart} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '16px 40px', borderRadius: 12, border: 'none', background: `linear-gradient(135deg, ${ACCENT}, #0D8A95)`, color: '#000', fontSize: 16, fontWeight: 800, cursor: 'pointer', width: isMobile ? '100%' : undefined, justifyContent: isMobile ? 'center' : undefined }}>
            Start Free QSE ESG Assessment <ArrowRight style={{ width: 16, height: 16 }} />
          </button>
        </div>

        {/* What it covers */}
        <section style={{ marginBottom: 64 }}>
          <h2 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>What it covers</h2>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 32px' }}>Three disclosure pillars covering the full scope of QSE ESG mandatory guidelines; with QSE-exact pillar weights.</p>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
            {DIMENSIONS.map(dim => {
              const Icon = dim.icon
              return (
                <div key={dim.key} style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 16, overflow: 'hidden' }}>
                  <div style={{ backgroundColor: dim.color + '15', borderBottom: `1px solid ${dim.color}30`, padding: '18px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: dim.color + '25', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <Icon style={{ width: 18, height: 18, color: dim.color }} />
                      </div>
                      <span style={{ fontSize: 14, fontWeight: 700, color: dim.color }}>{dim.label}</span>
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 800, color: dim.color, backgroundColor: dim.color + '20', padding: '3px 10px', borderRadius: 20 }}>{dim.weight}</span>
                  </div>
                  <div style={{ padding: '20px 24px' }}>
                    {dim.bullets.map((b, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: i < dim.bullets.length - 1 ? 12 : 0 }}>
                        <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: dim.color, marginTop: 6, flexShrink: 0 }} />
                        <span style={{ fontSize: 13, color: MUTED, lineHeight: 1.6 }}>{b}</span>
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
          <h2 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>QSE ESG Readiness Maturity Scale</h2>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 28px' }}>Five maturity levels measuring disclosure quality, completeness, and strategic ESG integration.</p>
          <div style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 16, overflow: 'hidden' }}>
            {MATURITY_SCALE.map((row, i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '110px 1fr', borderBottom: i < MATURITY_SCALE.length - 1 ? `1px solid ${BORDER}` : 'none', padding: '14px 24px', alignItems: 'center' }}>
                <span style={{ fontSize: 12, fontWeight: 800, color: row.color, backgroundColor: row.color + '15', padding: '3px 10px', borderRadius: 20, display: 'inline-block' }}>{row.range}</span>
                <div style={{ paddingLeft: 16 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 700, color: row.color, marginBottom: 2 }}>{row.level}</div>
                  <div style={{ fontSize: 12, color: MUTED }}>{row.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Why it matters */}
        <section style={{ marginBottom: 64 }}>
          <h2 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>Why it matters</h2>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 32px', maxWidth: 700, lineHeight: 1.7 }}>
            QSE ESG Disclosure Guidelines are mandatory for all Qatar Stock Exchange-listed companies. ESG scores are publicly visible on the QSE platform and directly affect institutional investor perception, capital allocation decisions, and analyst coverage. Companies that lead on ESG disclosure attract better financing terms, broader investor interest, and stronger market positioning.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {STATS.map((stat, i) => (
              <div key={i} style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 14, padding: '24px 24px 20px' }}>
                <div style={{ fontSize: 24, fontWeight: 900, color: ACCENT, marginBottom: 8 }}>{stat.value}</div>
                <div style={{ fontSize: 13, color: MUTED, lineHeight: 1.6 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* What you get */}
        <section style={{ marginBottom: 64 }}>
          <div style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 16, padding: isMobile ? '28px 24px' : '36px 40px' }}>
            <h2 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>What you get</h2>
            <p style={{ fontSize: 14, color: MUTED, margin: '0 0 28px' }}>After completing the assessment you receive:</p>
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(280px, 1fr))', gap: 14 }}>
              {OUTPUTS.map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                  <CheckCircle style={{ width: 18, height: 18, color: ACCENT, flexShrink: 0, marginTop: 1 }} />
                  <span style={{ fontSize: 14, color: MUTED, lineHeight: 1.6 }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Who it's for */}
        <section style={{ marginBottom: 64 }}>
          <h2 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>Who it's for</h2>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 28px' }}>Any organisation listed on the Qatar Stock Exchange, or preparing to be.</p>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(230px, 1fr))', gap: 16 }}>
            {AUDIENCE.map((aud, i) => {
              const Icon = aud.icon
              return (
                <div key={i} style={{ backgroundColor: CARD2, border: `1px solid ${BORDER}`, borderRadius: 14, padding: '22px 20px' }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, backgroundColor: ACCENT + '15', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                    <Icon style={{ width: 20, height: 20, color: ACCENT }} />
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
            <div style={{ fontSize: 11, fontWeight: 700, color: ACCENT, letterSpacing: '0.12em', marginBottom: 16 }}>FREE · 32 QUESTIONS · INSTANT RESULTS</div>
            <h2 style={{ fontSize: isMobile ? 22 : 32, fontWeight: 900, color: WHITE, margin: '0 0 16px', lineHeight: 1.2 }}>Know your QSE ESG readiness score</h2>
            <p style={{ fontSize: 15, color: MUTED, maxWidth: 520, margin: '0 auto 36px', lineHeight: 1.7 }}>
              Answer 32 questions across Environmental, Social, and Governance pillars and get your weighted QSE ESG readiness score with maturity level, pillar breakdown, and a prioritised improvement roadmap; entirely free.
            </p>
            <button onClick={onStart} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '18px 40px', borderRadius: 12, border: 'none', background: `linear-gradient(135deg, ${ACCENT}, #0D8A95)`, color: '#000', fontSize: 16, fontWeight: 800, cursor: 'pointer', width: isMobile ? '100%' : undefined, justifyContent: isMobile ? 'center' : undefined }}>
              Start Free QSE ESG Assessment <ArrowRight style={{ width: 16, height: 16 }} />
            </button>
          </div>
        </section>

      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────
 * Interactive Tool
 * ───────────────────────────────────────────── */
function QSEAssessmentTool() {
  const isMobile = useIsMobile()
  const [answers, setAnswers]   = useState({})
  const [showModal, setShowModal] = useState(false)
  const [lead, setLead]         = useState({ name: '', email: '' })
  const [leadSent, setLeadSent] = useState(false)

  const answered = Object.keys(answers).length
  const progress = Math.round((answered / TOTAL_Q) * 100)

  const sectionScores = SECTIONS.map(sec => {
    const vals = sec.questions.map((_, qi) => answers[`${sec.key}_${qi}`]).filter(v => v !== undefined)
    const avg = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 0
    return { key: sec.key, label: sec.label, score: Math.round((avg / 5) * 100), answered: vals.length, total: sec.questions.length, weight: sec.weight, color: sec.color }
  })

  const totalScore = Math.round(sectionScores.reduce((sum, s) => sum + s.score * s.weight, 0))
  const maturity = getMaturity(totalScore)

  const setAnswer = (secKey, qi, value) =>
    setAnswers(prev => ({ ...prev, [`${secKey}_${qi}`]: value }))

  const reset = () => { setAnswers({}); setShowModal(false); setLeadSent(false) }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: BG, fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* Header */}
      <div style={{ borderBottom: `1px solid ${BORDER}`, padding: isMobile ? '12px 16px' : '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, backgroundColor: ACCENT, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <BarChart2 style={{ width: 18, height: 18, color: '#000' }} />
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: WHITE }}>QSE ESG <span style={{ color: ACCENT }}>ALIGNMENT & READINESS</span></div>
            <div style={{ fontSize: 10, color: MUTED, letterSpacing: '0.1em' }}>ECOVERITAS ADVISORY</div>
          </div>
        </div>
        <LanguageToggle />
      </div>

      <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: 0, maxWidth: 1400, margin: '0 auto' }}>

        {/* Mobile score panel */}
        {isMobile && (
          <div style={{ padding: '16px 16px 0' }}>
            <div style={{ backgroundColor: CARD, borderRadius: 16, border: `1px solid ${BORDER}`, padding: 20, marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <span style={{ fontWeight: 700, color: WHITE, fontSize: 15 }}>Progress</span>
                <span style={{ fontSize: 14, fontWeight: 800, color: progress === 100 ? ACCENT : MUTED }}>{progress}%</span>
              </div>
              <div style={{ height: 8, backgroundColor: CARD2, borderRadius: 10, overflow: 'hidden', marginBottom: 20 }}>
                <div style={{ height: '100%', backgroundColor: progress === 100 ? ACCENT : MUTED, width: `${progress}%`, transition: 'all 0.3s' }} />
              </div>
              <div style={{ textAlign: 'center', paddingTop: 16, borderTop: `1px solid ${BORDER}` }}>
                <div style={{ fontSize: 48, fontWeight: 900, color: totalScore > 0 ? maturity.color : MUTED, lineHeight: 1 }}>{totalScore}</div>
                <div style={{ fontSize: 12, fontWeight: 700, color: MUTED, marginTop: 6 }}>QSE ESG READINESS SCORE</div>
                {totalScore > 0 && (
                  <div style={{ marginTop: 12, padding: '6px 14px', borderRadius: 20, backgroundColor: maturity.color + '15', display: 'inline-block' }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: maturity.color }}>{maturity.label}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Left: questions */}
        <div style={{ flex: 1, padding: isMobile ? '0 16px 32px' : '32px 40px', minWidth: 0 }}>
          <h1 style={{ fontSize: 26, fontWeight: 900, color: WHITE, margin: '0 0 6px' }}>QSE ESG Alignment & Readiness</h1>
          <p style={{ color: MUTED, fontSize: 14, margin: '0 0 28px', lineHeight: 1.6 }}>
            Assess your organisation's compliance and readiness across the three QSE ESG disclosure pillars. Scores update in real-time using QSE-mandated pillar weights: Environmental 35%, Social 35%, Governance 30%.
          </p>

          {SECTIONS.map(sec => {
            const Icon = sec.icon
            const secAnswered = sec.questions.filter((_, qi) => answers[`${sec.key}_${qi}`] !== undefined).length
            return (
              <div key={sec.key} style={{ backgroundColor: CARD, borderRadius: 16, border: `1px solid ${BORDER}`, padding: 24, marginBottom: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: sec.color + '20', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Icon style={{ width: 18, height: 18, color: sec.color }} />
                    </div>
                    <div>
                      <div style={{ fontSize: 18, fontWeight: 800, color: WHITE }}>{sec.label}</div>
                      <div style={{ fontSize: 12, color: MUTED }}>{Math.round(sec.weight * 100)}% of total score</div>
                    </div>
                  </div>
                  <div style={{ fontSize: 13, color: MUTED }}>{secAnswered}/{sec.questions.length} answered</div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  {sec.questions.map((q, qi) => {
                    const key = `${sec.key}_${qi}`
                    const selected = answers[key]
                    return (
                      <div key={qi}>
                        <div style={{ fontSize: 14, color: WHITE, marginBottom: 10, lineHeight: 1.5 }}>
                          <span style={{ color: MUTED, marginRight: 8 }}>{qi + 1}.</span>{q}
                        </div>
                        <div style={isMobile ? { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 } : { display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                          {SCALE.map(opt => (
                            <button key={opt.value} onClick={() => setAnswer(sec.key, qi, opt.value)}
                              style={{
                                padding: '9px 12px', borderRadius: 8, fontSize: 12,
                                border: `1px solid ${selected === opt.value ? sec.color : BORDER}`,
                                backgroundColor: selected === opt.value ? sec.color + '20' : CARD2,
                                color: selected === opt.value ? sec.color : MUTED,
                                fontWeight: selected === opt.value ? 700 : 400,
                                cursor: 'pointer', transition: 'all 0.15s',
                              }}>
                              {opt.label}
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

          <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
            <button onClick={() => setShowModal(true)}
              style={{ flex: 1, padding: '16px 24px', borderRadius: 12, background: `linear-gradient(135deg, ${ACCENT}, #0D8A95)`, border: 'none', color: '#000', fontSize: 15, fontWeight: 800, cursor: 'pointer' }}>
              See My Result →
            </button>
            <button onClick={reset}
              style={{ padding: '16px 18px', borderRadius: 12, backgroundColor: CARD2, border: `1px solid ${BORDER}`, cursor: 'pointer' }}>
              <RefreshCw style={{ width: 18, height: 18, color: MUTED }} />
            </button>
          </div>
        </div>

        {/* Right: sticky score panel */}
        {!isMobile && <div style={{ width: 340, flexShrink: 0, padding: '32px 24px 32px 0' }}>
          <div style={{ position: 'sticky', top: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>

            {/* Progress */}
            <div style={{ backgroundColor: CARD, borderRadius: 16, border: `1px solid ${BORDER}`, padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <span style={{ fontWeight: 700, color: WHITE, fontSize: 15 }}>Progress</span>
                <span style={{ color: MUTED, fontSize: 13 }}>{answered}/{TOTAL_Q}</span>
              </div>
              <div style={{ height: 6, backgroundColor: CARD2, borderRadius: 3, marginBottom: 6 }}>
                <div style={{ height: 6, width: `${progress}%`, backgroundColor: ACCENT, borderRadius: 3, transition: 'width 0.3s' }} />
              </div>
              <div style={{ fontSize: 12, color: MUTED }}>{progress}% complete</div>
            </div>

            {/* Live score */}
            <div style={{ backgroundColor: CARD, borderRadius: 16, border: `1px solid ${BORDER}`, padding: 20 }}>
              <div style={{ fontWeight: 700, color: WHITE, fontSize: 15, marginBottom: 14 }}>Your QSE Score</div>
              <div style={{ textAlign: 'center', marginBottom: 16 }}>
                <div style={{ fontSize: 56, fontWeight: 900, color: maturity.color, lineHeight: 1 }}>{totalScore}</div>
                <div style={{ fontSize: 12, color: MUTED, marginTop: 4 }}>out of 100</div>
              </div>
              <div style={{ backgroundColor: maturity.color + '15', borderRadius: 10, padding: '10px 14px', marginBottom: 16, border: `1px solid ${maturity.color}30` }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: maturity.color }}>{maturity.label}</div>
                <div style={{ fontSize: 12, color: MUTED, marginTop: 4, lineHeight: 1.4 }}>{maturity.desc}</div>
              </div>

              {/* Section bars */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {sectionScores.map(s => (
                  <div key={s.key}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span style={{ fontSize: 12, color: MUTED }}>{s.label}</span>
                      <span style={{ fontSize: 12, fontWeight: 700, color: s.color }}>{s.score}</span>
                    </div>
                    <div style={{ height: 4, backgroundColor: CARD2, borderRadius: 2 }}>
                      <div style={{ height: 4, width: `${s.score}%`, backgroundColor: s.color, borderRadius: 2, transition: 'width 0.3s' }} />
                    </div>
                  </div>
                ))}
              </div>

              <button onClick={() => setShowModal(true)}
                style={{ width: '100%', marginTop: 18, padding: '12px', borderRadius: 10, background: `linear-gradient(135deg, ${ACCENT}, #0D8A95)`, border: 'none', color: '#000', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
                See Full Results
              </button>
            </div>
          </div>
        </div>}
      </div>

      {/* Results Modal */}
      {showModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 20 }}>
          <div style={{ backgroundColor: CARD, borderRadius: 20, border: `1px solid ${BORDER}`, width: '100%', maxWidth: 560, maxHeight: '90vh', overflowY: 'auto', padding: 32 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h2 style={{ fontSize: 22, fontWeight: 900, color: WHITE, margin: 0 }}>Your QSE ESG Results</h2>
              <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: MUTED }}>
                <X style={{ width: 20, height: 20 }} />
              </button>
            </div>

            {/* Score headline */}
            <div style={{ textAlign: 'center', backgroundColor: CARD2, borderRadius: 16, padding: '28px 20px', marginBottom: 24, border: `1px solid ${BORDER}` }}>
              <div style={{ fontSize: 72, fontWeight: 900, color: maturity.color, lineHeight: 1 }}>{totalScore}</div>
              <div style={{ fontSize: 14, color: MUTED, margin: '8px 0 12px' }}>out of 100</div>
              <div style={{ display: 'inline-block', backgroundColor: maturity.color + '15', borderRadius: 20, padding: '6px 20px', border: `1px solid ${maturity.color}30` }}>
                <span style={{ fontSize: 14, fontWeight: 800, color: maturity.color }}>{maturity.label}</span>
              </div>
              <p style={{ fontSize: 13, color: MUTED, marginTop: 12, lineHeight: 1.5 }}>{maturity.desc}</p>
            </div>

            {/* Pillar breakdown */}
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: WHITE, marginBottom: 14 }}>Pillar Breakdown</div>
              {sectionScores.map(s => (
                <div key={s.key} style={{ marginBottom: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: WHITE }}>{s.label}</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: s.color }}>{s.score}/100</span>
                  </div>
                  <div style={{ height: 8, backgroundColor: CARD2, borderRadius: 4 }}>
                    <div style={{ height: 8, width: `${s.score}%`, backgroundColor: s.color, borderRadius: 4, transition: 'width 0.5s' }} />
                  </div>
                  <div style={{ fontSize: 11, color: MUTED, marginTop: 4 }}>{s.answered}/{s.total} questions answered · {Math.round(s.weight * 100)}% of total score</div>
                </div>
              ))}
            </div>

            {/* Lead capture */}
            {!leadSent ? (
              <div style={{ backgroundColor: CARD2, borderRadius: 14, border: `1px solid ${BORDER}`, padding: 20, marginBottom: 20 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: WHITE, marginBottom: 4 }}>Get your full QSE ESG report</div>
                <div style={{ fontSize: 12, color: MUTED, marginBottom: 16, lineHeight: 1.5 }}>Enter your name and email to receive a detailed compliance report with filing checklist and improvement roadmap.</div>
                <input placeholder="Your name" value={lead.name} onChange={e => setLead(p => ({ ...p, name: e.target.value }))}
                  style={{ width: '100%', padding: '10px 14px', borderRadius: 8, border: `1px solid ${BORDER}`, backgroundColor: BG, color: WHITE, fontSize: 13, marginBottom: 10, boxSizing: 'border-box', outline: 'none' }} />
                <input placeholder="Work email" type="email" value={lead.email} onChange={e => setLead(p => ({ ...p, email: e.target.value }))}
                  style={{ width: '100%', padding: '10px 14px', borderRadius: 8, border: `1px solid ${BORDER}`, backgroundColor: BG, color: WHITE, fontSize: 13, marginBottom: 12, boxSizing: 'border-box', outline: 'none' }} />
                <button onClick={() => setLeadSent(true)}
                  style={{ width: '100%', padding: '11px', borderRadius: 8, background: `linear-gradient(135deg, ${ACCENT}, #0D8A95)`, border: 'none', color: '#000', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
                  Send Me the Report
                </button>
                <button onClick={() => setLeadSent(true)} style={{ width: '100%', marginTop: 8, background: 'none', border: 'none', color: MUTED, fontSize: 12, cursor: 'pointer', textDecoration: 'underline' }}>
                  Skip
                </button>
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '20px', marginBottom: 20 }}>
                <CheckCircle style={{ width: 32, height: 32, color: ACCENT, margin: '0 auto 10px' }} />
                <div style={{ fontSize: 14, fontWeight: 700, color: WHITE, marginBottom: 6 }}>You're all set!</div>
                <div style={{ fontSize: 13, color: MUTED, lineHeight: 1.5 }}>Your QSE ESG results are ready. Use the pillar breakdown above to identify priority gaps.</div>
              </div>
            )}

            <button onClick={() => setShowModal(false)}
              style={{ width: '100%', padding: '12px 28px', borderRadius: 10, background: `linear-gradient(135deg, ${ACCENT}, #0D8A95)`, border: 'none', color: '#000', fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

/* ─────────────────────────────────────────────
 * Main export
 * ───────────────────────────────────────────── */
export default function QSEAlignment() {
  const [showTool, setShowTool] = useState(false)
  if (!showTool) {
    return <QSELandingPage onStart={() => { setShowTool(true); window.scrollTo(0, 0) }} />
  }
  return <QSEAssessmentTool />
}
