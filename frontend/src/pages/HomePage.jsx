import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useSEO } from '../hooks/useSEO'
import { useIsMobile } from '../hooks/useIsMobile'
import LanguageToggle from '../components/ui/LanguageToggle'
import { useTranslation } from 'react-i18next'
import {
  ArrowRight, CheckCircle, FileText, Leaf, BarChart2,
  Target, TrendingUp, Shield, ExternalLink, Award, Layers,
  Globe, ChevronRight, Map, Wind, Building2, Search,
  Rocket, BookOpen, DollarSign, Users, GraduationCap, Menu, X
} from 'lucide-react'

// Animated ESG score ring
function ScoreRing({ score = 72, size = 120 }) {
  const [current, setCurrent] = useState(0)
  const radius = (size - 14) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (current / 100) * circumference
  const color = current >= 70 ? '#2ECC71' : current >= 40 ? '#F59E0B' : '#EF4444'

  useEffect(() => {
    let start = null
    const step = (ts) => {
      if (!start) start = ts
      const p = Math.min((ts - start) / 1800, 1)
      const ease = 1 - Math.pow(1 - p, 3)
      setCurrent(Math.round(ease * score))
      if (p < 1) requestAnimationFrame(step)
    }
    const t = setTimeout(() => requestAnimationFrame(step), 400)
    return () => clearTimeout(t)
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
        <span className="text-2xl font-black" style={{ color }}>{current}</span>
        <span className="text-xs" style={{ color: '#8892A4' }}>Score</span>
      </div>
    </div>
  )
}

const PLATFORMS = [
  {
    name: 'Ecoreporting',
    url: 'https://ecoreporting.org',
    color: '#2ECC71',
    desc: 'Full ESG reporting platform — IFRS S1 & S2, GRI, CSRD, QSE compliance, and verified carbon accounting for listed companies and large enterprises.',
    features: ['IFRS S1 & S2 Reports', 'GRI & CSRD Compliance', 'QSE ESG Disclosure', 'Third-party Attestation'],
    cta: 'Visit Ecoreporting',
    icon: FileText,
  },
  {
    name: 'EcoGap Analyzer',
    url: 'https://eco-gap-analyzer-eo0e.onrender.com/',
    color: '#0FA3B1',
    desc: 'AI-powered gap analysis for sustainability compliance — analyses reports under GRI and IFRS S1/S2 taxonomies, XBRL reporting, document comparison, QNV 2030 alignment, EIA scoring, ESMS assessments, and corporate governance indexing for Qatar organisations.',
    features: ['GRI & IFRS S1/S2 Analysis', 'XBRL Reporting', 'Document Comparison', 'QNV 2030 & QSE ESG Assessment'],
    cta: 'Visit EcoGap',
    icon: BarChart2,
  },
  {
    name: 'EcoStart-up',
    url: 'https://ecostart-up.vercel.app',
    color: '#3B82F6',
    desc: 'End-to-end startup planning platform — business plans, QDB financial applications, pitch decks, strategic canvases, and project management for Qatar startups.',
    features: ['Business Plan Builder', 'Project Management', 'Pitch Deck Builder', '25+ Strategy Canvases'],
    cta: 'Visit EcoStart-up',
    icon: Layers,
  },
]

const FREE_TOOLS = [
  { path:'/tools/esg-readiness',        name:'ESG Readiness Score',            time:'8 min',  color:'#2ECC71' },
  { path:'/tools/ifrs-readiness',       name:'IFRS S1 & S2 Readiness',         time:'10 min', color:'#2ECC71' },
  { path:'/tools/carbon-footprint',     name:'Carbon Footprint Calculator',     time:'5 min',  color:'#2ECC71' },
  { path:'/tools/qnv2030',              name:'QNV 2030 Alignment Score',        time:'6 min',  color:'#0FA3B1' },
  { path:'/tools/eia',                  name:'Environmental Impact Assessment Score', time:'25 min', color:'#0FA3B1' },
  { path:'/tools/corporate-governance', name:'Corporate Governance Index',      time:'10 min', color:'#0FA3B1' },
  { path:'/tools/qse-esg',              name:'QSE ESG Alignment & Readiness',   time:'10 min', color:'#0FA3B1' },
  { path:'/tools/esms',                 name:'ESMS Self Assessment',            time:'12 min', color:'#0FA3B1' },
]

export default function HomePage() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const isMobile = useIsMobile()
  const { t } = useTranslation()

  useSEO({
    title: 'Ecoveritas Advisory — Qatar ESG Hub | Ecoreporting, EcoGap & EcoStart-up',
    description: 'Ecoveritas Advisory is Qatar\'s ESG intelligence hub — connecting Ecoreporting, EcoGap Analyzer, and EcoStart-up with free assessment tools for Qatar businesses.',
    canonical: 'https://ecoveritas-advisory.vercel.app/'
  })

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <div style={{ backgroundColor: '#0A0A0F', color: '#FFFFFF', fontFamily: 'Inter, system-ui, sans-serif', minHeight: '100vh' }}>

      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{ backgroundColor: scrolled ? 'rgba(10,10,15,0.96)' : 'transparent', backdropFilter: scrolled ? 'blur(12px)' : 'none', borderBottom: scrolled ? '1px solid #1E1E2E' : 'none' }}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-105" style={{ backgroundColor: '#2ECC71' }}>
              <Leaf style={{ width: 16, height: 16, color: '#000' }} />
            </div>
            <span className="font-black text-lg tracking-tight group-hover:text-emerald-400 transition-colors">ECOVERITAS</span>
            <span className="text-xs px-2 py-0.5 rounded-full border font-semibold" style={{ borderColor: '#2ECC71', color: '#2ECC71' }}>Advisory</span>
          </Link>
          <div className="hidden md:flex items-center gap-6">
            {[['#ecosystem', t('nav.ecosystem')],['#tools', t('nav.tools')],['#services', t('nav.services')],['#about', t('nav.about')]].map(([href, label]) => (
              <a key={label} href={href} className="text-sm font-medium transition-colors" style={{ color: '#8892A4' }}
                onMouseEnter={e => e.target.style.color='#FFF'} onMouseLeave={e => e.target.style.color='#8892A4'}>{label}</a>
            ))}
            <Link to="/guides" className="text-sm font-medium transition-colors" style={{ color: '#8892A4' }}
              onMouseEnter={e => e.currentTarget.style.color='#FFF'} onMouseLeave={e => e.currentTarget.style.color='#8892A4'}>{t('nav.guides')}</Link>
            <Link to="/resources" className="text-sm font-medium transition-colors" style={{ color: '#8892A4' }}
              onMouseEnter={e => e.currentTarget.style.color='#FFF'} onMouseLeave={e => e.currentTarget.style.color='#8892A4'}>{t('nav.resources')}</Link>
          </div>
          <div className="flex items-center gap-3">
            <LanguageToggle />
            <Link to="/contact"
              className="hidden md:flex text-sm font-semibold px-4 py-2 rounded-xl border transition-colors"
              style={{ borderColor: '#1E1E2E', color: '#8892A4' }}>
              {t('nav.contact_us')}
            </Link>
            <Link to="/tools"
              className="text-sm font-bold px-5 py-2.5 rounded-xl"
              style={{ backgroundColor: '#2ECC71', color: '#000' }}>
              {t('nav.free_tools')}
            </Link>
            <button onClick={() => setMobileMenuOpen(v => !v)} className="md:hidden p-2 rounded-lg" style={{ color: '#8892A4' }}>
              {mobileMenuOpen ? <X style={{ width: 20, height: 20 }} /> : <Menu style={{ width: 20, height: 20 }} />}
            </button>
          </div>
        </div>
        {/* Mobile nav dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t px-6 py-4 flex flex-col gap-3" style={{ backgroundColor: 'rgba(10,10,15,0.98)', borderColor: '#1E1E2E' }}>
            {[['#ecosystem','Ecosystem'],['#tools','Tools'],['#services','Services'],['#about','About']].map(([href, label]) => (
              <a key={label} href={href} onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium" style={{ color: '#8892A4' }}>{label}</a>
            ))}
            <Link to="/guides" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium" style={{ color: '#8892A4' }}>Guides</Link>
            <Link to="/resources" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium" style={{ color: '#8892A4' }}>Resources</Link>
            <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium" style={{ color: '#8892A4' }}>Contact Us</Link>
          </div>
        )}
      </nav>

      {/* ── HERO — Hub positioning, ecosystem front and centre ── */}
      <section className="min-h-screen flex items-center pt-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#2ECC71 1px,transparent 1px),linear-gradient(90deg,#2ECC71 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="absolute top-1/4 right-1/3 w-96 h-96 rounded-full blur-3xl opacity-6 pointer-events-none" style={{ backgroundColor: '#2ECC71' }} />

        <div className="max-w-7xl mx-auto px-6 py-16 w-full">
          {/* Hub badge */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-semibold"
              style={{ borderColor: '#2ECC71', color: '#2ECC71', backgroundColor: 'rgba(46,204,113,0.08)' }}>
              <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: '#2ECC71' }} />
              {t('home.hub_badge')}
            </div>
          </div>

          {/* Headline */}
          <div className="text-center max-w-4xl mx-auto mb-6">
            <h1 className="font-black leading-[1.05] tracking-tight mb-4" style={{ fontSize: isMobile ? 32 : 52 }}>
              {t('home.hero.title_line1')}<br />
              <span style={{ color: '#2ECC71' }}>{t('home.hero.title_line2')}</span><br />
              {t('home.hero.title_line3')}
            </h1>
            <p className="text-lg leading-relaxed max-w-2xl mx-auto" style={{ color: '#8892A4' }}>
              {t('home.hero.subtitle')}
            </p>
          </div>

          {/* Ecosystem cards — above the fold */}
          <div id="ecosystem" className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-10">
            {PLATFORMS.map((p, i) => {
              const Icon = p.icon
              return (
                <a key={i} href={p.url} target="_blank" rel="noreferrer"
                  className="rounded-2xl border p-6 transition-all duration-200 flex flex-col"
                  style={{ backgroundColor: '#0F0F17', borderColor: '#1E1E2E', textDecoration: 'none', cursor: 'pointer' }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = p.color
                    e.currentTarget.style.backgroundColor = '#111118'
                    const icon = e.currentTarget.querySelector('[data-ext-icon]')
                    if (icon) icon.style.color = '#FFF'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = '#1E1E2E'
                    e.currentTarget.style.backgroundColor = '#0F0F17'
                    const icon = e.currentTarget.querySelector('[data-ext-icon]')
                    if (icon) icon.style.color = '#4B5563'
                  }}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: p.color + '20' }}>
                      <Icon style={{ width: 20, height: 20, color: p.color }} />
                    </div>
                    <ExternalLink data-ext-icon="1" style={{ width: 14, height: 14, color: '#4B5563', transition: 'color 0.15s' }} />
                  </div>
                  <h3 className="font-black text-white mb-2">{p.name}</h3>
                  <p className="text-sm leading-relaxed mb-4 flex-1" style={{ color: '#8892A4' }}>{p.desc}</p>
                  <ul className="space-y-1.5 mb-4">
                    {p.features.map((f, fi) => (
                      <li key={fi} className="flex items-center gap-2 text-xs" style={{ color: '#8892A4' }}>
                        <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: p.color }} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center gap-1.5 text-sm font-bold" style={{ color: p.color }}>
                    {p.cta} <ChevronRight style={{ width: 14, height: 14 }} />
                  </div>
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── FREE TOOLS ── */}
      <section id="tools" className="py-20" style={{ borderTop: '1px solid #1E1E2E' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="inline-block text-xs font-bold tracking-widest uppercase mb-2 px-3 py-1 rounded-full" style={{ color: '#2ECC71', backgroundColor: 'rgba(46,204,113,0.08)' }}>
                Free Assessment Tools
              </div>
              <h2 className="text-3xl font-black">8 Free ESG Assessments</h2>
              <p className="text-sm mt-1" style={{ color: '#8892A4' }}>Complete any tool for an instant score. No account required.</p>
            </div>
            <Link to="/tools" className="hidden sm:flex items-center gap-2 text-sm font-bold px-4 py-2 rounded-xl border"
              style={{ borderColor: '#1E1E2E', color: '#8892A4' }}>
              View all tools <ArrowRight style={{ width: 14, height: 14 }} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {FREE_TOOLS.map((tool, i) => (
              <Link key={i} to={tool.path}
                className="group rounded-xl border p-4 transition-all duration-200"
                style={{ backgroundColor: '#0F0F17', borderColor: '#1E1E2E' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = tool.color; e.currentTarget.style.backgroundColor = '#111118' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#1E1E2E'; e.currentTarget.style.backgroundColor = '#0F0F17' }}>
                <p className="text-sm font-bold text-white mb-1 leading-snug">{tool.name}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs" style={{ color: '#4B5563' }}>~{tool.time}</span>
                  <ArrowRight style={{ width: 13, height: 13, color: tool.color }} />
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-6">
            <Link to="/tools" className="text-sm font-bold" style={{ color: '#2ECC71' }}>
              View all 8 tools + Strategic Canvases →
            </Link>
          </div>
        </div>
      </section>


      {/* ── SERVICES ── */}
      <section id="services" className="py-20" style={{ borderTop: '1px solid #1E1E2E', backgroundColor: '#0F0F17' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="inline-block text-xs font-bold tracking-widest uppercase mb-4 px-3 py-1 rounded-full" style={{ color: '#2ECC71', backgroundColor: 'rgba(46,204,113,0.08)' }}>
              Our Services
            </div>
            <h2 className="text-3xl font-black mb-4">ESG Advisory for Qatar & the GCC</h2>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: '#8892A4' }}>
              We are a specialist ESG consulting firm helping Qatar and GCC organisations navigate sustainability reporting, regulatory compliance, and strategic planning. Here is what we do:
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { Icon: Map,          title: 'ESG Strategy & Roadmap Development',              desc: 'We work with your leadership team to design a practical, credible ESG strategy aligned to your business model, Qatar regulatory environment, and stakeholder expectations.' },
              { Icon: FileText,     title: 'IFRS S1 & S2 Sustainability Reporting',           desc: 'Full preparation and review of IFRS S1 General Sustainability Disclosures and IFRS S2 Climate Disclosures — including gap analysis, data collection, and report drafting.' },
              { Icon: Leaf,         title: 'Carbon Footprint & Net Zero Planning',            desc: 'Scope 1, 2, and 3 emissions calculation, carbon reduction target setting, science-based targets alignment, and net zero transition planning for Qatar-based organisations.' },
              { Icon: Building2,    title: 'QSE ESG Compliance Advisory',                    desc: 'We help Qatar Stock Exchange-listed companies meet QSE ESG Disclosure Guidelines — including materiality assessments, data frameworks, and board governance structures.' },
              { Icon: Search,       title: 'Sustainability Report Review & Assurance',        desc: 'Independent review of your sustainability reports against GRI, IFRS, and QSE standards. We prepare your data and disclosures for third-party assurance and external verification.' },
              { Icon: Rocket,       title: 'ESG Platform Implementation',                    desc: 'End-to-end implementation support for Ecoreporting, EcoGap Analyzer, and EcoStart-up — including staff training, data migration, workflow setup, and ongoing technical support.' },
              { Icon: DollarSign,   title: 'QDB ESG Financing Support',                      desc: 'We support SMEs and startups in meeting Qatar Development Bank ESG and sustainability requirements for loan applications, grant programmes, and accelerator eligibility.' },
              { Icon: Users,        title: 'Stakeholder Engagement & Materiality Assessments', desc: 'Structured stakeholder consultation processes, materiality matrix development, and double materiality assessments aligned to IFRS and GRI requirements.' },
              { Icon: GraduationCap,title: 'ESG Training & Capacity Building',               desc: 'Board-level ESG literacy workshops, staff sustainability training programmes, and customised capacity building for ESG teams in Qatar and GCC organisations.' },
            ].map(({ Icon, title, desc }, i) => (
              <div key={i} className="rounded-2xl border p-5 transition-all duration-200"
                style={{ backgroundColor: '#111118', borderColor: '#1E1E2E' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#2ECC71'; e.currentTarget.style.backgroundColor = '#0F0F17' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#1E1E2E'; e.currentTarget.style.backgroundColor = '#111118' }}>
                <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: 'rgba(46,204,113,0.1)' }}>
                  <Icon style={{ width: 18, height: 18, color: '#2ECC71' }} />
                </div>
                <h3 className="font-bold text-white text-sm mb-2">{title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: '#8892A4' }}>{desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-black text-base"
              style={{ backgroundColor: '#2ECC71', color: '#000' }}>
              Discuss Your ESG Needs <ArrowRight style={{ width: 16, height: 16 }} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="py-20" style={{ borderTop: '1px solid #1E1E2E', backgroundColor: '#0F0F17' }}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-block text-xs font-bold tracking-widest uppercase mb-4 px-3 py-1 rounded-full" style={{ color: '#2ECC71', backgroundColor: 'rgba(46,204,113,0.08)' }}>
            About Ecoveritas Advisory
          </div>
          <h2 className="text-3xl font-black mb-4">The Entry Point to the Eco Ecosystem</h2>
          <p className="text-lg leading-relaxed mb-8" style={{ color: '#8892A4' }}>
            Ecoveritas Advisory is not a standalone platform — it's a hub. We connect Qatar and GCC organisations to the right tool for their ESG journey: whether that's comprehensive reporting on Ecoreporting, compliance gap analysis on EcoGap, or business planning on EcoStart-up.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: 24 }}>
            {[
              { value:'3', label:'Connected Platforms' },
              { value:'8', label:'Free Assessment Tools' },
              { value:'100%', label:'Qatar-Focused' },
            ].map((s, i) => (
              <div key={i}>
                <div className="text-3xl font-black mb-1" style={{ color: '#2ECC71' }}>{s.value}</div>
                <div className="text-sm" style={{ color: '#8892A4' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ borderTop: '1px solid #1E1E2E', backgroundColor: '#0A0A0F' }}>
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-5">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#2ECC71' }}>
              <Leaf style={{ width: 14, height: 14, color: '#000' }} />
            </div>
            <span className="font-black tracking-tight group-hover:text-emerald-400 transition-colors">ECOVERITAS</span>
            <span className="text-xs" style={{ color: '#8892A4' }}>Advisory</span>
          </Link>
          <p className="text-sm" style={{ color: '#8892A4' }}>© 2026 Ecoveritas Advisory · Eco Ecosystem · Built for Qatar & GCC</p>
          <div className="flex items-center gap-5">
            <Link to="/contact" className="text-sm transition-colors" style={{ color: '#8892A4' }}>Contact</Link>
            <a href="#" className="text-sm transition-colors" style={{ color: '#8892A4' }}>Privacy</a>
            <a href="#" className="text-sm transition-colors" style={{ color: '#8892A4' }}>Terms</a>
          </div>
        </div>
      </footer>
    </div>
  )
}