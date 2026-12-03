import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ExternalLink, ArrowRight, BarChart2, FileText, Leaf, TrendingUp, Shield, Award, Target, CheckSquare } from 'lucide-react'
import api from '../utils/api'
import { useIsMobile } from '../hooks/useIsMobile'
import { useTranslation } from 'react-i18next'

const EMERALD = '#2ECC71'
const TEAL = '#0FA3B1'
const CARD = '#111118'
const BORDER = '#1E1E2E'
const MUTED = '#8892A4'

// SVG illustration per tool — abstract, data-inspired
function ToolIllustration({ type }) {
  const illustrations = {
    esg: (
      <svg viewBox="0 0 120 80" className="w-full h-full">
        <rect x="10" y="50" width="14" height="25" rx="3" fill="#2ECC7130" />
        <rect x="30" y="35" width="14" height="40" rx="3" fill="#2ECC7150" />
        <rect x="50" y="20" width="14" height="55" rx="3" fill="#2ECC7170" />
        <rect x="70" y="30" width="14" height="45" rx="3" fill="#2ECC7190" />
        <rect x="90" y="15" width="14" height="60" rx="3" fill="#2ECC71" />
        <circle cx="17" cy="48" r="3" fill="#2ECC71" />
        <circle cx="37" cy="33" r="3" fill="#2ECC71" />
        <circle cx="57" cy="18" r="3" fill="#2ECC71" />
        <circle cx="77" cy="28" r="3" fill="#2ECC71" />
        <circle cx="97" cy="13" r="3" fill="#2ECC71" />
        <polyline points="17,48 37,33 57,18 77,28 97,13" fill="none" stroke="#2ECC71" strokeWidth="1.5" strokeDasharray="3 2" />
      </svg>
    ),
    ifrs: (
      <svg viewBox="0 0 120 80" className="w-full h-full">
        <rect x="8" y="8" width="104" height="64" rx="6" fill="none" stroke="#2ECC7130" strokeWidth="1" />
        <rect x="16" y="20" width="40" height="5" rx="2" fill="#2ECC7160" />
        <rect x="16" y="30" width="60" height="3" rx="1.5" fill="#2ECC7130" />
        <rect x="16" y="37" width="50" height="3" rx="1.5" fill="#2ECC7130" />
        <rect x="16" y="44" width="55" height="3" rx="1.5" fill="#2ECC7130" />
        <rect x="72" y="28" width="28" height="28" rx="14" fill="none" stroke="#2ECC71" strokeWidth="2" />
        <path d="M 86 28 A 14 14 0 0 1 100 42" stroke="#2ECC71" strokeWidth="3" fill="none" strokeLinecap="round" />
        <text x="82" y="46" fill="#2ECC71" fontSize="10" fontWeight="bold">72%</text>
      </svg>
    ),
    carbon: (
      <svg viewBox="0 0 120 80" className="w-full h-full">
        <circle cx="60" cy="40" r="28" fill="none" stroke="#EF444430" strokeWidth="8" />
        <circle cx="60" cy="40" r="28" fill="none" stroke="#EF4444" strokeWidth="8" strokeLinecap="round"
          strokeDasharray="88 88" strokeDashoffset="22" transform="rotate(-90 60 40)" />
        <circle cx="60" cy="40" r="18" fill="none" stroke="#F59E0B40" strokeWidth="6" />
        <circle cx="60" cy="40" r="18" fill="none" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round"
          strokeDasharray="56 56" strokeDashoffset="20" transform="rotate(-90 60 40)" />
        <text x="60" y="37" textAnchor="middle" fill="white" fontSize="9" fontWeight="bold">CO₂e</text>
        <text x="60" y="48" textAnchor="middle" fill="#8892A4" fontSize="7">Scope 1-3</text>
      </svg>
    ),
    qnv: (
      <svg viewBox="0 0 120 80" className="w-full h-full">
        <polygon points="60,8 112,72 8,72" fill="none" stroke="#0FA3B130" strokeWidth="1" />
        <polygon points="60,20 98,68 22,68" fill="none" stroke="#0FA3B150" strokeWidth="1" />
        <polygon points="60,32 84,64 36,64" fill="none" stroke="#0FA3B170" strokeWidth="1" />
        <polygon points="60,44 70,60 50,60" fill="#0FA3B140" stroke="#0FA3B1" strokeWidth="1.5" />
        <circle cx="60" cy="8" r="3" fill="#0FA3B1" />
        <circle cx="112" cy="72" r="3" fill="#0FA3B1" />
        <circle cx="8" cy="72" r="3" fill="#0FA3B1" />
      </svg>
    ),
    eia: (
      <svg viewBox="0 0 120 80" className="w-full h-full">
        <circle cx="60" cy="40" r="30" fill="none" stroke="#0FA3B120" strokeWidth="1" />
        <circle cx="60" cy="40" r="20" fill="none" stroke="#0FA3B130" strokeWidth="1" />
        <circle cx="60" cy="40" r="10" fill="#0FA3B120" stroke="#0FA3B1" strokeWidth="1.5" />
        {[0,45,90,135,180,225,270,315].map((angle, i) => {
          const rad = (angle * Math.PI) / 180
          const x1 = 60 + 12 * Math.cos(rad)
          const y1 = 40 + 12 * Math.sin(rad)
          const x2 = 60 + 28 * Math.cos(rad)
          const y2 = 40 + 28 * Math.sin(rad)
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#0FA3B150" strokeWidth="1" />
        })}
        <circle cx="60" cy="40" r="4" fill="#0FA3B1" />
      </svg>
    ),
    governance: (
      <svg viewBox="0 0 120 80" className="w-full h-full">
        <rect x="45" y="8" width="30" height="20" rx="4" fill="#0FA3B130" stroke="#0FA3B1" strokeWidth="1.5" />
        <rect x="15" y="40" width="28" height="18" rx="3" fill="#0FA3B120" stroke="#0FA3B160" strokeWidth="1" />
        <rect x="46" y="40" width="28" height="18" rx="3" fill="#0FA3B120" stroke="#0FA3B160" strokeWidth="1" />
        <rect x="77" y="40" width="28" height="18" rx="3" fill="#0FA3B120" stroke="#0FA3B160" strokeWidth="1" />
        <line x1="60" y1="28" x2="60" y2="40" stroke="#0FA3B170" strokeWidth="1.5" />
        <line x1="60" y1="35" x2="29" y2="40" stroke="#0FA3B170" strokeWidth="1.5" />
        <line x1="60" y1="35" x2="91" y2="40" stroke="#0FA3B170" strokeWidth="1.5" />
        <circle cx="60" cy="18" r="5" fill="#0FA3B1" />
      </svg>
    ),
    qse: (
      <svg viewBox="0 0 120 80" className="w-full h-full">
        <rect x="10" y="10" width="100" height="60" rx="5" fill="none" stroke="#0FA3B130" strokeWidth="1" />
        <rect x="18" y="18" width="40" height="8" rx="2" fill="#0FA3B140" />
        <rect x="18" y="30" width="84" height="3" rx="1.5" fill="#0FA3B120" />
        <rect x="18" y="37" width="70" height="3" rx="1.5" fill="#0FA3B120" />
        <rect x="18" y="44" width="76" height="3" rx="1.5" fill="#0FA3B120" />
        <rect x="18" y="51" width="60" height="3" rx="1.5" fill="#0FA3B120" />
        <circle cx="95" cy="20" r="10" fill="none" stroke="#0FA3B1" strokeWidth="2" />
        <path d="M 88 20 L 92 24 L 102 14" stroke="#0FA3B1" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    esms: (
      <svg viewBox="0 0 120 80" className="w-full h-full">
        {[8, 24, 40, 56].map((y, i) => (
          <g key={i}>
            <rect x="10" y={y} width="100" height="12" rx="3" fill={`rgba(15,163,177,${0.1 + i * 0.05})`} />
            <circle cx="20" cy={y + 6} r="4" fill={i < 3 ? '#0FA3B1' : '#0FA3B150'} />
            <rect x="30" y={y + 3} width={40 + i * 8} height="3" rx="1.5" fill="#0FA3B150" />
            {i < 3 && <path d={`M 16 ${y+6} L 19 ${y+9} L 24 ${y+3}`} stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" />}
          </g>
        ))}
      </svg>
    ),
    canvases: (
      <svg viewBox="0 0 120 80" className="w-full h-full">
        <rect x="8" y="8" width="48" height="30" rx="3" fill="#3B82F620" stroke="#3B82F660" strokeWidth="1" />
        <rect x="64" y="8" width="48" height="30" rx="3" fill="#8B5CF620" stroke="#8B5CF660" strokeWidth="1" />
        <rect x="8" y="44" width="48" height="28" rx="3" fill="#F59E0B20" stroke="#F59E0B60" strokeWidth="1" />
        <rect x="64" y="44" width="48" height="28" rx="3" fill="#10B98120" stroke="#10B98160" strokeWidth="1" />
        <rect x="22" y="16" width="20" height="3" rx="1" fill="#3B82F6" />
        <rect x="22" y="22" width="28" height="2" rx="1" fill="#3B82F650" />
        <rect x="78" y="16" width="20" height="3" rx="1" fill="#8B5CF6" />
        <rect x="78" y="22" width="24" height="2" rx="1" fill="#8B5CF650" />
        <text x="32" y="62" textAnchor="middle" fill="#F59E0B" fontSize="8" fontWeight="bold">BMC</text>
        <text x="88" y="62" textAnchor="middle" fill="#10B981" fontSize="8" fontWeight="bold">SWOT</text>
      </svg>
    ),
  }
  return illustrations[type] || null
}

const ECOREPORTING_TOOLS = [
  {
    key: 'esg-readiness', nameKey: 'tools_page.tools.esg_readiness.name', illustration: 'esg', color: EMERALD,
    badgeKey: 'tools_page.assessment_badge', time: '8 min',
    descKey: 'tools_page.tools.esg_readiness.desc',
    tags: ['GRI', 'IFRS S1', 'QSE'],
    path: '/tools/esg-readiness',
  },
  {
    key: 'ifrs-readiness', nameKey: 'tools_page.tools.ifrs_readiness.name', illustration: 'ifrs', color: EMERALD,
    badgeKey: 'tools_page.assessment_badge', time: '10 min',
    descKey: 'tools_page.tools.ifrs_readiness.desc',
    tags: ['IFRS S1', 'IFRS S2', 'TCFD'],
    path: '/tools/ifrs-readiness',
  },
  {
    key: 'carbon-footprint', nameKey: 'tools_page.tools.carbon_footprint.name', illustration: 'carbon', color: EMERALD,
    badgeKey: 'tools_page.calculator_badge', time: '5 min',
    descKey: 'tools_page.tools.carbon_footprint.desc',
    tags: ['Scope 1', 'Scope 2', 'Scope 3'],
    path: '/tools/carbon-footprint',
  },
]

const ECOGAP_TOOLS = [
  {
    key: 'qnv2030', nameKey: 'tools_page.tools.qnv2030.name', illustration: 'qnv', color: TEAL,
    badgeKey: 'tools_page.assessment_badge', time: '6 min',
    descKey: 'tools_page.tools.qnv2030.desc',
    tags: ['QNV 2030', 'Qatar'],
    path: '/tools/qnv2030',
  },
  {
    key: 'eia', nameKey: 'tools_page.tools.eia.name', illustration: 'eia', color: TEAL,
    badgeKey: 'tools_page.assessment_badge', time: '8 min',
    descKey: 'tools_page.tools.eia.desc',
    tags: ['EIA', 'IFC Standards'],
    path: '/tools/eia',
  },
  {
    key: 'corporate-governance', nameKey: 'tools_page.tools.corporate_governance.name', illustration: 'governance', color: TEAL,
    badgeKey: 'tools_page.assessment_badge', time: '10 min',
    descKey: 'tools_page.tools.corporate_governance.desc',
    tags: ['QSE', 'QFCRA', 'Governance'],
    path: '/tools/corporate-governance',
    isNew: true,
  },
  {
    key: 'qse-esg', nameKey: 'tools_page.tools.qse_esg.name', illustration: 'qse', color: TEAL,
    badgeKey: 'tools_page.assessment_badge', time: '10 min',
    descKey: 'tools_page.tools.qse_esg.desc',
    tags: ['QSE', 'ESG Disclosure'],
    path: '/tools/qse-esg',
    isNew: true,
  },
  {
    key: 'esms', nameKey: 'tools_page.tools.esms.name', illustration: 'esms', color: TEAL,
    badgeKey: 'tools_page.assessment_badge', time: '12 min',
    descKey: 'tools_page.tools.esms.desc',
    tags: ['ESMS', 'IFC', 'E&S Risk'],
    path: '/tools/esms',
    isNew: true,
  },
]

const CANVASES = [
  { name: 'Business Model Canvas', color: '#3B82F6' },
  { name: 'Lean Canvas', color: '#8B5CF6' },
  { name: 'SWOT Analysis', color: '#F59E0B' },
  { name: 'PESTEL Analysis', color: '#10B981' },
  { name: '25+ More', color: MUTED },
]

// Maps EcoGap tool card keys to the API slug accepted by the launch-url endpoint.
const ECOGAP_SLUG_MAP = {
  'qnv2030':             'qnv2030',
  'eia':                 'eia',
  'corporate-governance': 'corporate_governance',
  'qse-esg':             'qse',
  'esms':                'esms',
}

function ToolCard({ tool }) {
  const { t } = useTranslation()
  return (
    <Link to={tool.path}
      className="group rounded-2xl border overflow-hidden flex flex-col transition-all duration-200"
      style={{ backgroundColor: CARD, borderColor: BORDER }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = tool.color; e.currentTarget.style.transform = 'translateY(-2px)' }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = BORDER; e.currentTarget.style.transform = 'translateY(0)' }}>
      {/* Illustration */}
      <div className="h-28 p-4 flex items-center justify-center relative overflow-hidden"
        style={{ backgroundColor: tool.color + '08' }}>
        <div className="w-full h-full max-w-[120px]">
          <ToolIllustration type={tool.illustration} />
        </div>
        <div className="absolute top-3 right-3 flex gap-1.5">
          {tool.isNew && (
            <span className="text-xs font-black px-2 py-0.5 rounded-full"
              style={{ backgroundColor: '#F59E0B20', color: '#F59E0B' }}>{t('tools_page.new_badge')}</span>
          )}
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
            style={{ backgroundColor: tool.color + '20', color: tool.color }}>{t(tool.badgeKey)}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-bold text-white text-sm mb-1.5 group-hover:text-opacity-90">{t(tool.nameKey)}</h3>
        <p className="text-xs leading-relaxed mb-3 flex-1" style={{ color: MUTED }}>{t(tool.descKey)}</p>
        <div className="flex flex-wrap gap-1 mb-3">
          {tool.tags.map(tag => (
            <span key={tag} className="text-xs px-2 py-0.5 rounded-full"
              style={{ backgroundColor: tool.color + '12', color: tool.color }}>{tag}</span>
          ))}
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs" style={{ color: MUTED }}>~{tool.time}</span>
          <span className="text-xs font-semibold flex items-center gap-1" style={{ color: tool.color }}>
            {t('tools_page.start_free')} <ArrowRight style={{ width: 11, height: 11 }} />
          </span>
        </div>
      </div>
    </Link>
  )
}

