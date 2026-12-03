/**
 * QNV2030Tool.jsx — Ecoveritas Advisory
 * QNV 2030 Alignment Score — interactive assessment.
 * Landing page → interactive tool.
 */
import { useState } from 'react'
import { Globe, RefreshCw, X, ArrowRight, CheckCircle, Users, Award, TrendingUp, Leaf, Building2, Briefcase, BarChart3 } from 'lucide-react'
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
    key: 'human', label: 'Human Development', weight: 0.25, color: '#0FA3B1',
    questions: [
      'Does your organisation track and report employee training hours per capita annually?',
      'Does your organisation support employees in obtaining relevant professional certifications?',
      'Does your organisation maintain active research partnerships with academic or industry institutions?',
      'Does your organisation operate formal graduate development programmes?',
      'Does your organisation offer scholarship or educational sponsorship initiatives?',
      'Does your organisation implement structured workforce capability building programmes?',
      'Does your organisation have a formal leadership development programme?',
      'Does your organisation monitor and report employee talent retention rates?',
      'Does your organisation actively promote and report Qatari workforce participation rates?',
      'Does your organisation track and promote Qatari representation in leadership roles?',
      'Does your organisation maintain measurable national workforce development initiatives?',
      'Does your organisation offer comprehensive employee wellness programmes?',
      'Does your organisation monitor and report occupational health and safety performance?',
      'Does your organisation implement mental wellbeing initiatives for employees?',
      'Does your organisation provide comprehensive health coverage for all employees?',
      'Does your organisation offer structured internship programmes for students and graduates?',
      'Does your organisation implement youth innovation or entrepreneurship initiatives?',
      'Does your organisation create meaningful graduate employment opportunities?',
      'Does your organisation invest in internal or collaborative research and development?',
      'Does your organisation support or participate in innovation hubs or incubators?',
      'Does your organisation engage in academic or research collaboration programmes?',
      'Does your organisation implement structured digital literacy training for employees?',
      'Does your organisation develop artificial intelligence capabilities within the workforce?',
      'Does your organisation invest in future workforce readiness and emerging skills training?',
      'Does your organisation promote and track female workforce participation?',
      'Does your organisation promote leadership diversity across gender, background, and nationality?',
      'Does your organisation maintain formal diversity and inclusion policies?',
      'Does your organisation ensure fair and equitable wages across the workforce?',
      'Does your organisation maintain and enforce non-discrimination policies?',
      'Does your organisation provide accessible grievance mechanisms for employees?',
      'Does your organisation actively protect and promote labour rights across all operations?',
      'Does your organisation maintain continuous learning systems and platforms?',
      'Does your organisation maintain knowledge sharing frameworks and communities of practice?',
    ],
  },
  {
    key: 'social', label: 'Social Development', weight: 0.25, color: '#8B5CF6',
    questions: [
      'Does your organisation maintain active community investment programmes?',
      'Does your organisation implement structured local community engagement initiatives?',
      'Does your organisation deliver measurable social impact projects?',
      'Does your organisation maintain formal stakeholder consultation mechanisms?',
      'Does your organisation maintain accessible and effective grievance procedures for external stakeholders?',
      'Does your organisation engage stakeholders at a defined and regular frequency?',
      'Does your organisation maintain comprehensive anti-corruption management systems?',
      'Does your organisation provide regular ethics training for employees and leadership?',
      'Does your organisation operate an effective whistleblowing mechanism?',
      'Does your organisation actively implement its code of conduct across all operations?',
      'Does your organisation conduct human rights due diligence across its operations?',
      'Does your organisation maintain systems to prevent forced labour and human trafficking?',
      'Does your organisation screen supply chain partners for human rights compliance?',
      'Does your organisation support cultural sponsorships and arts initiatives?',
      'Does your organisation actively promote national identity and cultural heritage?',
      'Does your organisation implement accessibility initiatives for people of determination?',
      'Does your organisation maintain equal opportunity programmes across the workforce?',
      'Does your organisation promote employee volunteerism and community service programmes?',
      'Does your organisation engage in charitable initiatives and social giving?',
      'Does your organisation maintain systematic customer satisfaction measurement systems?',
      'Does your organisation maintain formal data privacy protection policies and systems?',
      'Does your organisation implement responsible marketing and consumer protection practices?',
      'Does your organisation monitor and report workplace safety performance indicators?',
      'Does your organisation provide regular and comprehensive safety training programmes?',
      'Does your organisation maintain formal incident management and investigation systems?',
      'Does your organisation screen key suppliers against ESG or sustainability criteria?',
      'Does your organisation maintain responsible sourcing and procurement governance?',
    ],
  },
  {
    key: 'economic', label: 'Economic Development', weight: 0.25, color: '#F59E0B',
    questions: [
      'Does your organisation maintain and grow non-hydrocarbon or diversified business activities?',
      'Does your organisation invest in economic diversification beyond its core sector?',
      'Does your organisation prioritise and report local supplier spending?',
      'Does your organisation maintain active SME partnerships and procurement programmes?',
      'Does your organisation access or promote green financing instruments?',
      'Does your organisation integrate ESG criteria into investment and financing decisions?',
      'Does your organisation invest in innovation, R&D, or new technology development?',
      'Does your organisation support startups, incubators, or entrepreneurship ecosystems?',
      'Does your organisation implement measurable operational efficiency improvement programmes?',
      'Does your organisation actively adopt emerging technologies to improve operations?',
      'Does your organisation measure and report in-country value generation?',
      'Does your organisation track and improve its local procurement ratio?',
      'Does your organisation demonstrate revenue sustainability and long-term financial resilience?',
      'Does your organisation maintain a formal long-term investment strategy?',
      'Does your organisation implement smart technologies across operations and facilities?',
      'Does your organisation implement automation systems to improve efficiency and productivity?',
      'Does your organisation contribute to national infrastructure development?',
      'Does your organisation participate in industrial ecosystem or cluster development?',
      'Does your organisation create and report on employment creation outcomes?',
      'Does your organisation maintain measurable workforce localisation programmes?',
      'Does your organisation implement supplier continuity and resilience planning?',
      'Does your organisation maintain rigorous procurement governance frameworks?',
      'Does your organisation maintain comprehensive crisis preparedness and business continuity plans?',
      'Does your organisation demonstrate operational resilience and adaptive capacity?',
      'Does your organisation pursue export growth and international market development?',
      'Does your organisation maintain strategic international partnerships and alliances?',
      'Does your organisation demonstrate mature corporate governance aligned with international standards?',
    ],
  },
  {
    key: 'environmental', label: 'Environmental Development', weight: 0.25, color: '#2ECC71',
    questions: [
      'Does your organisation implement measurable greenhouse gas reduction initiatives?',
      'Does your organisation have a formally approved net zero strategy or roadmap?',
      'Does your organisation conduct formal climate risk assessments?',
      'Does your organisation maintain climate adaptation and resilience plans?',
      'Does your organisation adopt and disclose renewable energy usage?',
      'Does your organisation implement energy efficiency initiatives across operations?',
      'Does your organisation implement water efficiency and conservation initiatives?',
      'Does your organisation maintain formal wastewater management programmes?',
      'Does your organisation implement recycling and waste diversion programmes?',
      'Does your organisation apply circular economy principles to resource utilisation?',
      'Does your organisation implement biodiversity conservation measures?',
      'Does your organisation monitor and manage air emissions from operations?',
      'Does your organisation maintain spill prevention and response systems?',
      'Does your organisation implement raw material efficiency and dematerialisation initiatives?',
      'Does your organisation practice sustainable sourcing for materials and inputs?',
      'Does your organisation pursue green building or facility certifications?',
      'Does your organisation implement sustainable design principles in facility development?',
      'Does your organisation monitor and reduce fleet and transport emissions?',
      'Does your organisation implement sustainable logistics and supply chain practices?',
      'Does your organisation conduct regular environmental audits of operations?',
      'Does your organisation maintain a certified or formal Environmental Management System (EMS)?',
      'Does your organisation develop or offer eco-friendly or sustainable products or services?',
      'Does your organisation implement sustainable packaging practices?',
      'Does your organisation maintain carbon accounting systems aligned with GHG Protocol?',
      'Does your organisation publish climate-related financial disclosures (TCFD/IFRS S2)?',
      'Does your organisation deliver sustainability training programmes to all employees?',
      'Does your organisation implement employee sustainability engagement and awareness programmes?',
    ],
  },
]

