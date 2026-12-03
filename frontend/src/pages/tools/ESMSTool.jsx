/**
 * ESMSTool.jsx — Ecoveritas Advisory
 * ESMS Self-Assessment (IFC Performance Standard 1)
 * Landing page → interactive assessment tool.
 */
import { useState } from 'react'
import { Shield, RefreshCw, X, ArrowRight, CheckCircle, Building2, Briefcase, Users, Globe, TrendingUp, BarChart3 } from 'lucide-react'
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

const SECTIONS = [
  {
    key: 'policy', label: 'Policy', weight: 1 / 9, color: ACCENT,
    desc: 'E&S policy scope, approval, communication, and leadership commitment.',
    questions: [
      'Does your organisation have a formal Environmental & Social policy aligned with IFC Performance Standards?',
      'Does your E&S policy cover occupational health & safety objectives and principles?',
      'Does your E&S policy address labour and working conditions requirements?',
      'Does your E&S policy address community health, safety, and security?',
      'How regularly do you review and revise your E&S policies?',
      'How do you communicate your E&S policies to employees and stakeholders?',
      'What level of commitment do senior management and the board demonstrate to E&S policies?',
    ],
  },
  {
    key: 'risks', label: 'Identification of Risks & Impacts', weight: 1 / 9, color: ACCENT,
    desc: 'Systematic identification of environmental, OHS, labour, and community risks.',
    questions: [
      'Does your risk assessment cover environmental factors (energy, water, waste, climate change, habitat, wastewater, hazardous materials)?',
      'Does your risk assessment evaluate occupational health and safety hazards by frequency and severity?',
      'Does your risk assessment address labour and working conditions factors (age profiles, gender, migrants, temporary workers)?',
      'Does your risk assessment cover community health, safety, and security impacts?',
      'How formally do you identify and assess environmental risks across all business processes?',
      'How formally do you identify and assess occupational health and safety risks?',
      'How formally do you assess labour and working conditions risks?',
      'How formally do you assess risks to community health and safety?',
      'How inclusive is your risk identification process (who participates)?',
    ],
  },
  {
    key: 'programs', label: 'Management Programs', weight: 1 / 9, color: ACCENT,
    desc: 'Action plans, procedures, and monitoring for identified E&S risks.',
    questions: [
      'How do you respond when environmental and social problems are discovered?',
      'How well do your procedures address identified E&S risks and impacts?',
      'How are your E&S action plans developed?',
      'How structured are your E&S action plans?',
      'How do you ensure action plans are implemented and monitored?',
    ],
  },
  {
    key: 'capacity', label: 'Organizational Capacity & Competency', weight: 1 / 9, color: ACCENT,
    desc: 'Staffing, training, resources, and leadership accountability for ESMS.',
    questions: [
      'What functional areas of your company have day-to-day involvement in managing E&S risks?',
      'What responsibilities and authority do your E&S risk management personnel have?',
      'What is your current level of expertise in developing and managing your ESMS?',
      'How comprehensive is your employee training on the ESMS?',
      'Does senior management or the board accept accountability for implementing all ESMS elements?',
      'What resource commitments has senior management made to implement the ESMS?',
      'Does the company have a centralised E&S risk management system with KPI tracking?',
      'How many KPIs measuring E&S performance are tied to senior management reviews?',
      'Are regular internal or external reviews/audits of E&S risks conducted and reported to the board?',
      'How are risks associated with change management addressed in operations?',
      'Which key E&S commitments does the board discuss regularly?',
    ],
  },
  {
    key: 'emergency', label: 'Emergency Preparedness & Response', weight: 1 / 9, color: ACCENT,
    desc: 'Plans, training, drills, and equipment for emergency management.',
    questions: [
      'How comprehensive is your emergency preparedness and response plan?',
      'How do you develop practical skills for emergency response?',
      'How do you train your workforce on emergency management?',
      'How well do you manage emergency detection, alarm, and response equipment?',
    ],
  },
  {
    key: 'stakeholder', label: 'Stakeholder Engagement', weight: 1 / 9, color: ACCENT,
    desc: 'Identifying and involving external stakeholders in E&S management.',
    questions: [
      'How do you identify external groups that could be affected by or influence your company?',
      'How do you involve external stakeholders in your E&S management programme?',
      'With which external organisations do you work to improve E&S performance?',
    ],
  },
  {
    key: 'grievance', label: 'External Communications & Grievance Mechanisms', weight: 1 / 9, color: ACCENT,
    desc: 'Channels for community complaints, inquiries, and formal grievances.',
    questions: [
      'How would you respond if local community representatives complained about negative E&S impacts?',
      'How comprehensive is your external stakeholder grievance mechanism?',
      'Who is responsible for handling stakeholder inquiries and formal complaints?',
    ],
  },
  {
    key: 'reporting', label: 'Ongoing Reporting to Affected Communities', weight: 1 / 9, color: ACCENT,
    desc: 'Information sharing with affected communities and regulatory authorities.',
    questions: [
      'How do you communicate with affected communities about E&S risks and impacts?',
      'What information do you report to affected communities?',
      'What channels do you use for reporting to and receiving feedback from affected communities?',
      'How do you perform and disclose E&S regulatory reporting to relevant authorities?',
    ],
  },
  {
    key: 'monitoring', label: 'Monitoring & Review', weight: 1 / 9, color: ACCENT,
    desc: 'Measuring E&S performance, using data to improve, and senior management review.',
    questions: [
      'How comprehensive is your E&S monitoring plan?',
      'How do you use monitoring results to improve performance?',
      'What resources and methods do you use to monitor E&S performance?',
      "What is senior management's level of involvement in reviewing the ESMS?",
    ],
  },
]

