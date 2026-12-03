/**
 * IFRSReadiness.jsx — Ecoveritas Advisory
 * IFRS S1 & S2 Readiness Score — full interactive assessment tool.
 * Landing page → interactive tool (same pattern as ESGReadiness).
 */
import { useState } from 'react'
import { FileText, Shield, BarChart2, RefreshCw, X, ArrowRight, CheckCircle, Users, Briefcase, TrendingUp, Award } from 'lucide-react'
import { useIsMobile } from '../../hooks/useIsMobile'
import LanguageToggle from '../../components/ui/LanguageToggle'
import { useTranslation } from 'react-i18next'

const ACCENT = '#2ECC71'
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
    key: 'governance',
    label: 'Governance',
    weight: 0.20,
    color: ACCENT,
    icon: Shield,
    questions: [
      'Has the organisation identified the governing body responsible for overseeing sustainability-related risks and opportunities?',
      'Are sustainability governance responsibilities formally documented within charters, mandates, or governance policies?',
      'Does the organisation disclose the sustainability-related competencies or climate expertise of oversight members?',
      'Are reporting frequency, channels, and escalation procedures for sustainability matters clearly established?',
      'Does the governing body actively oversee sustainability strategy, investment decisions, and target-setting?',
      'Are sustainability or climate performance indicators integrated into executive remuneration or incentives?',
      'Does the governing body oversee organisational climate resilience and transition preparedness?',
      'Has the organisation identified management personnel responsible for sustainability risk management?',
      'Are sustainability responsibilities delegated across management structures and operational functions?',
      'Are sustainability governance processes integrated into internal controls, compliance, and audit functions?',
      'Does management demonstrate sufficient sustainability expertise and implementation readiness?',
      'Is there effective coordination between sustainability, finance, strategy, risk, and compliance functions?',
    ],
  },
  {
    key: 'strategy',
    label: 'Strategy',
    weight: 0.30,
    color: '#0FA3B1',
    icon: TrendingUp,
    questions: [
      'Does the organisation disclose sustainability-related risks and opportunities influencing its organisational prospects?',
      'Are sustainability risks and opportunities classified across short, medium, and long-term time horizons?',
      'Are climate-related risks differentiated between physical risks, transition risks, and opportunities?',
      'Does the organisation assess emerging, interconnected, or systemic sustainability-related risks?',
      'Does the organisation explain how sustainability risks affect its business model, operations, and value chain?',
      'Does the organisation assess supply chain resilience and dependency exposure to sustainability disruptions?',
      'Does the organisation disclose climate transition plans, decarbonisation pathways, or adaptation initiatives?',
      'Does the organisation explain how financial and human resources are allocated to sustainability responses?',
      'Does the organisation disclose progress against previously reported sustainability objectives and targets?',
      'Does the organisation explain trade-offs considered between sustainability priorities and financial performance?',
      'Does the organisation explain how sustainability risks currently affect financial position and cash flows?',
      'Has the organisation assessed its ability to adapt to sustainability-related uncertainties and changing conditions?',
    ],
  },
  {
    key: 'risk',
    label: 'Risk Management',
    weight: 0.15,
    color: '#8B5CF6',
    icon: Shield,
    questions: [
      'Does the organisation describe the methodologies and parameters used to identify sustainability-related risks?',
      'Does the organisation apply scenario analysis within sustainability risk identification and assessment processes?',
      'Are sustainability-related risks systematically assessed, prioritised, monitored, and reviewed?',
      'Does the organisation disclose significant changes made to sustainability risk management frameworks?',
      'Are sustainability-related risks integrated into enterprise risk management systems and governance processes?',
      'Does the organisation identify, evaluate, prioritise, and monitor sustainability-related opportunities?',
      'Are sustainability-related opportunities integrated into strategic planning and investment decisions?',
      'Are sustainability risk governance processes aligned with enterprise risk, audit, and compliance systems?',
      'Does the organisation apply quantitative sustainability metrics or thresholds within its risk management processes?',
    ],
  },
  {
    key: 'metrics',
    label: 'Climate Metrics & Targets',
    weight: 0.25,
    color: '#F59E0B',
    icon: BarChart2,
    questions: [
      'Does the organisation disclose Scope 1, Scope 2, and Scope 3 GHG emissions using recognised calculation methodologies?',
      'Does the organisation disclose the methodologies, boundaries, and limitations used in GHG emissions calculations?',
      'Does the organisation disclose assets or operations exposed to transition and physical climate-related risks?',
      'Does the organisation disclose capital expenditure directed toward sustainability or climate-related initiatives?',
      'Does the organisation disclose internal carbon pricing mechanisms, assumptions, and governance arrangements?',
      'Does the organisation disclose remuneration arrangements linked to sustainability or climate performance?',
      'Does the organisation disclose performance against applicable industry-specific sustainability metrics?',
      'Does the organisation disclose entity-specific sustainability metrics relevant to its risks and opportunities?',
      'Does the organisation demonstrate governance, assurance, or verification controls supporting sustainability data quality?',
      'Does the organisation disclose climate-related targets, objectives, and metrics used to track progress?',
      'Does the organisation explain boundaries and alignment of climate targets with international climate objectives?',
      'Does the organisation disclose target periods, baseline years, and interim milestones for climate targets?',
    ],
  },
  {
    key: 'quality',
    label: 'Quality Assessment',
    weight: 0.10,
    color: '#10B981',
    icon: FileText,
    questions: [
      'Are sustainability disclosures relevant, material, reliable, and capable of supporting informed stakeholder decisions?',
      'Are sustainability disclosures comparable, verifiable, timely, balanced, and understandable?',
      'Are sustainability disclosures aligned with the same reporting entity, period, and financial reporting boundaries?',
      'Are sustainability disclosures integrated into general purpose financial reporting processes?',
      'Do sustainability disclosures demonstrate clear connectivity across governance, strategy, risk, and financial reporting?',
      'Do disclosures explain how sustainability matters influence financial performance and enterprise value?',
      'Does the organisation disclose all material sustainability information with applicable methodologies and compliance statements?',
      'Do sustainability disclosures demonstrate evidence traceability and preparedness for external assurance?',
    ],
  },
]