const TOTAL_Q = SECTIONS.reduce((s, sec) => s + sec.questions.length, 0)

function getMaturity(score) {
  if (score >= 81) return { label: 'Advanced National Sustainability Maturity', color: '#2ECC71' }
  if (score >= 61) return { label: 'Strong Alignment',                           color: '#84CC16' }
  if (score >= 41) return { label: 'Developing Alignment',                       color: '#F59E0B' }
  if (score >= 21) return { label: 'Early Stage Alignment',                      color: '#F97316' }
  return               { label: 'Critical Deficiency',                           color: '#EF4444' }
}

/* ─────────────────────────────────────────────
 * Landing Page (content from original QNV2030Tool.jsx)
 * ───────────────────────────────────────────── */
function QNV2030LandingPage({ onStart }) {
  const isMobile = useIsMobile()
  const { t } = useTranslation()
  const DIMENSIONS = [
    { key: 'human', label: 'Human Development', weight: '25%', icon: Users, color: ACCENT,
      bullets: ['Education, skills development, and workforce training investment', 'Knowledge transfer, R&D, and academic collaboration in Qatar', 'Qatarisation ratios and nationalisation strategy with measurable targets', 'Employee health and wellbeing programmes', 'Leadership development and talent retention'] },
    { key: 'social', label: 'Social Development', weight: '25%', icon: Award, color: '#8B5CF6',
      bullets: ['Community development and social cohesion programmes', 'Diversity, inclusion, and labour welfare compliance', 'Preservation and promotion of Qatari cultural heritage and identity', 'Public value creation and social infrastructure contributions', 'Stakeholder engagement and social wellbeing'] },
    { key: 'economic', label: 'Economic Development', weight: '25%', icon: TrendingUp, color: '#F59E0B',
      bullets: ["Contribution to Qatar's economic diversification beyond hydrocarbons", 'Local procurement from Qatari-owned businesses and SME supply chain', 'Entrepreneurship, innovation, and private-sector development', 'Job creation, productivity improvement, and sustainable economic growth', 'Technology transfer and digital economy investment'] },
    { key: 'environmental', label: 'Environmental Development', weight: '25%', icon: Leaf, color: '#2ECC71',
      bullets: ['Formal environmental management system (ISO 14001 or equivalent)', 'GHG emissions tracking, reduction programmes, and climate action', 'Water and energy conservation with renewable energy transition plans', 'Waste reduction, circular economy practices, and resource efficiency', 'Biodiversity protection and environmental stewardship'] },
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
    { key: 'businesses', icon: Building2,  label: 'Qatar-based Businesses',              desc: 'Understand how your operations align with national development priorities.' },
    { key: 'suppliers',  icon: Briefcase,  label: 'Government Suppliers & Contractors',   desc: 'Build the QNV alignment evidence increasingly required for public tenders.' },
    { key: 'qdb',        icon: TrendingUp, label: 'QDB Applicants',                       desc: 'QDB financing increasingly requires documented alignment with QNV 2030.' },
    { key: 'csr',        icon: Leaf,       label: 'CSR & Sustainability Teams',           desc: 'Map your sustainability programmes against the four national pillars.' },
    { key: 'foreign',    icon: Globe,      label: 'Foreign Companies Entering Qatar',     desc: 'Demonstrate national vision alignment as part of your market-entry strategy.' },
    { key: 'soe',        icon: BarChart3,  label: 'State-owned Enterprises',             desc: "Measure and communicate your contribution to Qatar's long-term development agenda." },
  ]

  const STATS = [
    { value: '4 Pillars',   label: "Human, Social, Economic, and Environmental Development; the four equally weighted dimensions of Qatar's national vision" },
    { value: '2030',         label: "Target year for Qatar's transformation to a knowledge-based, diversified, and sustainable economy" },
    { value: 'QDB Aligned', label: 'Qatar Development Bank financing increasingly conditions funding on demonstrable QNV 2030 alignment' },
  ]

  const STRATEGIC_BENEFITS = [
    'Measure contribution to Qatar National Vision 2030', 'Demonstrate alignment with national priorities',
    'Strengthen ESG performance and governance', 'Support government engagement and approvals',
    'Improve investor and stakeholder confidence', 'Enhance investment attractiveness',
    'Support economic diversification goals', 'Strengthen social and environmental impact',
  ]

  return (
    <div style={{ minHeight: '100vh', backgroundColor: BG, fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* Header */}
      <div style={{ borderBottom: `1px solid ${BORDER}`, padding: isMobile ? '12px 16px' : '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, backgroundColor: ACCENT, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Globe style={{ width: 18, height: 18, color: '#000' }} />
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: WHITE }}>{t('qnv_tool.title')} <span style={{ color: ACCENT }}>{t('qnv_tool.title_accent')}</span></div>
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
            <span style={{ fontSize: 12, color: MUTED, letterSpacing: '0.08em' }}>{t('qnv_tool.landing.badge_text')}</span>
          </div>
          <h1 style={{ fontSize: isMobile ? 28 : 42, fontWeight: 900, color: WHITE, margin: '0 0 20px', lineHeight: 1.15 }}>
            {t('qnv_tool.landing.hero_full_title')}<br /><span style={{ color: ACCENT }}>{t('qnv_tool.landing.hero_full_accent')}</span>
          </h1>
          <p style={{ fontSize: 17, color: MUTED, maxWidth: 660, margin: '0 auto 36px', lineHeight: 1.7 }}>
            {t('qnv_tool.landing.hero_body')}
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 36 }}>
            {[t('qnv_tool.landing.badges_full.time'), t('qnv_tool.landing.badges_full.questions'), t('qnv_tool.landing.badges_full.free'), t('qnv_tool.landing.badges_full.pillars')].map(label => (
              <div key={label} style={{ backgroundColor: CARD2, border: `1px solid ${BORDER}`, borderRadius: 24, padding: '8px 20px', fontSize: 13, color: WHITE, fontWeight: 600 }}>{label}</div>
            ))}
          </div>
          <button onClick={onStart} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '16px 36px', borderRadius: 12, background: `linear-gradient(135deg, ${ACCENT}, #0D8A95)`, border: 'none', color: '#000', fontSize: 16, fontWeight: 800, cursor: 'pointer', width: isMobile ? '100%' : undefined, justifyContent: isMobile ? 'center' : undefined }}>
            {t('qnv_tool.landing.cta_button')} <ArrowRight style={{ width: 16, height: 16 }} />
          </button>
        </div>

        {/* Four pillars */}
        <section style={{ marginBottom: 64 }}>
          <h2 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>{t('qnv_tool.landing.pillars_title')}</h2>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 32px' }}>{t('qnv_tool.landing.pillars_subtitle')}</p>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
            {DIMENSIONS.map(dim => {
              const Icon = dim.icon
              return (
                <div key={dim.key} style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 16, overflow: 'hidden' }}>
                  <div style={{ backgroundColor: dim.color + '15', borderBottom: `1px solid ${dim.color}30`, padding: '18px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: dim.color + '25', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <Icon style={{ width: 18, height: 18, color: dim.color }} />
                      </div>
                      <span style={{ fontSize: 14, fontWeight: 700, color: dim.color }}>{t(`qnv_tool.landing.dimensions.${dim.key}.label`)}</span>
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 800, color: dim.color, backgroundColor: dim.color + '20', padding: '3px 10px', borderRadius: 20 }}>{t(`qnv_tool.landing.dimensions.${dim.key}.weight`)}</span>
                  </div>
                  <div style={{ padding: '20px 24px' }}>
                    {dim.bullets.map((b, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: i < dim.bullets.length - 1 ? 12 : 0 }}>
                        <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: dim.color, marginTop: 6, flexShrink: 0 }} />
                        <span style={{ fontSize: 13, color: MUTED, lineHeight: 1.6 }}>{t(`qnv_tool.landing.dimensions.${dim.key}.bullets.${i}`)}</span>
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
          <h2 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>{t('qnv_tool.landing.maturity_title')}</h2>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 28px' }}>{t('qnv_tool.landing.maturity_subtitle')}</p>
          <div style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 16, overflow: 'hidden' }}>
            {MATURITY_SCALE.map((row, i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '110px 1fr', borderBottom: i < MATURITY_SCALE.length - 1 ? `1px solid ${BORDER}` : 'none', padding: '14px 24px', alignItems: 'center' }}>
                <span style={{ fontSize: 12, fontWeight: 800, color: row.color, backgroundColor: row.color + '15', padding: '3px 10px', borderRadius: 20 }}>{t(`qnv_tool.landing.maturity_levels.${i}.range`)}</span>
                <div style={{ paddingLeft: 16 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 700, color: row.color, marginBottom: 2 }}>{t(`qnv_tool.landing.maturity_levels.${i}.level`)}</div>
                  <div style={{ fontSize: 12, color: MUTED }}>{t(`qnv_tool.landing.maturity_levels.${i}.desc`)}</div>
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
              <p style={{ fontSize: 14, color: MUTED, margin: '0 0 16px', lineHeight: 1.7 }}>
                {t('qnv_tool.landing.why_matters_p1')}
              </p>
              <p style={{ fontSize: 14, color: MUTED, margin: 0, lineHeight: 1.7 }}>
                {t('qnv_tool.landing.why_matters_p2')}
              </p>
            </div>
            <div style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 16, padding: '28px 24px' }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: WHITE, marginBottom: 16 }}>{t('qnv_tool.landing.benefits_title')}</div>
              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: 10 }}>
                {STRATEGIC_BENEFITS.map((b, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                    <CheckCircle style={{ width: 14, height: 14, color: ACCENT, flexShrink: 0, marginTop: 2 }} />
                    <span style={{ fontSize: 12.5, color: MUTED, lineHeight: 1.5 }}>{t(`qnv_tool.landing.benefits.${i}`)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16, marginTop: 24 }}>
            {STATS.map((stat, i) => (
              <div key={i} style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 14, padding: '24px 24px 20px' }}>
                <div style={{ fontSize: 28, fontWeight: 900, color: ACCENT, marginBottom: 8 }}>{t(`qnv_tool.landing.stats.${i}.value`)}</div>
                <div style={{ fontSize: 13, color: MUTED, lineHeight: 1.6 }}>{t(`qnv_tool.landing.stats.${i}.label`)}</div>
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
                  <span style={{ fontSize: 14, color: MUTED, lineHeight: 1.6 }}>{t(`qnv_tool.landing.outputs.${i}`)}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Who it's for */}
        <section style={{ marginBottom: 64 }}>
          <h2 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>{t('common.who_its_for')}</h2>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 32px' }}>{t('qnv_tool.landing.who_subtitle')}</p>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(230px, 1fr))', gap: 16 }}>
            {AUDIENCE.map((aud, i) => {
              const Icon = aud.icon
              return (
                <div key={i} style={{ backgroundColor: CARD2, border: `1px solid ${BORDER}`, borderRadius: 14, padding: '22px 20px' }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, backgroundColor: ACCENT + '15', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                    <Icon style={{ width: 20, height: 20, color: ACCENT }} />
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: WHITE, marginBottom: 8 }}>{t(`qnv_tool.landing.audience.${aud.key}.label`)}</div>
                  <div style={{ fontSize: 13, color: MUTED, lineHeight: 1.6 }}>{t(`qnv_tool.landing.audience.${aud.key}.desc`)}</div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Bottom CTA */}
        <section>
          <div style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 20, padding: isMobile ? '32px 20px' : '48px 40px', textAlign: 'center' }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: ACCENT, letterSpacing: '0.12em', marginBottom: 16 }}>{t('qnv_tool.landing.cta_badge')}</div>
            <h2 style={{ fontSize: isMobile ? 22 : 32, fontWeight: 900, color: WHITE, margin: '0 0 16px', lineHeight: 1.2 }}>{t('qnv_tool.landing.cta_title')}</h2>
            <p style={{ fontSize: 15, color: MUTED, maxWidth: 520, margin: '0 auto 36px', lineHeight: 1.7 }}>
              {t('qnv_tool.landing.cta_subtitle')}
            </p>
            <button onClick={onStart} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '18px 40px', borderRadius: 12, background: `linear-gradient(135deg, ${ACCENT}, #0D8A95)`, border: 'none', color: '#000', fontSize: 16, fontWeight: 800, cursor: 'pointer', width: isMobile ? '100%' : undefined, justifyContent: isMobile ? 'center' : undefined }}>
              {t('qnv_tool.landing.cta_button')} <ArrowRight style={{ width: 16, height: 16 }} />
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
function QNV2030AssessmentTool() {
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
    return { key: sec.key, label: sec.label, score: Math.round(score), answered: vals.length, total: sec.questions.length, weight: sec.weight, color: sec.color }
  })

  const totalScore = Math.round(sectionScores.reduce((sum, s) => sum + s.score * s.weight, 0))
  const maturity = getMaturity(totalScore)
  const maturityKey = totalScore >= 81 ? 'advanced' : totalScore >= 61 ? 'strong' : totalScore >= 41 ? 'developing' : totalScore >= 21 ? 'early' : 'critical'

  const setAnswer = (secKey, qi, value) => setAnswers(prev => ({ ...prev, [`${secKey}_${qi}`]: value }))
  const reset = () => setAnswers({})

  return (
    <div style={{ minHeight: '100vh', backgroundColor: BG, fontFamily: 'Inter, system-ui, sans-serif' }}>
      <div style={{ borderBottom: `1px solid ${BORDER}`, padding: isMobile ? '12px 16px' : '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, backgroundColor: ACCENT, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Globe style={{ width: 18, height: 18, color: '#000' }} />
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: WHITE }}>{t('qnv_tool.title')} <span style={{ color: ACCENT }}>{t('qnv_tool.title_accent')}</span></div>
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
                <div style={{ fontSize: 12, fontWeight: 700, color: MUTED, marginTop: 6 }}>{t('qnv_tool.landing.tool_title').toUpperCase()}</div>
                {totalScore > 0 && (
                  <div style={{ marginTop: 12, padding: '6px 14px', borderRadius: 20, backgroundColor: maturity.color + '15', display: 'inline-block' }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: maturity.color }}>{t(`qnv_tool.tool.maturity.${maturityKey}.label`)}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
        <div style={{ flex: 1, padding: isMobile ? '0 16px 32px' : '32px 40px', minWidth: 0 }}>
          <h1 style={{ fontSize: 26, fontWeight: 900, color: WHITE, margin: '0 0 6px' }}>{t('qnv_tool.landing.tool_title')}</h1>
          <p style={{ color: MUTED, fontSize: 14, margin: '0 0 28px', lineHeight: 1.6 }}>{t('qnv_tool.landing.tool_subtitle')}</p>

          {SECTIONS.map(sec => {
            const secAnswered = sec.questions.filter((_, qi) => answers[`${sec.key}_${qi}`] !== undefined).length
            return (
              <div key={sec.key} style={{ backgroundColor: CARD, borderRadius: 16, border: `1px solid ${BORDER}`, padding: 24, marginBottom: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                  <div>
                    <div style={{ fontSize: 18, fontWeight: 800, color: sec.color }}>{t(`qnv_tool.landing.sections.${sec.key}.label`)}</div>
                    <div style={{ fontSize: 12, color: MUTED }}>{t('qnv_tool.landing.weight_25')}</div>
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
                          <span style={{ color: MUTED, marginRight: 8 }}>{qi + 1}.</span>{t(`qnv_tool.tool.sections.${sec.key}.questions.${qi}`)}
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

        {/* Sticky score panel */}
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
                <div style={{ marginTop: 10, display: 'inline-block', backgroundColor: maturity.color + '20', color: maturity.color, fontSize: 12, fontWeight: 700, padding: '4px 14px', borderRadius: 20 }}>{t(`qnv_tool.tool.maturity.${maturityKey}.label`)}</div>
              </div>
              <div style={{ height: 1, backgroundColor: BORDER, margin: '16px 0' }} />
              {sectionScores.map(s => (
                <div key={s.key} style={{ marginBottom: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontSize: 11, color: MUTED, fontWeight: 600 }}>{t(`qnv_tool.tool.sections.${s.key}.label`)}</span>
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

      {/* Modal */}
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
                  <div style={{ fontSize: 14, color: MUTED, marginTop: 4 }}>{t('qnv_tool.landing.tool_title')}</div>
                  <div style={{ marginTop: 10, display: 'inline-block', backgroundColor: maturity.color + '20', color: maturity.color, fontSize: 13, fontWeight: 700, padding: '5px 18px', borderRadius: 20 }}>{t(`qnv_tool.tool.maturity.${maturityKey}.label`)}</div>
                </div>
                {sectionScores.map(s => (
                  <div key={s.key} style={{ marginBottom: 10 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span style={{ fontSize: 12, color: MUTED, fontWeight: 600 }}>{t(`qnv_tool.tool.sections.${s.key}.label`)}</span>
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
                <p style={{ fontSize: 14, color: MUTED, margin: '0 0 20px' }}>{t('common.maturity')}: <span style={{ color: maturity.color, fontWeight: 700 }}>{t(`qnv_tool.tool.maturity.${maturityKey}.label`)}</span></p>
                <button onClick={() => setShowModal(false)} style={{ padding: '12px 28px', borderRadius: 10, background: `linear-gradient(135deg, ${ACCENT}, #0D8A95)`, border: 'none', color: '#000', fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>{t('common.close')}</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default function QNV2030Tool() {
  const [showTool, setShowTool] = useState(false)
  if (!showTool) {
    return <QNV2030LandingPage onStart={() => { setShowTool(true); window.scrollTo(0, 0) }} />
  }
  return <QNV2030AssessmentTool />
}