const TOTAL_Q = SECTIONS.reduce((s, sec) => s + sec.questions.length, 0)

function getMaturity(score) {
  if (score >= 81) return { label: 'Advanced',            color: '#2ECC71' }
  if (score >= 61) return { label: 'Operational',         color: '#84CC16' }
  if (score >= 41) return { label: 'Developing',          color: '#F59E0B' }
  if (score >= 21) return { label: 'Early Stage',         color: '#F97316' }
  return               { label: 'Critical Deficiency',   color: '#EF4444' }
}

/* ─────────────────────────────────────────────
 * Landing Page
 * ───────────────────────────────────────────── */
function ESMSLandingPage({ onStart }) {
  const isMobile = useIsMobile()
  const { t } = useTranslation()
  const MATURITY_SCALE = [
    { range: '0–20',   level: 'Critical Deficiency', color: '#EF4444', desc: 'ESMS is largely absent; urgent attention required across all nine elements' },
    { range: '21–40',  level: 'Early Stage',          color: '#F97316', desc: 'Basic ESMS elements exist but remain fragmented and informally managed' },
    { range: '41–60',  level: 'Developing',           color: '#F59E0B', desc: 'Moderate ESMS maturity with key gaps requiring structured improvement' },
    { range: '61–80',  level: 'Operational',          color: '#84CC16', desc: 'ESMS is functional, documented, and generally aligned with IFC PS1' },
    { range: '81–100', level: 'Advanced',             color: '#2ECC71', desc: 'Leading ESMS maturity; comprehensive, integrated, and continuously improving' },
  ]

  const AUDIENCE = [
    { key: 'financing',   icon: Briefcase,  label: 'Businesses Seeking IFC/QDB Financing',  desc: 'Lenders require a structured ESMS before approving financing. Identify your gaps first.' },
    { key: 'esg_teams',   icon: Users,      label: 'ESG & Sustainability Teams',            desc: 'Benchmark ESMS maturity against IFC Performance Standard 1 requirements.' },
    { key: 'operations',  icon: Building2,  label: 'Operations Managers',                   desc: 'Understand which ESMS elements need strengthening before an audit or due diligence review.' },
    { key: 'supply_chain', icon: Globe,     label: 'Supply Chain Managers',                 desc: 'Assess supplier ESMS readiness as part of responsible sourcing programmes.' },
    { key: 'developers',  icon: TrendingUp, label: 'Project Developers',                    desc: 'Establish an ESMS baseline for projects financed by development finance institutions.' },
  ]

  return (
    <div style={{ minHeight: '100vh', backgroundColor: BG, fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* Header */}
      <div style={{ borderBottom: `1px solid ${BORDER}`, padding: isMobile ? '12px 16px' : '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, backgroundColor: ACCENT, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Shield style={{ width: 18, height: 18, color: '#000' }} />
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: WHITE }}>{t('esms_tool.title')} <span style={{ color: ACCENT }}>{t('esms_tool.title_accent')}</span></div>
            <div style={{ fontSize: 10, color: MUTED, letterSpacing: '0.1em' }}>{t('common.ecoveritas_advisory')}</div>
          </div>
        </div>
        <LanguageToggle />
      </div>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: isMobile ? '32px 16px 60px' : '48px 32px 80px' }}>
        {/* Hero */}
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, backgroundColor: CARD2, border: `1px solid ${BORDER}`, borderRadius: 24, padding: '6px 16px', marginBottom: 24 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: ACCENT }} />
            <span style={{ fontSize: 12, color: MUTED, letterSpacing: '0.08em' }}>{t('esms_tool.landing.badge_text')}</span>
          </div>

          <h1 style={{ fontSize: isMobile ? 28 : 42, fontWeight: 900, color: WHITE, margin: '0 0 20px', lineHeight: 1.15 }}>
            {t('esms_tool.landing.hero_title_full')}<br />
            <span style={{ color: ACCENT }}>{t('esms_tool.landing.hero_title_accent_full')}</span>
          </h1>

          <p style={{ fontSize: 17, color: MUTED, maxWidth: 680, margin: '0 auto 36px', lineHeight: 1.7 }}>
            {t('esms_tool.landing.hero_body')}
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 36 }}>
            {[t('esms_tool.landing.badges.time'), t('esms_tool.landing.badges.questions'), t('esms_tool.landing.badges.free'), t('esms_tool.landing.badges.instant')].map(label => (
              <div key={label} style={{ backgroundColor: CARD2, border: `1px solid ${BORDER}`, borderRadius: 24, padding: '8px 20px', fontSize: 13, color: WHITE, fontWeight: 600 }}>{label}</div>
            ))}
          </div>

          <button onClick={onStart} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '16px 40px', borderRadius: 12, border: 'none', background: `linear-gradient(135deg, ${ACCENT}, #0D8A95)`, color: '#000', fontSize: 16, fontWeight: 800, cursor: 'pointer', width: isMobile ? '100%' : undefined, justifyContent: isMobile ? 'center' : undefined }}>
            {t('esms_tool.landing.cta_button')} <ArrowRight style={{ width: 16, height: 16 }} />
          </button>
        </div>

        {/* 9 domain cards */}
        <section style={{ marginBottom: 64 }}>
          <h2 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>{t('esms_tool.landing.elements_title')}</h2>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 32px' }}>{t('esms_tool.landing.elements_subtitle')}</p>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
            {SECTIONS.map((sec, i) => (
              <div key={sec.key} style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 14, padding: '20px 20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                  <div style={{ width: 28, height: 28, borderRadius: 8, backgroundColor: ACCENT + '20', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <span style={{ fontSize: 11, fontWeight: 800, color: ACCENT }}>{i + 1}</span>
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 700, color: WHITE }}>{t(`esms_tool.tool.sections.${sec.key}.label`)}</span>
                </div>
                <p style={{ fontSize: 12, color: MUTED, margin: '0 0 8px', lineHeight: 1.6 }}>{t(`esms_tool.tool.sections.${sec.key}.desc`)}</p>
                <span style={{ fontSize: 11, color: MUTED }}>{sec.questions.length} {t('esms_tool.questions_word')}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Maturity scale */}
        <section style={{ marginBottom: 64 }}>
          <h2 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>{t('esms_tool.landing.maturity_title')}</h2>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 28px' }}>{t('esms_tool.landing.maturity_subtitle')}</p>
          <div style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 16, overflow: 'hidden' }}>
            {MATURITY_SCALE.map((row, i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '110px 1fr', borderBottom: i < MATURITY_SCALE.length - 1 ? `1px solid ${BORDER}` : 'none', padding: '14px 24px', alignItems: 'center' }}>
                <span style={{ fontSize: 12, fontWeight: 800, color: row.color, backgroundColor: row.color + '15', padding: '3px 10px', borderRadius: 20 }}>{t(`esms_tool.landing.maturity_levels.${i}.range`)}</span>
                <div style={{ paddingLeft: 16 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: row.color, marginBottom: 2 }}>{t(`esms_tool.landing.maturity_levels.${i}.level`)}</div>
                  <div style={{ fontSize: 12, color: MUTED }}>{t(`esms_tool.landing.maturity_levels.${i}.desc`)}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Why it matters */}
        <section style={{ marginBottom: 64 }}>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: 24 }}>
            <div>
              <h2 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 800, color: WHITE, margin: '0 0 16px' }}>{t('common.why_it_matters')}</h2>
              <p style={{ fontSize: 14, color: MUTED, lineHeight: 1.7, margin: '0 0 16px' }}>
                {t('esms_tool.landing.why_matters_p1')}
              </p>
              <p style={{ fontSize: 14, color: MUTED, lineHeight: 1.7 }}>
                {t('esms_tool.landing.why_matters_p2')}
              </p>
            </div>
            <div style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 16, padding: '28px 24px' }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: WHITE, marginBottom: 16 }}>{t('esms_tool.landing.benefits_title')}</div>
              {[0,1,2,3,4,5].map((i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 10 }}>
                  <CheckCircle style={{ width: 14, height: 14, color: ACCENT, flexShrink: 0, marginTop: 2 }} />
                  <span style={{ fontSize: 12.5, color: MUTED, lineHeight: 1.5 }}>{t(`esms_tool.landing.benefits.${i}`)}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Who it's for */}
        <section style={{ marginBottom: 64 }}>
          <h2 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>{t('common.who_its_for')}</h2>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 28px' }}>{t('esms_tool.landing.who_subtitle')}</p>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(230px, 1fr))', gap: 16 }}>
            {AUDIENCE.map((aud, i) => {
              const Icon = aud.icon
              return (
                <div key={i} style={{ backgroundColor: CARD2, border: `1px solid ${BORDER}`, borderRadius: 14, padding: '22px 20px' }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, backgroundColor: ACCENT + '15', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                    <Icon style={{ width: 20, height: 20, color: ACCENT }} />
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: WHITE, marginBottom: 8 }}>{t(`esms_tool.landing.audience.${aud.key}.label`)}</div>
                  <div style={{ fontSize: 13, color: MUTED, lineHeight: 1.6 }}>{t(`esms_tool.landing.audience.${aud.key}.desc`)}</div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Bottom CTA */}
        <section>
          <div style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 20, padding: isMobile ? '32px 20px' : '48px 40px', textAlign: 'center' }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: ACCENT, letterSpacing: '0.12em', marginBottom: 16 }}>{t('esms_tool.landing.cta_badge')}</div>
            <h2 style={{ fontSize: isMobile ? 22 : 32, fontWeight: 900, color: WHITE, margin: '0 0 16px', lineHeight: 1.2 }}>{t('esms_tool.landing.cta_title')}</h2>
            <p style={{ fontSize: 15, color: MUTED, maxWidth: 520, margin: '0 auto 36px', lineHeight: 1.7 }}>
              {t('esms_tool.landing.cta_subtitle')}
            </p>
            <button onClick={onStart} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '18px 40px', borderRadius: 12, border: 'none', background: `linear-gradient(135deg, ${ACCENT}, #0D8A95)`, color: '#000', fontSize: 16, fontWeight: 800, cursor: 'pointer', width: isMobile ? '100%' : undefined, justifyContent: isMobile ? 'center' : undefined }}>
              {t('esms_tool.landing.cta_button')} <ArrowRight style={{ width: 16, height: 16 }} />
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────
 * Interactive assessment tool
 * ───────────────────────────────────────────── */
