import { useState } from 'react'
import { ExternalLink } from 'lucide-react'

const EMERALD = '#2ECC71'
const CARD = '#111118'
const BORDER = '#1E1E2E'
const MUTED = '#8892A4'

const SCOPE1_ITEMS = [
  { id:'natural_gas',      label:'Natural Gas (m³/year)',             factor: 2.02  },
  { id:'diesel',           label:'Diesel fuel (litres/year)',          factor: 2.68  },
  { id:'petrol',           label:'Petrol/Gasoline (litres/year)',      factor: 2.31  },
  { id:'lpg',              label:'LPG (litres/year)',                  factor: 1.56  },
  { id:'company_vehicles', label:'Company vehicle fuel (litres/year)', factor: 2.50  },
]
const SCOPE2_ITEMS = [
  { id:'electricity',      label:'Electricity consumed (kWh/year)',    factor: 0.58  },
  { id:'district_cooling', label:'District cooling (kWh/year)',        factor: 0.35  },
]
const SCOPE3_ITEMS = [
  { id:'air_travel',       label:'Air travel (km/year)',               factor: 0.115 },
  { id:'business_travel',  label:'Ground business travel (km/year)',   factor: 0.17  },
  { id:'waste',            label:'Waste generated (tonnes/year)',      factor: 467   },
  { id:'water',            label:'Water consumption (m³/year)',        factor: 0.34  },
]

function InputRow({ item, value, onChange }) {
  return (
    <div className="flex items-center gap-4 py-2.5 border-b last:border-0" style={{ borderColor: BORDER }}>
      <label className="text-sm flex-1" style={{ color: MUTED }}>{item.label}</label>
      <input type="number" min="0" value={value || ''}
        onChange={e => onChange(item.id, parseFloat(e.target.value) || 0)}
        className="w-32 border rounded-lg px-3 py-1.5 text-sm text-right outline-none"
        style={{ backgroundColor: '#0A0A0F', borderColor: BORDER, color: '#FFF' }}
        placeholder="0" />
    </div>
  )
}

export default function CarbonFootprint() {
  const [inputs, setInputs] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const set = (id, val) => setInputs(prev => ({ ...prev, [id]: val }))

  const scope1 = SCOPE1_ITEMS.reduce((s, i) => s + (inputs[i.id] || 0) * i.factor, 0)
  const scope2 = SCOPE2_ITEMS.reduce((s, i) => s + (inputs[i.id] || 0) * i.factor, 0)
  const scope3 = SCOPE3_ITEMS.reduce((s, i) => s + (inputs[i.id] || 0) * i.factor, 0)
  const total = scope1 + scope2 + scope3
  const fmt = n => n.toLocaleString(undefined, { maximumFractionDigits: 0 })

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-white mb-2">Business Carbon Footprint Calculator</h1>
        <p className="text-sm" style={{ color: MUTED }}>
          Calculate your organisation's Scope 1, 2, and 3 greenhouse gas emissions using DEFRA 2024 emission factors adapted for the Qatar and GCC market.
        </p>
      </div>

      {!submitted ? (
        <div className="space-y-4">
          {[
            { title:'Scope 1 — Direct Emissions',          items: SCOPE1_ITEMS, color:'#EF4444' },
            { title:'Scope 2 — Indirect Energy Emissions', items: SCOPE2_ITEMS, color:'#F59E0B' },
            { title:'Scope 3 — Value Chain Emissions',     items: SCOPE3_ITEMS, color:'#3B82F6' },
          ].map(scope => (
            <div key={scope.title} className="rounded-2xl border overflow-hidden" style={{ backgroundColor: CARD, borderColor: BORDER }}>
              <div className="px-5 py-3 border-b flex items-center gap-3" style={{ borderColor: BORDER, backgroundColor: 'rgba(0,0,0,0.2)' }}>
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: scope.color }} />
                <h3 className="font-bold text-white text-sm">{scope.title}</h3>
              </div>
              <div className="px-5 py-2">
                {scope.items.map(item => <InputRow key={item.id} item={item} value={inputs[item.id]} onChange={set} />)}
              </div>
            </div>
          ))}

          <div className="rounded-2xl border p-5 flex items-center justify-between" style={{ backgroundColor: '#0D0D15', borderColor: EMERALD + '40' }}>
            <div>
              <p className="text-xs font-semibold mb-0.5" style={{ color: MUTED }}>Estimated Total Footprint</p>
              <p className="text-3xl font-black" style={{ color: EMERALD }}>{fmt(total)} <span className="text-lg">kg CO₂e</span></p>
            </div>
            <button onClick={() => setSubmitted(true)}
              className="px-6 py-3 rounded-xl font-black text-sm"
              style={{ backgroundColor: EMERALD, color: '#000' }}>
              Get Full Report
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <button onClick={() => setSubmitted(false)} className="text-sm font-semibold" style={{ color: MUTED }}>
            ← Recalculate
          </button>
          <div className="rounded-2xl border p-8 text-center" style={{ backgroundColor: '#0D0D15', borderColor: EMERALD + '40' }}>
            <p className="text-sm mb-2" style={{ color: MUTED }}>Your Total Carbon Footprint</p>
            <p className="text-5xl font-black mb-1" style={{ color: EMERALD }}>{fmt(total)}</p>
            <p className="text-lg font-bold mb-6" style={{ color: MUTED }}>kg CO₂e per year</p>
            <div className="grid grid-cols-3 gap-4">
              {[['Scope 1', scope1, '#EF4444'],['Scope 2', scope2, '#F59E0B'],['Scope 3', scope3, '#3B82F6']].map(([l,v,c]) => (
                <div key={l} className="rounded-xl p-4" style={{ backgroundColor: c + '15' }}>
                  <p className="text-xs font-bold mb-1" style={{ color: c }}>{l}</p>
                  <p className="text-xl font-black text-white">{fmt(v)}</p>
                  <p className="text-xs" style={{ color: MUTED }}>kg CO₂e</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border p-8 text-center" style={{ backgroundColor: '#0D1B12', borderColor: EMERALD + '40' }}>
            <h3 className="text-xl font-black text-white mb-2">Ready to Reduce Your Footprint?</h3>
            <p className="text-sm mb-6" style={{ color: MUTED }}>Get detailed emissions analysis, reduction pathways, and IFRS S2 disclosure support on Ecoreporting.</p>
            <a href="https://ecoreporting.org" target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-black text-base"
              style={{ backgroundColor: EMERALD, color: '#000' }}>
              Start Free Trial on Ecoreporting <ExternalLink style={{ width: 16, height: 16 }} />
            </a>
          </div>
        </div>
      )}
    </div>
  )
}