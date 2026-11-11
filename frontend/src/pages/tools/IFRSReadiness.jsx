/**
 * IFRSReadiness.jsx — Ecoveritas Advisory
 * IFRS S1 & S2 Readiness info/marketing page.
 * Standalone page — no ESGPulseLayout dependency.
 */
import { FileText, Shield, BarChart2, ExternalLink, CheckCircle, Users, Briefcase, TrendingUp, Award } from 'lucide-react'

const ACCENT = '#2ECC71'
const BG     = '#0A0A0F'
const CARD   = '#111118'
const CARD2  = '#1A1A24'
const BORDER = '#1E1E2E'
const MUTED  = '#8892A4'
const WHITE  = '#FFFFFF'

const PLATFORM_URL = 'https://ecoreporting.org'

const DIMENSIONS = [
  {
    key: 's1',
    label: 'IFRS S1 — General Sustainability',
    icon: FileText,
    color: ACCENT,
    bullets: [
      'Board-level sustainability governance structures',
      'Identification of material sustainability risks & opportunities',
      'Integration of sustainability risk into enterprise risk management',
      'Disclosure of sustainability metrics, targets, and baselines',
    ],
  },
  {
    key: 's2',
    label: 'IFRS S2 — Climate Disclosures',
    icon: Shield,
    color: '#0FA3B1',
    bullets: [
      'Physical and transition climate risk scenario analysis',
      'Scope 1, 2, and material Scope 3 GHG emissions disclosure',
      'Net-zero / science-based emissions reduction targets',
      'Climate transition plan with milestones and financial quantification',
    ],
  },
  {
    key: 'rq',
    label: 'Reporting Quality',
    icon: BarChart2,
    color: '#8B5CF6',
    bullets: [
      'Alignment with GRI, SASB, TCFD recognised frameworks',
      'Timely publication and third-party assurance',
      'Restated historical data for meaningful trend analysis',
      'Documented data collection and quality assurance processes',
    ],
  },
]

const OUTPUTS = [
  'Readiness score 0–100 across all three dimensions',
  'Maturity band: Leader, Advanced, Developing, Initial, or Laggard',
  'Pillar-by-pillar gap breakdown with benchmarks',
  'Prioritised recommended next steps',
  'Full written report emailed directly to you',
]

const AUDIENCE = [
  { icon: Briefcase,  label: 'CFOs & Finance Directors',       desc: 'Understand financial reporting obligations under IFRS S2.' },
  { icon: Users,      label: 'Sustainability Managers',         desc: 'Identify gaps in existing ESG data collection and reporting.' },
  { icon: TrendingUp, label: 'IR & Compliance Teams',          desc: 'Prepare investor disclosures ahead of mandatory adoption.' },
  { icon: Award,      label: 'Companies Preparing for IFRS S2', desc: 'Get a baseline score and a clear roadmap before it is required.' },
]

const STATS = [
  { value: '1 Jan 2024', label: 'IFRS S2 effective date for annual periods starting on or after this date' },
  { value: '95%',        label: 'of FTSE 100 companies already report under climate-disclosure frameworks' },
  { value: 'Mandatory',  label: 'for listed companies in Qatar and GCC jurisdictions adopting IFRS Sustainability Standards' },
]

export default function IFRSReadiness() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: BG, fontFamily: 'Inter, system-ui, sans-serif' }}>

      {/* Mini tool header */}
      <div style={{ borderBottom: `1px solid ${BORDER}`, padding: '16px 32px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 36, height: 36, borderRadius: 8, backgroundColor: ACCENT, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <FileText style={{ width: 18, height: 18, color: '#000' }} />
        </div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: WHITE }}>
            IFRS S1 & S2 <span style={{ color: ACCENT }}>READINESS</span>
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
            <span style={{ fontSize: 12, color: MUTED, letterSpacing: '0.08em' }}>via Ecoreporting</span>
          </div>

          <h1 style={{ fontSize: 42, fontWeight: 900, color: WHITE, margin: '0 0 20px', lineHeight: 1.15 }}>
            Assess your IFRS S1 & S2 disclosure<br />
            <span style={{ color: ACCENT }}>readiness in 10 minutes</span>
          </h1>

          <p style={{ fontSize: 17, color: MUTED, maxWidth: 640, margin: '0 auto 36px', lineHeight: 1.7 }}>
            IFRS Sustainability Disclosure Standards are being adopted across Qatar and the GCC. Whether you are a listed company preparing for mandatory compliance or simply want to benchmark your current state, this free assessment gives you a clear, scored baseline in a single session.
          </p>

          {/* Stat pills */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 36 }}>
            {[
              { label: '~10 min' },
              { label: '18 questions' },
              { label: 'Free' },
            ].map(pill => (
              <div key={pill.label}
                style={{ backgroundColor: CARD2, border: `1px solid ${BORDER}`, borderRadius: 24, padding: '8px 20px', fontSize: 13, color: WHITE, fontWeight: 600 }}>
                {pill.label}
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
              background: `linear-gradient(135deg, ${ACCENT}, #1ABC9C)`,
              color: '#000', fontSize: 16, fontWeight: 800,
              textDecoration: 'none',
            }}>
            Start Free Assessment on Ecoreporting
            <ExternalLink style={{ width: 16, height: 16 }} />
          </a>
        </div>

        {/* ── What it covers ── */}
        <section style={{ marginBottom: 64 }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>What it covers</h2>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 32px' }}>
            Three dimensions, weighted to reflect the full IFRS S1 & S2 framework.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
            {DIMENSIONS.map(dim => {
              const Icon = dim.icon
              return (
                <div key={dim.key}
                  style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 16, overflow: 'hidden' }}>
                  {/* Card header */}
                  <div style={{ backgroundColor: dim.color + '15', borderBottom: `1px solid ${dim.color}30`, padding: '18px 24px', display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: dim.color + '25', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon style={{ width: 18, height: 18, color: dim.color }} />
                    </div>
                    <span style={{ fontSize: 14, fontWeight: 700, color: dim.color }}>{dim.label}</span>
                  </div>
                  {/* Bullets */}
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
            IFRS S2 is effective for annual periods beginning 1 January 2024, with Qatar-listed companies and GCC regulators progressively making adoption mandatory. Early readiness assessment prevents a last-minute compliance scramble — identifying gaps now saves significant reporting costs, investor pressure, and reputational risk later.
          </p>

          {/* Stat callout boxes */}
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
            Any organisation operating in a jurisdiction moving toward IFRS Sustainability Standards adoption.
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
              FREE · NO SIGN-UP REQUIRED · RESULTS EMAILED INSTANTLY
            </div>
            <h2 style={{ fontSize: 32, fontWeight: 900, color: WHITE, margin: '0 0 16px', lineHeight: 1.2 }}>
              Ready to know your IFRS readiness score?
            </h2>
            <p style={{ fontSize: 15, color: MUTED, maxWidth: 520, margin: '0 auto 36px', lineHeight: 1.7 }}>
              The Ecoreporting platform walks you through 18 questions and delivers a scored, structured report with actionable next steps — all at no cost.
            </p>
            <a
              href={PLATFORM_URL}
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 10,
                padding: '18px 40px', borderRadius: 12,
                background: `linear-gradient(135deg, ${ACCENT}, #1ABC9C)`,
                color: '#000', fontSize: 16, fontWeight: 800,
                textDecoration: 'none',
              }}>
              Start Free Assessment →
            </a>
          </div>
        </section>

      </div>
    </div>
  )
}
