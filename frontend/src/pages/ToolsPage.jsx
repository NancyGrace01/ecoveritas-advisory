import { useSEO } from '../hooks/useSEO'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Lock, Search, ArrowRight } from 'lucide-react'

const FREE_TOOL_KEYS = ['esg-readiness','ifrs-readiness','qnv2030','carbon-footprint','eia']
const FREE_CANVAS_KEYS = ['startup_canvas','lean_canvas','business_model_canvas','value_proposition','tows_matrix','sustainable_bmc','iro_canvas','esg_bmc']

const ESG_TOOLS = [
  { key:'esg-readiness', name:'ESG Readiness Score', desc:'Weighted ESG maturity across E, S, G.', badge:'Assessment', path:'/tools/esg-readiness' },
  { key:'ifrs-readiness', name:'IFRS S1 & S2 Readiness Score', desc:'ISSB-aligned readiness mapped to IFRS clauses.', badge:'Assessment', path:'/tools/ifrs-readiness' },
  { key:'qnv2030', name:'QNV2030 Alignment Score', desc:'Alignment with Qatar National Vision 2030.', badge:'Alignment', path:'/tools/qnv2030' },
  { key:'carbon-footprint', name:'Business Carbon Footprint Calculator', desc:'Scope 1, 2 & 3 emissions — DEFRA 2024 factors.', badge:'Calculator', path:'/tools/carbon-footprint' },
  { key:'eia', name:'Environmental Impact Assessment', desc:'ESIA quality assessment — 8 weighted domains.', badge:'Assessment', path:'/tools/eia' },
  { key:'corporate-governance', name:'Sustainable Corporate Governance Index', desc:'Governance maturity across 7 domains.', badge:'Index', path:'/tools/corporate-governance' },
  { key:'qdb-sme', name:'QDB SME ESG Alignment Score', desc:'ESG readiness for QDB applications.', badge:'Alignment', path:'/tools/qdb-sme' },
  { key:'qse', name:'Qatar Stock Exchange ESG Alignment', desc:'Alignment against QSE 34 KPI framework.', badge:'Alignment', path:'/tools/qse' },
  { key:'esms', name:'ESMS Self Assessment', desc:'Environmental & Social Management System assessment.', badge:'Assessment', path:'/tools/esms' },
]

const STRATEGIC_CANVASES = [
  { key:'startup_canvas', name:'Startup Canvas', path:'/tools/canvas/startup_canvas' },
  { key:'lean_canvas', name:'The Lean Canvas', path:'/tools/canvas/lean_canvas' },
  { key:'business_model_canvas', name:'Business Model Canvas', path:'/tools/canvas/business_model_canvas' },
  { key:'value_proposition', name:'Value Proposition Canvas', path:'/tools/canvas/value_proposition' },
  { key:'tows_matrix', name:'TOWS Matrix', path:'/tools/canvas/tows_matrix' },
  { key:'3factor_tows', name:'3-Factor TOWS Matrix', path:'/tools/canvas/3factor_tows' },
  { key:'4factor_tows', name:'4-Factor TOWS Matrix', path:'/tools/canvas/4factor_tows' },
  { key:'4quarters', name:'4 Quarters Canvas', path:'/tools/canvas/4quarters' },
  { key:'balanced_scorecard', name:'Balanced Scorecard', path:'/tools/canvas/balanced_scorecard' },
  { key:'client_insight', name:'Client Insight Matrix', path:'/tools/canvas/client_insight' },
  { key:'market_research', name:'Market Research Template', path:'/tools/canvas/market_research' },
  { key:'pestel', name:'PESTEL Analysis', path:'/tools/canvas/pestel' },
  { key:'pitch_canvas', name:'Pitch Canvas', path:'/tools/canvas/pitch_canvas' },
  { key:'smart_plus', name:'SMART+ Canvas', path:'/tools/canvas/smart_plus' },
  { key:'swot', name:'SWOT Analysis', path:'/tools/canvas/swot' },
  { key:'strategic_channel', name:'Strategic Channel Experience Canvas', path:'/tools/canvas/strategic_channel' },
  { key:'competitor_analysis', name:'Strategic Competitor Analysis', path:'/tools/canvas/competitor_analysis' },
]

