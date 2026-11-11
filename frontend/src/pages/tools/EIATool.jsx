/**
 * EIATool.jsx — Ecoveritas Advisory
 * Environmental Impact Assessment Score info/marketing page.
 * Standalone page — no ESGPulseLayout dependency.
 */
import { Leaf, ExternalLink, CheckCircle, Shield, Users, BarChart2, Briefcase, Building2, TrendingUp } from 'lucide-react'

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
    key: 'process',
    label: 'EIA Process & Governance',
    icon: Shield,
    color: ACCENT,
    bullets: [
      'Ministry of Environment (MoE) compliance for project screening and scoping',
      'Qualified environmental specialists conducting or overseeing assessments',
      'Board-level approval of EIA documentation and findings',
      'Formal EIA management system with document control and version history',
    ],
  },
  {
    key: 'stakeholder',
    label: 'Stakeholder Consultation',
    icon: Users,
    color: '#3B82F6',
    bullets: [
      'Formal community consultation process with documented participation records',
      'Meaningful engagement with affected communities before project approval',
      'Grievance mechanisms accessible to communities near project sites',
      'Written responses to all stakeholder concerns raised during consultation',
    ],
  },
  {
    key: 'mitigation',
    label: 'Environmental Mitigation',
    icon: BarChart2,
    color: '#F59E0B',
    bullets: [
      'Mitigation measures identified, costed, and assigned to responsible owners',
      'Implementation monitoring against the approved Environmental Management Plan',
      'Post-project environmental monitoring and corrective action processes',
      'Environmental incident tracking, root-cause analysis, and regulatory reporting',
    ],
  },
  {
    key: 'monitoring',
    label: 'Monitoring & Reporting',
    icon: Leaf,
    color: '#2ECC71',
    bullets: [
      'Ongoing environmental monitoring programme with baseline comparisons',
      'Disclosure of monitoring results to MoE and other relevant regulators',
      'Biodiversity and marine/coastal ecosystem impact assessments for sensitive areas',
      'Water impact assessment for Qatar-based projects with water stress exposure',
    ],
  },
]

const OUTPUTS = [
  'EIA readiness score with compliance gap summary',
  'Dimension-by-dimension rating against Qatar MoE requirements',
  'Stakeholder consultation quality rating',
  'Mitigation plan completeness and costing score',
  'Prioritised recommended actions to close compliance gaps',
]

const AUDIENCE = [
  { icon: Building2,  label: 'Project Developers',                    desc: 'Score your EIA process before submission to Qatar Ministry of Environment.' },
  { icon: Briefcase,  label: 'Environmental Consultants',             desc: 'Benchmark client EIA quality against Qatar MoE requirements ahead of review.' },
  { icon: TrendingUp, label: 'Construction & Infrastructure Firms',   desc: 'Identify EIA gaps that could delay project approvals and financing.' },
  { icon: Leaf,       label: 'Real Estate Developers',                desc: 'Understand Qatar Law No. 30/2002 EIA obligations before project commencement.' },
  { icon: Shield,     label: 'Project Finance Borrowers',             desc: 'Satisfy lender requirements for EIA compliance as a condition of project finance.' },
]

const STATS = [
  { value: 'Law No. 30/2002', label: 'Qatar\'s primary environmental protection law requiring EIA for projects above defined thresholds' },
  { value: '4 Dimensions',    label: 'Process, Stakeholder Consultation, Environmental Mitigation, and Monitoring & Reporting' },
  { value: 'MoE Aligned',     label: 'Assessment criteria mapped to Qatar Ministry of Environment EIA submission requirements' },
]

export default function EIATool() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: BG, fontFamily: 'Inter, system-ui, sans-serif' }}>

      {/* Mini tool header */}
      <div style={{ borderBottom: `1px solid ${BORDER}`, padding: '16px 32px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 36, height: 36, borderRadius: 8, backgroundColor: ACCENT, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Leaf style={{ width: 18, height: 18, color: '#000' }} />
        </div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: WHITE }}>
            ENVIRONMENTAL IMPACT <span style={{ color: ACCENT }}>SCORE</span>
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
            Score your EIA process against<br />
            <span style={{ color: ACCENT }}>Qatar Ministry of Environment requirements</span>
          </h1>

          <p style={{ fontSize: 17, color: MUTED, maxWidth: 640, margin: '0 auto 36px', lineHeight: 1.7 }}>
            Qatar Law No. 30/2002 makes Environmental Impact Assessment mandatory for projects above defined thresholds. This free assessment scores your EIA process across governance, stakeholder consultation, mitigation, and monitoring — and tells you exactly where you stand before MoE submission.
          </p>

          {/* Stat pills */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 36 }}>
            {['~8 min', '16 questions', 'Free'].map(label => (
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
            Start Free EIA Assessment on EcoGap →
            <ExternalLink style={{ width: 16, height: 16 }} />
          </a>
        </div>

        {/* ── What it covers ── */}
        <section style={{ marginBottom: 64 }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>What it covers</h2>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 32px' }}>
            Four assessment dimensions mapped to Qatar MoE EIA submission requirements.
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
            Qatar Law No. 30/2002 requires EIA for any project likely to have a significant environmental impact. Non-compliance risks project delays, permit rejections, and regulatory penalties. Beyond regulatory compliance, project finance lenders — including international banks and development finance institutions active in Qatar — require EIA compliance as a condition of financing, following IFC Performance Standards and Equator Principles.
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
            Any organisation undertaking projects subject to Qatar MoE EIA requirements.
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
              Ready to score your EIA process?
            </h2>
            <p style={{ fontSize: 15, color: MUTED, maxWidth: 520, margin: '0 auto 36px', lineHeight: 1.7 }}>
              The EcoGap platform walks you through 16 questions mapped to Qatar MoE requirements and delivers a scored compliance report with prioritised next steps — at no cost.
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
              Start Free EIA Assessment →
            </a>
          </div>
        </section>

      </div>
    </div>
  )
}