const TOTAL_Q = SECTIONS.reduce((s, sec) => s + sec.questions.length, 0)

function getMaturity(score) {
  if (score >= 81) return { label: 'Advanced IFRS Sustainability Maturity', color: '#10B981', desc: 'Highly mature sustainability governance, climate resilience, and assurance readiness systems.' }
  if (score >= 61) return { label: 'Strong Sustainability Disclosure Readiness', color: '#22C55E', desc: 'Sustainability governance and disclosure systems are substantially aligned with IFRS S1/S2.' }
  if (score >= 41) return { label: 'Developing Sustainability Readiness', color: '#F59E0B', desc: 'Moderate alignment with IFRS S1/S2 requirements — important improvement areas remain.' }
  if (score >= 21) return { label: 'Early Stage Readiness', color: '#F97316', desc: 'Initial sustainability disclosure structures exist but major implementation gaps remain.' }
  return              { label: 'Critical Readiness Deficiency', color: '#EF4444', desc: 'Significant weaknesses across governance, strategy, climate, and disclosure systems.' }
}

/* ─────────────────────────────────────────────
 * Landing Page
 * ───────────────────────────────────────────── */
const DIMENSIONS = [
  {
    key: 's1', label: 'IFRS S1 — General Sustainability', icon: FileText, color: ACCENT,
    bullets: [
      'Board-level sustainability governance structures',
      'Identification of material sustainability risks & opportunities',
      'Integration of sustainability risk into enterprise risk management',
      'Disclosure of sustainability metrics, targets, and baselines',
    ],
  },
  {
    key: 's2', label: 'IFRS S2 — Climate Disclosures', icon: Shield, color: '#0FA3B1',
    bullets: [
      'Physical and transition climate risk scenario analysis',
      'Scope 1, 2, and material Scope 3 GHG emissions disclosure',
      'Net-zero / science-based emissions reduction targets',
      'Climate transition plan with milestones and financial quantification',
    ],
  },
  {
    key: 'rq', label: 'Reporting Quality', icon: BarChart2, color: '#8B5CF6',
    bullets: [
      'Alignment with GRI, SASB, TCFD recognised frameworks',
      'Timely publication and third-party assurance',
      'Restated historical data for meaningful trend analysis',
      'Documented data collection and quality assurance processes',
    ],
  },
]

