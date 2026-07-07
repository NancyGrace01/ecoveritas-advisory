import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import ScoreDashboard from '../../components/tools/ScoreDashboard'
import ResultsGate from '../../components/ui/ResultsGate'
import api from '../../utils/api'
import { useAuth } from '../../context/AuthContext'
import { Zap, Car, Plane, Building } from 'lucide-react'

const SECTIONS = [
  {
    key: 'scope1', label: 'Scope 1 — Direct Emissions', icon: Building, color: 'red',
    fields: [
      { key: 'natural_gas', label: 'Natural Gas', unit: 'kWh/year', placeholder: 'e.g. 50000' },
      { key: 'diesel', label: 'Diesel (company vehicles)', unit: 'litres/year', placeholder: 'e.g. 2000' },
      { key: 'petrol', label: 'Petrol (company vehicles)', unit: 'litres/year', placeholder: 'e.g. 1500' },
      { key: 'lpg', label: 'LPG', unit: 'litres/year', placeholder: 'e.g. 500' },
    ]
  },
  {
    key: 'scope2', label: 'Scope 2 — Purchased Energy', icon: Zap, color: 'orange',
    fields: [
      { key: 'electricity_qatar', label: 'Electricity (Qatar grid)', unit: 'kWh/year', placeholder: 'e.g. 120000' },
    ]
  },
  {
    key: 'scope3', label: 'Scope 3 — Value Chain', icon: Car, color: 'blue',
    fields: [
      { key: 'car_commute', label: 'Employee car commuting', unit: 'km/year (total all staff)', placeholder: 'e.g. 200000' },
      { key: 'taxi', label: 'Business taxi / rideshare', unit: 'km/year', placeholder: 'e.g. 5000' },
      { key: 'bus', label: 'Bus travel', unit: 'km/year', placeholder: 'e.g. 10000' },
      { key: 'flight_domestic', label: 'Domestic flights', unit: 'km/year', placeholder: 'e.g. 15000' },
      { key: 'flight_short_haul', label: 'Short-haul flights (<3700km)', unit: 'km/year', placeholder: 'e.g. 30000' },
      { key: 'flight_long_haul', label: 'Long-haul flights (>3700km)', unit: 'km/year', placeholder: 'e.g. 50000' },
      { key: 'homeworking', label: 'Homeworking', unit: 'hours/year (total all staff)', placeholder: 'e.g. 10000' },
      { key: 'water', label: 'Water consumption', unit: 'litres/year', placeholder: 'e.g. 500000' },
    ]
  }
]

const colorMap = { red: 'bg-red-50 border-red-200 text-red-700', orange: 'bg-orange-50 border-orange-200 text-orange-700', blue: 'bg-blue-50 border-blue-200 text-blue-700' }

export default function CarbonFootprint() {
  const { isAuthenticated } = useAuth()
  const [inputs, setInputs] = useState({})
  const [loading, setLoading] = useState(false)
  const location = useLocation()
  const [submitted, setSubmitted] = useState(!!location.state?.preloadedResult)
  const [result, setResult] = useState(location.state?.preloadedResult || null)

  const handleInput = (key, value) => setInputs(prev => ({ ...prev, [key]: parseFloat(value) || 0 }))

  const submit = async () => {
    setLoading(true)
    try {
      const res = await api.post('/tools/submit/carbon_footprint/', { answers: inputs })
      if (res.data.requires_auth) { setSubmitted(true); setResult(null) }
      else { setResult(res.data); setSubmitted(true) }
    } catch { setSubmitted(true) }
    finally { setLoading(false) }
  }

  if (submitted && !result) return <ResultsGate toolName="Business Carbon Footprint Calculator" />
  if (submitted && result) return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Your Carbon Footprint Results</h2>
      <ScoreDashboard result={result} toolName="Business Carbon Footprint Calculator" />
    </div>
  )

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <div className="text-center mb-10">
        <span className="inline-block bg-emerald-100 text-emerald-700 text-xs font-semibold px-3 py-1 rounded-full mb-4">FREE TOOL</span>
        <h1 className="text-4xl font-bold text-slate-900 mb-3">Business Carbon Footprint Calculator</h1>
        <p className="text-gray-500">Calculate your organisation's Scope 1, 2, and 3 greenhouse gas emissions using DEFRA 2024 emission factors.</p>
      </div>
      <div className="space-y-6">
        {SECTIONS.map(section => {
          const Icon = section.icon
          return (
            <div key={section.key} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className={`flex items-center gap-3 px-6 py-4 border-b ${colorMap[section.color]}`}>
                <Icon className="w-5 h-5" />
                <span className="font-semibold">{section.label}</span>
              </div>
              <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {section.fields.map(f => (
                  <div key={f.key}>
                    <label className="block text-sm font-medium text-slate-700 mb-1">{f.label}</label>
                    <div className="flex rounded-lg border border-gray-200 overflow-hidden focus-within:ring-2 focus-within:ring-emerald-400">
                      <input type="number" min="0" placeholder={f.placeholder}
                        onChange={e => handleInput(f.key, e.target.value)}
                        className="flex-1 px-3 py-2 text-sm outline-none" />
                      <span className="bg-gray-50 text-gray-500 text-xs px-3 py-2 border-l border-gray-200 flex items-center">{f.unit}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
      <button onClick={submit} disabled={loading}
        className="w-full mt-8 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white font-bold py-4 rounded-xl text-lg transition-colors">
        {loading ? 'Calculating...' : 'Calculate My Carbon Footprint'}
      </button>
    </div>
  )
}