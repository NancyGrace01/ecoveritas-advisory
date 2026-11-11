/**
 * CorporateGovernance.jsx — Ecoveritas Advisory
 * Sustainable Corporate Governance Index (SCGI) info/marketing page.
 * Updated with richer content from the SCGI framework document.
 */
import {
  Shield, ExternalLink, CheckCircle, Users, BarChart2, FileText,
  Target, Briefcase, Building2, TrendingUp, Eye, Scale, AlertCircle,
} from 'lucide-react'

const ACCENT = '#0FA3B1'
const BG     = '#0A0A0F'
const CARD   = '#111118'
const CARD2  = '#1A1A24'
const BORDER = '#1E1E2E'
const MUTED  = '#8892A4'
const WHITE  = '#FFFFFF'

const PLATFORM_URL = 'https://eco-gap-analyzer-eo0e.onrender.com/'

const DOMAINS = [
  {
    key: 'foundation',
    label: 'Governance Foundation',
    weight: '6.48%',
    icon: Building2,
    color: ACCENT,
    bullets: [
      'Governance structure and documented governance philosophy',
      'Strategic oversight and leadership accountability',
      'Sustainability governance orientation',
      'Governance policies and framework documentation',
    ],
  },
  {
    key: 'board',
    label: 'Board Operations & Control',
    weight: '35.12%',
    icon: Users,
    color: '#8B5CF6',
    desc: 'The highest-weighted domain — effective governance begins with an effective Board.',
    bullets: [
      'Board independence and director competence',
      'Board effectiveness evaluation and succession planning',
      'Dedicated audit and sustainability oversight committees',
      'Executive oversight and compliance accountability',
    ],
  },
  {
    key: 'shareholders',
    label: 'Rights of Shareholders',
    weight: '6.53%',
    icon: Scale,
    color: '#3B82F6',
    bullets: [
      'Minority shareholder protection and fair treatment',
      'Shareholder participation and voting rights',
      'Governance transparency and access to information',
      'Transparent AGMs with adequate notice and access',
    ],
  },
  {
    key: 'stakeholders',
    label: 'Stakeholder Relations',
    weight: '8.77%',
    icon: Eye,
    color: '#F59E0B',
    bullets: [
      'Stakeholder identification and mapping',
      'Structured stakeholder engagement and feedback processes',
      'Communication effectiveness and stakeholder inclusion',
      'Investor relations and relationship management',
    ],
  },
  {
    key: 'ethics',
    label: 'Ethics & Social Responsibility',
    weight: '13.75%',
    icon: Shield,
    color: '#2ECC71',
    bullets: [
      'Ethical culture and code of conduct',
      'Whistleblowing systems and protection mechanisms',
      'Anti-bribery and anti-corruption frameworks',
      'Corporate citizenship and sustainability integration',
    ],
  },
  {
    key: 'risk',
    label: 'Risk Management & Internal Controls',
    weight: '14.41%',
    icon: AlertCircle,
    color: '#EF4444',
    bullets: [
      'Enterprise risk management framework',
      'Independent internal audit function',
      'Financial oversight and organisational accountability',
      'Internal assurance and cybersecurity governance',
    ],
  },
  {
    key: 'transparency',
    label: 'Transparency & Disclosure',
    weight: '14.94%',
    icon: FileText,
    color: '#10B981',
    bullets: [
      'Governance reporting and sustainability disclosure',
      'Full ownership structure and beneficial ownership disclosure',
      'Disclosure quality and reporting reliability',
      'Stakeholder communication and transparency systems',
    ],
  },
]

const MATURITY_SCALE = [
  { range: '0–20',   level: 'Critical Governance Risk',       color: '#EF4444', desc: 'Governance systems are highly inadequate — significant governance and operational risk exposure' },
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
  { icon: Users,      label: 'Board Members & Company Secretaries',    desc: 'Identify board composition gaps and governance code compliance issues.' },
  { icon: Shield,     label: 'Audit & Risk Committees',                desc: 'Benchmark internal controls and risk oversight against Qatar CGC requirements.' },
  { icon: Building2,  label: 'QSE-listed Companies',                   desc: 'Assess alignment with QSE ESG ratings criteria tied to governance scores.' },
  { icon: TrendingUp, label: 'Companies Preparing for QSE Listing',    desc: 'Establish a governance baseline and close gaps before the IPO process.' },
  { icon: Briefcase,  label: 'Institutional Investors',                desc: 'Screen governance maturity before allocating capital to Qatar-listed companies.' },
  { icon: BarChart2,  label: 'Private Companies Seeking GCC Capital',  desc: 'Demonstrate governance maturity as a prerequisite for international institutional investors.' },
]

const STATS = [
  { value: 'Qatar CGC Aligned',  label: 'Assessment mapped to Qatar Corporate Governance Code requirements for listed and regulated companies' },
  { value: '7 Domains',          label: 'Board, Shareholder Rights, Stakeholders, Ethics, Risk Management, and Transparency — with weighted scoring' },
  { value: 'QSE ESG Linked',     label: 'Governance scores directly affect QSE ESG ratings and institutional investor capital allocation decisions' },
]

