import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import {
  LayoutDashboard, BarChart2, FileText, Target, Shield, TrendingUp,
  BookOpen, Library, ChevronDown, ChevronRight, Menu, X, LogOut,
  Leaf, Bell, Search, Settings, User, Layers
} from 'lucide-react'

const NAV = [
  {
    label: 'Dashboard',
    icon: LayoutDashboard,
    path: '/dashboard',
    single: true,
  },
  {
    label: 'ESG Tools',
    icon: BarChart2,
    children: [
      { label: 'ESG Readiness Score',         path: '/tools/esg-readiness',   icon: Target },
      { label: 'IFRS S1 & S2 Readiness',      path: '/tools/ifrs-readiness',  icon: FileText },
      { label: 'QNV2030 Alignment',            path: '/tools/qnv2030',         icon: TrendingUp },
      { label: 'Carbon Footprint',             path: '/tools/carbon-footprint',icon: Leaf },
      { label: 'Environmental Impact Score',   path: '/tools/eia',             icon: Shield },
    ]
  },
  {
    label: 'Strategic Canvases',
    icon: Layers,
    children: [
      { label: 'Browse All Canvases', path: '/canvases', icon: Layers },
    ]
  },
  {
    label: 'Guides & Learning',
    icon: BookOpen,
    single: true,
    path: '/guides',
  },
  {
    label: 'Resources',
    icon: Library,
    single: true,
    path: '/resources',
  },
]

