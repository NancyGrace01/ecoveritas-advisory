import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ChevronRight, ChevronLeft } from 'lucide-react'
import ScoreDashboard from '../../components/tools/ScoreDashboard'
import ResultsGate from '../../components/ui/ResultsGate'
import api from '../../utils/api'
import { useAuth } from '../../context/AuthContext'

const QUESTIONS = [
  { domain: 'environmental', subdomain: 'climate_carbon', label: 'Climate & Carbon', question: 'Does your organisation have a documented climate change policy with quantitative GHG reduction targets?', weight: 0.07 },
  { domain: 'environmental', subdomain: 'climate_carbon', label: 'Climate & Carbon', question: 'Do you measure and report Scope 1, 2, and 3 greenhouse gas emissions?', weight: 0.07 },
  { domain: 'environmental', subdomain: 'energy_efficiency', label: 'Energy Efficiency', question: 'Do you have an energy management system with targets for consumption reduction?', weight: 0.063 },
  { domain: 'environmental', subdomain: 'water_stewardship', label: 'Water Stewardship', question: 'Do you measure, manage, and report on water usage with reduction targets?', weight: 0.0525 },
  { domain: 'environmental', subdomain: 'circular_economy', label: 'Circular Economy', question: 'Do you have waste reduction targets and circular economy initiatives in place?', weight: 0.0525 },
  { domain: 'social', subdomain: 'workforce', label: 'Workforce', question: 'Do you track and publicly report on employee turnover, training hours, and satisfaction?', weight: 0.075 },
  { domain: 'social', subdomain: 'human_rights', label: 'Human Rights', question: 'Do you have a formal Human Rights policy aligned to UN Guiding Principles?', weight: 0.06 },
  { domain: 'social', subdomain: 'health_safety', label: 'Health & Safety', question: 'Do you have a certified health and safety management system (e.g. ISO 45001)?', weight: 0.06 },
  { domain: 'social', subdomain: 'diversity', label: 'Diversity & Inclusion', question: 'Do you have measurable targets for diversity, equity and inclusion across the workforce?', weight: 0.06 },
  { domain: 'governance', subdomain: 'board_oversight', label: 'Board ESG Oversight', question: 'Is there a board-level committee or designated executive responsible for ESG oversight?', weight: 0.0875 },
  { domain: 'governance', subdomain: 'ethics', label: 'Ethics & Anti-Corruption', question: 'Do you have a formal Anti-Bribery and Corruption policy with documented training?', weight: 0.0875 },
  { domain: 'governance', subdomain: 'transparency', label: 'Transparency', question: 'Do you publish an annual sustainability or ESG report aligned to GRI, IFRS S1/S2, or equivalent?', weight: 0.07 },
  { domain: 'governance', subdomain: 'risk_management', label: 'ESG Risk Management', question: 'Are ESG risks formally integrated into your enterprise risk management framework?', weight: 0.0525 },
]

