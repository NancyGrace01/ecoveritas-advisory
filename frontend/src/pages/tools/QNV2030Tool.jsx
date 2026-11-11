/**
 * QNV2030Tool.jsx — Ecoveritas Advisory
 * QNV 2030 Alignment Score info/marketing page.
 * Standalone page — no ESGPulseLayout dependency.
 */
import { Globe, ExternalLink, CheckCircle, Users, TrendingUp, Leaf, Briefcase, Building2, Award } from 'lucide-react'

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
    key: 'human',
    label: 'Human Development',
    icon: Users,
    color: ACCENT,
    bullets: [
      'Qatarisation ratios and nationalisation strategy with measurable targets',
      'Workforce training, upskilling, and education investment programmes',
      'Health and wellbeing initiatives for employees and local communities',
      'Knowledge transfer, R&D, and academic collaboration in Qatar',
    ],
  },
  {
    key: 'social',
    label: 'Social Development',
    icon: Award,
    color: '#8B5CF6',
    bullets: [
      'Community engagement and social cohesion programmes',
      'Preservation and promotion of Qatari cultural heritage and identity',
      'Labour welfare compliance and worker rights under Qatar Labour Law',
      'Contribution to social infrastructure: housing, healthcare, education',
    ],
  },
  {
    key: 'economic',
    label: 'Economic Development',
    icon: TrendingUp,
    color: '#F59E0B',
    bullets: [
      "Contribution to Qatar's economic diversification beyond hydrocarbons",
      'Local procurement from Qatari-owned businesses and SME supply chain',
      'Private-sector development, entrepreneurship, and innovation support',
      'Investment in technology transfer and digital economy initiatives',
    ],
  },
  {
    key: 'environmental',
    label: 'Environmental Development',
    icon: Leaf,
    color: '#2ECC71',
    bullets: [
      'Formal environmental management system (ISO 14001 or equivalent)',
      'GHG emissions tracking and reduction programmes',
      'Water and energy conservation with renewable energy transition plans',
      'Biodiversity protection and environmental restoration in Qatar',
    ],
  },
]

const OUTPUTS = [
  'Alignment score 0–100 across all four QNV 2030 pillars',
  'Pillar-by-pillar scores with maturity rating',
  'National benchmark comparison against Qatar industry peers',
  'QDB financing readiness indicator',
  'Prioritised improvement recommendations per pillar',
]

const AUDIENCE = [
  { icon: Building2,  label: 'Qatar-based Businesses',              desc: 'Understand how your operations align with national development priorities.' },
  { icon: Briefcase,  label: 'Government Suppliers & Contractors',   desc: 'Build the QNV alignment evidence increasingly required for public tenders.' },
  { icon: TrendingUp, label: 'QDB Applicants',                       desc: 'QDB financing increasingly requires documented alignment with QNV 2030.' },
  { icon: Leaf,       label: 'CSR & Sustainability Teams',           desc: 'Map your sustainability programmes against the four national pillars.' },
  { icon: Globe,      label: 'Foreign Companies Entering Qatar',     desc: 'Demonstrate national vision alignment as part of your market-entry strategy.' },
]

const STATS = [
  { value: '4 Pillars',        label: 'Human, Social, Economic, and Environmental Development — the four dimensions of Qatar\'s national vision' },
  { value: '2030',             label: 'Target year for Qatar\'s transformation to a knowledge-based, diversified economy' },
  { value: 'QDB Aligned',      label: 'Qatar Development Bank financing increasingly conditions funding on demonstrable QNV 2030 alignment' },
]

export default function QNV2030Tool() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: BG, fontFamily: 'Inter, system-ui, sans-serif' }}>

      {/* Mini tool header */}
      <div style={{ borderBottom: `1px solid ${BORDER}`, padding: '16px 32px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 36, height: 36, borderRadius: 8, backgroundColor: ACCENT, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Globe style={{ width: 18, height: 18, color: '#000' }} />
        </div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: WHITE }}>
            QNV 2030 <span style={{ color: ACCENT }}>ALIGNMENT SCORE</span>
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
            Measure your alignment with<br />
            <span style={{ color: ACCENT }}>Qatar National Vision 2030</span>
          </h1>

          <p style={{ fontSize: 17, color: MUTED, maxWidth: 640, margin: '0 auto 36px', lineHeight: 1.7 }}>
            Qatar National Vision 2030 defines the country's development path across four pillars — Human, Social, Economic, and Environmental. This free assessment scores your organisation's contribution to each pillar and shows where you stand against Qatar's national benchmarks.
          </p>

          {/* Stat pills */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 36 }}>
            {['~6 min', '16 questions', 'Free'].map(label => (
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
            Start Free Assessment on EcoGap →
            <ExternalLink style={{ width: 16, height: 16 }} />
          </a>
        </div>

        {/* ── What it covers ── */}
        <section style={{ marginBottom: 64 }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>What it covers</h2>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 32px' }}>
            Four development pillars, each weighted equally to reflect the QNV 2030 framework.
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
            Qatar National Vision 2030 is the overarching national framework guiding every aspect of the country's development. Government contracts, QDB financing, and regulatory licences are increasingly tied to demonstrable alignment with QNV pillars. Companies that can evidence their contribution — with scored data rather than narrative claims — are better positioned for public-sector partnerships, government approvals, and institutional capital.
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
            Any organisation operating in or entering Qatar that needs to demonstrate national vision alignment.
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
              Know your QNV 2030 alignment score
            </h2>
            <p style={{ fontSize: 15, color: MUTED, maxWidth: 520, margin: '0 auto 36px', lineHeight: 1.7 }}>
              The EcoGap platform walks you through 16 questions across the four national vision pillars and delivers a scored, structured report with actionable next steps — at no cost.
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
              Start Free Assessment →
            </a>
          </div>
        </section>

      </div>
    </div>
  )
}
