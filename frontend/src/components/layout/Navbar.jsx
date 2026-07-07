import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { Menu, X, ChevronDown, LogOut, LayoutDashboard, User } from 'lucide-react'

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth()
  const [open, setOpen] = useState(false)
  const [toolsOpen, setToolsOpen] = useState(false)
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate('/') }

  return (
    <nav className="bg-slate-900 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center font-bold text-sm">EV</div>
            <span className="font-bold text-lg tracking-tight">Ecoveritas <span className="text-emerald-400">Advisory</span></span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            <div className="relative group">
              <button className="flex items-center gap-1 text-gray-300 hover:text-white transition-colors"
                onMouseEnter={() => setToolsOpen(true)} onMouseLeave={() => setToolsOpen(false)}>
                Free Tools <ChevronDown className="w-4 h-4" />
              </button>
              {toolsOpen && (
                <div className="absolute top-full left-0 w-64 bg-white text-slate-800 rounded-xl shadow-xl border border-gray-100 py-2 mt-1"
                  onMouseEnter={() => setToolsOpen(true)} onMouseLeave={() => setToolsOpen(false)}>
                  {[
                    ['ESG Readiness Score', '/tools/esg-readiness'],
                    ['IFRS S1 & S2 Readiness', '/tools/ifrs-readiness'],
                    ['QNV2030 Alignment', '/tools/qnv2030'],
                    ['Carbon Footprint Calculator', '/tools/carbon-footprint'],
                    ['Environmental Impact Assessment', '/tools/eia'],
                  ].map(([label, path]) => (
                    <Link key={path} to={path}
                      className="block px-4 py-2 text-sm hover:bg-emerald-50 hover:text-emerald-700 transition-colors">
                      {label}
                    </Link>
                  ))}
                  <div className="border-t border-gray-100 mt-1 pt-1">
                    <Link to="/tools" className="block px-4 py-2 text-sm font-semibold text-emerald-600 hover:bg-emerald-50">
                      View All Tools →
                    </Link>
                  </div>
                </div>
              )}
            </div>
            <Link to="/guides" className="text-gray-300 hover:text-white transition-colors">Guides</Link>
            <Link to="/resources" className="text-gray-300 hover:text-white transition-colors">Resources</Link>
            <Link to="/features" className="text-gray-300 hover:text-white transition-colors">Features</Link>
          </div>

          {/* Auth buttons */}
          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <Link to="/dashboard" className="flex items-center gap-2 text-sm text-gray-300 hover:text-white">
                  <LayoutDashboard className="w-4 h-4" /> Dashboard
                </Link>
                <span className="text-gray-600">|</span>
                <span className="text-sm text-gray-300">{user?.first_name || user?.email}</span>
                <button onClick={handleLogout} className="flex items-center gap-1 text-sm text-gray-400 hover:text-red-400 transition-colors">
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <>
                <Link to="/login" className="text-sm text-gray-300 hover:text-white transition-colors">Sign in</Link>
                <Link to="/register" className="bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors">
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu toggle */}
          <button className="md:hidden" onClick={() => setOpen(!open)}>
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-slate-800 border-t border-slate-700 px-4 py-4 space-y-3 text-sm">
          <Link to="/tools" className="block text-gray-300 hover:text-white" onClick={() => setOpen(false)}>All Tools</Link>
          <Link to="/guides" className="block text-gray-300 hover:text-white" onClick={() => setOpen(false)}>Guides</Link>
          <Link to="/resources" className="block text-gray-300 hover:text-white" onClick={() => setOpen(false)}>Resources</Link>
          {isAuthenticated
            ? <><Link to="/dashboard" className="block text-gray-300 hover:text-white" onClick={() => setOpen(false)}>Dashboard</Link>
                <button onClick={() => { handleLogout(); setOpen(false) }} className="block text-red-400">Logout</button></>
            : <><Link to="/login" className="block text-gray-300 hover:text-white" onClick={() => setOpen(false)}>Sign in</Link>
                <Link to="/register" className="block bg-emerald-500 text-white text-center py-2 rounded-lg font-semibold" onClick={() => setOpen(false)}>Get Started</Link></>
          }
        </div>
      )}
    </nav>
  )
}