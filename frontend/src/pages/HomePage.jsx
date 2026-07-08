import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, BarChart2, Shield, FileText, Target, TrendingUp,
  CheckCircle, ChevronRight, Globe, Zap, Award, Users, Star,
  Play, Leaf
} from 'lucide-react'

// Animated circular ESG score ring — the signature element
function ScoreRing({ score = 72, size = 180, label = 'ESG Score' }) {
  const [current, setCurrent] = useState(0)
  const radius = (size - 20) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (current / 100) * circumference

  useEffect(() => {
    let start = null
    const duration = 1800
    const step = (timestamp) => {
      if (!start) start = timestamp
      const progress = Math.min((timestamp - start) / duration, 1)
      const ease = 1 - Math.pow(1 - progress, 3)
      setCurrent(Math.round(ease * score))
      if (progress < 1) requestAnimationFrame(step)
    }
    const timer = setTimeout(() => requestAnimationFrame(step), 400)
    return () => clearTimeout(timer)
  }, [score])

  const color = current >= 70 ? '#2ECC71' : current >= 40 ? '#F59E0B' : '#EF4444'

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke="#1A1A2E" strokeWidth="8" />
        <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke={color}
          strokeWidth="8" strokeLinecap="round"
          strokeDasharray={circumference} strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.1s ease, stroke 0.3s ease' }} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-black" style={{ color }}>{current}</span>
        <span className="text-xs text-gray-400 font-medium mt-0.5">{label}</span>
      </div>
    </div>
  )
}

function DomainBar({ label, value, color, delay = 0 }) {
  const [width, setWidth] = useState(0)
  useEffect(() => {
    const t = setTimeout(() => setWidth(value), delay + 600)
    return () => clearTimeout(t)
  }, [value, delay])
  return (
    <div className="mb-3">
      <div className="flex justify-between text-xs mb-1">
        <span className="text-gray-400">{label}</span>
        <span className="font-bold" style={{ color }}>{value}%</span>
      </div>
      <div className="h-1.5 rounded-full" style={{ backgroundColor: '#1A1A2E' }}>
        <div className="h-1.5 rounded-full transition-all duration-1000" style={{ width: `${width}%`, backgroundColor: color }} />
      </div>
    </div>
  )
}

