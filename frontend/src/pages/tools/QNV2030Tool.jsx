/**
 * QNV2030Tool.jsx — Ecoveritas Advisory
 * QNV 2030 Alignment Score info/marketing page.
 * Updated with richer content from the QNV Score framework document.
 */
import { Globe, ExternalLink, CheckCircle, Users, TrendingUp, Leaf, Briefcase, Building2, Award, BarChart3, Shield, Target } from 'lucide-react'

const ACCENT = '#0FA3B1'
const BG     = '#0A0A0F'
const CARD   = '#111118'
const CARD2  = '#1A1A24'
const BORDER = '#1E1E2E'
const MUTED  = '#8892A4'
const WHITE  = '#FFFFFF'

const PLATFORM_URL = 'https://eco-gap-analyzer-eo0e.onrender.com/'

const DIMENSIONS = [
  {
    key: 'human',
    label: 'Human Development',
    weight: '25%',
    icon: Users,
    color: ACCENT,
    bullets: [
      'Education, skills development, and workforce training investment',
      'Knowledge transfer, R&D, and academic collaboration in Qatar',
      'Qatarisation ratios and nationalisation strategy with measurable targets',
      'Employee health and wellbeing programmes',
      'Leadership development and talent retention',
    ],
  },
  {
    key: 'social',
    label: 'Social Development',
    weight: '25%',
    icon: Award,
    color: '#8B5CF6',
    bullets: [
      'Community development and social cohesion programmes',
      'Diversity, inclusion, and labour welfare compliance',
      'Preservation and promotion of Qatari cultural heritage and identity',
      'Public value creation and social infrastructure contributions',
      'Stakeholder engagement and social wellbeing',
    ],
  },
  {
    key: 'economic',
    label: 'Economic Development',
    weight: '25%',
    icon: TrendingUp,
    color: '#F59E0B',
    bullets: [
      "Contribution to Qatar's economic diversification beyond hydrocarbons",
      'Local procurement from Qatari-owned businesses and SME supply chain',
      'Entrepreneurship, innovation, and private-sector development',
      'Job creation, productivity improvement, and sustainable economic growth',
      'Technology transfer and digital economy investment',
    ],
  },
  {
    key: 'environmental',
    label: 'Environmental Development',
    weight: '25%',
    icon: Leaf,
    color: '#2ECC71',
    bullets: [
      'Formal environmental management system (ISO 14001 or equivalent)',
      'GHG emissions tracking, reduction programmes, and climate action',
      'Water and energy conservation with renewable energy transition plans',
      'Waste reduction, circular economy practices, and resource efficiency',
      'Biodiversity protection and environmental stewardship',
    ],
  },
]

const MATURITY_SCALE = [
  { range: '0–20%',   level: 'Critical Deficiency',                  color: '#EF4444', desc: 'Sustainability and national alignment systems are largely absent' },
  { range: '21–40%',  level: 'Early Stage Alignment',                color: '#F97316', desc: 'Initial ESG and sustainability practices exist but remain fragmented' },
  { range: '41–60%',  level: 'Developing Alignment',                 color: '#F59E0B', desc: 'Moderate sustainability integration with important improvement opportunities' },
  { range: '61–80%',  level: 'Strong Alignment',                     color: '#22C55E', desc: 'Sustainability systems are operational, measurable, and strategically integrated' },
  { range: '81–100%', level: 'Advanced National Sustainability Maturity', color: '#10B981', desc: 'Institutionally mature sustainability governance and strong contribution to QNV 2030' },
]

const OUTPUTS = [
  'Alignment score 0–100 across all four QNV 2030 pillars',
  'Pillar-by-pillar scores with maturity rating',
  'National benchmark comparison against Qatar industry peers',
  'QDB financing readiness indicator',
  'Common alignment gap identification per pillar',
  'Prioritised improvement recommendations and strategic roadmap',
]

const AUDIENCE = [
  { icon: Building2,  label: 'Qatar-based Businesses',              desc: 'Understand how your operations align with national development priorities.' },
  { icon: Briefcase,  label: 'Government Suppliers & Contractors',   desc: 'Build the QNV alignment evidence increasingly required for public tenders.' },
  { icon: TrendingUp, label: 'QDB Applicants',                       desc: 'QDB financing increasingly requires documented alignment with QNV 2030.' },
  { icon: Leaf,       label: 'CSR & Sustainability Teams',           desc: 'Map your sustainability programmes against the four national pillars.' },
  { icon: Globe,      label: 'Foreign Companies Entering Qatar',     desc: 'Demonstrate national vision alignment as part of your market-entry strategy.' },
  { icon: BarChart3,  label: 'State-owned Enterprises',             desc: 'Measure and communicate your contribution to Qatar\'s long-term development agenda.' },
]

const STATS = [
  { value: '4 Pillars',   label: 'Human, Social, Economic, and Environmental Development — the four equally weighted dimensions of Qatar\'s national vision' },
  { value: '2030',         label: 'Target year for Qatar\'s transformation to a knowledge-based, diversified, and sustainable economy' },
  { value: 'QDB Aligned', label: 'Qatar Development Bank financing increasingly conditions funding on demonstrable QNV 2030 alignment' },
]

