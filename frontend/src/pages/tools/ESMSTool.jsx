import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ChevronRight, ChevronLeft } from 'lucide-react'
import ScoreDashboard from '../../components/tools/ScoreDashboard'
import AuthGate from '../../components/ui/AuthGate'
import api from '../../utils/api'
import { useAuth } from '../../context/AuthContext'

const TOOL_KEY = 'esms'
const TOOL_NAME = 'ESMS Self Assessment — Environmental & Social Management System'
const TOOL_DESC = "Assess your organisation's Environmental and Social Management System (ESMS) maturity across 9 core domains aligned with IFC Performance Standards."
const DOMAINS = ["esms_policy", "risk_assessment", "management_programs", "organizational_capacity", "emergency_preparedness", "stakeholder_engagement", "grievance_mechanism", "reporting_monitoring", "management_review"]

const SCALE = [
  { value:0, label:'Not in place' },
  { value:1, label:'Planned' },
  { value:2, label:'In development' },
  { value:3, label:'Partially implemented' },
  { value:4, label:'Fully implemented' },
  { value:5, label:'Industry leading' },
]

function toTitle(str) {
  return str.replace(/_/g,' ').replace(/\b\w/g, l => l.toUpperCase())
}

export default function ESMSTool() {
  const { isAuthenticated } = useAuth()
  const [domainScores, setDomainScores] = useState({})
  const [loading, setLoading] = useState(false)
  const location = useLocation()
  const [step, setStep] = useState(location.state?.preloadedResult ? 2 : 0)
  const [result, setResult] = useState(location.state?.preloadedResult || null)

  // Gate — must be logged in to access
  if (!isAuthenticated) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-10">
        <AuthGate toolName={TOOL_NAME} />
      </div>
    )
  }

  const answered = Object.keys(domainScores).length
  const currentDomain = DOMAINS[answered] || DOMAINS[DOMAINS.length - 1]
  const allAnswered = answered >= DOMAINS.length
  const progress = Math.round((answered / DOMAINS.length) * 100)

  const handleSelect = (value) => {
    setDomainScores(prev => ({ ...prev, [currentDomain]: value }))
  }

  const goBack = () => {
    const keys = Object.keys(domainScores)
    if (keys.length > 0) {
      const last = keys[keys.length - 1]
      setDomainScores(prev => { const n = {...prev}; delete n[last]; return n })
    }
  }

  const submit = async () => {
    setLoading(true)
    try {
      const res = await api.post('/tools/submit/' + TOOL_KEY + '/', {
        answers: domainScores,
        domain_scores: domainScores
      })
      setResult(res.data)
      setStep(2)
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  if (step === 0) return (
    <div className="max-w-3xl mx-auto px-4 py-16 text-center">
      <span className="inline-block bg-slate-100 text-slate-600 text-xs font-semibold px-3 py-1 rounded-full mb-4">PREMIUM TOOL</span>
      <h1 className="text-4xl font-bold text-slate-900 mb-4">{TOOL_NAME}</h1>
      <p className="text-gray-500 mb-10">{TOOL_DESC}</p>
      <div className="grid grid-cols-3 gap-4 mb-10">
        {[['domains.length',DOMAINS.length+' Domains'],['~8','Minutes'],['PDF','Export']].map(([_,l]) => (
          <div key={l} className="bg-white rounded-xl border border-gray-100 p-4 text-center">
            <div className="text-2xl font-bold text-emerald-500">{l.split(' ')[0]}</div>
            <div className="text-sm text-gray-500">{l.split(' ').slice(1).join(' ')}</div>
          </div>
        ))}
      </div>
      <button onClick={() => setStep(1)}
        className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 rounded-xl text-lg transition-colors">
        Start Assessment <ChevronRight className="inline w-5 h-5 ml-1" />
      </button>
    </div>
  )

  if (step === 1) return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <div className="mb-8">
        <div className="flex justify-between text-sm text-gray-500 mb-2">
          <span>Domain {answered + 1} of {DOMAINS.length}</span>
          <span>{progress}% complete</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-2">
          <div className="bg-emerald-500 h-2 rounded-full transition-all duration-300"
            style={{ width: progress + '%' }} />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 mb-6">
        <h3 className="text-lg font-semibold text-slate-800 mb-2">{toTitle(currentDomain)}</h3>
        <p className="text-gray-500 text-sm mb-6">Rate your organisation's current maturity in this domain (0 = not in place, 5 = industry leading)</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {SCALE.map(opt => (
            <button key={opt.value} onClick={() => handleSelect(opt.value)}
              className={[
                'p-3 rounded-xl border-2 text-sm font-medium transition-all text-left',
                domainScores[currentDomain] === opt.value
                  ? 'bg-emerald-100 text-emerald-700 border-emerald-400 scale-[1.02]'
                  : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-emerald-300'
              ].join(' ')}>
              <span className="block text-lg font-bold mb-0.5">{opt.value}</span>
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-between">
        <button onClick={goBack} disabled={answered === 0}
          className="flex items-center gap-2 text-gray-500 hover:text-slate-800 disabled:opacity-30 font-medium">
          <ChevronLeft className="w-4 h-4" /> Previous
        </button>
        {allAnswered ? (
          <button onClick={submit} disabled={loading}
            className="bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-white font-semibold px-6 py-2.5 rounded-xl transition-colors">
            {loading ? 'Calculating...' : 'View Results'}
          </button>
        ) : (
          <span className="text-sm text-gray-400 italic self-center">Select a rating to continue</span>
        )}
      </div>
    </div>
  )

  if (step === 2 && result) return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Your {TOOL_NAME} Results</h2>
      <ScoreDashboard result={result} toolName={TOOL_NAME} />
    </div>
  )
}