function NavItem({ item, collapsed, level = 0 }) {
  const location = useLocation()
  const [open, setOpen] = useState(false)

  const isActive = item.path
    ? location.pathname === item.path || location.pathname.startsWith(item.path + '/')
    : item.children?.some(c => location.pathname.startsWith(c.path))

  useEffect(() => {
    if (isActive && item.children) setOpen(true)
  }, [])

  const Icon = item.icon

  if (item.single || !item.children) {
    return (
      <Link to={item.path}
        title={collapsed ? item.label : ''}
        className="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group relative"
        style={{
          backgroundColor: isActive ? 'rgba(46,204,113,0.12)' : 'transparent',
          color: isActive ? '#2ECC71' : '#8892A4',
        }}
        onMouseEnter={e => { if (!isActive) e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.04)'; e.currentTarget.style.color = '#FFFFFF' }}
        onMouseLeave={e => { if (!isActive) e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = isActive ? '#2ECC71' : '#8892A4' }}>
        <Icon className="w-4.5 h-4.5 flex-shrink-0" style={{ width: 18, height: 18 }} />
        {!collapsed && <span className="text-sm font-medium truncate">{item.label}</span>}
        {isActive && !collapsed && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-full" style={{ backgroundColor: '#2ECC71' }} />}
      </Link>
    )
  }

  return (
    <div>
      <button onClick={() => setOpen(v => !v)}
        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all"
        style={{ color: isActive ? '#FFFFFF' : '#8892A4', backgroundColor: isActive ? 'rgba(255,255,255,0.04)' : 'transparent' }}
        onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.04)'; e.currentTarget.style.color = '#FFFFFF' }}
        onMouseLeave={e => { if (!isActive) { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#8892A4' } }}>
        <Icon style={{ width: 18, height: 18, flexShrink: 0 }} />
        {!collapsed && (
          <>
            <span className="text-sm font-medium flex-1 text-left truncate">{item.label}</span>
            {open ? <ChevronDown style={{ width: 14, height: 14 }} /> : <ChevronRight style={{ width: 14, height: 14 }} />}
          </>
        )}
      </button>
      {open && !collapsed && (
        <div className="ml-4 mt-0.5 space-y-0.5 border-l pl-3" style={{ borderColor: '#1E1E2E' }}>
          {item.children.map(child => (
            <NavItem key={child.path} item={{ ...child, single: true }} collapsed={false} level={1} />
          ))}
        </div>
      )}
    </div>
  )
}

export default function AppShell() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const initials = user
    ? ((user.first_name?.[0] || '') + (user.last_name?.[0] || '')).toUpperCase() || user.email?.[0]?.toUpperCase()
    : '?'

  const handleLogout = () => { logout(); navigate('/') }

  const sidebarW = collapsed ? '72px' : '240px'

  return (
    <div className="flex h-screen overflow-hidden" style={{ backgroundColor: '#0A0A0F' }}>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-black/60 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:relative z-50 flex flex-col h-full transition-all duration-300 border-r flex-shrink-0 ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
        style={{ width: sidebarW, backgroundColor: '#0D0D15', borderColor: '#1A1A24' }}>

        {/* Logo */}
        <div className="flex items-center h-16 px-4 border-b flex-shrink-0" style={{ borderColor: '#1A1A24' }}>
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#2ECC71' }}>
              <Leaf className="w-4 h-4 text-black" />
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <div className="font-black text-sm tracking-tight text-white truncate">ECOVERITAS</div>
                <div className="text-xs font-medium truncate" style={{ color: '#2ECC71' }}>Advisory</div>
              </div>
            )}
          </div>
          <button onClick={() => setCollapsed(v => !v)}
            className="ml-auto p-1.5 rounded-lg transition-colors hidden lg:flex items-center justify-center flex-shrink-0"
            style={{ color: '#8892A4' }}
            onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#1A1A24'; e.currentTarget.style.color = '#FFFFFF' }}
            onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#8892A4' }}>
            <Menu style={{ width: 16, height: 16 }} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-0.5">
          {NAV.map((item, i) => (
            <NavItem key={i} item={item} collapsed={collapsed} />
          ))}
        </nav>

        {/* User */}
        <div className="border-t p-3 flex-shrink-0" style={{ borderColor: '#1A1A24' }}>
          <div className={`flex items-center gap-3 rounded-xl p-2.5 cursor-pointer transition-colors ${collapsed ? 'justify-center' : ''}`}
            style={{ color: '#8892A4' }}
            onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#1A1A24'; e.currentTarget.style.color = '#FFFFFF' }}
            onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#8892A4' }}>
            <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-black"
              style={{ backgroundColor: 'rgba(46,204,113,0.2)', color: '#2ECC71' }}>
              {initials}
            </div>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-white truncate">
                  {user?.first_name ? `${user.first_name} ${user.last_name || ''}`.trim() : user?.email}
                </div>
                <div className="text-xs truncate">{user?.organisation || 'Your Organisation'}</div>
              </div>
            )}
            {!collapsed && (
              <button onClick={handleLogout} title="Sign out"
                className="p-1.5 rounded-lg transition-colors flex-shrink-0"
                onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'rgba(239,68,68,0.1)'; e.currentTarget.style.color = '#EF4444' }}
                onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#8892A4' }}>
                <LogOut style={{ width: 14, height: 14 }} />
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top bar */}
        <header className="h-16 flex items-center justify-between px-6 border-b flex-shrink-0"
          style={{ backgroundColor: '#0D0D15', borderColor: '#1A1A24' }}>
          <div className="flex items-center gap-4">
            <button onClick={() => setMobileOpen(v => !v)} className="lg:hidden p-2 rounded-lg" style={{ color: '#8892A4' }}>
              <Menu style={{ width: 20, height: 20 }} />
            </button>
            <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl border" style={{ borderColor: '#1A1A24', backgroundColor: '#111118' }}>
              <Search style={{ width: 14, height: 14, color: '#8892A4' }} />
              <input placeholder="Search tools, canvases..." className="bg-transparent text-sm outline-none w-48"
                style={{ color: '#FFFFFF', '::placeholder': { color: '#8892A4' } }} />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-xl transition-colors" style={{ color: '#8892A4' }}
              onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#1A1A24'; e.currentTarget.style.color = '#FFFFFF' }}
              onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#8892A4' }}>
              <Bell style={{ width: 18, height: 18 }} />
            </button>
            <button className="p-2 rounded-xl transition-colors" style={{ color: '#8892A4' }}
              onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#1A1A24'; e.currentTarget.style.color = '#FFFFFF' }}
              onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#8892A4' }}>
              <Settings style={{ width: 18, height: 18 }} />
            </button>
            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black ml-1"
              style={{ backgroundColor: 'rgba(46,204,113,0.2)', color: '#2ECC71' }}>
              {initials}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto" style={{ backgroundColor: '#0A0A0F' }}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}