/**
 * QSEAlignment.jsx — Ecoveritas Advisory
 * QSE ESG Alignment & Readiness info/marketing page.
 * Standalone page — no ESGPulseLayout dependency.
 */
import { BarChart2, ExternalLink, CheckCircle, Leaf, Users, Shield, Briefcase, Building2, TrendingUp } from 'lucide-react'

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
    key: 'disclosure',
    label: 'QSE ESG Disclosure Requirements',
    icon: BarChart2,
    color: ACCENT,
    bullets: [
      'Annual ESG report meeting QSE mandatory disclosure guidelines',
      'Quantitative ESG metrics with prior-year comparatives disclosed',
      'Third-party assurance or independent verification of ESG data',
      'Framework alignment: GRI, IFRS Sustainability Standards, or SASB',
    ],
  },
  {
    key: 'environmental',
    label: 'Environmental Performance',
    icon: Leaf,
    color: '#2ECC71',
    bullets: [
      'Scope 1 and Scope 2 GHG emissions disclosed per QSE ESG guidelines',
      'Energy consumption and energy intensity tracked and disclosed',
      'Water consumption and recycling rates measured and reported',
      'Waste generation, disposal methods, and recycling rates disclosed',
    ],
  },
  {
    key: 'social',
    label: 'Social Performance',
    icon: Users,
    color: '#3B82F6',
    bullets: [
      'Workforce diversity data: gender and nationality breakdown disclosed',
      'Qatarisation (nationalisation) ratio tracked and publicly reported',
      'Health and safety performance including LTIFR and fatality data',
      'Employee training hours, investment per employee, and turnover rate',
    ],
  },
  {
    key: 'governance',
    label: 'Governance Performance',
    icon: Shield,
    color: '#8B5CF6',
    bullets: [
      'Board-level ESG committee or sustainability oversight function',
      'ESG performance linked to executive remuneration targets',
      'Board-approved ESG strategy with formal KPI tracking and reporting',
      'Anti-corruption policy and ESG stakeholder materiality assessment process',
    ],
  },
]

const OUTPUTS = [
  'QSE ESG compliance score with overall readiness rating',
  'Disclosure gap analysis by pillar with specific filing requirements',
  'IFRS Sustainability Standards and GRI alignment check',
  'QSE-specific ESG filing checklist with status per line item',
  'Improvement prioritisation roadmap by pillar',
]

const AUDIENCE = [
  { icon: Building2,  label: 'QSE-listed Companies',                        desc: 'Confirm compliance with QSE mandatory ESG disclosure guidelines.' },
  { icon: TrendingUp, label: 'Companies Preparing for QSE Listing',         desc: 'Establish an ESG disclosure baseline well before IPO readiness reviews.' },
  { icon: Briefcase,  label: 'Sustainability Officers',                     desc: 'Identify specific disclosure gaps and prioritise data collection programmes.' },
  { icon: Users,      label: 'Investor Relations Teams',                    desc: 'Understand what institutional investors see when they review your QSE ESG score.' },
  { icon: Shield,     label: 'Board ESG Committees',                        desc: 'Get a board-level view of ESG compliance status and governance obligations.' },
]

const STATS = [
  { value: 'QSE Mandatory',      label: 'QSE ESG Disclosure Guidelines are now mandatory for all Qatar Stock Exchange-listed companies' },
  { value: 'IFRS & GRI Aligned', label: 'Assessment criteria mapped to IFRS Sustainability Standards and GRI framework disclosure requirements' },
  { value: '4 Disclosure Areas', label: 'Mandatory disclosure, Environmental, Social, and Governance — covering the full QSE ESG reporting scope' },
]

export default function QSEAlignment() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: BG, fontFamily: 'Inter, system-ui, sans-serif' }}>

      {/* Mini tool header */}
      <div style={{ borderBottom: `1px solid ${BORDER}`, padding: '16px 32px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 36, height: 36, borderRadius: 8, backgroundColor: ACCENT, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <BarChart2 style={{ width: 18, height: 18, color: '#000' }} />
        </div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: WHITE }}>
            QSE ESG <span style={{ color: ACCENT }}>ALIGNMENT & READINESS</span>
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
            Check your readiness for<br />
            <span style={{ color: ACCENT }}>QSE ESG Disclosure Guidelines</span>
          </h1>

          <p style={{ fontSize: 17, color: MUTED, maxWidth: 640, margin: '0 auto 36px', lineHeight: 1.7 }}>
            Qatar Stock Exchange ESG Disclosure Guidelines are now mandatory for listed companies. This free assessment scores your organisation's ESG disclosure readiness across all four reporting dimensions and shows exactly what is missing before your next annual submission.
          </p>

          {/* Stat pills */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 36 }}>
            {['~10 min', '20 questions', 'Free'].map(label => (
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
            Start Free QSE ESG Assessment on EcoGap →
            <ExternalLink style={{ width: 16, height: 16 }} />
          </a>
        </div>

        {/* ── What it covers ── */}
        <section style={{ marginBottom: 64 }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>What it covers</h2>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 32px' }}>
            Four disclosure areas covering the full scope of QSE ESG mandatory guidelines.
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
            QSE ESG Disclosure Guidelines are mandatory for all Qatar Stock Exchange-listed companies. ESG scores are publicly visible on the QSE platform and directly affect institutional investor perception, capital allocation decisions, and analyst coverage. Companies that lead on ESG disclosure attract better financing terms, broader investor interest, and stronger market positioning — while those that fall behind face compliance risk and investor scrutiny.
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
            Any organisation listed on the Qatar Stock Exchange, or preparing to be.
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
              Know your QSE ESG readiness score
            </h2>
            <p style={{ fontSize: 15, color: MUTED, maxWidth: 520, margin: '0 auto 36px', lineHeight: 1.7 }}>
              The EcoGap platform walks you through 20 questions across the four QSE disclosure areas and delivers a scored compliance report with a filing checklist and prioritised improvement roadmap — at no cost.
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
              Start Free QSE ESG Assessment →
            </a>
          </div>
        </section>

      </div>
    </div>
  )
}