function ESMSAssessmentTool() {
  const isMobile = useIsMobile()
  const { t } = useTranslation()
  const [answers, setAnswers] = useState({})
  const [showModal, setShowModal] = useState(false)
  const [lead, setLead] = useState({ name: '', email: '' })
  const [leadSent, setLeadSent] = useState(false)

  const answered = Object.keys(answers).length
  const progress = Math.round((answered / TOTAL_Q) * 100)

  const sectionScores = SECTIONS.map(sec => {
    const vals = sec.questions.map((_, qi) => answers[`${sec.key}_${qi}`] ?? null).filter(v => v !== null)
    const score = vals.length ? (vals.reduce((a, b) => a + b, 0) / (vals.length * 5)) * 100 : 0
    return { key: sec.key, label: sec.label, score: Math.round(score), answered: vals.length, total: sec.questions.length, weight: sec.weight }
  })

  const totalScore = Math.round(sectionScores.reduce((sum, s) => sum + s.score * s.weight, 0))
  const maturity = getMaturity(totalScore)
  const maturityKey = totalScore >= 81 ? 'advanced' : totalScore >= 61 ? 'operational' : totalScore >= 41 ? 'developing' : totalScore >= 21 ? 'early' : 'critical'

  const setAnswer = (secKey, qi, value) => {
    setAnswers(prev => ({ ...prev, [`${secKey}_${qi}`]: value }))
  }

  const reset = () => setAnswers({})

  return (
    <div style={{ minHeight: '100vh', backgroundColor: BG, fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* Header */}
      <div style={{ borderBottom: `1px solid ${BORDER}`, padding: isMobile ? '12px 16px' : '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, backgroundColor: ACCENT, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Shield style={{ width: 18, height: 18, color: '#000' }} />
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: WHITE }}>{t('esms_tool.title')} <span style={{ color: ACCENT }}>{t('esms_tool.title_accent')}</span></div>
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
                <span style={{ fontSize: 20, fontWeight: 900, color: maturity.color }}>{totalScore} <span style={{ fontSize: 11, fontWeight: 600 }}>{t(`esms_tool.tool.maturity.${maturityKey}.label`)}</span></span>
              </div>
            </div>
          </div>
        )}

        {/* Left: questions */}
        <div style={{ flex: 1, padding: isMobile ? '16px 16px' : '32px 40px', minWidth: 0 }}>
          <h1 style={{ fontSize: 26, fontWeight: 900, color: WHITE, margin: '0 0 6px' }}>{t('esms_tool.landing.tool_title')}</h1>
          <p style={{ color: MUTED, fontSize: 14, margin: '0 0 28px', lineHeight: 1.6 }}>
            {t('esms_tool.landing.tool_subtitle')}
          </p>

          {SECTIONS.map(sec => {
            const secAnswered = sec.questions.filter((_, qi) => answers[`${sec.key}_${qi}`] !== undefined).length
            return (
              <div key={sec.key} style={{ backgroundColor: CARD, borderRadius: 16, border: `1px solid ${BORDER}`, padding: 24, marginBottom: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: ACCENT + '20', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Shield style={{ width: 18, height: 18, color: ACCENT }} />
                    </div>
                    <div>
                      <div style={{ fontSize: 16, fontWeight: 800, color: WHITE }}>{t(`esms_tool.tool.sections.${sec.key}.label`)}</div>
                      <div style={{ fontSize: 12, color: MUTED }}>{t('common.weight_label')} {Math.round(sec.weight * 100)}% {t('common.of_total_score')}</div>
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
                          <span style={{ color: MUTED, marginRight: 8 }}>{qi + 1}.</span>{t(`esms_tool.tool.sections.${sec.key}.questions.${qi}`)}
                        </div>
                        <div style={isMobile ? { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 } : { display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                          {SCALE.map(opt => (
                            <button key={opt.value} onClick={() => setAnswer(sec.key, qi, opt.value)}
                              style={{ padding: '8px 10px', borderRadius: 8, fontSize: 12, flex: '1 1 auto', minWidth: 90,
                                border: `1px solid ${selected === opt.value ? ACCENT : BORDER}`,
                                backgroundColor: selected === opt.value ? ACCENT + '20' : CARD2,
                                color: selected === opt.value ? ACCENT : MUTED,
                                fontWeight: selected === opt.value ? 700 : 400,
                                cursor: 'pointer', transition: 'all 0.15s', textAlign: 'center' }}>
                              <div style={{ fontSize: 11, fontWeight: 800, marginBottom: 2 }}>{opt.value}</div>
                              <div style={{ fontSize: 10 }}>{t(`ifrs_tool.tool.scale.${opt.value}`)}</div>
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
              {t('common.see_my_result')}
            </button>
            <button onClick={reset} style={{ padding: '16px 18px', borderRadius: 12, backgroundColor: CARD2, border: `1px solid ${BORDER}`, cursor: 'pointer' }}>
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
              <div style={{ fontWeight: 700, color: WHITE, fontSize: 15, marginBottom: 14 }}>{t('common.your_score')}</div>
              <div style={{ textAlign: 'center', marginBottom: 16 }}>
                <div style={{ fontSize: 56, fontWeight: 900, color: maturity.color, lineHeight: 1 }}>{totalScore}</div>
                <div style={{ fontSize: 12, color: MUTED, marginTop: 4 }}>{t('common.out_of_100')}</div>
                <div style={{ marginTop: 10, display: 'inline-block', backgroundColor: maturity.color + '20', color: maturity.color, fontSize: 13, fontWeight: 700, padding: '4px 14px', borderRadius: 20 }}>{t(`esms_tool.tool.maturity.${maturityKey}.label`)}</div>
              </div>
              <div style={{ height: 1, backgroundColor: BORDER, margin: '16px 0' }} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {sectionScores.map(s => (
                  <div key={s.key}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span style={{ fontSize: 11, color: MUTED, fontWeight: 600 }}>{t(`esms_tool.tool.sections.${s.key}.label`)}</span>
                      <span style={{ fontSize: 11, color: WHITE, fontWeight: 700 }}>{s.score}%</span>
                    </div>
                    <div style={{ height: 4, backgroundColor: CARD2, borderRadius: 2 }}>
                      <div style={{ height: 4, width: `${s.score}%`, backgroundColor: ACCENT, borderRadius: 2, transition: 'width 0.3s' }} />
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={() => setShowModal(true)}
                style={{ marginTop: 20, width: '100%', padding: '12px', borderRadius: 10, background: `linear-gradient(135deg, ${ACCENT}, #0D8A95)`, border: 'none', color: '#000', fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>
                {t('common.see_full_results')}
              </button>
            </div>
          </div>
        </div>}
      </div>

      {/* Results modal */}
      {showModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.75)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <div style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 20, padding: 36, width: '100%', maxWidth: 560, maxHeight: '90vh', overflowY: 'auto', position: 'relative' }}>
            <button onClick={() => setShowModal(false)} style={{ position: 'absolute', top: 16, right: 16, background: 'none', border: 'none', cursor: 'pointer', color: MUTED }}>
              <X style={{ width: 20, height: 20 }} />
            </button>

            {!leadSent ? (
              <>
                <div style={{ textAlign: 'center', marginBottom: 28 }}>
                  <div style={{ fontSize: 48, fontWeight: 900, color: maturity.color }}>{totalScore}</div>
                  <div style={{ fontSize: 14, color: MUTED, marginTop: 4 }}>{t('esms_tool.landing.tool_title')}</div>
                  <div style={{ marginTop: 10, display: 'inline-block', backgroundColor: maturity.color + '20', color: maturity.color, fontSize: 14, fontWeight: 700, padding: '5px 18px', borderRadius: 20 }}>{t(`esms_tool.tool.maturity.${maturityKey}.label`)}</div>
                </div>

                <div style={{ marginBottom: 24 }}>
                  {sectionScores.map(s => (
                    <div key={s.key} style={{ marginBottom: 10 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                        <span style={{ fontSize: 12, color: MUTED, fontWeight: 600 }}>{t(`esms_tool.tool.sections.${s.key}.label`)}</span>
                        <span style={{ fontSize: 12, color: WHITE, fontWeight: 700 }}>{s.score}%</span>
                      </div>
                      <div style={{ height: 5, backgroundColor: CARD2, borderRadius: 3 }}>
                        <div style={{ height: 5, width: `${s.score}%`, backgroundColor: ACCENT, borderRadius: 3 }} />
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ height: 1, backgroundColor: BORDER, margin: '20px 0' }} />
                <p style={{ fontSize: 13, color: MUTED, margin: '0 0 16px', textAlign: 'center' }}>
                  {t('common.your_details_optional')}
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 16 }}>
                  <input type="text" placeholder={t('common.your_name')} value={lead.name} onChange={e => setLead(p => ({ ...p, name: e.target.value }))}
                    style={{ padding: '10px 14px', borderRadius: 10, backgroundColor: CARD2, border: `1px solid ${BORDER}`, color: WHITE, fontSize: 13, outline: 'none' }} />
                  <input type="email" placeholder={t('common.work_email')} value={lead.email} onChange={e => setLead(p => ({ ...p, email: e.target.value }))}
                    style={{ padding: '10px 14px', borderRadius: 10, backgroundColor: CARD2, border: `1px solid ${BORDER}`, color: WHITE, fontSize: 13, outline: 'none' }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <button onClick={() => setLeadSent(true)} style={{ padding: '13px', borderRadius: 10, background: `linear-gradient(135deg, ${ACCENT}, #0D8A95)`, border: 'none', color: '#000', fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>
                    {t('common.get_my_results')}
                  </button>
                  <button onClick={() => setLeadSent(true)} style={{ background: 'none', border: 'none', fontSize: 13, color: MUTED, cursor: 'pointer' }}>
                    {t('common.skip')}
                  </button>
                </div>
              </>
            ) : (
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <div style={{ width: 60, height: 60, borderRadius: '50%', backgroundColor: ACCENT + '20', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                  <CheckCircle style={{ width: 28, height: 28, color: ACCENT }} />
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 800, color: WHITE, margin: '0 0 12px' }}>{t('common.your_score')}: {totalScore}/100</h3>
                <p style={{ fontSize: 14, color: MUTED, margin: '0 0 20px', lineHeight: 1.7 }}>
                  {t('common.maturity_level')}: <span style={{ color: maturity.color, fontWeight: 700 }}>{t(`esms_tool.tool.maturity.${maturityKey}.label`)}</span>
                </p>
                <button onClick={() => setShowModal(false)} style={{ padding: '12px 28px', borderRadius: 10, background: `linear-gradient(135deg, ${ACCENT}, #0D8A95)`, border: 'none', color: '#000', fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>
                  {t('common.close')}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

/* ─────────────────────────────────────────────
 * Main export
 * ───────────────────────────────────────────── */
export default function ESMSTool() {
  const [showTool, setShowTool] = useState(false)
  if (!showTool) {
    return <ESMSLandingPage onStart={() => { setShowTool(true); window.scrollTo(0, 0) }} />
  }
  return <ESMSAssessmentTool />
}
