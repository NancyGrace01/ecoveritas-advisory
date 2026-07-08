import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useSEO } from '../hooks/useSEO'
import {
  ArrowRight, BarChart2, FileSearch, Leaf, CheckCircle, ExternalLink,
  Target, FileText, TrendingUp, Shield, Play, Award, Layers
} from 'lucide-react'

// ── Animated ESG score ring ─────────────────────────────────────────────────
function ScoreRing({ score = 72, size = 160 }) {
  const [current, setCurrent] = useState(0)
  const radius = (size - 16) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (current / 100) * circumference
  const color = current >= 70 ? '#2ECC71' : current >= 40 ? '#F59E0B' : '#EF4444'

  useEffect(() => {
    let start = null
    const duration = 1800
    const step = (ts) => {
      if (!start) start = ts
      const progress = Math.min((ts - start) / duration, 1)
      const ease = 1 - Math.pow(1 - progress, 3)
      setCurrent(Math.round(ease * score))
      if (progress < 1) requestAnimationFrame(step)
    }
    const timer = setTimeout(() => requestAnimationFrame(step), 500)
    return () => clearTimeout(timer)
  }, [score])

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke="#1A1A2E" strokeWidth="7" />
        <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke={color}
          strokeWidth="7" strokeLinecap="round"
          strokeDasharray={circumference} strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.05s ease' }} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-black" style={{ color }}>{current}</span>
        <span className="text-xs font-medium" style={{ color: '#8892A4' }}>ESG Score</span>
      </div>
    </div>
  )
}

function DomainBar({ label, value, color, delay = 0 }) {
  const [w, setW] = useState(0)
  useEffect(() => { const t = setTimeout(() => setW(value), delay + 700); return () => clearTimeout(t) }, [])
  return (
    <div className="mb-2.5">
      <div className="flex justify-between text-xs mb-1">
        <span style={{ color: '#8892A4' }}>{label}</span>
        <span className="font-bold" style={{ color }}>{value}%</span>
      </div>
      <div className="h-1.5 rounded-full" style={{ backgroundColor: '#1A1A2E' }}>
        <div className="h-1.5 rounded-full transition-all duration-1000" style={{ width: `${w}%`, backgroundColor: color }} />
      </div>
    </div>
  )
}

