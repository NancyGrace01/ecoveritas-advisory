import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { Loader, CheckCircle } from 'lucide-react'

export default function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email:'', username:'', first_name:'', last_name:'', organisation:'', job_title:'', country:'Qatar', password:'', confirm_password:'' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const set = (k,v) => setForm(p=>({...p,[k]:v}))

  const handle = async e => {
    e.preventDefault(); setLoading(true); setError('')
    if (form.password !== form.confirm_password) { setError('Passwords do not match.'); setLoading(false); return }
    try {
      await register(form)
      navigate('/dashboard')
    } catch(err) {
      const d = err.response?.data
      setError(d ? Object.values(d).flat().join(' ') : 'Registration failed. Please try again.')
    } finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="max-w-lg w-full">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center font-bold text-white">EV</div>
            <span className="font-bold text-slate-900 text-lg">Ecoveritas Advisory</span>
          </Link>
          <h1 className="text-2xl font-bold text-slate-900 mb-1">Create your free account</h1>
          <p className="text-gray-500 text-sm">Access all tools and save your results</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          {error && <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl p-3 mb-6">{error}</div>}
          <form onSubmit={handle} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {[['first_name','First name',''],['last_name','Last name','']].map(([k,l,p]) => (
                <div key={k}>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">{l}</label>
                  <input required value={form[k]} onChange={e=>set(k,e.target.value)} placeholder={p}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400" />
                </div>
              ))}
            </div>
            {[['email','Email address','email','you@company.com'],['username','Username','text','username']].map(([k,l,t,p]) => (
              <div key={k}>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">{l}</label>
                <input type={t} required value={form[k]} onChange={e=>set(k,e.target.value)} placeholder={p}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400" />
              </div>
            ))}
            <div className="grid grid-cols-2 gap-4">
              {[['organisation','Organisation (optional)'],['job_title','Job title (optional)']].map(([k,l]) => (
                <div key={k}>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">{l}</label>
                  <input value={form[k]} onChange={e=>set(k,e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400" />
                </div>
              ))}
            </div>
            {[['password','Password'],['confirm_password','Confirm password']].map(([k,l]) => (
              <div key={k}>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">{l}</label>
                <input type="password" required minLength={8} value={form[k]} onChange={e=>set(k,e.target.value)} placeholder="min. 8 characters"
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400" />
              </div>
            ))}
            <button type="submit" disabled={loading}
              className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2 mt-2">
              {loading ? <><Loader className="w-4 h-4 animate-spin" /> Creating account...</> : 'Create free account'}
            </button>
          </form>
          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-emerald-600 font-semibold hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}