const MATURITY_SCALE = [
  { range: '0–20%',  level: 'Critical Readiness Deficiency',           color: '#EF4444', desc: 'Significant weaknesses across governance, strategy, climate, and disclosure systems' },
  { range: '21–40%', level: 'Early Stage Readiness',                   color: '#F97316', desc: 'Initial sustainability disclosure structures exist but major implementation gaps remain' },
  { range: '41–60%', level: 'Developing Sustainability Readiness',      color: '#F59E0B', desc: 'Moderate alignment with IFRS S1 and S2 requirements with important improvement areas' },
  { range: '61–80%', level: 'Strong Sustainability Disclosure Readiness', color: '#22C55E', desc: 'Sustainability governance and disclosure systems are substantially aligned with IFRS expectations' },
  { range: '81–100%',level: 'Advanced IFRS Sustainability Maturity',    color: '#10B981', desc: 'Highly mature sustainability governance, climate resilience, disclosure integration, and assurance readiness' },
]

const OUTPUTS = [
  'Readiness score 0–100 across all five IFRS domains',
  'Domain-by-domain scores with weighted breakdown',
  'Governance and strategy gap identification against IFRS S1/S2',
  'GHG disclosure and climate target readiness assessment',
  'Prioritised improvement roadmap with recommended next steps',
]

const AUDIENCE = [
  { key: 'cfos',         icon: Briefcase,  label: 'CFOs & Finance Directors',       desc: 'Understand financial reporting obligations under IFRS S2.' },
  { key: 'sustainability', icon: Users,    label: 'Sustainability Managers',         desc: 'Identify gaps in existing ESG data collection and reporting.' },
  { key: 'ir',           icon: TrendingUp, label: 'IR & Compliance Teams',          desc: 'Prepare investor disclosures ahead of mandatory adoption.' },
  { key: 'companies',    icon: Award,      label: 'Companies Preparing for IFRS S2', desc: 'Get a baseline score and a clear roadmap before it is required.' },
]

const STATS = [
  { key: 'effective_date', value: '1 Jan 2024', label: 'IFRS S2 effective date for annual periods starting on or after this date' },
  { key: 'domains',        value: '5 Domains',  label: 'Governance, Strategy, Risk, Climate Metrics & Targets, and Quality Assessment; with weighted scoring' },
  { key: 'mandatory',      value: 'Mandatory',  label: 'For listed companies in Qatar and GCC jurisdictions adopting IFRS Sustainability Standards' },
]

