import { useSEO } from '../hooks/useSEO'
import { Link } from 'react-router-dom'
import { ArrowRight, BarChart2, FileSearch, Leaf, CheckCircle, ExternalLink } from 'lucide-react'

const FREE_TOOLS = [
  { key:'esg-readiness', name:'ESG Readiness Score', desc:'Assess your ESG maturity across Environmental, Social & Governance dimensions with a weighted scoring model.', badge:'Assessment', color:'emerald' },
  { key:'ifrs-readiness', name:'IFRS S1 & S2 Readiness Score', desc:'Evaluate your readiness for IFRS S1 (General Sustainability) and S2 (Climate Disclosures) aligned to ISSB standards.', badge:'Assessment', color:'teal' },
  { key:'qnv2030', name:'QNV2030 Alignment Score', desc:'Measure your alignment with Qatar National Vision 2030 across all four development pillars.', badge:'Alignment', color:'blue' },
  { key:'carbon-footprint', name:'Business Carbon Footprint Calculator', desc:'Calculate your Scope 1, 2 & 3 emissions using DEFRA 2024 emission factors, tailored for the Qatar market.', badge:'Calculator', color:'green' },
  { key:'eia', name:'Environmental Impact Assessment Score', desc:'Assess the quality and completeness of your Environmental and Social Impact Assessment against best-practice standards.', badge:'Assessment', color:'orange' },
]

const PRODUCTS = [
  { name:'Ecoreporting', url:'https://ecoreporting.org', desc:'IFRS S1 & S2 reporting, Qatar Stock Exchange ESG compliance, and ESG scoring for listed companies.', icon:FileSearch, color:'emerald' },
  { name:'EcoGap Analyzer', url:'#', desc:'AI-powered gap analysis for GRI & IFRS sustainability reports, XBRL parsing, and document comparison.', icon:BarChart2, color:'teal' },
  { name:'EcoStart-up', url:'#', desc:'Business planning, QDB-aligned financials, pitch decks, strategic canvases, and project management for startups.', icon:Leaf, color:'blue' },
]

const colorMap = {
  emerald:'bg-emerald-50 text-emerald-700 border-emerald-200',
  teal:'bg-teal-50 text-teal-700 border-teal-200',
  blue:'bg-blue-50 text-blue-700 border-blue-200',
  green:'bg-green-50 text-green-700 border-green-200',
  orange:'bg-orange-50 text-orange-700 border-orange-200',
}

export default function HomePage() {
  useSEO({
    title: 'Ecoveritas Advisory — Free ESG Tools & Sustainability Hub for Qatar & GCC',
    description: 'Free ESG readiness score, IFRS S1 & S2 assessment, QNV2030 alignment, carbon footprint calculator, and 25+ strategic canvases for Qatar businesses.',
    canonical: 'https://ecoveritasadvisory.com/'
  })
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-slate-900 text-white py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #2ECC71 0%, transparent 50%), radial-gradient(circle at 80% 20%, #1ABC9C 0%, transparent 40%)' }} />
        <div className="max-w-5xl mx-auto relative text-center">
          <div className="inline-block bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
            Qatar & GCC ESG Advisory Platform
          </div>
          <h1 className="text-5xl sm:text-6xl font-extrabold leading-tight mb-6">
            Your central hub for <br />
            <span className="text-emerald-400">ESG intelligence</span> &<br />
            <span className="text-teal-400">sustainable growth</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10">
            Free tools, expert guidance, and a connected ecosystem of platforms built for businesses navigating IFRS S1/S2, Qatar Stock Exchange ESG requirements, and QNV2030.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/tools" className="bg-emerald-500 hover:bg-emerald-400 text-white font-bold px-8 py-4 rounded-xl text-lg transition-colors flex items-center justify-center gap-2">
              Explore Free Tools <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/register" className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-colors">
              Create Free Account
            </Link>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">The Eco Ecosystem</h2>
            <p className="text-gray-500">Three specialised platforms, one connected advisory hub</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRODUCTS.map(p => {
              const Icon = p.icon
              return (
                <a key={p.name} href={p.url} target="_blank" rel="noreferrer"
                  className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md p-6 transition-all duration-200">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-${p.color}-100`}>
                    <Icon className={`w-6 h-6 text-${p.color}-600`} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors flex items-center gap-2">
                    {p.name} <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{p.desc}</p>
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {/* Free Tools */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block bg-emerald-100 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wide">Free Tools</span>
            <h2 className="text-3xl font-bold text-slate-900 mb-3">ESG & Sustainability Assessments</h2>
            <p className="text-gray-500 max-w-xl mx-auto">Complete these assessments for free. Create a free account to unlock your full results, improvement tips, and PDF exports.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FREE_TOOLS.map(tool => (
              <Link key={tool.key} to={`/tools/${tool.key}`}
                className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md p-6 transition-all duration-200">
                <div className="flex items-start justify-between mb-3">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${colorMap[tool.color]}`}>{tool.badge}</span>
                  <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2 leading-snug">{tool.name}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{tool.desc}</p>
              </Link>
            ))}
            <Link to="/tools" className="group bg-slate-900 rounded-2xl p-6 flex flex-col items-center justify-center text-center text-white hover:bg-slate-800 transition-colors">
              <span className="text-3xl font-bold text-emerald-400 mb-2">30+</span>
              <span className="font-semibold mb-1">More Tools Available</span>
              <span className="text-sm text-gray-400">Strategic canvases, governance tools, QSE alignment & more</span>
              <span className="mt-4 text-emerald-400 text-sm font-semibold group-hover:underline">View all tools →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Ecoveritas */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Built for Qatar. Designed for the GCC.</h2>
              <p className="text-gray-500 mb-6 leading-relaxed">Ecoveritas Advisory is purpose-built for businesses operating in Qatar and the GCC, where IFRS S1/S2 disclosure requirements, Qatar Stock Exchange ESG guidelines, and QNV2030 alignment are rapidly becoming non-negotiable.</p>
              <ul className="space-y-3">
                {[
                  'Scoring tools aligned to QSE, QDB, and QFCRA requirements',
                  'IFRS S1 & S2 readiness assessments with clause-level references',
                  'QNV2030 alignment scoring across all four development pillars',
                  'Business Carbon Footprint Calculator using Qatar grid emission factors',
                ].map(item => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-slate-900 rounded-2xl p-8 text-white">
              <div className="grid grid-cols-2 gap-6">
                {[['10+','Free ESG Tools'],['25+','Strategic Canvases'],['3','Connected Platforms'],['100%','Qatar-aligned']].map(([v,l]) => (
                  <div key={l}>
                    <div className="text-3xl font-bold text-emerald-400 mb-1">{v}</div>
                    <div className="text-sm text-gray-400">{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-emerald-500">
        <div className="max-w-3xl mx-auto text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Start your ESG journey today</h2>
          <p className="text-emerald-100 mb-8 text-lg">Create a free account to access all tools, save your assessments, and track your sustainability progress over time.</p>
          <Link to="/register" className="inline-flex items-center gap-2 bg-white text-emerald-700 font-bold px-8 py-4 rounded-xl text-lg hover:bg-emerald-50 transition-colors">
            Create Free Account <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}