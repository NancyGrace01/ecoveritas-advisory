/**
 * CorporateGovernance.jsx — Ecoveritas Advisory
 * Sustainable Corporate Governance Index (SCGI)
 * Landing page → interactive assessment tool.
 */
import { useState } from 'react'
import {
  Shield, RefreshCw, X, ArrowRight, CheckCircle, ExternalLink,
  Users, BarChart2, FileText, Building2, TrendingUp, Eye, Scale, AlertCircle, Briefcase,
} from 'lucide-react'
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
    key: 'foundation', label: 'Introduction & Governance Foundation', weight: 0.0648, color: ACCENT,
    questions: [
      "Has the company formally established, approved, and publicly disclosed a Board Charter defining Board responsibilities?",
      "Do governance documents clearly distinguish Board vs executive management responsibilities?",
      "Are Board member responsibilities regarding governance policies formally documented and communicated?",
      "What processes ensure directors and senior management understand and comply with the applicable governance code?",
      "Do governance documents show the Board's role in developing and monitoring the company's strategic direction?",
      "Does the company's strategic framework actively promote long-term sustainability and responsible growth?",
      "Are all Board committees governed by formally approved terms of reference defining their mandate and authority?",
    ],
  },
  {
    key: 'board', label: 'Board Operations & Control', weight: 0.3512, color: '#8B5CF6',
    questions: [
      "Has the Board established a Nomination Committee with appropriate independence (at least one-third independent directors)?",
      "Are formal Board nomination, selection, and onboarding procedures adopted and publicly communicated?",
      "Is the Board composition sufficient to effectively oversee operations, strategy, sustainability, and long-term objectives?",
      "Does the Board have a formal diversity and inclusion policy for gender, background, and independence?",
      "Do Board members collectively possess sufficient expertise in governance, finance, strategy, and sustainability?",
      "Do independent directors constitute at least one-third of the total Board membership?",
      "Are the roles of Chairperson and Chief Executive Officer assigned to separate individuals?",
      "Has the Board established an effective and independent Audit Committee?",
      "Has the Board implemented a formal annual evaluation process for the Board, Committees, and CEO?",
      "Do Board members regularly participate in governance, sustainability, and leadership development training?",
      "Has the Board established an independent Remuneration Committee?",
      "Has the company implemented effective compliance oversight mechanisms?",
    ],
  },
  {
    key: 'shareholders', label: 'Rights of Shareholders', weight: 0.0653, color: '#3B82F6',
    questions: [
      "Does the governance framework promote equitable treatment of all shareholders including minority and foreign shareholders?",
      "Beyond the AGM, has the Board established mechanisms for shareholders to exercise rights and access information?",
      "How does the Board facilitate meaningful shareholder participation in AGMs and other forums?",
      "Are minority and foreign shareholders treated fairly in corporate decision-making?",
      "Does the Board proactively provide timely, accurate, and accessible information to shareholders and investors?",
    ],
  },
  {
    key: 'stakeholders', label: 'Stakeholder Relations', weight: 0.0877, color: '#F59E0B',
    questions: [
      "Has the Board adopted a stakeholder-inclusive governance approach formally identifying key stakeholder groups?",
      "Has the company developed formal policies to manage relationships with key stakeholder groups?",
      "Does the Board systematically consider stakeholder interests when making strategic and governance decisions?",
      "Does the company's strategy identify and address stakeholder-related risks and opportunities?",
      "Has the Board established communication and feedback mechanisms for transparent stakeholder interactions?",
      "Does the Board periodically engage stakeholders to assess concerns and strengthen trust?",
      "Has the company implemented a formal dispute resolution framework for stakeholder grievances?",
    ],
  },
  {
    key: 'ethics', label: 'Ethics & Social Responsibility', weight: 0.1375, color: '#2ECC71',
    questions: [
      "Are corporate decisions guided by principles of accountability, transparency, fairness, integrity, and sustainability?",
      "Has the company established a comprehensive Code of Ethics incorporating sustainability principles?",
      "Has the Board integrated ethical conduct and sustainability into governance systems and organisational culture?",
      "Does the compliance function actively monitor adherence to ethical standards across the organisation?",
      "Does the Board incorporate ethical risks, sustainability threats, and social impacts into enterprise risk management?",
      "How does the company evaluate and disclose performance relating to ethics, compliance, and sustainability?",
      "Has the company established an effective confidential whistleblowing framework protecting whistleblowers?",
      "Has the Board developed formal policies addressing corporate citizenship and social responsibility?",
      "Does the Board evaluate broader social, environmental, and stakeholder impacts from operations?",
      "Does the Board regularly monitor and disclose corporate citizenship and sustainability activities?",
    ],
  },
  {
    key: 'risk', label: 'Accountability, Risk Management & Internal Control', weight: 0.1441, color: '#EF4444',
    questions: [
      "Do the Audit Committee and Board regularly review the integrity and accuracy of financial statements?",
      "Does the Annual Report include a Board statement acknowledging responsibility for financial statements?",
      "Has the Board established procedures to monitor the independence and effectiveness of external auditors?",
      "Has the company adopted integrated reporting practices combining financial and non-financial information?",
      "Has the Board established a comprehensive enterprise risk management framework?",
      "Does the Board periodically review the adequacy and effectiveness of internal control systems?",
      "Does the Board annually evaluate the effectiveness of risk management and communicate results to stakeholders?",
      "Has the company established an independent internal audit function reporting to the Audit Committee?",
      "Does the Board provide comprehensive disclosure on Audit Committee activities in the Annual Report?",
    ],
  },
  {
    key: 'transparency', label: 'Transparency & Disclosure', weight: 0.1494, color: '#10B981',
    questions: [
      "Has the company established policies ensuring timely, accurate, and transparent communication of material information?",
      "Does the Annual Report provide comprehensive governance disclosures including Board composition and activities?",
      "Does the Annual Report disclose the company's mission, vision, strategic objectives, and sustainability priorities?",
      "Does the Annual Report include transparent disclosures on remuneration, whistleblowing, and accountability?",
      "Does the company website provide current governance information including Board Charter and Code of Ethics?",
      "Does the Board disclose a detailed management discussion explaining operational performance and strategic risks?",
      "Has the company disclosed compliance with laws, governance standards, and corporate citizenship initiatives?",
      "Has the Board made all mandatory governance disclosures including regulatory compliance confirmation?",
      "Has the company disclosed key governance policies for risk management, IT governance, and cybersecurity?",
      "Does the company disclose comprehensive shareholder structure and ownership information?",
    ],
  },
]