function EcoGapToolCard({ tool, isLoading, onLaunch }) {
  const { t } = useTranslation()
  return (
    <div
      className="group rounded-2xl border overflow-hidden flex flex-col transition-all duration-200"
      style={{ backgroundColor: CARD, borderColor: BORDER, cursor: 'pointer' }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = tool.color; e.currentTarget.style.transform = 'translateY(-2px)' }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = BORDER; e.currentTarget.style.transform = 'translateY(0)' }}>
      {/* Illustration */}
      <div className="h-28 p-4 flex items-center justify-center relative overflow-hidden"
        style={{ backgroundColor: tool.color + '08' }}>
        <div className="w-full h-full max-w-[120px]">
          <ToolIllustration type={tool.illustration} />
        </div>
        <div className="absolute top-3 right-3 flex gap-1.5">
          {tool.isNew && (
            <span className="text-xs font-black px-2 py-0.5 rounded-full"
              style={{ backgroundColor: '#F59E0B20', color: '#F59E0B' }}>{t('tools_page.new_badge')}</span>
          )}
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
            style={{ backgroundColor: tool.color + '20', color: tool.color }}>{tool.badge}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-bold text-white text-sm mb-1.5 group-hover:text-opacity-90">{tool.name}</h3>
        <p className="text-xs leading-relaxed mb-3 flex-1" style={{ color: MUTED }}>{tool.desc}</p>
        <div className="flex flex-wrap gap-1 mb-3">
          {tool.tags.map(tag => (
            <span key={tag} className="text-xs px-2 py-0.5 rounded-full"
              style={{ backgroundColor: tool.color + '12', color: tool.color }}>{tag}</span>
          ))}
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs" style={{ color: MUTED }}>~{tool.time}</span>
          <button
            onClick={() => onLaunch(tool.key)}
            disabled={isLoading}
            style={{
              background: 'none',
              border: 'none',
              padding: 0,
              cursor: isLoading ? 'not-allowed' : 'pointer',
              opacity: isLoading ? 0.6 : 1,
            }}
            className="text-xs font-semibold flex items-center gap-1"
          >
            <span style={{ color: tool.color }}>
              {isLoading ? t('tools_page.loading') : t('tools_page.start_free')}
            </span>
            {!isLoading && <ArrowRight style={{ width: 11, height: 11, color: tool.color }} />}
          </button>
        </div>
      </div>
    </div>
  )
}