const SUSTAINABLE_CANVASES = [
  { key:'sustainable_bmc', name:'Sustainable Business Model Canvas', path:'/tools/canvas/sustainable_bmc' },
  { key:'iro_canvas', name:'Stakeholder IRO Assessment', path:'/tools/canvas/iro_canvas' },
  { key:'esg_bmc', name:'ESG Business Model Canvas', path:'/tools/canvas/esg_bmc' },
  { key:'circular_bmc', name:'Circular Business Model Canvas', path:'/tools/canvas/circular_bmc' },
  { key:'integrated_scorecard', name:'Integrated Value Creation Scorecard', path:'/tools/canvas/integrated_scorecard' },
  { key:'materiality_matrix', name:'Materiality Matrix', path:'/tools/canvas/materiality_matrix' },
  { key:'stakeholder_insight', name:'Stakeholder Insight Canvas', path:'/tools/canvas/stakeholder_insight' },
  { key:'sustainable_swot', name:'Sustainable SWOT Analysis', path:'/tools/canvas/sustainable_swot' },
]

function ToolCard({ item, freeKeys }) {
  const { isAuthenticated } = useAuth()
  const free = freeKeys.includes(item.key)
  const locked = !free && !isAuthenticated
  return (
    <Link to={locked ? '/login' : item.path}
      state={locked ? { message: `Please sign in to access ${item.name}.` } : undefined}
      className="group bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md p-5 transition-all relative">
      {free && <span className="absolute top-3 right-3 bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-0.5 rounded-full">FREE</span>}
      {locked && <span className="absolute top-3 right-3 text-gray-300"><Lock className="w-4 h-4" /></span>}
      {item.badge && <span className="inline-block bg-slate-100 text-slate-600 text-xs font-semibold px-2 py-0.5 rounded mb-2">{item.badge}</span>}
      <h3 className="font-semibold text-slate-800 text-sm mb-1 pr-8 group-hover:text-emerald-600 transition-colors">{item.name}</h3>
      {item.desc && <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>}
    </Link>
  )
}

export default function ToolsPage() {
  useSEO({
    title: 'Free ESG & Sustainability Tools — Ecoveritas Advisory',
    description: 'Browse all free ESG assessment tools, sustainability scoring tools, and strategic planning canvases. IFRS S1 & S2, QNV2030, QSE ESG, Carbon Footprint, and more.',
  })
  const [search, setSearch] = useState('')
  const [tab, setTab] = useState('esg')
  const filter = items => search ? items.filter(i => i.name.toLowerCase().includes(search.toLowerCase())) : items

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-slate-900 mb-3">All Tools & Canvases</h1>
        <p className="text-gray-500 max-w-xl mx-auto">Free tools are open to everyone. Create a free account to access all tools, save results, and export PDF reports.</p>
      </div>
      <div className="max-w-md mx-auto mb-8 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search tools..."
          className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400" />
      </div>
      <div className="flex gap-2 mb-8 border-b border-gray-200 overflow-x-auto">
        {[['esg','ESG & Sustainability'],['strategic','Strategic Canvases'],['sustainable','Sustainable Strategy']].map(([k,l]) => (
          <button key={k} onClick={() => setTab(k)}
            className={`pb-3 px-4 text-sm font-semibold whitespace-nowrap border-b-2 transition-colors ${tab===k ? 'border-emerald-500 text-emerald-600' : 'border-transparent text-gray-500 hover:text-slate-800'}`}>
            {l}
          </button>
        ))}
      </div>
      {tab === 'esg' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filter(ESG_TOOLS).map(t => <ToolCard key={t.key} item={t} freeKeys={FREE_TOOL_KEYS} />)}
        </div>
      )}
      {tab === 'strategic' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filter(STRATEGIC_CANVASES).map(t => <ToolCard key={t.key} item={t} freeKeys={FREE_CANVAS_KEYS} />)}
        </div>
      )}
      {tab === 'sustainable' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filter(SUSTAINABLE_CANVASES).map(t => <ToolCard key={t.key} item={t} freeKeys={FREE_CANVAS_KEYS} />)}
        </div>
      )}
    </div>
  )
}