// Hero dashboard mockup
function HeroDashboard() {
  return (
    <div className="relative">
      {/* Glow */}
      <div className="absolute inset-0 rounded-2xl blur-3xl opacity-20" style={{ background: 'radial-gradient(circle at 50% 50%, #2ECC71, transparent 70%)' }} />

      <div className="relative rounded-2xl border overflow-hidden" style={{ backgroundColor: '#0F0F17', borderColor: '#1E1E2E' }}>
        {/* Top bar */}
        <div className="flex items-center gap-2 px-4 py-3 border-b" style={{ backgroundColor: '#0A0A12', borderColor: '#1E1E2E' }}>
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
          <span className="text-xs text-gray-500 ml-2">Ecoveritas Advisory — ESG Dashboard</span>
        </div>

        <div className="flex">
          {/* Mini sidebar */}
          <div className="w-14 flex flex-col items-center py-4 gap-4 border-r" style={{ backgroundColor: '#0A0A12', borderColor: '#1E1E2E' }}>
            {[BarChart2, FileText, Target, Shield, TrendingUp].map((Icon, i) => (
              <div key={i} className={`w-8 h-8 rounded-lg flex items-center justify-center ${i === 0 ? 'bg-emerald-500/20' : ''}`}>
                <Icon className={`w-4 h-4 ${i === 0 ? 'text-emerald-400' : 'text-gray-600'}`} />
              </div>
            ))}
          </div>

          {/* Content */}
          <div className="flex-1 p-5">
            <div className="grid grid-cols-3 gap-3 mb-4">
              {[
                { label: 'ESG Score', value: '72', delta: '+8', color: '#2ECC71' },
                { label: 'CO₂ Tracked', value: '1.2M', delta: '-12%', color: '#3B82F6' },
                { label: 'Compliance', value: '94%', delta: '+3%', color: '#8B5CF6' },
              ].map((stat, i) => (
                <div key={i} className="rounded-xl p-3" style={{ backgroundColor: '#1A1A24' }}>
                  <p className="text-xs text-gray-500 mb-1">{stat.label}</p>
                  <div className="flex items-end gap-1.5">
                    <span className="text-xl font-black text-white">{stat.value}</span>
                    <span className="text-xs font-semibold mb-0.5" style={{ color: stat.color }}>{stat.delta}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl p-4 flex flex-col items-center" style={{ backgroundColor: '#1A1A24' }}>
                <p className="text-xs text-gray-500 mb-3">Overall Rating</p>
                <ScoreRing score={72} size={100} label="Score" />
              </div>
              <div className="rounded-xl p-4" style={{ backgroundColor: '#1A1A24' }}>
                <p className="text-xs text-gray-500 mb-3">By Domain</p>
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

const FEATURES = [
  { icon: BarChart2,  title: 'ESG Readiness Score',         desc: 'Assess your ESG maturity across Environmental, Social, and Governance dimensions with weighted scoring and domain breakdown.' },
  { icon: Leaf,       title: 'Carbon Footprint Calculator', desc: 'Calculate Scope 1, 2, and 3 greenhouse gas emissions using DEFRA 2024 emission factors with full breakdown by source.' },
  { icon: FileText,   title: 'IFRS S1 & S2 Readiness',      desc: 'Evaluate your readiness for IFRS Sustainability Disclosure Standards with domain-level maturity assessment.' },
  { icon: Target,     title: 'QNV2030 Alignment',            desc: "Measure your organisation's alignment with Qatar National Vision 2030 across four development pillars." },
  { icon: Shield,     title: 'Environmental Impact Score',   desc: 'Score your EIA readiness across eight domains from executive summary to stakeholder consultation.' },
  { icon: TrendingUp, title: 'Strategic Canvases',           desc: '25+ fillable strategic planning canvases including Business Model Canvas, SWOT, PESTEL, and ESG-specific frameworks.' },
]

const FRAMEWORKS = ['GRI', 'IFRS S1', 'IFRS S2', 'QNV 2030', 'QSE ESG', 'QDB SME', 'SBTi', 'TCFD']

const STATS = [
  { value: '25+', label: 'ESG Tools & Canvases' },
  { value: '8',   label: 'Reporting Frameworks' },
  { value: '100%', label: 'Qatar & GCC Focused' },
  { value: 'Free', label: 'Core Assessment Tools' },
]

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <div style={{ backgroundColor: '#0A0A0F', color: '#FFFFFF', fontFamily: 'Inter, system-ui, sans-serif' }}>

      {/* Nav */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'border-b' : ''}`}
        style={{ backgroundColor: scrolled ? 'rgba(10,10,15,0.95)' : 'transparent', backdropFilter: scrolled ? 'blur(12px)' : 'none', borderColor: '#1E1E2E' }}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#2ECC71' }}>
              <Leaf className="w-4 h-4 text-black" />
            </div>
            <span className="font-black text-lg tracking-tight">ECOVERITAS</span>
            <span className="text-xs px-2 py-0.5 rounded-full border font-medium" style={{ borderColor: '#2ECC71', color: '#2ECC71' }}>Advisory</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {['Features', 'Frameworks', 'Tools', 'Guides'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium transition-colors" style={{ color: '#8892A4' }}
                onMouseEnter={e => e.target.style.color = '#FFFFFF'} onMouseLeave={e => e.target.style.color = '#8892A4'}>
                {item}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="text-sm font-semibold px-4 py-2 rounded-lg transition-colors" style={{ color: '#8892A4' }}
              onMouseEnter={e => e.target.style.color = '#FFFFFF'} onMouseLeave={e => e.target.style.color = '#8892A4'}>
              Sign In
            </Link>
            <Link to="/register" className="text-sm font-bold px-5 py-2.5 rounded-xl transition-all" style={{ backgroundColor: '#2ECC71', color: '#000000' }}>
              Get Started Free
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="min-h-screen flex items-center pt-16 relative overflow-hidden">
        {/* Background grid */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#2ECC71 1px, transparent 1px), linear-gradient(90deg, #2ECC71 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        {/* Radial glow */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-10" style={{ backgroundColor: '#2ECC71' }} />

        <div className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-semibold mb-6"
              style={{ borderColor: '#2ECC71', color: '#2ECC71', backgroundColor: 'rgba(46,204,113,0.08)' }}>
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Qatar & GCC ESG Intelligence Platform
            </div>

            <h1 className="text-5xl lg:text-6xl font-black leading-[1.05] tracking-tight mb-6">
              ESG Clarity for{' '}
              <span style={{ color: '#2ECC71' }}>Qatar's</span>{' '}
              Most Ambitious Enterprises
            </h1>

            <p className="text-lg mb-8 leading-relaxed" style={{ color: '#8892A4' }}>
              Assess, report, and improve your ESG performance with tools built specifically for the Qatar and GCC market.
              IFRS S1 & S2, QNV 2030, QSE ESG, and QDB SME frameworks — all in one platform.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-10">
              <Link to="/register" className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl font-bold text-base transition-all"
                style={{ backgroundColor: '#2ECC71', color: '#000000' }}>
                Start Free Assessment <ArrowRight className="w-4 h-4" />
              </Link>
              <a href="#features" className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl font-bold text-base border transition-all"
                style={{ borderColor: '#1E1E2E', color: '#8892A4', backgroundColor: '#111118' }}>
                <Play className="w-4 h-4" /> See How It Works
              </a>
            </div>

            <div className="flex items-center gap-6">
              {['No credit card', 'Free core tools', 'Qatar-focused'].map((item, i) => (
                <div key={i} className="flex items-center gap-1.5 text-sm" style={{ color: '#8892A4' }}>
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <HeroDashboard />
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-y" style={{ borderColor: '#1E1E2E', backgroundColor: '#0F0F17' }}>
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl font-black mb-1" style={{ color: '#2ECC71' }}>{stat.value}</div>
              <div className="text-sm" style={{ color: '#8892A4' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-block text-xs font-bold tracking-widest uppercase mb-4 px-3 py-1 rounded-full" style={{ color: '#2ECC71', backgroundColor: 'rgba(46,204,113,0.08)' }}>
              Platform Features
            </div>
            <h2 className="text-4xl font-black tracking-tight mb-4">Everything You Need for<br />ESG Excellence in Qatar</h2>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: '#8892A4' }}>
              From regulatory compliance to strategic planning — purpose-built for the Qatar and GCC regulatory environment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURES.map((f, i) => {
              const Icon = f.icon
              return (
                <div key={i} className="group rounded-2xl p-6 border transition-all duration-300 cursor-pointer"
                  style={{ backgroundColor: '#0F0F17', borderColor: '#1E1E2E' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = '#2ECC71'; e.currentTarget.style.backgroundColor = '#111118' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = '#1E1E2E'; e.currentTarget.style.backgroundColor = '#0F0F17' }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: 'rgba(46,204,113,0.1)' }}>
                    <Icon className="w-5 h-5" style={{ color: '#2ECC71' }} />
                  </div>
                  <h3 className="font-bold text-base mb-2">{f.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#8892A4' }}>{f.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Frameworks */}
      <section id="frameworks" className="py-24 border-y" style={{ borderColor: '#1E1E2E', backgroundColor: '#0F0F17' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block text-xs font-bold tracking-widest uppercase mb-4 px-3 py-1 rounded-full" style={{ color: '#2ECC71', backgroundColor: 'rgba(46,204,113,0.08)' }}>
                Regulatory Frameworks
              </div>
              <h2 className="text-4xl font-black tracking-tight mb-6">Every Qatar & GCC Framework, One Platform</h2>
              <p className="text-lg mb-8 leading-relaxed" style={{ color: '#8892A4' }}>
                From QSE listing requirements to QDB financing applications — Ecoveritas covers the full spectrum of
                ESG frameworks relevant to businesses operating in Qatar and the Gulf.
              </p>
              <Link to="/register" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all" style={{ backgroundColor: '#2ECC71', color: '#000000' }}>
                Start Your Assessment <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {FRAMEWORKS.map((fw, i) => (
                <div key={i} className="flex items-center gap-3 rounded-xl p-4 border" style={{ backgroundColor: '#111118', borderColor: '#1E1E2E' }}>
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: '#2ECC71' }} />
                  <span className="font-bold text-sm">{fw}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-block text-xs font-bold tracking-widest uppercase mb-4 px-3 py-1 rounded-full" style={{ color: '#2ECC71', backgroundColor: 'rgba(46,204,113,0.08)' }}>
              How It Works
            </div>
            <h2 className="text-4xl font-black tracking-tight mb-4">From Assessment to Action in Minutes</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Take a Free Assessment', desc: 'Complete any of our ESG scoring tools — no account needed. Get your score, domain breakdown, and improvement tips instantly.' },
              { step: '02', title: 'Review Your Results', desc: 'See your maturity level, domain breakdown charts, and personalised recommendations. Compare against Qatar and GCC benchmarks.' },
              { step: '03', title: 'Export & Report', desc: 'Download professional PDF reports and Excel exports. Share results with your board, investors, or QDB relationship manager.' },
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="text-6xl font-black mb-4 leading-none" style={{ color: 'rgba(46,204,113,0.15)' }}>{item.step}</div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="leading-relaxed" style={{ color: '#8892A4' }}>{item.desc}</p>
                {i < 2 && <div className="hidden md:block absolute top-8 -right-4 w-8 h-px" style={{ backgroundColor: '#1E1E2E' }} />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="rounded-2xl p-12 border" style={{ backgroundColor: '#0F0F17', borderColor: '#2ECC71', boxShadow: '0 0 60px rgba(46,204,113,0.08)' }}>
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: 'rgba(46,204,113,0.1)' }}>
              <Award className="w-7 h-7" style={{ color: '#2ECC71' }} />
            </div>
            <h2 className="text-4xl font-black tracking-tight mb-4">Ready to Lead on ESG?</h2>
            <p className="text-lg mb-8 max-w-xl mx-auto" style={{ color: '#8892A4' }}>
              Join organisations across Qatar using Ecoveritas to assess, improve, and report on their ESG performance.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/register" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-base"
                style={{ backgroundColor: '#2ECC71', color: '#000000' }}>
                Start Free <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/login" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-base border"
                style={{ borderColor: '#1E1E2E', color: '#8892A4' }}>
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12" style={{ borderColor: '#1E1E2E', backgroundColor: '#0A0A0F' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#2ECC71' }}>
                <Leaf className="w-3.5 h-3.5 text-black" />
              </div>
              <span className="font-black tracking-tight">ECOVERITAS</span>
              <span className="text-xs" style={{ color: '#8892A4' }}>Advisory</span>
            </div>
            <p className="text-sm" style={{ color: '#8892A4' }}>
              © 2026 Ecoveritas Advisory · Eco Ecosystem · Built for Qatar & GCC
            </p>
            <div className="flex items-center gap-6">
              {['Privacy', 'Terms', 'Contact'].map(item => (
                <a key={item} href="#" className="text-sm transition-colors" style={{ color: '#8892A4' }}>{item}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}