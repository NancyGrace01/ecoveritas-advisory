import { useState } from 'react'
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  LayoutDashboard, BarChart2, FileText, Target, Shield, TrendingUp,
  BookOpen, Library, ChevronDown, ChevronRight, Menu, LogOut,
  Leaf, Bell, Search, Settings, Layers, ExternalLink, Mail
} from 'lucide-react'
import { useIsMobile } from '../../hooks/useIsMobile'
import LanguageToggle from '../ui/LanguageToggle'

const NAV = [
  {
    label: 'ESG Tools',
    labelKey: 'layout.esg_tools',
    icon: BarChart2,
    children: [
      {
        groupLabel: 'via Ecoreporting',
        groupKey: 'layout.via_ecoreporting',
        items: [
          { label: 'ESG Readiness Score',    labelKey: 'layout.esg_readiness_score',   path: '/tools/esg-readiness',   icon: Target    },
          { label: 'IFRS S1 & S2 Readiness', labelKey: 'layout.ifrs_s1_s2_readiness',  path: '/tools/ifrs-readiness',  icon: FileText  },
          { label: 'Carbon Footprint',        labelKey: 'layout.carbon_footprint',      path: '/tools/carbon-footprint',icon: Leaf      },
        ]
      },
      {
        groupLabel: 'via EcoGap',
        groupKey: 'layout.via_ecogap',
        items: [
          { label: 'QNV2030 Alignment',       labelKey: 'layout.qnv2030_alignment',        path: '/tools/qnv2030',            icon: TrendingUp },
          { label: 'Environmental Impact',     labelKey: 'layout.environmental_impact',     path: '/tools/eia',                icon: Shield     },
          { label: 'Corporate Governance',     labelKey: 'layout.corporate_governance',     path: '/tools/corporate-governance',icon: BarChart2  },
          { label: 'QSE ESG Alignment',        labelKey: 'layout.qse_esg_alignment',        path: '/tools/qse-esg',            icon: Target     },
          { label: 'ESMS Self Assessment',     labelKey: 'layout.esms_self_assessment',     path: '/tools/esms',               icon: FileText   },
        ]
      },
    ]
  },
  {
    label: 'Strategic Canvases',
    labelKey: 'layout.strategic_canvases',
    icon: Layers,
    canvases: true,
    children: [
      { label: 'All Canvases',         labelKey: 'layout.all_canvases',         url: 'https://ecostart-up.vercel.app/canvases',                       icon: Layers    },
      { label: 'Business & Startup',   labelKey: 'layout.business_startup',     url: 'https://ecostart-up.vercel.app/canvases?category=business',    icon: Target    },
      { label: 'Strategy & Analysis',  labelKey: 'layout.strategy_analysis',    url: 'https://ecostart-up.vercel.app/canvases?category=strategy',    icon: TrendingUp },
      { label: 'ESG & Sustainability', labelKey: 'layout.esg_sustainability',  url: 'https://ecostart-up.vercel.app/canvases?category=esg',         icon: Leaf      },
    ],
  },
  {
    label: 'Guides & Learning',
    labelKey: 'layout.guides_learning',
    icon: BookOpen,
    single: true,
    path: '/guides',
  },
  {
    label: 'Resources',
    labelKey: 'layout.resources',
    icon: Library,
    single: true,
    path: '/resources',
  },
  {
    label: 'Contact Us',
    labelKey: 'layout.contact_us',
    icon: Mail,
    single: true,
    path: '/contact',
  },
]

const EMERALD = '#2ECC71'
const BG_SIDEBAR = '#0D0D15'
const BORDER = '#1A1A24'
const MUTED = '#8892A4'

