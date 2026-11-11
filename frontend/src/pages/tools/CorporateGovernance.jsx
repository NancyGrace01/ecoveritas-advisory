/**
 * CorporateGovernance.jsx — Ecoveritas Advisory
 * Corporate Governance Index info/marketing page.
 * Standalone page — no ESGPulseLayout dependency.
 */
import { Shield, ExternalLink, CheckCircle, Users, BarChart2, FileText, Target, Briefcase, Building2, TrendingUp } from 'lucide-react'

const ACCENT       = '#0FA3B1'
const BG           = '#0A0A0F'
const CARD         = '#111118'
const CARD2        = '#1A1A24'
const BORDER       = '#1E1E2E'
const MUTED        = '#8892A4'
const WHITE        = '#FFFFFF'

const PLATFORM_URL = 'https://eco-gap-analyzer-eo0e.onrender.com/'

const DIMENSIONS = [
  {
    key: 'board',
    label: 'Board Structure & Composition',
    icon: Users,
    color: ACCENT,
    bullets: [
      'Independent non-executive director majority and independence criteria',
      'Board diversity policy covering gender, nationality, and skills matrix',
      'Annual formal board performance evaluation and director tenure limits',
      'Dedicated audit committee with independent financial expertise',
    ],
  },
  {
    key: 'executive',
    label: 'Executive Oversight & Accountability',
    icon: Target,
    color: '#3B82F6',
    bullets: [
      'CEO and chairperson role separation maintained',
      'Executive remuneration linked to long-term performance metrics',
      'Formal succession planning for CEO and senior leadership roles',
      'Delegation of authority framework with documented approval thresholds',
    ],
  },
  {
    key: 'risk',
    label: 'Risk Management & Internal Controls',
    icon: Shield,
    color: '#F59E0B',
    bullets: [
      'Board-level risk committee with documented risk appetite statement',
      'Independent internal audit function reporting directly to audit committee',
      'Enterprise risk management framework covering cybersecurity and data governance',
      'Stress testing and scenario analysis for key financial and operational risks',
    ],
  },
  {
    key: 'transparency',
    label: 'Transparency & Disclosure',
    icon: FileText,
    color: '#8B5CF6',
    bullets: [
      'Annual corporate governance report aligned to QSE or QFCRA standards',
      'Full disclosure of ownership structure including beneficial ownership',
      'Formal anti-bribery and corruption policy with annual compliance reporting',
      'Investor relations programme with structured, regular communications',
    ],
  },
  {
    key: 'shareholder',
    label: 'Shareholder Rights & Engagement',
    icon: BarChart2,
    color: '#2ECC71',
    bullets: [
      'Formal protection of minority shareholder rights in governance framework',
      'Shareholder engagement and proxy voting policy',
      'Transparent AGMs with adequate notice, access, and participation',
      'Consistent dividend policy communicated clearly to all shareholders',
    ],
  },
]

const OUTPUTS = [
  'Governance Index score 0–100 across all five pillars',
  'Pillar-by-pillar scores with maturity band',
  'Qatar Corporate Governance Code (CGC) alignment gap analysis',
  'Board composition improvement action list',
  'Peer benchmark comparison against Qatar and GCC companies',
]

const AUDIENCE = [
  { icon: Users,      label: 'Board Members & Company Secretaries',          desc: 'Identify board composition gaps and governance code compliance issues.' },
  { icon: Shield,     label: 'Audit & Risk Committees',                       desc: 'Benchmark internal controls and risk oversight against Qatar CGC requirements.' },
  { icon: Building2,  label: 'QSE-listed Companies',                         desc: 'Assess alignment with QSE ESG ratings criteria tied to governance scores.' },
  { icon: TrendingUp, label: 'Companies Preparing for QSE Listing',          desc: 'Establish a governance baseline and close gaps before the IPO process.' },
  { icon: Briefcase,  label: 'Institutional Investors — Due Diligence',      desc: 'Screen governance maturity before allocating capital to Qatar-listed companies.' },
]

const STATS = [
  { value: 'Qatar CGC Aligned',    label: 'Assessment mapped to Qatar Corporate Governance Code requirements for listed and regulated companies' },
  { value: '5 Dimensions',         label: 'Board, Executive Oversight, Risk & Controls, Transparency, and Shareholder Rights' },
  { value: 'QSE ESG Linked',       label: 'Governance scores directly affect QSE ESG ratings and institutional investor capital allocation decisions' },
]