function IFRSLandingPage({ onStart }) {
  const isMobile = useIsMobile()
  const { t } = useTranslation()
  return (
    <div style={{ minHeight: '100vh', backgroundColor: BG, fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* Header */}
      <div style={{ borderBottom: `1px solid ${BORDER}`, padding: isMobile ? '12px 16px' : '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, backgroundColor: ACCENT, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <FileText style={{ width: 18, height: 18, color: '#000' }} />
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: WHITE }}>IFRS S1 & S2 <span style={{ color: ACCENT }}>READINESS</span></div>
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
            <span style={{ fontSize: 12, color: MUTED, letterSpacing: '0.08em' }}>{t('common.no_signup')}</span>
          </div>
          <h1 style={{ fontSize: isMobile ? 28 : 42, fontWeight: 900, color: WHITE, margin: '0 0 20px', lineHeight: 1.15 }}>
            {t('ifrs_tool.landing.hero_title')}<br />
            <span style={{ color: ACCENT }}>{t('ifrs_tool.landing.hero_title_accent')}</span>
          </h1>
          <p style={{ fontSize: 17, color: MUTED, maxWidth: 660, margin: '0 auto 36px', lineHeight: 1.7 }}>
            {t('ifrs_tool.landing.hero_subtitle')}
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 36 }}>
            {[t('ifrs_tool.landing.badges.time'), t('ifrs_tool.landing.badges.questions'), t('ifrs_tool.landing.badges.free'), t('ifrs_tool.landing.badges.standard')].map(label => (
              <div key={label} style={{ backgroundColor: CARD2, border: `1px solid ${BORDER}`, borderRadius: 24, padding: '8px 20px', fontSize: 13, color: WHITE, fontWeight: 600 }}>{label}</div>
            ))}
          </div>
          <button onClick={onStart} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '16px 40px', borderRadius: 12, border: 'none', background: `linear-gradient(135deg, ${ACCENT}, #1ABC9C)`, color: '#000', fontSize: 16, fontWeight: 800, cursor: 'pointer', width: isMobile ? '100%' : undefined, justifyContent: isMobile ? 'center' : undefined }}>
            {t('common.start_free_assessment')} <ArrowRight style={{ width: 16, height: 16 }} />
          </button>
        </div>

        {/* What it covers */}
        <section style={{ marginBottom: 64 }}>
          <h2 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>{t('common.what_it_covers')}</h2>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 32px' }}>
            {t('ifrs_tool.landing.covers_subtitle')}
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
            {DIMENSIONS.map(dim => {
              const Icon = dim.icon
              return (
                <div key={dim.key} style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 16, overflow: 'hidden' }}>
                  <div style={{ backgroundColor: dim.color + '15', borderBottom: `1px solid ${dim.color}30`, padding: '18px 24px', display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: dim.color + '25', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon style={{ width: 18, height: 18, color: dim.color }} />
                    </div>
                    <span style={{ fontSize: 14, fontWeight: 700, color: dim.color }}>{t(`ifrs_tool.landing.dimensions.${dim.key}.label`)}</span>
                  </div>
                  <div style={{ padding: '20px 24px' }}>
                    {dim.bullets.map((b, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: i < dim.bullets.length - 1 ? 14 : 0 }}>
                        <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: dim.color, marginTop: 6, flexShrink: 0 }} />
                        <span style={{ fontSize: 13, color: MUTED, lineHeight: 1.6 }}>{t(`ifrs_tool.landing.dimensions.${dim.key}.bullets.${i}`)}</span>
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
          <h2 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>{t('ifrs_tool.landing.maturity_title')}</h2>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 28px' }}>{t('ifrs_tool.landing.maturity_subtitle')}</p>
          <div style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 16, overflow: 'hidden' }}>
            {MATURITY_SCALE.map((row, i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '110px 1fr', borderBottom: i < MATURITY_SCALE.length - 1 ? `1px solid ${BORDER}` : 'none', padding: '14px 24px', alignItems: 'center' }}>
                <span style={{ fontSize: 12, fontWeight: 800, color: row.color, backgroundColor: row.color + '15', padding: '3px 10px', borderRadius: 20, display: 'inline-block' }}>{t(`ifrs_tool.landing.maturity_levels.${i}.range`)}</span>
                <div style={{ paddingLeft: 16 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 700, color: row.color, marginBottom: 2 }}>{t(`ifrs_tool.landing.maturity_levels.${i}.level`)}</div>
                  <div style={{ fontSize: 12, color: MUTED }}>{t(`ifrs_tool.landing.maturity_levels.${i}.desc`)}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Why it matters */}
        <section style={{ marginBottom: 64 }}>
          <h2 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>{t('ifrs_tool.landing.why_matters_title')}</h2>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 32px', maxWidth: 700, lineHeight: 1.7 }}>
            {t('ifrs_tool.landing.why_matters_body')}
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {STATS.map((stat, i) => (
              <div key={i} style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 14, padding: '24px 24px 20px' }}>
                <div style={{ fontSize: 28, fontWeight: 900, color: ACCENT, marginBottom: 8 }}>{t(`ifrs_tool.landing.stats.${stat.key}_value`)}</div>
                <div style={{ fontSize: 13, color: MUTED, lineHeight: 1.6 }}>{t(`ifrs_tool.landing.stats.${stat.key}_label`)}</div>
              </div>
            ))}
          </div>
        </section>

        {/* What you get */}
        <section style={{ marginBottom: 64 }}>
          <div style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 16, padding: isMobile ? '24px 20px' : '36px 40px' }}>
            <h2 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>{t('common.what_you_get')}</h2>
            <div style={{ fontSize: 14, color: MUTED, margin: '0 0 28px' }}>{t('ifrs_tool.tool.what_you_get_desc')}</div>
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(280px, 1fr))', gap: 14 }}>
              {OUTPUTS.map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                  <CheckCircle style={{ width: 18, height: 18, color: ACCENT, flexShrink: 0, marginTop: 1 }} />
                  <span style={{ fontSize: 14, color: MUTED, lineHeight: 1.6 }}>{t(`ifrs_tool.landing.outputs.${i}`)}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Who it's for */}
        <section style={{ marginBottom: 64 }}>
          <h2 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>{t('common.who_its_for')}</h2>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 28px' }}>{t('ifrs_tool.tool.who_subtitle')}</p>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(230px, 1fr))', gap: 16 }}>
            {AUDIENCE.map((aud, i) => {
              const Icon = aud.icon
              return (
                <div key={i} style={{ backgroundColor: CARD2, border: `1px solid ${BORDER}`, borderRadius: 14, padding: '22px 20px' }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, backgroundColor: ACCENT + '15', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                    <Icon style={{ width: 20, height: 20, color: ACCENT }} />
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: WHITE, marginBottom: 8 }}>{t(`ifrs_tool.landing.audience.${aud.key}.label`)}</div>
                  <div style={{ fontSize: 13, color: MUTED, lineHeight: 1.6 }}>{t(`ifrs_tool.landing.audience.${aud.key}.desc`)}</div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Bottom CTA */}
        <section>
          <div style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 20, padding: isMobile ? '32px 20px' : '48px 40px', textAlign: 'center' }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: ACCENT, letterSpacing: '0.12em', marginBottom: 16 }}>{t('ifrs_tool.tool.cta_badge')}</div>
            <h2 style={{ fontSize: isMobile ? 22 : 32, fontWeight: 900, color: WHITE, margin: '0 0 16px', lineHeight: 1.2 }}>{t('ifrs_tool.tool.cta_title')}</h2>
            <p style={{ fontSize: 15, color: MUTED, maxWidth: 520, margin: '0 auto 36px', lineHeight: 1.7 }}>
              {t('ifrs_tool.tool.cta_subtitle')}
            </p>
            <button onClick={onStart} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '18px 40px', borderRadius: 12, border: 'none', background: `linear-gradient(135deg, ${ACCENT}, #1ABC9C)`, color: '#000', fontSize: 16, fontWeight: 800, cursor: 'pointer', width: isMobile ? '100%' : undefined, justifyContent: isMobile ? 'center' : undefined }}>
              {t('common.start_free_assessment')} <ArrowRight style={{ width: 16, height: 16 }} />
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
function IFRSAssessmentTool() {
  const [answers, setAnswers]     = useState({})
  const [showModal, setShowModal] = useState(false)
  const [lead, setLead]           = useState({ name: '', email: '' })
  const [leadSent, setLeadSent]   = useState(false)
  const isMobile = useIsMobile()
  const { t } = useTranslation()

  const answered = Object.keys(answers).length
  const progress = Math.round((answered / TOTAL_Q) * 100)

  const sectionScores = SECTIONS.map(sec => {
    const vals = sec.questions.map((_, qi) => answers[`${sec.key}_${qi}`]).filter(v => v !== undefined)
    const avg = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 0
    return { key: sec.key, label: sec.label, score: Math.round((avg / 5) * 100), answered: vals.length, total: sec.questions.length, weight: sec.weight, color: sec.color }
  })

  const totalScore = Math.round(sectionScores.reduce((sum, s) => sum + s.score * s.weight, 0))
  const maturity = getMaturity(totalScore)
  const maturityKey = totalScore >= 81 ? 'advanced' : totalScore >= 61 ? 'strong' : totalScore >= 41 ? 'developing' : totalScore >= 21 ? 'early' : 'critical'

  const setAnswer = (secKey, qi, value) =>
    setAnswers(prev => ({ ...prev, [`${secKey}_${qi}`]: value }))

  const reset = () => { setAnswers({}); setShowModal(false); setLeadSent(false) }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: BG, fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* Header */}
      <div style={{ borderBottom: `1px solid ${BORDER}`, padding: isMobile ? '12px 16px' : '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, backgroundColor: ACCENT, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <FileText style={{ width: 18, height: 18, color: '#000' }} />
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: WHITE }}>IFRS S1 & S2 <span style={{ color: ACCENT }}>{t('ifrs_tool.title_accent')}</span></div>
            <div style={{ fontSize: 10, color: MUTED, letterSpacing: '0.1em' }}>{t('common.ecoveritas_advisory')}</div>
          </div>
        </div>
        <LanguageToggle />
      </div>

      <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: 0, maxWidth: 1400, margin: '0 auto' }}>

        {/* Mobile score summary — above questions */}
        {isMobile && (
          <div style={{ padding: '16px 16px 0' }}>
            <div style={{ backgroundColor: CARD, borderRadius: 16, border: `1px solid ${BORDER}`, padding: 16, marginBottom: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontWeight: 700, color: WHITE, fontSize: 14 }}>{t('common.progress')}</span>
                <span style={{ color: MUTED, fontSize: 13 }}>{answered}/{TOTAL_Q}</span>
              </div>
              <div style={{ height: 6, backgroundColor: CARD2, borderRadius: 3, marginBottom: 4 }}>
                <div style={{ height: 6, width: `${progress}%`, backgroundColor: ACCENT, borderRadius: 3, transition: 'width 0.3s' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
                <span style={{ fontSize: 12, color: MUTED }}>{progress}% {t('common.complete')}</span>
                <span style={{ fontSize: 20, fontWeight: 900, color: maturity.color }}>{totalScore} <span style={{ fontSize: 11, fontWeight: 600 }}>{t(`ifrs_tool.tool.maturity.${totalScore >= 80 ? 'advanced' : totalScore >= 60 ? 'strong' : totalScore >= 40 ? 'developing' : totalScore >= 20 ? 'early' : 'critical'}.label`)}</span></span>
              </div>
            </div>
          </div>
        )}

        {/* Left: questions */}
        <div style={{ flex: 1, padding: isMobile ? '16px 16px' : '32px 40px', minWidth: 0 }}>
          <h1 style={{ fontSize: 26, fontWeight: 900, color: WHITE, margin: '0 0 6px' }}>{t('ifrs_tool.tool.title')}</h1>
          <p style={{ color: MUTED, fontSize: 14, margin: '0 0 28px', lineHeight: 1.6 }}>
            {t('ifrs_tool.tool.tool_description')}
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
                      <div style={{ fontSize: 18, fontWeight: 800, color: WHITE }}>{t(`ifrs_tool.tool.sections.${sec.key}.label`)}</div>
                      <div style={{ fontSize: 12, color: MUTED }}>{Math.round(sec.weight * 100)}% {t('common.of_total_score')}</div>
                    </div>
                  </div>
                  <div style={{ fontSize: 13, color: MUTED }}>{secAnswered}/{sec.questions.length} {t('common.answered')}</div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  {sec.questions.map((q, qi) => {
                    const key = `${sec.key}_${qi}`
                    const selected = answers[key]
                    return (
                      <div key={qi}>
                        <div style={{ fontSize: 14, color: WHITE, marginBottom: 10, lineHeight: 1.5 }}>
                          <span style={{ color: MUTED, marginRight: 8 }}>{qi + 1}.</span>{t(`ifrs_tool.tool.sections.${sec.key}.questions.${qi}`)}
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
                              {t(`ifrs_tool.tool.scale.${opt.value}`)}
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
              style={{ flex: 1, padding: '16px 24px', borderRadius: 12, background: `linear-gradient(135deg, ${ACCENT}, #1ABC9C)`, border: 'none', color: '#000', fontSize: 15, fontWeight: 800, cursor: 'pointer' }}>
              {t('common.see_my_result')}
            </button>
            <button onClick={reset}
              style={{ padding: '16px 18px', borderRadius: 12, backgroundColor: CARD2, border: `1px solid ${BORDER}`, cursor: 'pointer' }}>
              <RefreshCw style={{ width: 18, height: 18, color: MUTED }} />
            </button>
          </div>
        </div>

        {/* Right: sticky score panel */}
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
                <div style={{ height: 6, width: `${progress}%`, backgroundColor: ACCENT, borderRadius: 3, transition: 'width 0.3s' }} />
              </div>
              <div style={{ fontSize: 12, color: MUTED }}>{progress}% {t('common.complete')}</div>
            </div>

            {/* Live score */}
            <div style={{ backgroundColor: CARD, borderRadius: 16, border: `1px solid ${BORDER}`, padding: 20 }}>
              <div style={{ fontWeight: 700, color: WHITE, fontSize: 15, marginBottom: 14 }}>{t('ifrs_tool.tool.your_ifrs_score')}</div>
              <div style={{ textAlign: 'center', marginBottom: 16 }}>
                <div style={{ fontSize: 56, fontWeight: 900, color: maturity.color, lineHeight: 1 }}>{totalScore}</div>
                <div style={{ fontSize: 12, color: MUTED, marginTop: 4 }}>{t('common.out_of_100')}</div>
              </div>
              <div style={{ backgroundColor: maturity.color + '15', borderRadius: 10, padding: '10px 14px', marginBottom: 16, border: `1px solid ${maturity.color}30` }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: maturity.color }}>{t(`ifrs_tool.tool.maturity.${maturityKey}.label`)}</div>
                <div style={{ fontSize: 11, color: MUTED, marginTop: 4, lineHeight: 1.4 }}>{t(`ifrs_tool.tool.maturity.${maturityKey}.desc`)}</div>
              </div>

              {/* Domain bars */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {sectionScores.map(s => (
                  <div key={s.key}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span style={{ fontSize: 11, color: MUTED }}>{t(`ifrs_tool.tool.sections.${s.key}.label`)}</span>
                      <span style={{ fontSize: 11, fontWeight: 700, color: s.color }}>{s.score}</span>
                    </div>
                    <div style={{ height: 4, backgroundColor: CARD2, borderRadius: 2 }}>
                      <div style={{ height: 4, width: `${s.score}%`, backgroundColor: s.color, borderRadius: 2, transition: 'width 0.3s' }} />
                    </div>
                  </div>
                ))}
              </div>

              <button onClick={() => setShowModal(true)}
                style={{ width: '100%', marginTop: 18, padding: '12px', borderRadius: 10, background: `linear-gradient(135deg, ${ACCENT}, #1ABC9C)`, border: 'none', color: '#000', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
                {t('common.see_full_results')}
              </button>
            </div>
          </div>
        </div>
        )}
      </div>

      {/* Results Modal */}
      {showModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 20 }}>
          <div style={{ backgroundColor: CARD, borderRadius: 20, border: `1px solid ${BORDER}`, width: '100%', maxWidth: 560, maxHeight: '90vh', overflowY: 'auto', padding: 32 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h2 style={{ fontSize: 22, fontWeight: 900, color: WHITE, margin: 0 }}>{t('ifrs_tool.tool.ifrs_readiness_title')}</h2>
              <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: MUTED }}>
                <X style={{ width: 20, height: 20 }} />
              </button>
            </div>

            {/* Score headline */}
            <div style={{ textAlign: 'center', backgroundColor: CARD2, borderRadius: 16, padding: '28px 20px', marginBottom: 24, border: `1px solid ${BORDER}` }}>
              <div style={{ fontSize: 72, fontWeight: 900, color: maturity.color, lineHeight: 1 }}>{totalScore}</div>
              <div style={{ fontSize: 14, color: MUTED, margin: '8px 0 12px' }}>{t('common.out_of_100')}</div>
              <div style={{ display: 'inline-block', backgroundColor: maturity.color + '15', borderRadius: 20, padding: '6px 20px', border: `1px solid ${maturity.color}30` }}>
                <span style={{ fontSize: 13, fontWeight: 800, color: maturity.color }}>{t(`ifrs_tool.tool.maturity.${maturityKey}.label`)}</span>
              </div>
              <p style={{ fontSize: 13, color: MUTED, marginTop: 12, lineHeight: 1.5 }}>{t(`ifrs_tool.tool.maturity.${maturityKey}.desc`)}</p>
            </div>

            {/* Domain breakdown */}
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: WHITE, marginBottom: 14 }}>{t('ifrs_tool.tool.domain_breakdown')}</div>
              {sectionScores.map(s => (
                <div key={s.key} style={{ marginBottom: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: WHITE }}>{t(`ifrs_tool.tool.sections.${s.key}.label`)}</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: s.color }}>{s.score}/100</span>
                  </div>
                  <div style={{ height: 8, backgroundColor: CARD2, borderRadius: 4 }}>
                    <div style={{ height: 8, width: `${s.score}%`, backgroundColor: s.color, borderRadius: 4, transition: 'width 0.5s' }} />
                  </div>
                  <div style={{ fontSize: 11, color: MUTED, marginTop: 4 }}>{s.answered}/{s.total} {t('common.answered')} · {Math.round(s.weight * 100)}% {t('common.weight_label')}</div>
                </div>
              ))}
            </div>

            {/* Lead capture */}
            {!leadSent ? (
              <div style={{ backgroundColor: CARD2, borderRadius: 14, border: `1px solid ${BORDER}`, padding: 20, marginBottom: 20 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: WHITE, marginBottom: 4 }}>{t('ifrs_tool.tool.lead_title')}</div>
                <div style={{ fontSize: 12, color: MUTED, marginBottom: 16, lineHeight: 1.5 }}>{t('ifrs_tool.tool.lead_desc')}</div>
                <input placeholder={t('common.your_name')} value={lead.name} onChange={e => setLead(p => ({ ...p, name: e.target.value }))}
                  style={{ width: '100%', padding: '10px 14px', borderRadius: 8, border: `1px solid ${BORDER}`, backgroundColor: BG, color: WHITE, fontSize: 13, marginBottom: 10, boxSizing: 'border-box', outline: 'none' }} />
                <input placeholder={t('common.work_email')} type="email" value={lead.email} onChange={e => setLead(p => ({ ...p, email: e.target.value }))}
                  style={{ width: '100%', padding: '10px 14px', borderRadius: 8, border: `1px solid ${BORDER}`, backgroundColor: BG, color: WHITE, fontSize: 13, marginBottom: 12, boxSizing: 'border-box', outline: 'none' }} />
                <button onClick={() => setLeadSent(true)}
                  style={{ width: '100%', padding: '11px', borderRadius: 8, background: `linear-gradient(135deg, ${ACCENT}, #1ABC9C)`, border: 'none', color: '#000', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
                  {t('common.send_me_the_report')}
                </button>
                <button onClick={() => setLeadSent(true)} style={{ width: '100%', marginTop: 8, background: 'none', border: 'none', color: MUTED, fontSize: 12, cursor: 'pointer', textDecoration: 'underline' }}>
                  {t('common.skip')}
                </button>
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '20px', marginBottom: 20 }}>
                <CheckCircle style={{ width: 32, height: 32, color: ACCENT, margin: '0 auto 10px' }} />
                <div style={{ fontSize: 14, fontWeight: 700, color: WHITE, marginBottom: 6 }}>{t('common.youre_all_set')}</div>
                <div style={{ fontSize: 13, color: MUTED, lineHeight: 1.5 }}>{t('ifrs_tool.tool.all_set_desc')}</div>
              </div>
            )}

            <button onClick={() => setShowModal(false)}
              style={{ width: '100%', padding: '12px 28px', borderRadius: 10, background: `linear-gradient(135deg, ${ACCENT}, #1ABC9C)`, border: 'none', color: '#000', fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>
              {t('common.close')}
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
export default function IFRSReadiness() {
  const [showTool, setShowTool] = useState(false)
  if (!showTool) {
    return <IFRSLandingPage onStart={() => { setShowTool(true); window.scrollTo(0, 0) }} />
  }
  return <IFRSAssessmentTool />
}