const STRATEGIC_BENEFITS = [
  'Assess governance maturity against leading standards',
  'Evaluate board effectiveness and independence',
  'Strengthen accountability and risk governance',
  'Improve transparency and disclosure quality',
  'Increase investor and stakeholder confidence',
  'Improve ESG and sustainability performance',
  'Support regulatory compliance (QSE, QFCRA, CGC)',
  'Strengthen organisational resilience',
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
            SUSTAINABLE CORPORATE GOVERNANCE <span style={{ color: ACCENT }}>INDEX</span>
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
            Measure your governance maturity against<br />
            <span style={{ color: ACCENT }}>Qatar and GCC best-practice standards</span>
          </h1>

          <p style={{ fontSize: 17, color: MUTED, maxWidth: 660, margin: '0 auto 36px', lineHeight: 1.7 }}>
            The Sustainable Corporate Governance Index (SCGI) evaluates governance effectiveness, accountability, transparency, ethical leadership, sustainability integration, risk oversight, and institutional resilience — across seven weighted domains. Aligned to Qatar's Corporate Governance Code and QSE ESG rating criteria.
          </p>

          {/* Stat pills */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 36 }}>
            {['~10 min', '7 domains', 'Free', 'Qatar CGC aligned'].map(label => (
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

        {/* ── The seven domains ── */}
        <section style={{ marginBottom: 64 }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>Seven governance domains</h2>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 32px' }}>
            Each domain is weighted by its strategic importance to governance effectiveness. Board Operations & Control carries the highest weight at 35.12% — because effective governance begins with an effective Board.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
            {DOMAINS.map(dom => {
              const Icon = dom.icon
              return (
                <div key={dom.key}
                  style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 16, overflow: 'hidden' }}>
                  <div style={{ backgroundColor: dom.color + '15', borderBottom: `1px solid ${dom.color}30`, padding: '18px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: dom.color + '25', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <Icon style={{ width: 18, height: 18, color: dom.color }} />
                      </div>
                      <span style={{ fontSize: 14, fontWeight: 700, color: dom.color }}>{dom.label}</span>
                    </div>
                    <span style={{ fontSize: 11, fontWeight: 800, color: dom.color, backgroundColor: dom.color + '20', padding: '3px 10px', borderRadius: 20, flexShrink: 0 }}>{dom.weight}</span>
                  </div>
                  <div style={{ padding: '20px 24px' }}>
                    {dom.desc && <p style={{ fontSize: 12.5, color: MUTED, margin: '0 0 12px', lineHeight: 1.6, fontStyle: 'italic' }}>{dom.desc}</p>}
                    {dom.bullets.map((b, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: i < dom.bullets.length - 1 ? 10 : 0 }}>
                        <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: dom.color, marginTop: 6, flexShrink: 0 }} />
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
          <h2 style={{ fontSize: 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>Governance Maturity Scale</h2>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 28px' }}>
            The SCGI measures governance quality, effectiveness, and institutional maturity on a 0–100 scale.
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
            Organisations seeking governance excellence should target 75+ for strong governance maturity. Scores below 50 indicate significant governance gaps that increase regulatory, investor, and reputational risk.
          </p>
        </section>

        {/* ── Why it matters + benefits ── */}
        <section style={{ marginBottom: 64 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
            <div>
              <h2 style={{ fontSize: 26, fontWeight: 800, color: WHITE, margin: '0 0 16px' }}>Why it matters</h2>
              <p style={{ fontSize: 14, color: MUTED, margin: '0 0 16px', lineHeight: 1.7 }}>
                Qatar's Corporate Governance Code requires listed companies to adopt governance best practices and disclose their compliance annually. Governance scores are a direct input into QSE ESG ratings, which institutional investors use to screen and size positions.
              </p>
              <p style={{ fontSize: 14, color: MUTED, margin: '0 0 16px', lineHeight: 1.7 }}>
                For private companies seeking GCC listings or international capital, a strong governance score sends the market signal that matters most: that the organisation is built to last.
              </p>
              <p style={{ fontSize: 14, color: MUTED, margin: 0, lineHeight: 1.7 }}>
                Organisations with weak governance often face strategic failures, compliance breaches, poor accountability, and reduced stakeholder confidence. Effective governance has become one of the strongest indicators of long-term organisational success.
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
                <div style={{ fontSize: 24, fontWeight: 900, color: ACCENT, marginBottom: 8 }}>{stat.value}</div>
                <div style={{ fontSize: 13, color: MUTED, lineHeight: 1.6 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Priority drivers ── */}
        <section style={{ marginBottom: 64 }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>Most critical governance drivers</h2>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 28px' }}>
            The assessment intentionally places greater weight on the areas most strongly linked to governance effectiveness.
          </p>
          <div style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 16, overflow: 'hidden' }}>
            {PRIORITY_DRIVERS.map((d, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16,
                padding: '14px 24px',
                borderBottom: i < PRIORITY_DRIVERS.length - 1 ? `1px solid ${BORDER}` : 'none',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: ACCENT, flexShrink: 0 }} />
                  <span style={{ fontSize: 14, fontWeight: 600, color: WHITE }}>{d.area}</span>
                </div>
                <span style={{ fontSize: 12.5, color: MUTED, flexShrink: 0, textAlign: 'right', maxWidth: 260 }}>{d.importance}</span>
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
              The EcoGap platform scores your governance across seven domains aligned to Qatar's Corporate Governance Code — delivering a structured report with board-level action points at no cost.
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
