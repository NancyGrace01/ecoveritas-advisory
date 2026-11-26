import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Shield, ArrowRight } from 'lucide-react'
import { useIsMobile } from '../../hooks/useIsMobile'

const BG     = '#0A0A0F'
const CARD   = '#111118'
const BORDER = '#1E1E2E'
const MUTED  = '#8892A4'
const WHITE  = '#FFFFFF'
const ACCENT = '#0FA3B1'

export default function AdminLogin() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const isMobile = useIsMobile()

  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const res = await fetch(`${apiUrl}/auth/login/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: form.email, password: form.password }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.detail || data.error || 'Invalid email or password.')
        setLoading(false)
        return
      }

      // Check is_staff on the returned user object
      if (!data.user || !data.user.is_staff) {
        setError('Access denied: staff only')
        setLoading(false)
        return
      }

      localStorage.setItem('ecoveritas_admin_token', data.access)
      navigate('/admin/resources')
    } catch {
      setError('Network error. Please try again.')
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: BG, fontFamily: 'Inter, system-ui, sans-serif', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '32px 16px' }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 40 }}>
        <div style={{ width: 40, height: 40, borderRadius: 10, backgroundColor: ACCENT, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Shield style={{ width: 20, height: 20, color: '#000' }} />
        </div>
        <div>
          <div style={{ fontSize: 15, fontWeight: 800, color: WHITE, letterSpacing: '0.05em' }}>ECOVERITAS</div>
          <div style={{ fontSize: 10, color: MUTED, letterSpacing: '0.12em' }}>ADMIN PANEL</div>
        </div>
      </div>

      {/* Card */}
      <div style={{ width: '100%', maxWidth: 420, backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 20, padding: isMobile ? '28px 20px' : '40px 36px' }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>Sign in</h1>
        <p style={{ fontSize: 13, color: MUTED, margin: '0 0 32px' }}>Staff accounts only</p>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 20 }}>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: MUTED, marginBottom: 8, letterSpacing: '0.06em' }}>EMAIL</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              placeholder="admin@ecoveritas.com"
              style={{
                width: '100%', padding: '12px 14px', borderRadius: 10,
                backgroundColor: '#0A0A0F', border: `1px solid ${BORDER}`,
                color: WHITE, fontSize: 14, outline: 'none', boxSizing: 'border-box',
              }}
            />
          </div>

          <div style={{ marginBottom: 28 }}>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: MUTED, marginBottom: 8, letterSpacing: '0.06em' }}>PASSWORD</label>
            <input
              type="password"
              required
              value={form.password}
              onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
              placeholder="••••••••"
              style={{
                width: '100%', padding: '12px 14px', borderRadius: 10,
                backgroundColor: '#0A0A0F', border: `1px solid ${BORDER}`,
                color: WHITE, fontSize: 14, outline: 'none', boxSizing: 'border-box',
              }}
            />
          </div>

          {error && (
            <div style={{ backgroundColor: '#EF444415', border: '1px solid #EF4444', borderRadius: 10, padding: '10px 14px', marginBottom: 20 }}>
              <p style={{ fontSize: 13, color: '#EF4444', margin: 0 }}>{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%', padding: '14px', borderRadius: 12, border: 'none',
              background: loading ? BORDER : `linear-gradient(135deg, ${ACCENT}, #0D8A95)`,
              color: loading ? MUTED : '#000', fontSize: 15, fontWeight: 800,
              cursor: loading ? 'not-allowed' : 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            }}>
            {loading ? 'Signing in…' : <><span>Sign in</span><ArrowRight style={{ width: 16, height: 16 }} /></>}
          </button>
        </form>
      </div>

      <div style={{ marginTop: 24, textAlign: 'center' }}>
        <Link to="/" style={{ fontSize: 13, color: MUTED, textDecoration: 'none' }}>
          ← Back to main site
        </Link>
      </div>
    </div>
  )
}