const TOTAL_Q = SECTIONS.reduce((s, sec) => s + sec.questions.length, 0)

function getMaturity(score) {
  if (score >= 81) return { label: 'Leading Governance Practice',      color: '#10B981' }
  if (score >= 61) return { label: 'Strong Governance Performance',    color: '#22C55E' }
  if (score >= 41) return { label: 'Emerging Governance Structure',    color: '#F59E0B' }
  if (score >= 21) return { label: 'Weak Governance Performance',      color: '#F97316' }
  return               { label: 'Critical Governance Risk',           color: '#EF4444' }
}

/* ─────────────────────────────────────────────
 * Landing page (content from original CorporateGovernance.jsx)
 * ───────────────────────────────────────────── */
function CGLandingPage({ onStart }) {
  const isMobile = useIsMobile()
  const { t } = useTranslation()
  const DOMAINS = [
    { key: 'foundation', label: 'Governance Foundation', weight: '6.48%', icon: Building2, color: ACCENT,
      bullets: ['Governance structure and documented governance philosophy', 'Strategic oversight and leadership accountability', 'Sustainability governance orientation', 'Governance policies and framework documentation'] },
    { key: 'board', label: 'Board Operations & Control', weight: '35.12%', icon: Users, color: '#8B5CF6',
      descKey: 'cg_tool.landing.domains.board.desc',
      bullets: ['Board independence and director competence', 'Board effectiveness evaluation and succession planning', 'Dedicated audit and sustainability oversight committees', 'Executive oversight and compliance accountability'] },
    { key: 'shareholders', label: 'Rights of Shareholders', weight: '6.53%', icon: Scale, color: '#3B82F6',
      bullets: ['Minority shareholder protection and fair treatment', 'Shareholder participation and voting rights', 'Governance transparency and access to information', 'Transparent AGMs with adequate notice and access'] },
    { key: 'stakeholders', label: 'Stakeholder Relations', weight: '8.77%', icon: Eye, color: '#F59E0B',
      bullets: ['Stakeholder identification and mapping', 'Structured stakeholder engagement and feedback processes', 'Communication effectiveness and stakeholder inclusion', 'Investor relations and relationship management'] },
    { key: 'ethics', label: 'Ethics & Social Responsibility', weight: '13.75%', icon: Shield, color: '#2ECC71',
      bullets: ['Ethical culture and code of conduct', 'Whistleblowing systems and protection mechanisms', 'Anti-bribery and anti-corruption frameworks', 'Corporate citizenship and sustainability integration'] },
    { key: 'risk', label: 'Risk Management & Internal Controls', weight: '14.41%', icon: AlertCircle, color: '#EF4444',
      bullets: ['Enterprise risk management framework', 'Independent internal audit function', 'Financial oversight and organisational accountability', 'Internal assurance and cybersecurity governance'] },
    { key: 'transparency', label: 'Transparency & Disclosure', weight: '14.94%', icon: FileText, color: '#10B981',
      bullets: ['Governance reporting and sustainability disclosure', 'Full ownership structure and beneficial ownership disclosure', 'Disclosure quality and reporting reliability', 'Stakeholder communication and transparency systems'] },
  ]

  const MATURITY_SCALE = [
    { range: '0–20',   level: 'Critical Governance Risk',       color: '#EF4444', desc: 'Governance systems are highly inadequate; significant governance and operational risk exposure' },
    { range: '21–40',  level: 'Weak Governance Performance',    color: '#F97316', desc: 'Governance practices remain weak and require substantial improvement' },
    { range: '41–60',  level: 'Emerging Governance Structure',  color: '#F59E0B', desc: 'Governance systems exist but remain developing and inconsistently implemented' },
    { range: '61–80',  level: 'Strong Governance Performance',  color: '#22C55E', desc: 'Governance structures are well established and generally aligned with recognised governance expectations' },
    { range: '81–100', level: 'Leading Governance Practice',    color: '#10B981', desc: 'Advanced maturity, strong oversight, accountability, sustainability integration, and institutional resilience' },
  ]

  const PRIORITY_DRIVERS = [
    { area: 'Board Independence & Oversight',   importance: 'Foundation of effective governance' },
    { area: 'Board Operations & Control',        importance: 'Largest governance influence (35% weight)' },
    { area: 'Risk Governance Integration',       importance: 'Critical for organisational resilience' },
    { area: 'Transparency & Disclosure',         importance: 'Builds trust and stakeholder credibility' },
    { area: 'Ethical Leadership',                importance: 'Supports institutional integrity' },
    { area: 'Accountability Systems',            importance: 'Enables effective oversight' },
    { area: 'Sustainability Governance',         importance: 'Increasing investor and regulatory focus' },
  ]

  const OUTPUTS = [
    'Governance Index score 0–100 across all seven domains',
    'Domain-by-domain scores with maturity band',
    'Qatar CGC and QFCRA alignment gap analysis',
    'Board composition and independence improvement action list',
    'Peer benchmark comparison against Qatar and GCC companies',
    'Governance improvement roadmap with prioritised actions',
  ]

  const AUDIENCE = [
    { key: 'secretaries', icon: Users,      label: 'Board Members & Company Secretaries',    desc: 'Identify board composition gaps and governance code compliance issues.' },
    { key: 'audit',       icon: Shield,     label: 'Audit & Risk Committees',                desc: 'Benchmark internal controls and risk oversight against Qatar CGC requirements.' },
    { key: 'qse',         icon: Building2,  label: 'QSE-listed Companies',                   desc: 'Assess alignment with QSE ESG ratings criteria tied to governance scores.' },
    { key: 'ipo',         icon: TrendingUp, label: 'Companies Preparing for QSE Listing',    desc: 'Establish a governance baseline and close gaps before the IPO process.' },
    { key: 'investors',   icon: Briefcase,  label: 'Institutional Investors',                desc: 'Screen governance maturity before allocating capital to Qatar-listed companies.' },
    { key: 'gcc_capital', icon: BarChart2,  label: 'Private Companies Seeking GCC Capital',  desc: 'Demonstrate governance maturity as a prerequisite for international institutional investors.' },
  ]

  const STATS = [
    { value: 'Qatar CGC Aligned',  label: 'Assessment mapped to Qatar Corporate Governance Code requirements for listed and regulated companies' },
    { value: '7 Domains',          label: 'Board, Shareholder Rights, Stakeholders, Ethics, Risk Management, and Transparency; with weighted scoring' },
    { value: 'QSE ESG Linked',     label: 'Governance scores directly affect QSE ESG ratings and institutional investor capital allocation decisions' },
  ]

  const STRATEGIC_BENEFITS = [
    'Assess governance maturity against leading standards', 'Evaluate board effectiveness and independence',
    'Strengthen accountability and risk governance', 'Improve transparency and disclosure quality',
    'Increase investor and stakeholder confidence', 'Improve ESG and sustainability performance',
    'Support regulatory compliance (QSE, QFCRA, CGC)', 'Strengthen organisational resilience',
  ]

  return (
    <div style={{ minHeight: '100vh', backgroundColor: BG, fontFamily: 'Inter, system-ui, sans-serif' }}>
      <div style={{ borderBottom: `1px solid ${BORDER}`, padding: isMobile ? '12px 16px' : '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, backgroundColor: ACCENT, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Shield style={{ width: 18, height: 18, color: '#000' }} />
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: WHITE }}>{t('cg_tool.title')} <span style={{ color: ACCENT }}>{t('cg_tool.title_accent')}</span></div>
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
            <span style={{ fontSize: 12, color: MUTED, letterSpacing: '0.08em' }}>{t('cg_tool.landing.badge_text')}</span>
          </div>
          <h1 style={{ fontSize: isMobile ? 28 : 42, fontWeight: 900, color: WHITE, margin: '0 0 20px', lineHeight: 1.15 }}>
            {t('cg_tool.landing.hero_title')}<br /><span style={{ color: ACCENT }}>{t('cg_tool.landing.hero_title_accent')}</span>
          </h1>
          <p style={{ fontSize: 17, color: MUTED, maxWidth: 660, margin: '0 auto 36px', lineHeight: 1.7 }}>
            {t('cg_tool.landing.hero_subtitle')}
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 36 }}>
            {[t('cg_tool.landing.badges.time'), t('cg_tool.landing.badges.questions'), t('cg_tool.landing.badges.free'), t('cg_tool.landing.badges.instant')].map(label => (
              <div key={label} style={{ backgroundColor: CARD2, border: `1px solid ${BORDER}`, borderRadius: 24, padding: '8px 20px', fontSize: 13, color: WHITE, fontWeight: 600 }}>{label}</div>
            ))}
          </div>
          <button onClick={onStart} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '16px 36px', borderRadius: 12, background: `linear-gradient(135deg, ${ACCENT}, #0D8A95)`, border: 'none', color: '#000', fontSize: 16, fontWeight: 800, cursor: 'pointer', width: isMobile ? '100%' : undefined, justifyContent: isMobile ? 'center' : undefined }}>
            {t('common.start_free_assessment')} <ArrowRight style={{ width: 16, height: 16 }} />
          </button>
        </div>

        {/* Seven domains */}
        <section style={{ marginBottom: 64 }}>
          <h2 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>{t('cg_tool.landing.domains_title')}</h2>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 32px' }}>{t('cg_tool.landing.domains_subtitle')}</p>          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
            {DOMAINS.map(dom => {
              const Icon = dom.icon
              return (
                <div key={dom.key} style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 16, overflow: 'hidden' }}>
                  <div style={{ backgroundColor: dom.color + '15', borderBottom: `1px solid ${dom.color}30`, padding: '18px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: dom.color + '25', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <Icon style={{ width: 18, height: 18, color: dom.color }} />
                      </div>
                      <span style={{ fontSize: 14, fontWeight: 700, color: dom.color }}>{t(`cg_tool.landing.domains.${dom.key}.label`)}</span>
                    </div>
                    <span style={{ fontSize: 11, fontWeight: 800, color: dom.color, backgroundColor: dom.color + '20', padding: '3px 10px', borderRadius: 20, flexShrink: 0 }}>{dom.weight}</span>
                  </div>
                  <div style={{ padding: '20px 24px' }}>
                    {dom.descKey && <p style={{ fontSize: 12.5, color: MUTED, margin: '0 0 12px', lineHeight: 1.6, fontStyle: 'italic' }}>{t(dom.descKey)}</p>}
                    {dom.bullets.map((b, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: i < dom.bullets.length - 1 ? 10 : 0 }}>
                        <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: dom.color, marginTop: 6, flexShrink: 0 }} />
                        <span style={{ fontSize: 13, color: MUTED, lineHeight: 1.6 }}>{t(`cg_tool.landing.domains.${dom.key}.bullets.${i}`)}</span>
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
          <h2 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>{t('cg_tool.landing.maturity_title')}</h2>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 28px' }}>{t('cg_tool.landing.maturity_subtitle')}</p>
          <div style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 16, overflow: 'hidden' }}>
            {MATURITY_SCALE.map((row, i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '110px 1fr', borderBottom: i < MATURITY_SCALE.length - 1 ? `1px solid ${BORDER}` : 'none', padding: '14px 24px', alignItems: 'center' }}>
                <span style={{ fontSize: 12, fontWeight: 800, color: row.color, backgroundColor: row.color + '15', padding: '3px 10px', borderRadius: 20 }}>{t(`cg_tool.landing.maturity_levels.${i}.range`)}</span>
                <div style={{ paddingLeft: 16 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 700, color: row.color, marginBottom: 2 }}>{t(`cg_tool.landing.maturity_levels.${i}.level`)}</div>
                  <div style={{ fontSize: 12, color: MUTED }}>{t(`cg_tool.landing.maturity_levels.${i}.desc`)}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Why it matters + benefits */}
        <section style={{ marginBottom: 64 }}>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: 24 }}>
            <div>
              <h2 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 800, color: WHITE, margin: '0 0 16px' }}>{t('common.why_it_matters')}</h2>
              <p style={{ fontSize: 14, color: MUTED, margin: '0 0 16px', lineHeight: 1.7 }}>
                {t('cg_tool.landing.why_matters_p1')}
              </p>
              <p style={{ fontSize: 14, color: MUTED, margin: 0, lineHeight: 1.7 }}>
                {t('cg_tool.landing.why_matters_p2')}
              </p>
            </div>
            <div style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 16, padding: '28px 24px' }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: WHITE, marginBottom: 16 }}>{t('cg_tool.landing.benefits_title')}</div>
              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: 10 }}>
                {STRATEGIC_BENEFITS.map((b, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                    <CheckCircle style={{ width: 14, height: 14, color: ACCENT, flexShrink: 0, marginTop: 2 }} />
                    <span style={{ fontSize: 12.5, color: MUTED, lineHeight: 1.5 }}>{t(`cg_tool.landing.benefits.${i}`)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16, marginTop: 24 }}>
            {STATS.map((stat, i) => (
              <div key={i} style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 14, padding: '24px 24px 20px' }}>
                <div style={{ fontSize: 24, fontWeight: 900, color: ACCENT, marginBottom: 8 }}>{t(`cg_tool.landing.stats.${i}.value`)}</div>
                <div style={{ fontSize: 13, color: MUTED, lineHeight: 1.6 }}>{t(`cg_tool.landing.stats.${i}.label`)}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Priority drivers */}
        <section style={{ marginBottom: 64 }}>
          <h2 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>{t('cg_tool.landing.priority_drivers_title')}</h2>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 28px' }}>{t('cg_tool.landing.priority_drivers_subtitle')}</p>
          <div style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 16, overflow: 'hidden' }}>
            {PRIORITY_DRIVERS.map((d, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: '14px 24px', borderBottom: i < PRIORITY_DRIVERS.length - 1 ? `1px solid ${BORDER}` : 'none' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: ACCENT, flexShrink: 0 }} />
                  <span style={{ fontSize: 14, fontWeight: 600, color: WHITE }}>{t(`cg_tool.landing.priority_drivers.${i}.area`)}</span>
                </div>
                <span style={{ fontSize: 12.5, color: MUTED, flexShrink: 0, textAlign: 'right', maxWidth: 260 }}>{t(`cg_tool.landing.priority_drivers.${i}.importance`)}</span>
              </div>
            ))}
          </div>
        </section>

        {/* What you get */}
        <section style={{ marginBottom: 64 }}>
          <div style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 16, padding: isMobile ? '28px 24px' : '36px 40px' }}>
            <h2 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>{t('common.what_you_get')}</h2>
            <p style={{ fontSize: 14, color: MUTED, margin: '0 0 28px' }}>{t('common.after_completing')}</p>
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(280px, 1fr))', gap: 14 }}>
              {OUTPUTS.map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                  <CheckCircle style={{ width: 18, height: 18, color: ACCENT, flexShrink: 0, marginTop: 1 }} />
                  <span style={{ fontSize: 14, color: MUTED, lineHeight: 1.6 }}>{t(`cg_tool.landing.outputs.${i}`)}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Who it's for */}
        <section style={{ marginBottom: 64 }}>
          <h2 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>{t('common.who_its_for')}</h2>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 32px' }}>{t('cg_tool.landing.who_subtitle')}</p>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(230px, 1fr))', gap: 16 }}>
            {AUDIENCE.map((aud, i) => {
              const Icon = aud.icon
              return (
                <div key={i} style={{ backgroundColor: CARD2, border: `1px solid ${BORDER}`, borderRadius: 14, padding: '22px 20px' }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, backgroundColor: ACCENT + '15', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                    <Icon style={{ width: 20, height: 20, color: ACCENT }} />
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: WHITE, marginBottom: 8 }}>{t(`cg_tool.landing.audience.${aud.key}.label`)}</div>
                  <div style={{ fontSize: 13, color: MUTED, lineHeight: 1.6 }}>{t(`cg_tool.landing.audience.${aud.key}.desc`)}</div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Bottom CTA */}
        <section>
          <div style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 20, padding: isMobile ? '32px 20px' : '48px 40px', textAlign: 'center' }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: ACCENT, letterSpacing: '0.12em', marginBottom: 16 }}>{t('cg_tool.landing.cta_badge')}</div>
            <h2 style={{ fontSize: isMobile ? 22 : 32, fontWeight: 900, color: WHITE, margin: '0 0 16px', lineHeight: 1.2 }}>{t('cg_tool.landing.cta_title')}</h2>
            <p style={{ fontSize: 15, color: MUTED, maxWidth: 520, margin: '0 auto 36px', lineHeight: 1.7 }}>
              {t('cg_tool.landing.cta_subtitle')}
            </p>
            <button onClick={onStart} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '18px 40px', borderRadius: 12, background: `linear-gradient(135deg, ${ACCENT}, #0D8A95)`, border: 'none', color: '#000', fontSize: 16, fontWeight: 800, cursor: 'pointer', width: isMobile ? '100%' : undefined, justifyContent: isMobile ? 'center' : undefined }}>
              {t('cg_tool.landing.cta_button')} <ArrowRight style={{ width: 16, height: 16 }} />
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
function CGAssessmentTool() {
  const isMobile = useIsMobile()
  const [answers, setAnswers] = useState({})
  const [showModal, setShowModal] = useState(false)
  const [lead, setLead] = useState({ name: '', email: '' })
  const [leadSent, setLeadSent] = useState(false)
  const { t } = useTranslation()

  const answered = Object.keys(answers).length
  const progress = Math.round((answered / TOTAL_Q) * 100)

  const sectionScores = SECTIONS.map(sec => {
    const vals = sec.questions.map((_, qi) => answers[`${sec.key}_${qi}`] ?? null).filter(v => v !== null)
    const score = vals.length ? (vals.reduce((a, b) => a + b, 0) / (vals.length * 5)) * 100 : 0
    return { key: sec.key, label: sec.label, score: Math.round(score), answered: vals.length, total: sec.questions.length, weight: sec.weight, color: sec.color }
  })

  const totalScore = Math.round(sectionScores.reduce((sum, s) => sum + s.score * s.weight, 0))
  const maturity = getMaturity(totalScore)
  const maturityKey = totalScore >= 81 ? 'leading' : totalScore >= 61 ? 'strong' : totalScore >= 41 ? 'emerging' : totalScore >= 21 ? 'weak' : 'critical'

  const setAnswer = (secKey, qi, value) => setAnswers(prev => ({ ...prev, [`${secKey}_${qi}`]: value }))
  const reset = () => setAnswers({})

  return (
    <div style={{ minHeight: '100vh', backgroundColor: BG, fontFamily: 'Inter, system-ui, sans-serif' }}>
      <div style={{ borderBottom: `1px solid ${BORDER}`, padding: isMobile ? '12px 16px' : '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, backgroundColor: ACCENT, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Shield style={{ width: 18, height: 18, color: '#000' }} />
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: WHITE }}>{t('cg_tool.title')} <span style={{ color: ACCENT }}>{t('cg_tool.title_accent')}</span></div>
            <div style={{ fontSize: 10, color: MUTED, letterSpacing: '0.1em' }}>{t('common.ecoveritas_advisory')}</div>
          </div>
        </div>
        <LanguageToggle />
      </div>

      <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: 0, maxWidth: 1400, margin: '0 auto' }}>
        {isMobile && (
          <div style={{ padding: '16px 16px 0' }}>
            <div style={{ backgroundColor: CARD, borderRadius: 16, border: `1px solid ${BORDER}`, padding: 20, marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <span style={{ fontWeight: 700, color: WHITE, fontSize: 15 }}>{t('common.progress')}</span>
                <span style={{ fontSize: 14, fontWeight: 800, color: progress === 100 ? ACCENT : MUTED }}>{progress}%</span>
              </div>
              <div style={{ height: 8, backgroundColor: CARD2, borderRadius: 10, overflow: 'hidden', marginBottom: 20 }}>
                <div style={{ height: '100%', backgroundColor: progress === 100 ? ACCENT : MUTED, width: `${progress}%`, transition: 'all 0.3s' }} />
              </div>
              <div style={{ textAlign: 'center', paddingTop: 16, borderTop: `1px solid ${BORDER}` }}>
                <div style={{ fontSize: 48, fontWeight: 900, color: totalScore > 0 ? maturity.color : MUTED, lineHeight: 1 }}>{totalScore}</div>
                <div style={{ fontSize: 12, fontWeight: 700, color: MUTED, marginTop: 6 }}>{t('cg_tool.tool.index_score')}</div>
                {totalScore > 0 && (
                  <div style={{ marginTop: 12, padding: '6px 14px', borderRadius: 20, backgroundColor: maturity.color + '15', display: 'inline-block' }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: maturity.color }}>{t(`cg_tool.tool.maturity.${maturityKey}.label`)}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
        <div style={{ flex: 1, padding: isMobile ? '0 16px 32px' : '32px 40px', minWidth: 0 }}>
          <h1 style={{ fontSize: 26, fontWeight: 900, color: WHITE, margin: '0 0 6px' }}>{t('cg_tool.landing.tool_title')}</h1>
          <p style={{ color: MUTED, fontSize: 14, margin: '0 0 28px', lineHeight: 1.6 }}>{t('cg_tool.landing.tool_subtitle')}</p>

          {SECTIONS.map(sec => {
            const secAnswered = sec.questions.filter((_, qi) => answers[`${sec.key}_${qi}`] !== undefined).length
            return (
              <div key={sec.key} style={{ backgroundColor: CARD, borderRadius: 16, border: `1px solid ${BORDER}`, padding: 24, marginBottom: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 800, color: sec.color }}>{t(`cg_tool.tool.sections.${sec.key}.label`)}</div>
                    <div style={{ fontSize: 12, color: MUTED }}>{t('common.weight_label')} {Math.round(sec.weight * 100 * 100) / 100}% {t('common.of_total_score')}</div>
                  </div>
                  <div style={{ fontSize: 13, color: MUTED }}>{secAnswered}/{sec.questions.length}</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  {sec.questions.map((q, qi) => {
                    const key = `${sec.key}_${qi}`
                    const selected = answers[key]
                    return (
                      <div key={qi}>
                        <div style={{ fontSize: 14, color: WHITE, marginBottom: 10, lineHeight: 1.5 }}>
                          <span style={{ color: MUTED, marginRight: 8 }}>{qi + 1}.</span>{t(`cg_tool.tool.sections.${sec.key}.questions.${qi}`)}
                        </div>
                        <div style={isMobile ? { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 } : { display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                          {SCALE.map(opt => (
                            <button key={opt.value} onClick={() => setAnswer(sec.key, qi, opt.value)}
                              style={{ padding: '8px 10px', borderRadius: 8, fontSize: 12, flex: isMobile ? undefined : '1 1 auto', minWidth: isMobile ? undefined : 90,
                                border: `1px solid ${selected === opt.value ? sec.color : BORDER}`,
                                backgroundColor: selected === opt.value ? sec.color + '20' : CARD2,
                                color: selected === opt.value ? sec.color : MUTED,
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
            <button onClick={() => setShowModal(true)} style={{ flex: 1, padding: '16px 24px', borderRadius: 12, background: `linear-gradient(135deg, ${ACCENT}, #0D8A95)`, border: 'none', color: '#000', fontSize: 15, fontWeight: 800, cursor: 'pointer' }}>
              {t('common.see_my_result')}
            </button>
            <button onClick={reset} style={{ padding: '16px 18px', borderRadius: 12, backgroundColor: CARD2, border: `1px solid ${BORDER}`, cursor: 'pointer' }}>
              <RefreshCw style={{ width: 18, height: 18, color: MUTED }} />
            </button>
          </div>
        </div>

        {/* Sticky panel */}
        {!isMobile && <div style={{ width: 340, flexShrink: 0, padding: '32px 24px 32px 0' }}>
          <div style={{ position: 'sticky', top: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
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
            <div style={{ backgroundColor: CARD, borderRadius: 16, border: `1px solid ${BORDER}`, padding: 20 }}>
              <div style={{ fontWeight: 700, color: WHITE, fontSize: 15, marginBottom: 14 }}>{t('common.your_score')}</div>
              <div style={{ textAlign: 'center', marginBottom: 16 }}>
                <div style={{ fontSize: 56, fontWeight: 900, color: maturity.color, lineHeight: 1 }}>{totalScore}</div>
                <div style={{ fontSize: 12, color: MUTED, marginTop: 4 }}>{t('common.out_of_100')}</div>
                <div style={{ marginTop: 10, display: 'inline-block', backgroundColor: maturity.color + '20', color: maturity.color, fontSize: 12, fontWeight: 700, padding: '4px 14px', borderRadius: 20 }}>{t(`cg_tool.tool.maturity.${maturityKey}.label`)}</div>
              </div>
              <div style={{ height: 1, backgroundColor: BORDER, margin: '16px 0' }} />
              {sectionScores.map(s => (
                <div key={s.key} style={{ marginBottom: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontSize: 11, color: MUTED, fontWeight: 600 }}>{t(`cg_tool.tool.sections.${s.key}.label`)}</span>
                    <span style={{ fontSize: 11, color: WHITE, fontWeight: 700 }}>{s.score}%</span>
                  </div>
                  <div style={{ height: 4, backgroundColor: CARD2, borderRadius: 2 }}>
                    <div style={{ height: 4, width: `${s.score}%`, backgroundColor: s.color, borderRadius: 2, transition: 'width 0.3s' }} />
                  </div>
                </div>
              ))}
              <button onClick={() => setShowModal(true)} style={{ marginTop: 20, width: '100%', padding: '12px', borderRadius: 10, background: `linear-gradient(135deg, ${ACCENT}, #0D8A95)`, border: 'none', color: '#000', fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>
                {t('common.see_full_results')}
              </button>
            </div>
          </div>
        </div>}
      </div>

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
                  <div style={{ fontSize: 14, color: MUTED, marginTop: 4 }}>{t('cg_tool.landing.tool_title')}</div>
                  <div style={{ marginTop: 10, display: 'inline-block', backgroundColor: maturity.color + '20', color: maturity.color, fontSize: 13, fontWeight: 700, padding: '5px 18px', borderRadius: 20 }}>{t(`cg_tool.tool.maturity.${maturityKey}.label`)}</div>
                </div>
                {sectionScores.map(s => (
                  <div key={s.key} style={{ marginBottom: 10 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span style={{ fontSize: 12, color: MUTED, fontWeight: 600 }}>{t(`cg_tool.tool.sections.${s.key}.label`)}</span>
                      <span style={{ fontSize: 12, color: WHITE, fontWeight: 700 }}>{s.score}%</span>
                    </div>
                    <div style={{ height: 5, backgroundColor: CARD2, borderRadius: 3 }}>
                      <div style={{ height: 5, width: `${s.score}%`, backgroundColor: s.color, borderRadius: 3 }} />
                    </div>
                  </div>
                ))}
                <div style={{ height: 1, backgroundColor: BORDER, margin: '20px 0' }} />
                <p style={{ fontSize: 13, color: MUTED, margin: '0 0 16px', textAlign: 'center' }}>{t('common.your_details_optional')}</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 16 }}>
                  <input type="text" placeholder={t('common.your_name')} value={lead.name} onChange={e => setLead(p => ({ ...p, name: e.target.value }))} style={{ padding: '10px 14px', borderRadius: 10, backgroundColor: CARD2, border: `1px solid ${BORDER}`, color: WHITE, fontSize: 13, outline: 'none' }} />
                  <input type="email" placeholder={t('common.work_email')} value={lead.email} onChange={e => setLead(p => ({ ...p, email: e.target.value }))} style={{ padding: '10px 14px', borderRadius: 10, backgroundColor: CARD2, border: `1px solid ${BORDER}`, color: WHITE, fontSize: 13, outline: 'none' }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <button onClick={() => setLeadSent(true)} style={{ padding: '13px', borderRadius: 10, background: `linear-gradient(135deg, ${ACCENT}, #0D8A95)`, border: 'none', color: '#000', fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>{t('common.get_my_results')}</button>
                  <button onClick={() => setLeadSent(true)} style={{ background: 'none', border: 'none', fontSize: 13, color: MUTED, cursor: 'pointer' }}>{t('common.skip')}</button>
                </div>
              </>
            ) : (
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <div style={{ width: 60, height: 60, borderRadius: '50%', backgroundColor: ACCENT + '20', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                  <CheckCircle style={{ width: 28, height: 28, color: ACCENT }} />
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 800, color: WHITE, margin: '0 0 12px' }}>{t('common.your_score')}: {totalScore}/100</h3>
                <p style={{ fontSize: 14, color: MUTED, margin: '0 0 20px' }}>{t('common.maturity')}: <span style={{ color: maturity.color, fontWeight: 700 }}>{t(`cg_tool.tool.maturity.${maturityKey}.label`)}</span></p>
                <button onClick={() => setShowModal(false)} style={{ padding: '12px 28px', borderRadius: 10, background: `linear-gradient(135deg, ${ACCENT}, #0D8A95)`, border: 'none', color: '#000', fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>{t('common.close')}</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default function CorporateGovernance() {
  const [showTool, setShowTool] = useState(false)
  if (!showTool) {
    return <CGLandingPage onStart={() => { setShowTool(true); window.scrollTo(0, 0) }} />
  }
  return <CGAssessmentTool />
}