export default function CorporateGovernance() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: BG, fontFamily: 'Inter, system-ui, sans-serif' }}>

      {/* Mini tool header */}
      <div style={{ borderBottom: `1px solid ${BORDER}`, padding: '16px 32px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 36, height: 36, borderRadius: 8, backgroundColor: ACCENT, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Shield style={{ width: 18, height: 18, color: '#000' }} />
        </div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: WHITE }}>
            CORPORATE GOVERNANCE <span style={{ color: ACCENT }}>INDEX</span>
          </div>
          <div style={{ fontSize: 10, color: MUTED, letterSpacing: '0.1em' }}>ECOVERITAS ADVISORY</div>
        </div>
      </div>

      {/* Page body */}
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '48px 32px 80px' }}>

        {/* ── Hero ── */}
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          {/* Platform badge */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, backgroundColor: CARD2, border: `1px solid ${BORDER}`, borderRadius: 24, padding: '6px 16px', marginBottom: 24 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: ACCENT }} />
            <span style={{ fontSize: 12, color: MUTED, letterSpacing: '0.08em' }}>via EcoGap</span>
          </div>

          <h1 style={{ fontSize: 42, fontWeight: 900, color: WHITE, margin: '0 0 20px', lineHeight: 1.15 }}>
            Index your governance against<br />
            <span style={{ color: ACCENT }}>Qatar and GCC best-practice standards</span>
          </h1>

          <p style={{ fontSize: 17, color: MUTED, maxWidth: 640, margin: '0 auto 36px', lineHeight: 1.7 }}>
            Qatar's Corporate Governance Code sets mandatory standards for listed companies and best-practice expectations for private ones. This free assessment scores your governance across five dimensions — board structure, executive oversight, risk management, transparency, and shareholder rights — and benchmarks you against QSE CGC requirements.
          </p>

          {/* Stat pills */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 36 }}>
            {['~10 min', '25 questions', 'Free'].map(label => (
              <div key={label}
                style={{ backgroundColor: CARD2, border: `1px solid ${BORDER}`, borderRadius: 24, padding: '8px 20px', fontSize: 13, color: WHITE, fontWeight: 600 }}>
                {label}
              </div>
            ))}
          </div>

          {/* Primary CTA */}
          <a
            href={PLATFORM_URL}
            target="_blank"
            rel="noreferrer"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              padding: '16px 36px', borderRadius: 12,
              background: `linear-gradient(135deg, ${ACCENT}, #0D8A95)`,
              color: '#000', fontSize: 16, fontWeight: 800,
              textDecoration: 'none',
            }}>
            Start Free Governance Assessment on EcoGap →
            <ExternalLink style={{ width: 16, height: 16 }} />
          </a>
        </div>

        {/* ── What it covers ── */}
        <section style={{ marginBottom: 64 }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>What it covers</h2>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 32px' }}>
            Five governance pillars aligned to Qatar Corporate Governance Code and QSE ESG rating criteria.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
            {DIMENSIONS.map(dim => {
              const Icon = dim.icon
              return (
                <div key={dim.key}
                  style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 16, overflow: 'hidden' }}>
                  <div style={{ backgroundColor: dim.color + '15', borderBottom: `1px solid ${dim.color}30`, padding: '18px 24px', display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: dim.color + '25', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon style={{ width: 18, height: 18, color: dim.color }} />
                    </div>
                    <span style={{ fontSize: 14, fontWeight: 700, color: dim.color }}>{dim.label}</span>
                  </div>
                  <div style={{ padding: '20px 24px' }}>
                    {dim.bullets.map((b, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: i < dim.bullets.length - 1 ? 14 : 0 }}>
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

        {/* ── Why it matters ── */}
        <section style={{ marginBottom: 64 }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>Why it matters</h2>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 32px', maxWidth: 700, lineHeight: 1.7 }}>
            Qatar's Corporate Governance Code requires listed companies to adopt governance best practices and disclose their compliance annually. Governance scores are a direct input into QSE ESG ratings, which institutional investors use to screen and size positions. For private companies seeking GCC listings or international capital, a strong governance score sends the market signal that matters most: that the organisation is built to last.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {STATS.map((stat, i) => (
              <div key={i}
                style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 14, padding: '24px 24px 20px' }}>
                <div style={{ fontSize: 28, fontWeight: 900, color: ACCENT, marginBottom: 8 }}>{stat.value}</div>
                <div style={{ fontSize: 13, color: MUTED, lineHeight: 1.6 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ── What you get ── */}
        <section style={{ marginBottom: 64 }}>
          <div style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 16, padding: '36px 40px' }}>
            <h2 style={{ fontSize: 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>What you get</h2>
            <p style={{ fontSize: 14, color: MUTED, margin: '0 0 28px' }}>After completing the assessment you receive:</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 14 }}>
              {OUTPUTS.map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                  <CheckCircle style={{ width: 18, height: 18, color: ACCENT, flexShrink: 0, marginTop: 1 }} />
                  <span style={{ fontSize: 14, color: MUTED, lineHeight: 1.6 }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Who it's for ── */}
        <section style={{ marginBottom: 64 }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>Who it's for</h2>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 32px' }}>
            Any organisation in Qatar or the GCC that is listed, preparing to list, or subject to governance code requirements.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 16 }}>
            {AUDIENCE.map((aud, i) => {
              const Icon = aud.icon
              return (
                <div key={i}
                  style={{ backgroundColor: CARD2, border: `1px solid ${BORDER}`, borderRadius: 14, padding: '22px 20px' }}>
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

        {/* ── Bottom CTA ── */}
        <section>
          <div style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 20, padding: '48px 40px', textAlign: 'center' }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: ACCENT, letterSpacing: '0.12em', marginBottom: 16 }}>
              FREE · NO SIGN-UP REQUIRED · INSTANT RESULTS
            </div>
            <h2 style={{ fontSize: 32, fontWeight: 900, color: WHITE, margin: '0 0 16px', lineHeight: 1.2 }}>
              Know your Corporate Governance Index score
            </h2>
            <p style={{ fontSize: 15, color: MUTED, maxWidth: 520, margin: '0 auto 36px', lineHeight: 1.7 }}>
              The EcoGap platform walks you through 25 questions across five governance pillars and delivers a scored, structured report with board-level action points — at no cost.
            </p>
            <a
              href={PLATFORM_URL}
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 10,
                padding: '18px 40px', borderRadius: 12,
                background: `linear-gradient(135deg, ${ACCENT}, #0D8A95)`,
                color: '#000', fontSize: 16, fontWeight: 800,
                textDecoration: 'none',
              }}>
            Start Free Governance Assessment →
            </a>
          </div>
        </section>

      </div>
    </div>
  )
}