function SectionHeader({ title, subtitle, platform, platformUrl, color }) {
  const { t } = useTranslation()
  return (
    <div className="flex items-start justify-between mb-5">
      <div>
        <h2 className="text-lg font-black text-white mb-0.5">{title}</h2>
        <p className="text-sm" style={{ color: MUTED }}>{subtitle}</p>
      </div>
      <a href={platformUrl} target="_blank" rel="noreferrer"
        className="hidden sm:flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full border transition-colors flex-shrink-0"
        style={{ borderColor: color + '40', color, backgroundColor: color + '10' }}>
        {t('tools_page.visit')} {platform} <ExternalLink style={{ width: 10, height: 10 }} />
      </a>
    </div>
  )
}

export default function ToolsPage() {
  const [loadingKey, setLoadingKey] = useState(null)
  const isMobile = useIsMobile()
  const { t } = useTranslation()

  async function handleEcoGapLaunch(toolSlug) {
    setLoadingKey(toolSlug)
    try {
      const res = await api.get(`/tools/launch-url/?tool=${toolSlug}`)
      window.location.href = res.data.url
    } catch {
      window.location.href = 'https://eco-gap-analyzer-eo0e.onrender.com/'
    } finally {
      setLoadingKey(null)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-10">
        <h1 className="text-2xl font-black text-white mb-2">{t('tools_page.title')}</h1>
        <p className="text-sm" style={{ color: MUTED }}>
          {t('tools_page.subtitle')}
        </p>
      </div>

      {/* Ecoreporting Tools */}
      <div className="mb-10">
        <SectionHeader
          title={t('tools_page.ecoreporting_section_title')}
          subtitle={t('tools_page.ecoreporting_section_subtitle')}
          platform="Ecoreporting"
          platformUrl="https://ecoreporting.org"
          color={EMERALD}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ECOREPORTING_TOOLS.map(tool => <ToolCard key={tool.key} tool={tool} />)}
        </div>
      </div>

      {/* Divider */}
      <div className="border-t mb-10" style={{ borderColor: BORDER }} />

      {/* EcoGap Tools */}
      <div className="mb-10">
        <SectionHeader
          title={t('tools_page.ecogap_section_title')}
          subtitle={t('tools_page.ecogap_section_subtitle')}
          platform="EcoGap Analyzer"
          platformUrl="https://eco-gap-analyzer-eo0e.onrender.com/"
          color={TEAL}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ECOGAP_TOOLS.map(tool => (
            <EcoGapToolCard
              key={tool.key}
              tool={tool}
              isLoading={loadingKey === ECOGAP_SLUG_MAP[tool.key]}
              onLaunch={(key) => handleEcoGapLaunch(ECOGAP_SLUG_MAP[key])}
            />
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="border-t mb-10" style={{ borderColor: BORDER }} />

      {/* Strategic Canvases */}
      <div>
        <div className="flex items-start justify-between mb-5">
          <div>
            <h2 className="text-lg font-black text-white mb-0.5">{t('tools_page.canvases_section_title')}</h2>
            <p className="text-sm" style={{ color: MUTED }}>{t('tools_page.canvases_section_subtitle')}</p>
          </div>
          <a href="https://ecostart-up.vercel.app/canvases" target="_blank" rel="noreferrer"
            className="hidden sm:flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full border transition-colors flex-shrink-0"
            style={{ borderColor: '#3B82F640', color: '#3B82F6', backgroundColor: '#3B82F610' }}>
            {t('tools_page.browse_on_ecostartup')} <ExternalLink style={{ width: 10, height: 10 }} />
          </a>
        </div>
        <div className="rounded-2xl border overflow-hidden" style={{ backgroundColor: CARD, borderColor: BORDER }}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-0">
            <div className="p-6 sm:border-r" style={{ borderColor: BORDER }}>
              <div className="h-32 mb-4">
                <ToolIllustration type="canvases" />
              </div>
              <h3 className="font-bold text-white mb-2">{t('tools_page.canvases_title_big')}</h3>
              <p className="text-sm mb-4" style={{ color: MUTED }}>
                {t('tools_page.canvases_description')}
              </p>
              <a href="https://ecostart-up.vercel.app/canvases" target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-black"
                style={{ backgroundColor: '#3B82F6', color: '#FFF' }}>
                {t('tools_page.browse_all_canvases')} <ExternalLink style={{ width: 14, height: 14 }} />
              </a>
            </div>
            <div className="p-6">
              <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: MUTED }}>{t('tools_page.available_canvases_title')}</p>
              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)', gap: 8 }}>
                {t('tools_page.canvases_list', { returnObjects: true }).map((name, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs" style={{ color: MUTED }}>
                    <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: '#3B82F6' }} />
                    {name}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}