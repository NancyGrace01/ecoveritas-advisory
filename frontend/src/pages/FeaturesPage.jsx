import { Link } from 'react-router-dom'
import { ArrowRight, BarChart2, FileSearch, Leaf, Shield, Globe, Zap, CheckCircle, ExternalLink } from 'lucide-react'

const ECOSYSTEM = [
  {
    name: 'Ecoveritas Advisory',
    subtitle: 'Central Hub — You are here',
    icon: Shield,
    color: 'emerald',
    features: [
      '10+ free ESG and sustainability assessment tools',
      '25+ fillable strategic planning canvases',
      'IFRS S1 & S2 readiness scoring',
      'QNV2030 alignment scoring',
      'Qatar Stock Exchange ESG alignment',
      'ESMS self-assessment tool',
      'Guides and resources library',
    ],
    link: '/',
    linkLabel: 'Explore free tools',
    external: false,
  },
  {
    name: 'Ecoreporting',
    subtitle: 'ESG Reporting Platform',
    icon: FileSearch,
    color: 'teal',
    features: [
      'IFRS S1 & S2 sustainability disclosure builder',
      'Qatar Stock Exchange ESG reporting (34 KPIs)',
      'ESG score calculator',
      'Full business plan builder',
      'Multi-year financial modelling and forecasting',
      'Sustainability narrative reporting',
    ],
    link: 'https://ecoreporting.org',
    linkLabel: 'Visit Ecoreporting',
    external: true,
  },
  {
    name: 'EcoGap Analyzer',
    subtitle: 'AI-Powered Document Intelligence',
    icon: Zap,
    color: 'blue',
    features: [
      'AI gap analysis against GRI Standards',
      'AI gap analysis against IFRS S1 & S2',
      'Side-by-side sustainability report comparison',
      'XBRL sustainability report analysis',
    ],
    link: 'https://eco-gap-analyzer-eo0e.onrender.com',
    linkLabel: 'Visit Eco-Gap Analyzer',
    external: true,
  },
  {
    name: 'EcoStart-up',
    subtitle: 'Startup Enablement Platform',
    icon: Leaf,
    color: 'purple',
    features: [
      'Full business plan builder',
      'QDB-aligned application documentation',
      'IFRS financial statements (P&L, Balance Sheet, Cash Flow)',
      '25+ fillable strategic canvases',
      'Visual pitch deck builder (PDF & PPTX export)',
      'Project management workspace (contacts, deals, tasks)',
    ],
    link: '#',
    linkLabel: 'Coming soon',
    external: false,
  },
]

const WHY_POINTS = [
  { title: 'Qatar-First Design', desc: 'Every tool is built around Qatari regulatory requirements — QSE, QDB, QFCRA, and QNV2030. Not generic ESG tools adapted for Qatar.' },
  { title: 'Powered by Real Frameworks', desc: 'Scoring logic is built directly from IFRS S1/S2 standards, GRI Universal Standards, and QSE ESG guidelines — not approximations.' },
  { title: 'Free to Start', desc: '5 ESG assessment tools and 8 strategic canvases are completely free with no login required. Create an account to unlock everything.' },
  { title: 'Connected Ecosystem', desc: 'Three specialised platforms linked through one central hub. Start with free tools, scale to full reporting with Ecoreporting or EcoGap.' },
]

export default function FeaturesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-slate-900 text-white py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">The Eco Ecosystem</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Four interconnected platforms covering every aspect of ESG advisory, sustainability reporting, AI-powered analysis, and startup enablement for Qatar and GCC businesses.
          </p>
        </div>
      </section>

      {/* Ecosystem cards */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ECOSYSTEM.map(platform => {
              const Icon = platform.icon
              return (
                <div key={platform.name} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  <div className={`bg-${platform.color === 'emerald' ? 'slate-900' : 'slate-800'} px-6 py-5`}>
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl bg-${platform.color}-500/20 flex items-center justify-center`}>
                        <Icon className={`w-5 h-5 text-${platform.color}-400`} />
                      </div>
                      <div>
                        <h3 className="font-bold text-white">{platform.name}</h3>
                        <p className={`text-xs text-${platform.color}-400`}>{platform.subtitle}</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <ul className="space-y-2 mb-6">
                      {platform.features.map(f => (
                        <li key={f} className="flex items-start gap-2 text-sm text-slate-700">
                          <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    {platform.external ? (
                      <a href={platform.link} target="_blank" rel="noreferrer"
                        className={`inline-flex items-center gap-2 text-sm font-semibold text-${platform.color}-600 hover:underline`}>
                        {platform.linkLabel} <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <Link to={platform.link}
                        className={`inline-flex items-center gap-2 text-sm font-semibold text-${platform.color}-600 hover:underline`}>
                        {platform.linkLabel} <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why Ecoveritas */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-10">Why Ecoveritas Advisory?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {WHY_POINTS.map(p => (
              <div key={p.title} className="bg-slate-50 rounded-2xl p-6">
                <h3 className="font-bold text-slate-900 mb-2">{p.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 bg-emerald-500">
        <div className="max-w-3xl mx-auto text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to get started?</h2>
          <p className="text-emerald-100 mb-8">Create a free account to access all tools, or start with the free assessments — no login required.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="inline-flex items-center justify-center gap-2 bg-white text-emerald-700 font-bold px-8 py-4 rounded-xl text-lg hover:bg-emerald-50 transition-colors">
              Create Free Account <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/tools" className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-colors">
              Browse Free Tools
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