const SCALE = [
  { value: 0, label: 'Not in place', color: 'bg-red-100 text-red-700 border-red-200' },
  { value: 1, label: 'Planned', color: 'bg-orange-100 text-orange-700 border-orange-200' },
  { value: 2, label: 'In development', color: 'bg-yellow-100 text-yellow-700 border-yellow-200' },
  { value: 3, label: 'Partially implemented', color: 'bg-blue-100 text-blue-700 border-blue-200' },
  { value: 4, label: 'Fully implemented', color: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
  { value: 5, label: 'Industry leading', color: 'bg-teal-100 text-teal-700 border-teal-200' },
]

export default function ESGReadiness() {
  const { isAuthenticated } = useAuth()
  const [answers, setAnswers] = useState({})
  const [current, setCurrent] = useState(0)
  const [loading, setLoading] = useState(false)
  const location = useLocation()
  const [step, setStep] = useState(location.state?.preloadedResult ? 2 : 0)
  const [result, setResult] = useState(location.state?.preloadedResult || null)

  const handleAnswer = (idx, value) => setAnswers(prev => ({ ...prev, [idx]: value }))

  const buildDomainScores = () => {
    const domains = {}
    QUESTIONS.forEach((q, i) => {
      if (!domains[q.domain]) domains[q.domain] = []
      domains[q.domain].push(answers[i] || 0)
    })
    return Object.fromEntries(
      Object.entries(domains).map(([k, vals]) => [k, vals.reduce((a, b) => a + b, 0) / vals.length])
    )
  }

  const submit = async () => {
    setLoading(true)
    try {
      const domain_scores = buildDomainScores()
      const res = await api.post('/tools/submit/esg_readiness/', { answers, domain_scores })
      if (res.data.requires_auth) { setStep(2); setResult(null) }
      else { setResult(res.data); setStep(2) }
    } catch { setStep(2) }
    finally { setLoading(false) }
  }

  const answered = Object.keys(answers).length
  const progress = Math.round((answered / QUESTIONS.length) * 100)

  if (step === 0) return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <div className="text-center mb-10">
        <span className="inline-block bg-emerald-100 text-emerald-700 text-xs font-semibold px-3 py-1 rounded-full mb-4">FREE TOOL</span>
        <h1 className="text-4xl font-bold text-slate-900 mb-4">ESG Readiness Score</h1>
        <p className="text-lg text-gray-500">Assess your organisation's ESG maturity across Environmental, Social, and Governance dimensions. Get a weighted score, domain breakdown, and personalised improvement tips.</p>
      </div>
      <div className="grid grid-cols-3 gap-4 mb-10">
        {[['13', 'Questions'],['~10', 'Minutes'],['Free', 'Results']].map(([v,l]) => (
          <div key={l} className="bg-white rounded-xl border border-gray-100 p-4 text-center">
            <div className="text-2xl font-bold text-emerald-500">{v}</div>
            <div className="text-sm text-gray-500">{l}</div>
          </div>
        ))}
      </div>
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8 text-sm text-amber-800">
        <strong>Note:</strong> Complete the assessment freely. You'll need a free account to view your full results and save your progress.
      </div>
      <button onClick={() => setStep(1)} className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 rounded-xl text-lg transition-colors">
        Start Assessment <ChevronRight className="inline w-5 h-5 ml-1" />
      </button>
    </div>
  )

  if (step === 1) return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      {/* Progress */}
      <div className="mb-8">
        <div className="flex justify-between text-sm text-gray-500 mb-2">
          <span>Question {current + 1} of {QUESTIONS.length}</span>
          <span>{progress}% complete</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-2">
          <div className="bg-emerald-500 h-2 rounded-full transition-all duration-300" style={{ width: progress + '%' }} />
        </div>
      </div>

      {/* Question card */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 mb-6">
        <div className="inline-block bg-slate-100 text-slate-600 text-xs font-semibold px-3 py-1 rounded-full mb-4">
          {QUESTIONS[current].label}
        </div>
        <p className="text-lg text-slate-800 font-medium leading-relaxed mb-8">{QUESTIONS[current].question}</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {SCALE.map(opt => (
            <button key={opt.value} onClick={() => handleAnswer(current, opt.value)}
              className={`p-3 rounded-xl border-2 text-sm font-medium transition-all text-left ${
                answers[current] === opt.value ? opt.color + ' border-current scale-[1.02]' : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-emerald-300'
              }`}>
              <span className="block text-lg font-bold mb-0.5">{opt.value}</span>
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between">
        <button onClick={() => setCurrent(c => Math.max(0, c-1))} disabled={current === 0}
          className="flex items-center gap-2 text-gray-500 hover:text-slate-800 disabled:opacity-30 font-medium transition-colors">
          <ChevronLeft className="w-4 h-4" /> Previous
        </button>
        {current < QUESTIONS.length - 1 ? (
          <button onClick={() => setCurrent(c => c + 1)} disabled={answers[current] === undefined}
            className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-40 text-white font-semibold px-6 py-2.5 rounded-xl transition-colors">
            Next <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button onClick={submit} disabled={answered < QUESTIONS.length || loading}
            className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-white font-semibold px-6 py-2.5 rounded-xl transition-colors">
            {loading ? 'Calculating...' : 'View Results'}
          </button>
        )}
      </div>
    </div>
  )

  if (step === 2) {
    if (!result) return <ResultsGate toolName="ESG Readiness Score" />
    return (
      <div className="max-w-4xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">Your ESG Readiness Results</h2>
        <ScoreDashboard result={result} toolName="ESG Readiness Score" />
      </div>
    )
  }
}