function HeroDashboard() {
  return (
    <div className="relative">
      <div className="absolute inset-0 rounded-2xl blur-3xl opacity-15" style={{ background: 'radial-gradient(circle, #2ECC71, transparent 70%)' }} />
      <div className="relative rounded-2xl border overflow-hidden" style={{ backgroundColor: '#0F0F17', borderColor: '#1E1E2E' }}>
        {/* Window bar */}
        <div className="flex items-center gap-2 px-4 py-2.5 border-b" style={{ backgroundColor: '#0A0A12', borderColor: '#1E1E2E' }}>
          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#FF5F57' }} />
          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#FFBD2E' }} />
          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#28C840' }} />
          <span className="text-xs ml-2" style={{ color: '#4B5563' }}>Ecoveritas Advisory — ESG Dashboard</span>
        </div>
        <div className="flex">
          {/* Mini sidebar */}
          <div className="w-12 flex flex-col items-center py-4 gap-3 border-r" style={{ backgroundColor: '#0A0A12', borderColor: '#1E1E2E' }}>
            {[BarChart2, FileText, Target, Shield, TrendingUp].map((Icon, i) => (
              <div key={i} className={`w-7 h-7 rounded-lg flex items-center justify-center`}
                style={{ backgroundColor: i === 0 ? 'rgba(46,204,113,0.15)' : 'transparent' }}>
                <Icon style={{ width: 14, height: 14, color: i === 0 ? '#2ECC71' : '#374151' }} />
              </div>
            ))}
          </div>
          {/* Content */}
          <div className="flex-1 p-4">
            <div className="grid grid-cols-3 gap-2 mb-3">
              {[
                { label: 'ESG Score', value: '72', delta: '+8', color: '#2ECC71' },
                { label: 'CO₂ (kg)', value: '1.2M', delta: '-12%', color: '#3B82F6' },
                { label: 'Compliance', value: '94%', delta: '+3%', color: '#8B5CF6' },
              ].map((s, i) => (
                <div key={i} className="rounded-lg p-2.5" style={{ backgroundColor: '#1A1A24' }}>
                  <p className="text-xs mb-1" style={{ color: '#4B5563', fontSize: 10 }}>{s.label}</p>
                  <div className="flex items-end gap-1">
                    <span className="font-black text-white" style={{ fontSize: 16 }}>{s.value}</span>
                    <span className="font-semibold mb-0.5" style={{ fontSize: 10, color: s.color }}>{s.delta}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg p-3 flex flex-col items-center" style={{ backgroundColor: '#1A1A24' }}>
                <p className="text-xs mb-2" style={{ color: '#4B5563', fontSize: 10 }}>Overall Rating</p>
                <ScoreRing score={72} size={90} />
              </div>
              <div className="rounded-lg p-3" style={{ backgroundColor: '#1A1A24' }}>
                <p className="text-xs mb-2" style={{ color: '#4B5563', fontSize: 10 }}>By Domain</p>
                <DomainBar label="Environmental" value={68} color="#2ECC71" delay={0} />
                <DomainBar label="Social" value={78} color="#3B82F6" delay={100} />
                <DomainBar label="Governance" value={71} color="#8B5CF6" delay={200} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const FREE_TOOLS = [
  { key:'esg-readiness',    name:'ESG Readiness Score',                 desc:'Assess ESG maturity across Environmental, Social & Governance with weighted scoring.',      icon: Target,      color:'#2ECC71', badge:'Assessment'  },
  { key:'ifrs-readiness',   name:'IFRS S1 & S2 Readiness',              desc:'Evaluate readiness for IFRS S1 General Sustainability and S2 Climate Disclosures.',         icon: FileText,    color:'#0FA3B1', badge:'Assessment'  },
  { key:'qnv2030',          name:'QNV2030 Alignment Score',             desc:'Measure alignment with Qatar National Vision 2030 across four development pillars.',         icon: TrendingUp,  color:'#3B82F6', badge:'Alignment'   },
  { key:'carbon-footprint', name:'Carbon Footprint Calculator',         desc:'Calculate Scope 1, 2 & 3 emissions using DEFRA 2024 factors for the Qatar market.',         icon: Leaf,        color:'#10B981', badge:'Calculator'  },
  { key:'eia',              name:'Environmental Impact Score',          desc:'Score the quality of your Environmental & Social Impact Assessment against best practice.',   icon: Shield,      color:'#F59E0B', badge:'Assessment'  },
]

const PRODUCTS = [
  { name:'Ecoreporting',   url:'https://ecoreporting.org', desc:'IFRS S1 & S2 reporting, QSE ESG compliance, and ESG scoring for listed companies.',                      icon: FileSearch, color:'#2ECC71' },
  { name:'EcoGap Analyzer',url:'#',                       desc:'AI-powered gap analysis for GRI & IFRS sustainability reports, XBRL parsing, document comparison.',       icon: BarChart2,  color:'#0FA3B1' },
  { name:'EcoStart-up',    url:'#',                       desc:'Business planning, QDB financials, pitch decks, strategic canvases, and project management for startups.', icon: Leaf,       color:'#3B82F6' },
]

const STATS = [
  { value:'10+',  label:'Free ESG Tools'       },
  { value:'25+',  label:'Strategic Canvases'   },
  { value:'8',    label:'Reporting Frameworks'  },
  { value:'100%', label:'Qatar & GCC Focused'  },
]

export default function HomePage() {
  const [scrolled, setScrolled] = useState(false)

  useSEO({
    title: 'Ecoveritas Advisory — Free ESG Tools & Sustainability Hub for Qatar & GCC',
    description: 'Free ESG readiness score, IFRS S1 & S2 assessment, QNV2030 alignment, carbon footprint calculator, and 25+ strategic canvases for Qatar businesses.',
    canonical: 'https://ecoveritasadvisory.com/'
  })

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <div style={{ backgroundColor: '#0A0A0F', color: '#FFFFFF', fontFamily: 'Inter, system-ui, sans-serif', minHeight: '100vh' }}>

      {/* ── Nav ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{ backgroundColor: scrolled ? 'rgba(10,10,15,0.96)' : 'transparent', backdropFilter: scrolled ? 'blur(12px)' : 'none', borderBottom: scrolled ? '1px solid #1E1E2E' : 'none' }}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#2ECC71' }}>
              <Leaf style={{ width: 16, height: 16, color: '#000' }} />
            </div>
            <span className="font-black text-lg tracking-tight">ECOVERITAS</span>
            <span className="text-xs px-2 py-0.5 rounded-full border font-semibold" style={{ borderColor: '#2ECC71', color: '#2ECC71' }}>Advisory</span>
          </div>
          <div className="hidden md:flex items-center gap-7">
            {[['#features','Features'],['#tools','Tools'],['#ecosystem','Ecosystem'],['#guides','Guides']].map(([href, label]) => (
              <a key={label} href={href} className="text-sm font-medium transition-colors" style={{ color: '#8892A4' }}
                onMouseEnter={e => e.target.style.color='#FFF'} onMouseLeave={e => e.target.style.color='#8892A4'}>{label}</a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="text-sm font-semibold px-4 py-2 rounded-lg transition-colors" style={{ color: '#8892A4' }}
              onMouseEnter={e => e.target.style.color='#FFF'} onMouseLeave={e => e.target.style.color='#8892A4'}>Sign In</Link>
            <Link to="/register" className="text-sm font-bold px-5 py-2.5 rounded-xl" style={{ backgroundColor: '#2ECC71', color: '#000' }}>
              Get Started Free
            </Link>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="min-h-screen flex items-center pt-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#2ECC71 1px,transparent 1px),linear-gradient(90deg,#2ECC71 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-8" style={{ backgroundColor: '#2ECC71' }} />
        <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center w-full">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-semibold mb-6"
              style={{ borderColor: '#2ECC71', color: '#2ECC71', backgroundColor: 'rgba(46,204,113,0.08)' }}>
              <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: '#2ECC71' }} />
              Qatar & GCC ESG Intelligence Platform
            </div>
            <h1 className="text-5xl lg:text-6xl font-black leading-[1.05] tracking-tight mb-6">
              ESG Clarity for{' '}
              <span style={{ color: '#2ECC71' }}>Qatar's</span>{' '}
              Most Ambitious Enterprises
            </h1>
            <p className="text-lg mb-8 leading-relaxed" style={{ color: '#8892A4' }}>
              Assess, report, and improve your ESG performance with tools built for the Qatar and GCC market.
              IFRS S1 & S2, QNV 2030, QSE ESG, and QDB SME frameworks — all in one platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mb-10">
              <Link to="/tools/esg-readiness" className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl font-bold"
                style={{ backgroundColor: '#2ECC71', color: '#000' }}>
                Take Free Assessment <ArrowRight style={{ width: 16, height: 16 }} />
              </Link>
              <Link to="/register" className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl font-bold border"
                style={{ borderColor: '#1E1E2E', color: '#8892A4', backgroundColor: '#111118' }}>
                Create Free Account
              </Link>
            </div>
            <div className="flex items-center gap-6">
              {['No credit card', 'Free core tools', 'Qatar-focused'].map((item, i) => (
                <div key={i} className="flex items-center gap-1.5 text-sm" style={{ color: '#8892A4' }}>
                  <CheckCircle style={{ width: 14, height: 14, color: '#2ECC71' }} /> {item}
                </div>
              ))}
            </div>
          </div>
          <HeroDashboard />
        </div>
      </section>

      {/* ── Stats ── */}
      <section style={{ borderTop: '1px solid #1E1E2E', borderBottom: '1px solid #1E1E2E', backgroundColor: '#0F0F17' }}>
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((s, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl font-black mb-1" style={{ color: '#2ECC71' }}>{s.value}</div>
              <div className="text-sm" style={{ color: '#8892A4' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Free Tools ── */}
      <section id="tools" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="inline-block text-xs font-bold tracking-widest uppercase mb-4 px-3 py-1 rounded-full" style={{ color: '#2ECC71', backgroundColor: 'rgba(46,204,113,0.08)' }}>
              Free Tools
            </div>
            <h2 className="text-4xl font-black tracking-tight mb-4">ESG Assessments Built for Qatar</h2>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: '#8892A4' }}>
              Complete any assessment for free. Create a free account to unlock full results, improvement tips, and professional PDF exports.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {FREE_TOOLS.map(tool => {
              const Icon = tool.icon
              return (
                <Link key={tool.key} to={`/tools/${tool.key}`}
                  className="group rounded-2xl p-6 border transition-all duration-200"
                  style={{ backgroundColor: '#0F0F17', borderColor: '#1E1E2E' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = tool.color; e.currentTarget.style.backgroundColor = '#111118' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = '#1E1E2E'; e.currentTarget.style.backgroundColor = '#0F0F17' }}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${tool.color}15` }}>
                      <Icon style={{ width: 20, height: 20, color: tool.color }} />
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full border" style={{ borderColor: `${tool.color}30`, color: tool.color, backgroundColor: `${tool.color}10` }}>
                      {tool.badge}
                    </span>
                  </div>
                  <h3 className="font-bold text-base mb-2 text-white">{tool.name}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#8892A4' }}>{tool.desc}</p>
                  <div className="flex items-center gap-1.5 mt-4 text-sm font-semibold" style={{ color: tool.color }}>
                    Start free <ArrowRight style={{ width: 14, height: 14 }} />
                  </div>
                </Link>
              )
            })}
            {/* More tools card */}
            <Link to="/tools" className="group rounded-2xl p-6 border flex flex-col items-center justify-center text-center transition-all"
              style={{ backgroundColor: '#111118', borderColor: '#1E1E2E' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#2ECC71' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#1E1E2E' }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: 'rgba(46,204,113,0.1)' }}>
                <Layers style={{ width: 22, height: 22, color: '#2ECC71' }} />
              </div>
              <span className="text-3xl font-black mb-1" style={{ color: '#2ECC71' }}>30+</span>
              <span className="font-bold text-white mb-2">More Tools Available</span>
              <span className="text-sm mb-4" style={{ color: '#8892A4' }}>Strategic canvases, governance tools, QSE alignment & more</span>
              <span className="text-sm font-semibold" style={{ color: '#2ECC71' }}>View all tools →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="py-24" style={{ borderTop: '1px solid #1E1E2E', backgroundColor: '#0F0F17' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <div className="inline-block text-xs font-bold tracking-widest uppercase mb-4 px-3 py-1 rounded-full" style={{ color: '#2ECC71', backgroundColor: 'rgba(46,204,113,0.08)' }}>
                Built for Qatar
              </div>
              <h2 className="text-4xl font-black tracking-tight mb-6">Purpose-Built for Qatar & the GCC</h2>
              <p className="text-lg mb-8 leading-relaxed" style={{ color: '#8892A4' }}>
                Ecoveritas covers the full spectrum of ESG frameworks relevant to businesses operating in Qatar — from QSE listing requirements to QDB financing applications.
              </p>
              <ul className="space-y-4">
                {[
                  'Scoring tools aligned to QSE, QDB, and QFCRA requirements',
                  'IFRS S1 & S2 readiness assessments with clause-level references',
                  'QNV2030 alignment scoring across all four development pillars',
                  'Carbon Footprint Calculator using Qatar grid emission factors',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm" style={{ color: '#CBD5E1' }}>
                    <CheckCircle style={{ width: 18, height: 18, color: '#2ECC71', flexShrink: 0, marginTop: 1 }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { v:'IFRS S1 & S2', d:'Sustainability Disclosures' },
                { v:'QNV 2030',     d:'National Vision Alignment'  },
                { v:'QSE ESG',      d:'Stock Exchange Guidelines'  },
                { v:'QDB SME',      d:'Development Bank ESG'       },
                { v:'GRI',          d:'Global Reporting Initiative' },
                { v:'SBTi',         d:'Science-Based Targets'      },
              ].map((fw, i) => (
                <div key={i} className="rounded-xl p-4 border" style={{ backgroundColor: '#111118', borderColor: '#1E1E2E' }}>
                  <div className="w-2 h-2 rounded-full mb-2" style={{ backgroundColor: '#2ECC71' }} />
                  <div className="font-black text-sm text-white">{fw.v}</div>
                  <div className="text-xs mt-0.5" style={{ color: '#8892A4' }}>{fw.d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Eco Ecosystem ── */}
      <section id="ecosystem" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="inline-block text-xs font-bold tracking-widest uppercase mb-4 px-3 py-1 rounded-full" style={{ color: '#2ECC71', backgroundColor: 'rgba(46,204,113,0.08)' }}>
              The Eco Ecosystem
            </div>
            <h2 className="text-4xl font-black tracking-tight mb-4">Three Platforms, One Connected Hub</h2>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: '#8892A4' }}>
              Ecoveritas Advisory is one part of a broader ecosystem of ESG and sustainability intelligence platforms.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PRODUCTS.map((p, i) => {
              const Icon = p.icon
              return (
                <a key={i} href={p.url} target="_blank" rel="noreferrer"
                  className="group rounded-2xl p-6 border transition-all duration-200"
                  style={{ backgroundColor: '#0F0F17', borderColor: '#1E1E2E' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = p.color; e.currentTarget.style.backgroundColor = '#111118' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = '#1E1E2E'; e.currentTarget.style.backgroundColor = '#0F0F17' }}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${p.color}15` }}>
                      <Icon style={{ width: 20, height: 20, color: p.color }} />
                    </div>
                    <ExternalLink style={{ width: 16, height: 16, color: '#374151' }} className="group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-bold text-base mb-2 text-white">{p.name}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#8892A4' }}>{p.desc}</p>
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24" style={{ borderTop: '1px solid #1E1E2E' }}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="rounded-2xl p-12 border" style={{ backgroundColor: '#0F0F17', borderColor: '#2ECC71', boxShadow: '0 0 60px rgba(46,204,113,0.07)' }}>
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: 'rgba(46,204,113,0.1)' }}>
              <Award style={{ width: 28, height: 28, color: '#2ECC71' }} />
            </div>
            <h2 className="text-4xl font-black tracking-tight mb-4">Ready to Lead on ESG?</h2>
            <p className="text-lg mb-8 max-w-xl mx-auto" style={{ color: '#8892A4' }}>
              Join organisations across Qatar using Ecoveritas to assess, improve, and report their ESG performance.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/register" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold"
                style={{ backgroundColor: '#2ECC71', color: '#000' }}>
                Create Free Account <ArrowRight style={{ width: 16, height: 16 }} />
              </Link>
              <Link to="/tools/esg-readiness" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold border"
                style={{ borderColor: '#1E1E2E', color: '#8892A4' }}>
                Take Free Assessment
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer style={{ borderTop: '1px solid #1E1E2E', backgroundColor: '#0A0A0F' }}>
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#2ECC71' }}>
              <Leaf style={{ width: 14, height: 14, color: '#000' }} />
            </div>
            <span className="font-black tracking-tight">ECOVERITAS</span>
            <span className="text-xs" style={{ color: '#8892A4' }}>Advisory</span>
          </div>
          <p className="text-sm" style={{ color: '#8892A4' }}>© 2026 Ecoveritas Advisory · Eco Ecosystem · Built for Qatar & GCC</p>
          <div className="flex items-center gap-5">
            {['Privacy', 'Terms', 'Contact'].map(item => (
              <a key={item} href="#" className="text-sm transition-colors" style={{ color: '#8892A4' }}
                onMouseEnter={e => e.target.style.color='#FFF'} onMouseLeave={e => e.target.style.color='#8892A4'}>{item}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}