function NavItem({ item, collapsed, onClose }) {
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const { t } = useTranslation()

  // ── Strategic Canvases dropdown (external links) ──
  if (item.canvases) {
    const Icon = item.icon
    return (
      <div>
        <button
          onClick={() => setOpen(v => !v)}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all"
          style={{ color: open ? '#FFF' : MUTED, backgroundColor: open ? 'rgba(255,255,255,0.04)' : 'transparent' }}
          onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.04)'; e.currentTarget.style.color = '#FFF' }}
          onMouseLeave={e => { if (!open) { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = MUTED } }}>
          <Icon style={{ width: 17, height: 17, flexShrink: 0 }} />
          {!collapsed && (
            <>
              <span className="text-sm font-medium flex-1 text-left">{t(item.labelKey)}</span>
              {open
                ? <ChevronDown style={{ width: 13, height: 13 }} />
                : <ChevronRight style={{ width: 13, height: 13 }} />}
            </>
          )}
        </button>

        {open && !collapsed && (
          <div className="ml-4 mt-1 border-l pl-3" style={{ borderColor: BORDER }}>
            {item.children.map((child, ci) => {
              const ChildIcon = child.icon
              const isFirst = ci === 0
              return (
                <a
                  key={child.url}
                  href={child.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 px-2 py-2 rounded-lg text-xs font-medium transition-all"
                  style={{
                    color: isFirst ? EMERALD : MUTED,
                    backgroundColor: isFirst ? 'rgba(46,204,113,0.08)' : 'transparent',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.color = isFirst ? EMERALD : '#FFF'
                    e.currentTarget.style.backgroundColor = isFirst ? 'rgba(46,204,113,0.08)' : 'rgba(255,255,255,0.04)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.color = isFirst ? EMERALD : MUTED
                    e.currentTarget.style.backgroundColor = isFirst ? 'rgba(46,204,113,0.08)' : 'transparent'
                  }}>
                  {isFirst && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-4 rounded-full" style={{ backgroundColor: EMERALD }} />
                  )}
                  <ChildIcon style={{ width: 13, height: 13, flexShrink: 0 }} />
                  <span className="flex-1">{t(child.labelKey)}</span>
                  <ExternalLink style={{ width: 10, height: 10, opacity: 0.5 }} />
                </a>
              )
            })}
          </div>
        )}
      </div>
    )
  }

  // ── ESG Tools grouped dropdown ──
  if (item.children && item.children[0]?.groupLabel) {
    const isActive = item.children.some(g => g.items?.some(i => location.pathname === i.path))
    const Icon = item.icon
    return (
      <div>
        <button onClick={() => setOpen(v => !v)}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all"
          style={{ color: isActive ? '#FFF' : MUTED, backgroundColor: isActive ? 'rgba(255,255,255,0.04)' : 'transparent' }}
          onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.04)'; e.currentTarget.style.color = '#FFF' }}
          onMouseLeave={e => { if (!isActive) { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = MUTED } }}>
          <Icon style={{ width: 17, height: 17, flexShrink: 0 }} />
          {!collapsed && (
            <>
              <span className="text-sm font-medium flex-1 text-left">{t(item.labelKey)}</span>
              {open ? <ChevronDown style={{ width: 13, height: 13 }} /> : <ChevronRight style={{ width: 13, height: 13 }} />}
            </>
          )}
        </button>
        {open && !collapsed && (
          <div className="ml-4 mt-1 border-l pl-3" style={{ borderColor: BORDER }}>
            {item.children.map(group => (
              <div key={group.groupLabel} className="mb-2">
                <p className="text-xs font-bold uppercase tracking-wider px-2 py-1" style={{ color: EMERALD + '99' }}>
                  {t(group.groupKey)}
                </p>
                {group.items.map(child => {
                  const isChildActive = location.pathname === child.path
                  const ChildIcon = child.icon
                  return (
                    <Link key={child.path} to={child.path}
                      onClick={() => onClose && onClose()}
                      className="flex items-center gap-2.5 px-2 py-2 rounded-lg text-xs font-medium transition-all"
                      style={{ color: isChildActive ? EMERALD : MUTED, backgroundColor: isChildActive ? 'rgba(46,204,113,0.08)' : 'transparent' }}
                      onMouseEnter={e => { if (!isChildActive) { e.currentTarget.style.color = '#FFF'; e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.04)' } }}
                      onMouseLeave={e => { if (!isChildActive) { e.currentTarget.style.color = MUTED; e.currentTarget.style.backgroundColor = 'transparent' } }}>
                      <ChildIcon style={{ width: 13, height: 13, flexShrink: 0 }} />
                      {t(child.labelKey)}
                    </Link>
                  )
                })}
              </div>
            ))}
          </div>
        )}
      </div>
    )
  }

  // Single link
  if (item.single || !item.children) {
    const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/')
    const Icon = item.icon
    return (
      <Link to={item.path} title={collapsed ? t(item.labelKey) : ''}
        className="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all relative"
        onClick={() => onClose && onClose()}
        style={{ backgroundColor: isActive ? 'rgba(46,204,113,0.1)' : 'transparent', color: isActive ? EMERALD : MUTED }}
        onMouseEnter={e => { if (!isActive) { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.04)'; e.currentTarget.style.color = '#FFF' } }}
        onMouseLeave={e => { if (!isActive) { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = MUTED } }}>
        {isActive && !collapsed && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-full" style={{ backgroundColor: EMERALD }} />}
        <Icon style={{ width: 17, height: 17, flexShrink: 0 }} />
        {!collapsed && <span className="text-sm font-medium truncate">{t(item.labelKey)}</span>}
      </Link>
    )
  }

  return null
}

export default function AppLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const isMobile = useIsMobile()
  const { t } = useTranslation()
  const sidebarW = collapsed ? '72px' : '256px'

  return (
    <div className="flex h-screen overflow-hidden" style={{ backgroundColor: '#0A0A0F' }}>
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-black/60 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:relative z-50 flex flex-col h-full transition-all duration-300 border-r flex-shrink-0 ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
        style={{ width: sidebarW, backgroundColor: BG_SIDEBAR, borderColor: BORDER }}>

        {/* Logo — clickable, links to homepage */}
        <div className="flex items-center h-16 px-4 border-b flex-shrink-0" style={{ borderColor: BORDER }}>
          <Link to="/" className="flex items-center gap-2.5 min-w-0 flex-1 group">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-105"
              style={{ backgroundColor: EMERALD }}>
              <Leaf style={{ width: 16, height: 16, color: '#000' }} />
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <div className="font-black text-sm tracking-tight text-white truncate group-hover:text-emerald-400 transition-colors">ECOVERITAS</div>
                <div className="text-xs font-medium truncate" style={{ color: EMERALD }}>Advisory</div>
              </div>
            )}
          </Link>
          <button onClick={() => setCollapsed(v => !v)}
            className="p-1.5 rounded-lg hidden lg:flex items-center justify-center flex-shrink-0 transition-colors"
            style={{ color: MUTED }}
            onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#1A1A24'; e.currentTarget.style.color = '#FFF' }}
            onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = MUTED }}>
            <Menu style={{ width: 15, height: 15 }} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-0.5">
          {NAV.map((item, i) => <NavItem key={i} item={item} collapsed={collapsed} onClose={() => setMobileOpen(false)} />)}

          {/* Eco Ecosystem quick links */}
          {!collapsed && (
            <div className="mt-4 pt-4 border-t" style={{ borderColor: BORDER }}>
              <p className="text-xs font-bold uppercase tracking-wider px-3 mb-2" style={{ color: MUTED }}>{t('layout.eco_ecosystem_title')}</p>
              {[
                { label: 'Ecoreporting', url: 'https://ecoreporting.org', color: EMERALD },
                { label: 'EcoGap Analyzer', url: 'https://eco-gap-analyzer-eo0e.onrender.com/', color: '#0FA3B1' },
                { label: 'EcoStart-up', url: 'https://ecostart-up.vercel.app', color: '#3B82F6' },
              ].map(p => (
                <a key={p.label} href={p.url} target="_blank" rel="noreferrer"
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all"
                  style={{ color: MUTED }}
                  onMouseEnter={e => { e.currentTarget.style.color = p.color; e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.04)' }}
                  onMouseLeave={e => { e.currentTarget.style.color = MUTED; e.currentTarget.style.backgroundColor = 'transparent' }}>
                  <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: p.color }} />
                  {p.label}
                  <ExternalLink style={{ width: 10, height: 10, marginLeft: 'auto' }} />
                </a>
              ))}
            </div>
          )}
        </nav>

        {/* Footer */}
        <div className="border-t p-3 flex-shrink-0" style={{ borderColor: BORDER }}>
          {!collapsed && (
            <div className="text-xs px-2 py-1.5" style={{ color: MUTED }}>
              {t('layout.copyright')}
            </div>
          )}
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden" style={{ width: isMobile ? '100%' : undefined }}>
        {/* Top bar */}
        <header className="h-16 flex items-center justify-between px-6 border-b flex-shrink-0"
          style={{ backgroundColor: BG_SIDEBAR, borderColor: BORDER }}>
          <div className="flex items-center gap-4">
            <button onClick={() => setMobileOpen(v => !v)} className="lg:hidden p-2 rounded-lg" style={{ color: MUTED }}>
              <Menu style={{ width: 20, height: 20 }} />
            </button>
            {!isMobile && (
              <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl border" style={{ borderColor: BORDER, backgroundColor: '#111118' }}>
                <Search style={{ width: 14, height: 14, color: MUTED }} />
                <input placeholder={t('layout.search_placeholder')} className="bg-transparent text-sm outline-none w-44" style={{ color: '#FFF' }} />
              </div>
            )}
          </div>
          <div className="flex items-center gap-3">
            <a href="https://ecoreporting.org" target="_blank" rel="noreferrer"
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border transition-colors"
              style={{ borderColor: '#1A1A24', color: '#8892A4' }}>
              Ecoreporting <ExternalLink style={{ width: 12, height: 12 }} />
            </a>
            <LanguageToggle />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto" style={{ backgroundColor: '#0A0A0F' }}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}