const STRATEGIC_BENEFITS = [
  'Measure contribution to Qatar National Vision 2030',
  'Demonstrate alignment with national priorities',
  'Strengthen ESG performance and governance',
  'Support government engagement and approvals',
  'Improve investor and stakeholder confidence',
  'Enhance investment attractiveness',
  'Support economic diversification goals',
  'Strengthen social and environmental impact',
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
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, backgroundColor: CARD2, border: `1px solid ${BORDER}`, borderRadius: 24, padding: '6px 16px', marginBottom: 24 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: ACCENT }} />
            <span style={{ fontSize: 12, color: MUTED, letterSpacing: '0.08em' }}>via EcoGap · Free · Instant results</span>
          </div>

          <h1 style={{ fontSize: 42, fontWeight: 900, color: WHITE, margin: '0 0 20px', lineHeight: 1.15 }}>
            Measure your alignment with<br />
            <span style={{ color: ACCENT }}>Qatar National Vision 2030</span>
          </h1>

          <p style={{ fontSize: 17, color: MUTED, maxWidth: 660, margin: '0 auto 36px', lineHeight: 1.7 }}>
            Qatar National Vision 2030 defines the country's long-term development path across four equally weighted pillars — Human, Social, Economic, and Environmental. This free assessment scores your organisation's contribution to each pillar, identifies alignment gaps, and benchmarks you against Qatar's national development priorities.
          </p>

          {/* Stat pills */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 36 }}>
            {['~6 min', '16 questions', 'Free', '4 pillars'].map(label => (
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

        {/* ── The four pillars ── */}
        <section style={{ marginBottom: 64 }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>The four development pillars</h2>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 32px' }}>
            Each pillar carries equal weight (25%), reflecting the QNV 2030 framework's balanced approach to national development.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
            {DIMENSIONS.map(dim => {
              const Icon = dim.icon
              return (
                <div key={dim.key}
                  style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 16, overflow: 'hidden' }}>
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

        {/* ── Maturity scale ── */}
        <section style={{ marginBottom: 64 }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>QNV 2030 Alignment Maturity Scale</h2>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 28px' }}>
            The maturity model reflects increasing levels of contribution toward Qatar's national development agenda.
          </p>
          <div style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 16, overflow: 'hidden' }}>
            {MATURITY_SCALE.map((row, i) => (
              <div key={i} style={{
                display: 'grid', gridTemplateColumns: '110px 1fr', gap: 0,
                borderBottom: i < MATURITY_SCALE.length - 1 ? `1px solid ${BORDER}` : 'none',
                padding: '14px 24px', alignItems: 'center',
              }}>
                <div>
                  <span style={{ fontSize: 12, fontWeight: 800, color: row.color, backgroundColor: row.color + '15', padding: '3px 10px', borderRadius: 20 }}>{row.range}</span>
                </div>
                <div style={{ paddingLeft: 16 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 700, color: row.color, marginBottom: 2 }}>{row.level}</div>
                  <div style={{ fontSize: 12, color: MUTED }}>{row.desc}</div>
                </div>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 12.5, color: MUTED, marginTop: 14, lineHeight: 1.6 }}>
            Organisations that genuinely support QNV 2030 should generally achieve 70+ for strong alignment. Scores below 60 indicate significant opportunities for improvement in national development contribution.
          </p>
        </section>

        {/* ── Why it matters ── */}
        <section style={{ marginBottom: 64 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
            <div>
              <h2 style={{ fontSize: 26, fontWeight: 800, color: WHITE, margin: '0 0 16px' }}>Why it matters</h2>
              <p style={{ fontSize: 14, color: MUTED, margin: '0 0 16px', lineHeight: 1.7 }}>
                Qatar National Vision 2030 is the overarching framework guiding every aspect of the country's development. Government contracts, QDB financing, and regulatory licences are increasingly tied to demonstrable alignment with QNV pillars.
              </p>
              <p style={{ fontSize: 14, color: MUTED, margin: '0 0 16px', lineHeight: 1.7 }}>
                Companies that can evidence their contribution — with scored data rather than narrative claims — are better positioned for public-sector partnerships, government approvals, and institutional capital.
              </p>
              <p style={{ fontSize: 14, color: MUTED, margin: 0, lineHeight: 1.7 }}>
                The QNV Score transforms broad national ambitions into measurable organisational performance indicators.
              </p>
            </div>
            <div style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 16, padding: '28px 24px' }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: WHITE, marginBottom: 16 }}>Strategic benefits of the assessment:</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                {STRATEGIC_BENEFITS.map((b, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                    <CheckCircle style={{ width: 14, height: 14, color: ACCENT, flexShrink: 0, marginTop: 2 }} />
                    <span style={{ fontSize: 12.5, color: MUTED, lineHeight: 1.5 }}>{b}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16, marginTop: 24 }}>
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
