import { useEffect } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { Shield, FileText, BookOpen, LogOut } from 'lucide-react'

const BG     = '#0A0A0F'
const CARD   = '#111118'
const BORDER = '#1E1E2E'
const MUTED  = '#8892A4'
const WHITE  = '#FFFFFF'
const ACCENT = '#0FA3B1'

export default function AdminLayout() {
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('ecoveritas_admin_token')
    if (!token) {
      navigate('/admin/login', { replace: true })
    }
  }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem('ecoveritas_admin_token')
    navigate('/admin/login', { replace: true })
  }

  const navLinkStyle = ({ isActive }) => ({
    display: 'flex', alignItems: 'center', gap: 10,
    padding: '10px 16px', borderRadius: 10, textDecoration: 'none',
    fontSize: 14, fontWeight: 600,
    backgroundColor: isActive ? ACCENT + '20' : 'transparent',
    color: isActive ? ACCENT : MUTED,
    transition: 'all 0.15s',
  })

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: BG, fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* Sidebar */}
      <div style={{ width: 240, flexShrink: 0, backgroundColor: CARD, borderRight: `1px solid ${BORDER}`, display: 'flex', flexDirection: 'column', padding: '24px 16px' }}>
        {/* Brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 32, padding: '0 8px' }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, backgroundColor: ACCENT, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Shield style={{ width: 16, height: 16, color: '#000' }} />
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 800, color: WHITE, letterSpacing: '0.05em' }}>ECOVERITAS</div>
            <div style={{ fontSize: 9, color: MUTED, letterSpacing: '0.1em' }}>ADMIN PANEL</div>
          </div>
        </div>

        {/* Nav links */}
        <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
          <NavLink to="/admin/resources" style={navLinkStyle}>
            <FileText style={{ width: 16, height: 16 }} />
            Resources
          </NavLink>
          <NavLink to="/admin/guides" style={navLinkStyle}>
            <BookOpen style={{ width: 16, height: 16 }} />
            Guides
          </NavLink>
        </nav>

        {/* Logout */}
        <button
          onClick={handleLogout}
          style={{
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '10px 16px', borderRadius: 10, border: 'none',
            backgroundColor: 'transparent', cursor: 'pointer',
            fontSize: 14, fontWeight: 600, color: MUTED,
            width: '100%', textAlign: 'left',
          }}>
          <LogOut style={{ width: 16, height: 16 }} />
          Logout
        </button>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, overflow: 'auto' }}>
        <Outlet />
      </div>
    </div>
  )
}
