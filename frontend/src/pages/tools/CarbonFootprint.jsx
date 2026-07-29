/**
 * CarbonFootprint.jsx — Ecoveritas Advisory
 * Standalone Scope 1/2/3 GHG Protocol carbon footprint calculator.
 * Built in-house (not routed through Ecoreporting) per client request, Jul 2026 —
 * modelled on the EcoLedger calculator reference (calculator.theecoledger.com)
 * with full category parity: Scope 1 (stationary/mobile/fugitive/process),
 * Scope 2 (location & market-based), Scope 3 (Cat 1,3,4,5,6,7,9,11),
 * sector benchmarking, reduction scenarios, carbon pricing, and CSV/PDF export.
 *
 * Lead capture: none required to explore. Name + email requested only to
 * unlock CSV / PDF export (per client direction).
 */
import { useState, useEffect, useRef } from 'react'
import {
  Leaf, X, Lock, Download, FileDown, Info, ChevronDown, ChevronUp, Check,
  Flame, Zap, Globe2, RotateCcw,
} from 'lucide-react'

const EMERALD = '#2ECC71'
const BG      = '#0A0A0F'
const CARD    = '#111118'
const CARD2   = '#1A1A24'
const BORDER  = '#1E1E2E'
const MUTED   = '#8892A4'
const WHITE   = '#FFFFFF'
const RED     = '#EF4444'
const AMBER   = '#F59E0B'
const BLUE    = '#3B82F6'

const STORAGE_KEY = 'ecoveritas_carbon_footprint_v1'

/* ---------------------------------------------------------------------
 * Reference data
 * ------------------------------------------------------------------- */

/* Sector list verified directly against the live EcoLedger calculator
 * (calculator.theecoledger.com), Jul 2026.
 *
 * Benchmark tCO2e/$m-revenue figures — sourcing:
 * 'general' (32.0) is EcoLedger's own confirmed figure, taken directly from
 * their live tool. 8 sectors below are grounded in real company-level data:
 * Crisóstomo, R. (2022), "Measuring Transition Risk in Investment Funds,"
 * CNMV Working Paper — Table 7, mean CO2 intensity by NACE code, n=4,621
 * issuers, sourced from Refinitiv/Bloomberg/MSCI (arxiv.org/pdf/2210.15329).
 * IMPORTANT: that dataset measures Scope 1+2 only, not Scope 1+2+3 like
 * EcoLedger's own benchmark and this tool's "your intensity" figure — so the
 * raw NACE averages aren't on a comparable scale. We rescaled them by the
 * ratio between EcoLedger's confirmed general-sector figure (32.0) and the
 * CNMV dataset's own "all issuers" blended average (257.6), preserving the
 * real relative spread between sectors while anchoring the absolute level
 * to the one number we know is correct. See Method, Sources & Limitations
 * below — even so, comparing a Scope 1+2-derived benchmark against a
 * Scope 1+2+3 "your intensity" figure understates true relative performance,
 * since Scope 3 is usually the largest share of the total.
 * The remaining 6 sectors (financial, technology, healthcare, hospitality,
 * education, professional) have no clean NACE match in that dataset —
 * financial services isn't covered at all, and tech/professional services
 * are bundled into an undifferentiated "Other" bucket — so those stay as
 * our own working estimates, same as before. */
const SECTORS = [
  { key: 'general',      label: 'General / multi-sector',                          benchmark: 32.0,  sourced: true  },
  { key: 'energy',       label: 'Energy & Utilities (oil, gas, power, water)',      benchmark: 104.9, sourced: true  },
  { key: 'manufacturing', label: 'Manufacturing & Industrial',                     benchmark: 56.1,  sourced: true  },
  { key: 'financial',    label: 'Financial Services (banking, insurance, asset mgmt)', benchmark: 8.5, sourced: false },
  { key: 'real_estate',  label: 'Real Estate & Construction',                      benchmark: 10.8,  sourced: true  },
  { key: 'transport',    label: 'Transport & Logistics',                           benchmark: 122.6, sourced: true  },
  { key: 'agriculture',  label: 'Agriculture, Forestry & Land Use',                benchmark: 76.9,  sourced: true  },
  { key: 'retail',       label: 'Retail & Consumer Goods',                         benchmark: 6.6,   sourced: true  },
  { key: 'technology',   label: 'Technology, Media & Telecom',                     benchmark: 12.0,  sourced: false },
  { key: 'healthcare',   label: 'Healthcare & Pharmaceuticals',                    benchmark: 18.0,  sourced: false },
  { key: 'hospitality',  label: 'Hospitality, Travel & Leisure',                   benchmark: 55.0,  sourced: false },
  { key: 'mining',       label: 'Mining, Metals & Materials',                      benchmark: 113.5, sourced: true  },
  { key: 'education',    label: 'Education & Public Sector',                       benchmark: 15.0,  sourced: false },
  { key: 'professional', label: 'Professional Services (legal, consulting)',       benchmark: 6.5,   sourced: false },
]

const REPORTING_PERIODS = [
  'FY 2025 (Jan–Dec)', 'FY 2024', 'FY 2026 (in progress)', 'Custom / other',
]

/* First 8 regions + factors match the live EcoLedger tool exactly.
 * The 4 GCC entries after the divider are our own addition for the Qatar/GCC
 * client base — not on EcoLedger, factors are working estimates, labelled
 * distinctly in the dropdown below so it's clear they're an Ecoveritas extra. */
const GRID_REGIONS = [
  { key: 'uk',      label: 'United Kingdom',        factor: 0.13096 },
  { key: 'eu',      label: 'European Union average', factor: 0.2760 },
  { key: 'us',      label: 'United States average',  factor: 0.3710 },
  { key: 'china',   label: 'China',                  factor: 0.5820 },
  { key: 'india',   label: 'India',                  factor: 0.7080 },
  { key: 'brazil',  label: 'Brazil',                 factor: 0.1050 },
  { key: 'nordic',  label: 'Norway / Iceland',        factor: 0.0400 },
  { key: 'other',   label: 'Other / global average',  factor: 0.2500 },
  { key: 'qatar',   label: 'Qatar (Ecoveritas)',      factor: 0.4750 },
  { key: 'uae',     label: 'United Arab Emirates (Ecoveritas)', factor: 0.4200 },
  { key: 'saudi',   label: 'Saudi Arabia (Ecoveritas)', factor: 0.5900 },
  { key: 'gcc',     label: 'GCC average (Ecoveritas)',  factor: 0.4900 },
]

const REFRIGERANTS = [
  { key: 'R-410A',      gwp: 2088 },
  { key: 'R-134a',      gwp: 1430 },
  { key: 'R-32',        gwp: 675  },
  { key: 'R-404A',      gwp: 3922 },
  { key: 'R-407C',      gwp: 1774 },
  { key: 'R-1234yf',    gwp: 4    },
  { key: 'R-744 / CO2', gwp: 1    },
]

const EVIDENCE_TYPES = [
  'No formal evidence', 'REGO certificates (UK)', 'Guarantees of Origin (EU)',
  'RECs / I-RECs', 'PPA — physical or virtual', 'On-site own generation',
  'Green tariff (utility, supplier-specific factor)',
]


const CAT1_INDUSTRIES = [
  { key: 'it_saas',       label: 'IT services / SaaS',    factor: 0.07 },
  { key: 'professional',  label: 'Professional services', factor: 0.20 },
  { key: 'general_office', label: 'General office',       factor: 0.30 },
  { key: 'manufacturing', label: 'Manufacturing',         factor: 0.45 },
  { key: 'food_beverage', label: 'Food & beverage',       factor: 0.55 },
  { key: 'construction',  label: 'Construction',          factor: 0.65 },
]

const RUN_MODES = [
  { key: 'current',  label: 'Current state',              reduction: 0    },
  { key: 'minus10',  label: '−10%',                        reduction: 0.10 },
  { key: 'target20', label: '−20% target',                 reduction: 0.20 },
  { key: 'sbti',     label: 'SBTi 1.5°C path (−42%)',       reduction: 0.42 },
  { key: 'netzero',  label: 'Net-zero pathway (−90%)',      reduction: 0.90 },
]

const DENOM_KEYS = [
  { key: 'revenue',  label: '$m revenue', suffix: 'tCO₂e / $m revenue' },
  { key: 'fte',      label: 'FTE',        suffix: 'tCO₂e / employee'   },
  { key: 'aum',      label: '$m AUM',     suffix: 'tCO₂e / $m AUM'     },
  { key: 'floor',    label: 'm² floor',   suffix: 'tCO₂e / m² floor'   },
]

/* Editable line items: id, group, label, sub, unit, factorUnit, default qty, default factor */
const ITEMS = [
  // Scope 1 — stationary combustion
  { id: 'natural_gas',      group: 's1_stationary', label: 'Natural gas',                 sub: 'heating, hot water, kitchen', unit: 'kWh / year',    factorUnit: 'kg CO₂e / kWh',    qty: 180000, factor: 0.18231 },
  { id: 'heating_oil',      group: 's1_stationary', label: 'Heating oil / kerosene',       sub: 'off-grid sites',              unit: 'litres / year', factorUnit: 'kg CO₂e / litre',  qty: 0,      factor: 2.54016 },
  { id: 'lpg',               group: 's1_stationary', label: 'LPG / propane',                sub: 'cylinders, boilers, kitchens',unit: 'litres / year', factorUnit: 'kg CO₂e / litre',  qty: 0,      factor: 1.55713 },
  { id: 'generator_diesel', group: 's1_stationary', label: 'Generator / on-site diesel',   sub: 'backup power, plant',         unit: 'litres / year', factorUnit: 'kg CO₂e / litre',  qty: 0,      factor: 2.66155 },

  // Scope 1 — mobile combustion (fleet)
  { id: 'fleet_petrol',     group: 's1_mobile', label: 'Fleet petrol',       sub: '',                              unit: 'litres / year', factorUnit: 'kg CO₂e / litre', qty: 0,    factor: 2.075   },
  { id: 'fleet_diesel',     group: 's1_mobile', label: 'Fleet diesel',       sub: '',                              unit: 'litres / year', factorUnit: 'kg CO₂e / litre', qty: 6500, factor: 2.58354 },
  { id: 'aviation_marine',  group: 's1_mobile', label: 'Aviation / marine fuel', sub: 'if you operate aircraft / vessels', unit: 'litres / year', factorUnit: 'kg CO₂e / litre', qty: 0, factor: 2.54269 },

  // Scope 2 — energy purchased (electricity factor is seeded from grid region, still editable)
  { id: 'purchased_electricity', group: 's2', label: 'Purchased electricity', sub: 'all sites combined', unit: 'kWh / year', factorUnit: 'kg CO₂e / kWh', qty: 320000, factor: 0.13096 },
  { id: 'district_heat',         group: 's2', label: 'District heat / steam', sub: '',                  unit: 'kWh / year', factorUnit: 'kg CO₂e / kWh', qty: 0,      factor: 0.17529 },
  { id: 'district_cooling',      group: 's2', label: 'District cooling',      sub: '',                  unit: 'kWh / year', factorUnit: 'kg CO₂e / kWh', qty: 0,      factor: 0.541   },

  // Scope 3 — Cat 1 purchased goods & services (purchased_goods factor set by industry selector)
  { id: 'purchased_goods', group: 's3_cat1', label: 'Purchased goods & services', sub: 'non-capital procurement spend', unit: '$ / year', factorUnit: 'kg CO₂e / $', qty: 3500000, factor: 0.30 },
  { id: 'capital_goods',   group: 's3_cat1', label: 'Capital goods',              sub: 'Cat 2 — equipment, fit-outs',   unit: '$ / year', factorUnit: 'kg CO₂e / $', qty: 0,       factor: 0.34 },

  // Scope 3 — Cat 6 business travel
  { id: 'flights_short', group: 's3_cat6', label: 'Flights — short-haul', sub: '< 1500 km, economy', unit: 'passenger.km', factorUnit: 'kg CO₂e / p.km', qty: 180000, factor: 0.12576 },
  { id: 'flights_long',  group: 's3_cat6', label: 'Flights — long-haul',  sub: '> 3700 km',           unit: 'passenger.km', factorUnit: 'kg CO₂e / p.km', qty: 80000,  factor: 0.11704 },
  { id: 'rail_eurostar', group: 's3_cat6', label: 'Rail / Eurostar',      sub: '',                    unit: 'passenger.km', factorUnit: 'kg CO₂e / p.km', qty: 20000,  factor: 0.03092 },
  { id: 'hotel_nights',  group: 's3_cat6', label: 'Hotel nights',         sub: '',                    unit: 'room-nights',  factorUnit: 'kg CO₂e / night', qty: 900,    factor: 14      },

  // Scope 3 — Cat 7 employee commuting
  { id: 'commuting_car',     group: 's3_cat7', label: 'Commuting (avg car)',           sub: 'all staff combined per year',        unit: 'passenger.km', factorUnit: 'kg CO₂e / p.km', qty: 350000, factor: 0.17265 },
  { id: 'commuting_transit', group: 's3_cat7', label: 'Commuting (rail / bus / tube)', sub: '',                                   unit: 'passenger.km', factorUnit: 'kg CO₂e / p.km', qty: 120000, factor: 0.041   },
  { id: 'wfh_allowance',     group: 's3_cat7', label: 'Home-working day allowance',    sub: 'Cat 7 — typical 1.7 kg / WFH day',   unit: 'WFH days / year', factorUnit: 'kg CO₂e / day', qty: 0, factor: 1.7 },

  // Scope 3 — Cat 4 / 9 freight & logistics
  { id: 'upstream_freight',   group: 's3_cat49', label: 'Upstream freight (HGV)', sub: 'Cat 4 — inbound goods',        unit: 'tonne.km', factorUnit: 'kg CO₂e / t.km', qty: 0, factor: 0.10356 },
  { id: 'downstream_freight', group: 's3_cat49', label: 'Downstream freight',     sub: 'Cat 9 — outbound to customer', unit: 'tonne.km', factorUnit: 'kg CO₂e / t.km', qty: 0, factor: 0.10356 },

  // Scope 3 — Cat 5 waste & water
  { id: 'waste_landfill', group: 's3_cat5', label: 'Waste to landfill', sub: '', unit: 'tonnes / year', factorUnit: 'kg CO₂e / tonne', qty: 8,  factor: 497.28993 },
  { id: 'waste_recycled', group: 's3_cat5', label: 'Waste recycled',   sub: '', unit: 'tonnes / year', factorUnit: 'kg CO₂e / tonne', qty: 22, factor: 4.65358   },
  { id: 'water_supply',   group: 's3_cat5', label: 'Water supply & treatment', sub: '', unit: 'm³ / year', factorUnit: 'kg CO₂e / m³', qty: 0, factor: 0.36218 },

  // Scope 3 — sector-specific (Cat 11)
  { id: 'sold_products', group: 's3_cat11', label: 'Use of sold products (Cat 11)', sub: 'Energy use of products you sell over their lifetime', unit: 'unit / year', factorUnit: 'kg CO₂e / unit', qty: 0, factor: 0 },
]

const ITEM_BY_ID = Object.fromEntries(ITEMS.map(it => [it.id, it]))

function buildDefaultValues() {
  const v = {}
  ITEMS.forEach(it => { v[it.id] = { qty: it.qty, factor: it.factor } })
  v.refrigerant = { qty: 0, gas: 'R-410A', factor: 2088 }
  v.process = { qty: 0 }
  v.biogenic = { qty: 0 }
  v.wtt_fleet = { factor: 0.21 }
  v.wtt_stationary = { factor: 0.16 }
  v.td_losses = { factor: 0.01299 }
  v.financed_emissions = { factor: 45 }
  return v
}

const fmt = (n, d = 2) => (Number.isFinite(n) ? n.toLocaleString(undefined, { minimumFractionDigits: d, maximumFractionDigits: d }) : '0.00')
const fmt0 = n => (Number.isFinite(n) ? n.toLocaleString(undefined, { maximumFractionDigits: 0 }) : '0')

/* ---------------------------------------------------------------------
 * Small building blocks
 * ------------------------------------------------------------------- */

function NumInput({ value, onChange, disabled, width = 110, align = 'right' }) {
  return (
    <input
      type="number"
      value={value === 0 ? 0 : (value || '')}
      onChange={e => onChange(e.target.value === '' ? 0 : parseFloat(e.target.value))}
      disabled={disabled}
      style={{
        width, padding: '8px 10px', borderRadius: 8, border: `1px solid ${BORDER}`,
        backgroundColor: disabled ? '#0D0D12' : '#0A0A0F', color: disabled ? MUTED : WHITE,
        fontSize: 13, textAlign: align, outline: 'none', opacity: disabled ? 0.6 : 1,
      }}
    />
  )
}

function Row({ label, sub, unitLabel, factorUnitLabel, qtyNode, factorNode, tco2e }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr 1fr 0.8fr', gap: 16, alignItems: 'center', padding: '12px 0', borderBottom: `1px solid ${BORDER}` }}>
      <div>
        <div style={{ fontSize: 13.5, fontWeight: 700, color: WHITE }}>{label}</div>
        {sub && <div style={{ fontSize: 11.5, color: MUTED, marginTop: 2 }}>{sub}</div>}
      </div>
      <div>
        {qtyNode}
        {unitLabel && <div style={{ fontSize: 10.5, color: MUTED, marginTop: 4 }}>{unitLabel}</div>}
      </div>
      <div>
        {factorNode}
        {factorUnitLabel && <div style={{ fontSize: 10.5, color: MUTED, marginTop: 4 }}>{factorUnitLabel}</div>}
      </div>
      <div style={{ textAlign: 'right', fontSize: 14, fontWeight: 800, color: WHITE }}>{fmt(tco2e)}</div>
    </div>
  )
}

function CategoryBlock({ eyebrow, children }) {
  return (
    <div style={{ marginBottom: 8 }}>
      <div style={{ fontSize: 11, fontWeight: 800, color: MUTED, letterSpacing: '0.08em', marginBottom: 4, marginTop: 22 }}>{eyebrow}</div>
      {children}
    </div>
  )
}

function WarnBanner({ show, children }) {
  if (!show) return null
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, backgroundColor: AMBER + '12', border: `1px solid ${AMBER}35`, borderRadius: 8, padding: '8px 12px', margin: '-4px 0 10px', fontSize: 11.5, color: AMBER, lineHeight: 1.5 }}>
      <Info style={{ width: 13, height: 13, flexShrink: 0, marginTop: 1 }} />
      <span>{children}</span>
    </div>
  )
}

function SectionCard({ icon: Icon, color, tag, title, sub, total, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div style={{ backgroundColor: CARD, borderRadius: 16, border: `1px solid ${BORDER}`, marginBottom: 20, overflow: 'hidden' }}>
      <button onClick={() => setOpen(o => !o)}
        style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 22px', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, backgroundColor: color + '20', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Icon style={{ width: 18, height: 18, color }} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 15, fontWeight: 800, color: WHITE }}>{title}</span>
              <span style={{ fontSize: 10, fontWeight: 700, color, backgroundColor: color + '18', padding: '2px 8px', borderRadius: 6 }}>{tag}</span>
            </div>
            <div style={{ fontSize: 12, color: MUTED, marginTop: 2 }}>{sub}</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color }}>{fmt(total)} tCO₂e</span>
          {open ? <ChevronUp style={{ width: 16, height: 16, color: MUTED }} /> : <ChevronDown style={{ width: 16, height: 16, color: MUTED }} />}
        </div>
      </button>
      {open && <div style={{ padding: '0 22px 20px' }}>{children}</div>}
    </div>
  )
}

/* ---------------------------------------------------------------------
 * Main component
 * ------------------------------------------------------------------- */

export default function CarbonFootprint() {
  const [loaded, setLoaded] = useState(false)
  const [sampleMode, setSampleMode] = useState(true)
  const [dismissedSampleBanner, setDismissedSampleBanner] = useState(false)

  const [sector, setSector] = useState('general')
  const [period, setPeriod] = useState(REPORTING_PERIODS[0])
  const [headcount, setHeadcount] = useState(120)
  const [revenue, setRevenue] = useState(25)
  const [aum, setAum] = useState(0)
  const [floorArea, setFloorArea] = useState(0)
  const [carbonPrice, setCarbonPrice] = useState(80)
  const [showAdvanced, setShowAdvanced] = useState(false)

  const [gridRegion, setGridRegion] = useState('uk')
  const [reportMethod, setReportMethod] = useState('location')
  const [renewablePct, setRenewablePct] = useState(0)
  const [evidenceType, setEvidenceType] = useState('No formal evidence')
  const [industry, setIndustry] = useState('general_office')
  const [runMode, setRunMode] = useState('current')
  const [intensityDenom, setIntensityDenom] = useState('revenue')

  const [v, setV] = useState(buildDefaultValues())

  const [unlocked, setUnlocked] = useState(false)
  const [showUnlockModal, setShowUnlockModal] = useState(false)
  const [pendingAction, setPendingAction] = useState(null) // 'csv' | 'pdf'
  const [lead, setLead] = useState({ name: '', email: '', role: '' })
  const [unlockSending, setUnlockSending] = useState(false)
  const [pdfGenerating, setPdfGenerating] = useState(false)
  const reportRef = useRef(null)

  // ---- load from localStorage once ----
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const saved = JSON.parse(raw)
        if (saved.v) {
          // Merge onto fresh defaults rather than replacing wholesale — protects
          // against older saved data missing keys added in later versions of
          // this tool (e.g. financed_emissions), which would otherwise leave
          // v[id] undefined and crash on first render.
          setV(prev => {
            const defaults = buildDefaultValues()
            const merged = { ...defaults }
            Object.keys(defaults).forEach(id => {
              if (saved.v[id]) merged[id] = { ...defaults[id], ...saved.v[id] }
            })
            return merged
          })
        }
        if (saved.org) {
          setSector(saved.org.sector ?? 'general')
          setPeriod(saved.org.period ?? REPORTING_PERIODS[0])
          setHeadcount(saved.org.headcount ?? 120)
          setRevenue(saved.org.revenue ?? 25)
          setAum(saved.org.aum ?? 0)
          setFloorArea(saved.org.floorArea ?? 0)
          setCarbonPrice(saved.org.carbonPrice ?? 80)
        }
        if (saved.gridRegion) setGridRegion(saved.gridRegion)
        if (saved.reportMethod) setReportMethod(saved.reportMethod)
        if (typeof saved.renewablePct === 'number') setRenewablePct(saved.renewablePct)
        if (saved.evidenceType) setEvidenceType(saved.evidenceType)
        if (saved.industry) setIndustry(saved.industry)
        if (typeof saved.sampleMode === 'boolean') setSampleMode(saved.sampleMode)
        if (typeof saved.unlocked === 'boolean') setUnlocked(saved.unlocked)
      }
    } catch (e) { /* ignore corrupt storage */ }
    setLoaded(true)
  }, [])

  // ---- persist to localStorage (debounced) ----
  useEffect(() => {
    if (!loaded) return
    const t = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          v, org: { sector, period, headcount, revenue, aum, floorArea, carbonPrice },
          gridRegion, reportMethod, renewablePct, evidenceType, industry, sampleMode, unlocked,
        }))
      } catch (e) { /* storage full / unavailable — fail silently */ }
    }, 400)
    return () => clearTimeout(t)
  }, [v, sector, period, headcount, revenue, aum, floorArea, carbonPrice, gridRegion, reportMethod, renewablePct, evidenceType, industry, sampleMode, unlocked, loaded])

  const setQty = (id, qty) => { setV(prev => ({ ...prev, [id]: { ...prev[id], qty } })); setSampleMode(false) }
  const setFactor = (id, factor) => { setV(prev => ({ ...prev, [id]: { ...prev[id], factor } })); setSampleMode(false) }

  const disabled = runMode !== 'current'
  const runReduction = RUN_MODES.find(r => r.key === runMode)?.reduction ?? 0

  const enterOwnData = () => {
    setSampleMode(false)
    setDismissedSampleBanner(true)
    setV(prev => {
      const next = { ...prev }
      ITEMS.forEach(it => { next[it.id] = { ...next[it.id], qty: 0 } })
      next.refrigerant = { ...next.refrigerant, qty: 0 }
      next.process = { qty: 0 }
      next.biogenic = { qty: 0 }
      return next
    })
  }

  const resetSample = () => { setV(buildDefaultValues()); setSampleMode(true); setDismissedSampleBanner(false) }

  // ---- selecting a grid region seeds (but doesn't lock) the electricity factor ----
  const applyGridRegion = key => {
    setGridRegion(key)
    const region = GRID_REGIONS.find(r => r.key === key)
    if (region) setFactor('purchased_electricity', region.factor)
  }

  const applyIndustry = key => {
    setIndustry(key)
    const ind = CAT1_INDUSTRIES.find(i => i.key === key)
    if (ind) setFactor('purchased_goods', ind.factor)
  }

  const applyRefrigerantGas = gas => {
    const r = REFRIGERANTS.find(x => x.key === gas)
    setV(prev => ({ ...prev, refrigerant: { ...prev.refrigerant, gas, factor: r ? r.gwp : prev.refrigerant.factor } }))
  }

  /* ---- calculations ---- */
  const tco2eOf = id => {
    const item = ITEM_BY_ID[id]
    const val = v[id]
    if (!item || !val) return 0
    return (val.qty || 0) * (val.factor || 0) / 1000
  }
  const sumGroup = groupKey => ITEMS.filter(it => it.group === groupKey).reduce((s, it) => s + tco2eOf(it.id), 0)

  const s1Stationary = sumGroup('s1_stationary')
  const s1Mobile = sumGroup('s1_mobile')
  const s1Fugitive = (v.refrigerant.qty || 0) * (v.refrigerant.factor || 0) / 1000
  const s1Process = v.process.qty || 0
  const scope1 = s1Stationary + s1Mobile + s1Fugitive + s1Process

  const electricityLocationTco2e = tco2eOf('purchased_electricity')
  const hasValidEvidence = evidenceType !== 'No formal evidence'
  const marketOffset = (reportMethod === 'market' && hasValidEvidence)
    ? electricityLocationTco2e * ((renewablePct || 0) / 100)
    : 0
  const electricityReportedTco2e = electricityLocationTco2e - marketOffset
  const scope2 = electricityReportedTco2e + tco2eOf('district_heat') + tco2eOf('district_cooling')

  const wttFleet = s1Mobile * (v.wtt_fleet.factor || 0)
  const wttStationary = s1Stationary * (v.wtt_stationary.factor || 0)
  const tdLosses = (v.purchased_electricity.qty || 0) * (v.td_losses.factor || 0) / 1000
  const cat1 = sumGroup('s3_cat1')
  const cat3 = wttFleet + wttStationary + tdLosses
  const cat6 = sumGroup('s3_cat6')
  const cat7 = sumGroup('s3_cat7')
  const cat49 = sumGroup('s3_cat49')
  const cat5 = sumGroup('s3_cat5')
  const cat11 = sumGroup('s3_cat11')
  const cat15 = (aum || 0) * (v.financed_emissions.factor || 0) / 1000
  const scope3 = cat1 + cat3 + cat6 + cat7 + cat49 + cat5 + cat11 + cat15

  const rawTotal = scope1 + scope2 + scope3
  const mult = 1 - runReduction
  const total = rawTotal * mult
  const dScope1 = scope1 * mult, dScope2 = scope2 * mult, dScope3 = scope3 * mult

  const pct = x => (rawTotal > 0 ? Math.round((x / rawTotal) * 100) : 0)

  const denomValue = { revenue, fte: headcount, aum, floor: floorArea }[intensityDenom]
  const intensity = denomValue > 0 ? total / denomValue : 0
  const sectorInfo = SECTORS.find(s => s.key === sector)
  const aboveBenchmark = intensityDenom === 'revenue' && sectorInfo && intensity > sectorInfo.benchmark

  const carbonValue = total * carbonPrice

  /* ---- CSV export ---- */
  const buildCsv = () => {
    const lines = [
      ['Ecoveritas Advisory — Carbon Footprint Report'],
      ['Generated', new Date().toLocaleDateString()],
      ['Scenario', RUN_MODES.find(r => r.key === runMode)?.label],
      ['Total (tCO2e/year)', total.toFixed(2)],
      ['Scope 1', dScope1.toFixed(2)],
      ['Scope 2', dScope2.toFixed(2)],
      ['Scope 3', dScope3.toFixed(2)],
      [],
      ['Category', 'Item', 'Quantity', 'Unit', 'Emission Factor', 'Factor Unit', 'tCO2e'],
    ]
    ITEMS.forEach(it => {
      lines.push([it.group, it.label, v[it.id].qty, it.unit, v[it.id].factor, it.factorUnit, tco2eOf(it.id).toFixed(2)])
    })
    lines.push(['s1_fugitive', `Refrigerant top-ups (${v.refrigerant.gas})`, v.refrigerant.qty, 'kg', v.refrigerant.factor, 'GWP', s1Fugitive.toFixed(2)])
    lines.push(['s1_process', 'Process emissions', s1Process, 'tCO2e', '—', '—', s1Process.toFixed(2)])
    lines.push(['s2_market', `Market-based offset (${evidenceType})`, `${renewablePct}%`, 'renewable', '—', '—', (-marketOffset).toFixed(2)])
    lines.push(['s3_cat3', 'Well-to-tank — fleet fuels', '', 'auto', v.wtt_fleet.factor, '× fleet Scope 1', wttFleet.toFixed(2)])
    lines.push(['s3_cat3', 'Well-to-tank — stationary fuels', '', 'auto', v.wtt_stationary.factor, '× stationary Scope 1', wttStationary.toFixed(2)])
    lines.push(['s3_cat3', 'T&D losses — electricity', v.purchased_electricity.qty, 'kWh', v.td_losses.factor, 'kg CO2e / kWh', tdLosses.toFixed(2)])
    lines.push(['s3_cat15', 'Financed emissions (PCAF)', aum, '$m AUM', v.financed_emissions.factor, 'tCO2e / $m', cat15.toFixed(2)])
    lines.push(['memo', 'Biogenic CO2 (not in Scope 1 total)', v.biogenic.qty, 'tCO2e', '—', '—', (v.biogenic.qty || 0).toFixed(2)])

    const csv = lines.map(row => row.map(cell => {
      const s = String(cell ?? '')
      return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
    }).join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `ecoveritas-carbon-footprint-${new Date().toISOString().slice(0, 10)}.csv`
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }

  /* ---- PDF export (html2canvas + jsPDF, already in package.json) ---- */
  const buildPdf = async () => {
    if (!reportRef.current) return
    setPdfGenerating(true)
    try {
      const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
        import('html2canvas'),
        import('jspdf'),
      ])
      const canvas = await html2canvas(reportRef.current, { backgroundColor: '#0A0A0F', scale: 2 })
      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' })
      const pageWidth = pdf.internal.pageSize.getWidth()
      const pageHeight = pdf.internal.pageSize.getHeight()
      const imgWidth = pageWidth
      const imgHeight = (canvas.height * imgWidth) / canvas.width
      let heightLeft = imgHeight
      let position = 0
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
      heightLeft -= pageHeight
      while (heightLeft > 0) {
        position = heightLeft - imgHeight
        pdf.addPage()
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
        heightLeft -= pageHeight
      }
      pdf.save(`ecoveritas-carbon-footprint-${new Date().toISOString().slice(0, 10)}.pdf`)
    } catch (e) {
      alert('Could not generate the PDF. Please try again.')
    } finally {
      setPdfGenerating(false)
    }
  }

  const requestExport = kind => {
    if (unlocked) { kind === 'csv' ? buildCsv() : buildPdf(); return }
    setPendingAction(kind)
    setShowUnlockModal(true)
  }

  const submitUnlock = async () => {
    if (!lead.name || !lead.email) return
    setUnlockSending(true)
    try {
      await fetch('https://formsubmit.co/ajax/ecoreporting.org@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `Carbon Footprint export unlocked — ${lead.name}`,
          name: lead.name, email: lead.email, role: lead.role,
          _replyto: lead.email,
          message: `${lead.name} (${lead.role || 'role not given'}) unlocked a Carbon Footprint export.\nTotal footprint: ${total.toFixed(1)} tCO2e/year.`,
        }),
      })
    } catch (e) { /* best effort — don't block the export on this */ }
    setUnlockSending(false)
    setUnlocked(true)
    setShowUnlockModal(false)
    if (pendingAction === 'csv') buildCsv()
    if (pendingAction === 'pdf') buildPdf()
    setPendingAction(null)
  }

  const scopeBlocks = [
    { label: 'Scope 1 — direct',         value: dScope1, color: RED  },
    { label: 'Scope 2 — purchased energy', value: dScope2, color: AMBER },
    { label: 'Scope 3 — value chain',    value: dScope3, color: BLUE },
  ]

  return (
    <div style={{ minHeight: '100vh', backgroundColor: BG, fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* Header */}
      <div style={{ borderBottom: `1px solid ${BORDER}`, padding: '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, backgroundColor: EMERALD, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Leaf style={{ width: 18, height: 18, color: '#000' }} />
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: WHITE }}>CARBON FOOTPRINT <span style={{ color: EMERALD }}>CALCULATOR</span></div>
            <div style={{ fontSize: 10, color: MUTED, letterSpacing: '0.1em' }}>ECOVERITAS ADVISORY</div>
          </div>
        </div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 12px', borderRadius: 999, backgroundColor: EMERALD + '15', border: `1px solid ${EMERALD}40` }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: EMERALD }} />
          <span style={{ fontSize: 11.5, fontWeight: 700, color: EMERALD }}>FREE TOOL · NO SIGN-UP</span>
        </div>
      </div>

      <div style={{ maxWidth: 720, margin: '0 auto', padding: '32px 24px 0' }}>
        <h1 style={{ fontSize: 24, fontWeight: 900, color: WHITE, margin: '0 0 12px', textAlign: 'center' }}>
          Calculate your <span style={{ color: EMERALD }}>Scope 1, 2 & 3</span> footprint <strong>in minutes.</strong>
        </h1>
        <p style={{ color: MUTED, fontSize: 13.5, lineHeight: 1.7, textAlign: 'center', margin: 0 }}>
          Pick your sector, fill in what you know, estimate what you don't, and get a directional Scope 1, 2 & 3 figure aligned to the GHG Protocol Corporate Standard, Scope 2 Guidance and Scope 3 Standard (Cat 1–15).
        </p>
      </div>

      {/* Toolbar */}
      <div style={{ maxWidth: 1400, margin: '28px auto 0', padding: '0 32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 14, padding: '14px 18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, color: MUTED }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: EMERALD }} />
            Inputs auto-save in your browser
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button onClick={enterOwnData}
              style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '9px 16px', borderRadius: 9, border: 'none', backgroundColor: EMERALD, color: '#000', fontSize: 12.5, fontWeight: 800, cursor: 'pointer' }}>
              Enter my own data
            </button>
            <button onClick={() => requestExport('csv')}
              style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '9px 16px', borderRadius: 9, border: `1px solid ${BORDER}`, backgroundColor: 'transparent', color: unlocked ? WHITE : MUTED, fontSize: 12.5, fontWeight: 700, cursor: 'pointer' }}>
              {unlocked ? <Download style={{ width: 13, height: 13 }} /> : <Lock style={{ width: 13, height: 13 }} />} Export CSV
            </button>
            <button onClick={() => requestExport('pdf')} disabled={pdfGenerating}
              style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '9px 16px', borderRadius: 9, border: `1px solid ${BORDER}`, backgroundColor: 'transparent', color: unlocked ? WHITE : MUTED, fontSize: 12.5, fontWeight: 700, cursor: pdfGenerating ? 'wait' : 'pointer' }}>
              {unlocked ? <FileDown style={{ width: 13, height: 13 }} /> : <Lock style={{ width: 13, height: 13 }} />} {pdfGenerating ? 'Generating…' : 'Save as PDF'}
            </button>
          </div>
        </div>

        {!unlocked && (
          <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 10, backgroundColor: EMERALD + '10', border: `1px solid ${EMERALD}30`, borderRadius: 12, padding: '12px 16px', fontSize: 12.5, color: MUTED }}>
            <Info style={{ width: 15, height: 15, color: EMERALD, flexShrink: 0 }} />
            <span><strong style={{ color: WHITE }}>Explore freely.</strong> Edit any figure below — export to CSV or PDF just asks for your name and email first.</span>
          </div>
        )}

        {sampleMode && !dismissedSampleBanner && (
          <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, backgroundColor: AMBER + '12', border: `1px solid ${AMBER}35`, borderRadius: 12, padding: '12px 16px', fontSize: 12.5, color: MUTED }}>
            <span><strong style={{ color: WHITE }}>Sample data preloaded</strong> — explore the numbers freely, then click "Enter my own data" to clear the example and work with your own figures.</span>
            <button onClick={() => setDismissedSampleBanner(true)} style={{ background: 'none', border: 'none', cursor: 'pointer', flexShrink: 0 }}>
              <X style={{ width: 15, height: 15, color: MUTED }} />
            </button>
          </div>
        )}
      </div>

      {/* Main layout */}
      <div ref={reportRef} style={{ display: 'flex', maxWidth: 1400, margin: '0 auto', padding: '24px 32px 60px', gap: 24, flexWrap: 'wrap' }}>

        {/* Left: inputs */}
        <div style={{ flex: '1 1 640px', minWidth: 0 }}>

          {/* Run-as scenario selector */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <span style={{ fontSize: 11, fontWeight: 800, color: MUTED, letterSpacing: '0.08em' }}>RUN AS</span>
              {RUN_MODES.map(rm => (
                <button key={rm.key} onClick={() => setRunMode(rm.key)}
                  style={{
                    padding: '8px 14px', borderRadius: 999, fontSize: 12.5, fontWeight: 700, cursor: 'pointer',
                    border: `1px solid ${runMode === rm.key ? EMERALD : BORDER}`,
                    backgroundColor: runMode === rm.key ? EMERALD : 'transparent',
                    color: runMode === rm.key ? '#000' : MUTED,
                  }}>
                  {rm.label}
                </button>
              ))}
            </div>
            <span style={{ fontSize: 11.5, color: MUTED, fontStyle: 'italic' }}>
              {runMode === 'current' ? 'Showing current state.' : `Showing projected state (−${Math.round(runReduction * 100)}%). Inputs are locked while previewing a scenario.`}
            </span>
          </div>

          {/* Organisation card */}
          <div style={{ backgroundColor: CARD, borderRadius: 16, border: `1px solid ${BORDER}`, padding: 22, marginBottom: 20 }}>
            <div style={{ fontSize: 15, fontWeight: 800, color: WHITE, marginBottom: 2 }}>Your organisation</div>
            <div style={{ fontSize: 12, color: MUTED, marginBottom: 18 }}>Tell us a little about you — this calibrates defaults and benchmarks.</div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
              <div>
                <label style={{ fontSize: 11, fontWeight: 700, color: MUTED, display: 'block', marginBottom: 6 }}>SECTOR</label>
                <select value={sector} onChange={e => setSector(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: 9, border: `1px solid ${BORDER}`, backgroundColor: '#0A0A0F', color: WHITE, fontSize: 13 }}>
                  {SECTORS.map(s => <option key={s.key} value={s.key}>{s.label}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: 11, fontWeight: 700, color: MUTED, display: 'block', marginBottom: 6 }}>REPORTING PERIOD</label>
                <select value={period} onChange={e => setPeriod(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: 9, border: `1px solid ${BORDER}`, backgroundColor: '#0A0A0F', color: WHITE, fontSize: 13 }}>
                  {REPORTING_PERIODS.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: 11, fontWeight: 700, color: MUTED, display: 'block', marginBottom: 6 }}>HEADCOUNT (FTE)</label>
                <NumInput value={headcount} onChange={val => setHeadcount(val)} width="100%" />
              </div>
              <div>
                <label style={{ fontSize: 11, fontWeight: 700, color: MUTED, display: 'block', marginBottom: 6 }}>ANNUAL REVENUE ($M)</label>
                <NumInput value={revenue} onChange={val => setRevenue(val)} width="100%" />
              </div>
            </div>

            <button onClick={() => setShowAdvanced(a => !a)}
              style={{ background: 'none', border: 'none', color: EMERALD, fontSize: 12.5, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, padding: 0 }}>
              {showAdvanced ? <ChevronUp style={{ width: 13, height: 13 }} /> : <ChevronDown style={{ width: 13, height: 13 }} />}
              Advanced denominators & carbon price
            </button>

            {showAdvanced && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginTop: 16 }}>
                <div>
                  <label style={{ fontSize: 11, fontWeight: 700, color: MUTED, display: 'block', marginBottom: 6 }}>ASSETS UNDER MGMT ($M)</label>
                  <NumInput value={aum} onChange={val => setAum(val)} width="100%" />
                </div>
                <div>
                  <label style={{ fontSize: 11, fontWeight: 700, color: MUTED, display: 'block', marginBottom: 6 }}>FLOOR AREA (M²)</label>
                  <NumInput value={floorArea} onChange={val => setFloorArea(val)} width="100%" />
                </div>
                <div>
                  <label style={{ fontSize: 11, fontWeight: 700, color: MUTED, display: 'block', marginBottom: 6 }}>INTERNAL CARBON PRICE ($/tCO₂e)</label>
                  <NumInput value={carbonPrice} onChange={val => setCarbonPrice(val)} width="100%" />
                </div>
              </div>
            )}
          </div>

          {/* Scope 1 */}
          <SectionCard icon={Flame} color={RED} tag="SCOPE 1" title="Direct emissions you own"
            sub="Things you burn or release on-site or in your own vehicles." total={dScope1}>
            <div style={{ backgroundColor: CARD2, borderRadius: 10, padding: 14, fontSize: 12.5, color: MUTED, lineHeight: 1.6, marginBottom: 8 }}>
              <strong style={{ color: WHITE }}>What is Scope 1?</strong> Direct emissions from sources your business owns or controls — the gas boiler at your office, diesel in your fleet, refrigerant gases that leak from your A/C units.
            </div>

            <CategoryBlock eyebrow="STATIONARY COMBUSTION">
              <WarnBanner show={v.natural_gas.qty > 3000000}>That looks unusually high — check the unit (kWh, not therms).</WarnBanner>
              {ITEMS.filter(it => it.group === 's1_stationary').map(it => (
                <Row key={it.id} label={it.label} sub={it.sub} unitLabel={it.unit} factorUnitLabel={it.factorUnit}
                  qtyNode={<NumInput value={v[it.id].qty} onChange={val => setQty(it.id, val)} disabled={disabled} />}
                  factorNode={<NumInput value={v[it.id].factor} onChange={val => setFactor(it.id, val)} disabled={disabled} />}
                  tco2e={tco2eOf(it.id) * mult} />
              ))}
            </CategoryBlock>

            <CategoryBlock eyebrow="MOBILE COMBUSTION (YOUR FLEET)">
              {ITEMS.filter(it => it.group === 's1_mobile').map(it => (
                <Row key={it.id} label={it.label} sub={it.sub} unitLabel={it.unit} factorUnitLabel={it.factorUnit}
                  qtyNode={<NumInput value={v[it.id].qty} onChange={val => setQty(it.id, val)} disabled={disabled} />}
                  factorNode={<NumInput value={v[it.id].factor} onChange={val => setFactor(it.id, val)} disabled={disabled} />}
                  tco2e={tco2eOf(it.id) * mult} />
              ))}
            </CategoryBlock>

            <CategoryBlock eyebrow="FUGITIVE EMISSIONS (REFRIGERANTS)">
              <div style={{ padding: '10px 0 4px' }}>
                <select value={v.refrigerant.gas} onChange={e => applyRefrigerantGas(e.target.value)} disabled={disabled}
                  style={{ padding: '8px 10px', borderRadius: 8, border: `1px solid ${BORDER}`, backgroundColor: '#0A0A0F', color: WHITE, fontSize: 12.5, marginBottom: 10 }}>
                  {REFRIGERANTS.map(r => <option key={r.key} value={r.key}>{r.key} — GWP {r.gwp.toLocaleString()} (AR5)</option>)}
                </select>
              </div>
              <Row label="Refrigerant top-ups" sub="A/C servicing, leaks" unitLabel="kg topped up" factorUnitLabel="GWP (AR5)"
                qtyNode={<NumInput value={v.refrigerant.qty} onChange={val => setV(p => ({ ...p, refrigerant: { ...p.refrigerant, qty: val } }))} disabled={disabled} />}
                factorNode={<NumInput value={v.refrigerant.factor} onChange={val => setV(p => ({ ...p, refrigerant: { ...p.refrigerant, factor: val } }))} disabled={disabled} />}
                tco2e={s1Fugitive * mult} />
            </CategoryBlock>

            <CategoryBlock eyebrow="PROCESS EMISSIONS">
              <Row label="Process emissions" sub="e.g. clinker, livestock CH₄, chemical reactions" unitLabel="tCO₂e (already in tonnes)" factorUnitLabel=""
                qtyNode={<NumInput value={v.process.qty} onChange={val => setV(p => ({ ...p, process: { qty: val } }))} disabled={disabled} />}
                factorNode={<span style={{ color: MUTED, fontSize: 13 }}>— entered directly</span>}
                tco2e={s1Process * mult} />
            </CategoryBlock>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, backgroundColor: CARD2, borderRadius: 10, padding: '12px 14px', marginTop: 14 }}>
              <span style={{ fontSize: 12, color: MUTED, flex: 1 }}>
                <strong style={{ color: WHITE }}>Biogenic CO₂ (memo)</strong> — reported separately, not in the Scope 1 total (GHG Protocol Corp. Std. Ch.9).
              </span>
              <NumInput value={v.biogenic.qty} onChange={val => setV(p => ({ ...p, biogenic: { qty: val } }))} disabled={disabled} width={90} />
              <span style={{ fontSize: 11, color: MUTED }}>tCO₂e</span>
            </div>
          </SectionCard>

          {/* Scope 2 */}
          <SectionCard icon={Zap} color={AMBER} tag="SCOPE 2" title="Energy you buy"
            sub="Electricity, steam, heat or cooling delivered to your sites." total={dScope2}>
            <div style={{ backgroundColor: CARD2, borderRadius: 10, padding: 14, fontSize: 12.5, color: MUTED, lineHeight: 1.6, marginBottom: 14 }}>
              <strong style={{ color: WHITE }}>What is Scope 2?</strong> Indirect emissions from energy you buy — usually grid electricity. The fuel was burnt at the power station, but the emissions are yours because you bought the electricity.
            </div>

            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 16 }}>
              <div style={{ flex: 1, minWidth: 200 }}>
                <label style={{ fontSize: 11, fontWeight: 700, color: MUTED, display: 'block', marginBottom: 6 }}>GRID REGION</label>
                <select value={gridRegion} onChange={e => applyGridRegion(e.target.value)} disabled={disabled}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: 9, border: `1px solid ${BORDER}`, backgroundColor: '#0A0A0F', color: WHITE, fontSize: 13 }}>
                  {GRID_REGIONS.map(r => <option key={r.key} value={r.key}>{r.label} ({r.factor} kg/kWh)</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: 11, fontWeight: 700, color: MUTED, display: 'block', marginBottom: 6 }}>REPORTING METHOD</label>
                <div style={{ display: 'flex', borderRadius: 9, border: `1px solid ${BORDER}`, overflow: 'hidden' }}>
                  {['location', 'market'].map(m => (
                    <button key={m} onClick={() => setReportMethod(m)} disabled={disabled}
                      style={{ padding: '10px 16px', border: 'none', fontSize: 12.5, fontWeight: 700, cursor: 'pointer',
                        backgroundColor: reportMethod === m ? EMERALD : 'transparent', color: reportMethod === m ? '#000' : MUTED }}>
                      {m === 'location' ? 'Location-based' : 'Market-based'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div style={{ fontSize: 11.5, color: MUTED, marginBottom: 4 }}>
              {reportMethod === 'location' ? 'Location-based uses the grid average above.' : 'Market-based — override the electricity factor with your supplier / REC contractual instrument.'}
            </div>

            <CategoryBlock eyebrow="ENERGY CONSUMED">
              <WarnBanner show={v.purchased_electricity.qty > 8000000}>That looks unusually high — check the unit (kWh, not MWh).</WarnBanner>
              <Row label="Purchased electricity" sub="all sites combined" unitLabel="kWh / year" factorUnitLabel="kg CO₂e / kWh"
                qtyNode={<NumInput value={v.purchased_electricity.qty} onChange={val => setQty('purchased_electricity', val)} disabled={disabled} />}
                factorNode={<NumInput value={v.purchased_electricity.factor} onChange={val => setFactor('purchased_electricity', val)} disabled={disabled} />}
                tco2e={electricityLocationTco2e * mult} />

              {reportMethod === 'market' && (
                <div style={{ padding: '10px 0', borderBottom: `1px solid ${BORDER}` }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr 1.4fr 0.8fr', gap: 16, alignItems: 'center' }}>
                    <div style={{ fontSize: 13, color: WHITE, fontWeight: 600 }}>% renewable under contract <span style={{ color: MUTED, fontWeight: 400 }}>tied to evidence type</span></div>
                    <NumInput value={renewablePct} onChange={setRenewablePct} disabled={disabled} />
                    <select value={evidenceType} onChange={e => setEvidenceType(e.target.value)} disabled={disabled}
                      style={{ padding: '8px 10px', borderRadius: 8, border: `1px solid ${BORDER}`, backgroundColor: '#0A0A0F', color: WHITE, fontSize: 12 }}>
                      {EVIDENCE_TYPES.map(ev => <option key={ev} value={ev}>{ev}</option>)}
                    </select>
                    <div style={{ textAlign: 'right', fontSize: 13, fontWeight: 800, color: EMERALD }}>−{fmt(marketOffset)} <span style={{ fontSize: 10, color: MUTED, fontWeight: 400 }}>offset</span></div>
                  </div>
                  {!hasValidEvidence && (
                    <div style={{ fontSize: 11.5, color: AMBER, marginTop: 8, lineHeight: 1.5 }}>
                      <strong>No evidence claimed.</strong> Under the GHG Protocol Scope 2 Guidance, market-based reductions require contractual instruments (RECs, REGOs, GoOs, PPAs) that are tracked, retired and not double-counted. Without evidence, your market-based and location-based numbers stay the same.
                    </div>
                  )}
                </div>
              )}

              {ITEMS.filter(it => it.group === 's2' && it.id !== 'purchased_electricity').map(it => (
                <Row key={it.id} label={it.label} sub={it.sub} unitLabel={it.unit} factorUnitLabel={it.factorUnit}
                  qtyNode={<NumInput value={v[it.id].qty} onChange={val => setQty(it.id, val)} disabled={disabled} />}
                  factorNode={<NumInput value={v[it.id].factor} onChange={val => setFactor(it.id, val)} disabled={disabled} />}
                  tco2e={tco2eOf(it.id) * mult} />
              ))}
            </CategoryBlock>
          </SectionCard>

          {/* Scope 3 */}
          <SectionCard icon={Globe2} color={BLUE} tag="SCOPE 3" title="Your value chain"
            sub="Everything else — what you buy, how staff travel and commute, where your products end up." total={dScope3}>
            <div style={{ backgroundColor: CARD2, borderRadius: 10, padding: 14, fontSize: 12.5, color: MUTED, lineHeight: 1.6, marginBottom: 8 }}>
              <strong style={{ color: WHITE }}>What is Scope 3?</strong> The 15 categories of indirect emissions across your value chain. For most organisations Scope 3 is far bigger than Scope 1+2 combined. We've kept the most material categories below.
            </div>

            <CategoryBlock eyebrow="CAT 1 · PURCHASED GOODS & SERVICES">
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '10px 0 4px' }}>
                {CAT1_INDUSTRIES.map(ind => (
                  <button key={ind.key} onClick={() => applyIndustry(ind.key)} disabled={disabled}
                    style={{
                      padding: '7px 12px', borderRadius: 999, fontSize: 11.5, fontWeight: 700, cursor: 'pointer',
                      border: `1px solid ${industry === ind.key ? EMERALD : BORDER}`,
                      backgroundColor: industry === ind.key ? EMERALD : 'transparent',
                      color: industry === ind.key ? '#000' : MUTED,
                    }}>
                    {ind.label} · {ind.factor}
                  </button>
                ))}
              </div>
              <WarnBanner show={revenue > 0 && v.purchased_goods.qty > revenue * 1000000 * 0.9}>That looks unusually high relative to your stated revenue — check the figure.</WarnBanner>
              {ITEMS.filter(it => it.group === 's3_cat1').map(it => (
                <Row key={it.id} label={it.label} sub={it.sub} unitLabel={it.unit} factorUnitLabel={it.factorUnit}
                  qtyNode={<NumInput value={v[it.id].qty} onChange={val => setQty(it.id, val)} disabled={disabled} />}
                  factorNode={<NumInput value={v[it.id].factor} onChange={val => setFactor(it.id, val)} disabled={disabled} />}
                  tco2e={tco2eOf(it.id) * mult} />
              ))}
            </CategoryBlock>

            <CategoryBlock eyebrow="CAT 3 · FUEL- & ENERGY-RELATED ACTIVITIES">
              <Row label="Well-to-tank — fleet fuels" sub="upstream emissions of fuels you burnt in Scope 1 mobile" unitLabel="auto: fleet Scope 1 × factor" factorUnitLabel="multiplier"
                qtyNode={<span style={{ color: MUTED, fontSize: 12.5 }}>{fmt(s1Mobile)} tCO₂e</span>}
                factorNode={<NumInput value={v.wtt_fleet.factor} onChange={val => setV(p => ({ ...p, wtt_fleet: { factor: val } }))} disabled={disabled} />}
                tco2e={wttFleet * mult} />
              <Row label="Well-to-tank — stationary fuels" sub="upstream emissions of gas/oil/LPG burnt in Scope 1 stationary" unitLabel="auto: stationary Scope 1 × factor" factorUnitLabel="multiplier"
                qtyNode={<span style={{ color: MUTED, fontSize: 12.5 }}>{fmt(s1Stationary)} tCO₂e</span>}
                factorNode={<NumInput value={v.wtt_stationary.factor} onChange={val => setV(p => ({ ...p, wtt_stationary: { factor: val } }))} disabled={disabled} />}
                tco2e={wttStationary * mult} />
              <Row label="T&D losses — electricity" sub="grid losses on the kWh you bought" unitLabel={`auto: ${fmt0(v.purchased_electricity.qty)} kWh`} factorUnitLabel="kg CO₂e / kWh"
                qtyNode={<span style={{ color: MUTED, fontSize: 12.5 }}>{fmt0(v.purchased_electricity.qty)} kWh</span>}
                factorNode={<NumInput value={v.td_losses.factor} onChange={val => setV(p => ({ ...p, td_losses: { factor: val } }))} disabled={disabled} />}
                tco2e={tdLosses * mult} />
            </CategoryBlock>

            <CategoryBlock eyebrow="CAT 6 · BUSINESS TRAVEL">
              {ITEMS.filter(it => it.group === 's3_cat6').map(it => (
                <Row key={it.id} label={it.label} sub={it.sub} unitLabel={it.unit} factorUnitLabel={it.factorUnit}
                  qtyNode={<NumInput value={v[it.id].qty} onChange={val => setQty(it.id, val)} disabled={disabled} />}
                  factorNode={<NumInput value={v[it.id].factor} onChange={val => setFactor(it.id, val)} disabled={disabled} />}
                  tco2e={tco2eOf(it.id) * mult} />
              ))}
            </CategoryBlock>

            <CategoryBlock eyebrow="CAT 7 · EMPLOYEE COMMUTING">
              {ITEMS.filter(it => it.group === 's3_cat7').map(it => (
                <Row key={it.id} label={it.label} sub={it.sub} unitLabel={it.unit} factorUnitLabel={it.factorUnit}
                  qtyNode={<NumInput value={v[it.id].qty} onChange={val => setQty(it.id, val)} disabled={disabled} />}
                  factorNode={<NumInput value={v[it.id].factor} onChange={val => setFactor(it.id, val)} disabled={disabled} />}
                  tco2e={tco2eOf(it.id) * mult} />
              ))}
            </CategoryBlock>

            <CategoryBlock eyebrow="CAT 4 / 9 · FREIGHT & LOGISTICS">
              {ITEMS.filter(it => it.group === 's3_cat49').map(it => (
                <Row key={it.id} label={it.label} sub={it.sub} unitLabel={it.unit} factorUnitLabel={it.factorUnit}
                  qtyNode={<NumInput value={v[it.id].qty} onChange={val => setQty(it.id, val)} disabled={disabled} />}
                  factorNode={<NumInput value={v[it.id].factor} onChange={val => setFactor(it.id, val)} disabled={disabled} />}
                  tco2e={tco2eOf(it.id) * mult} />
              ))}
            </CategoryBlock>

            <CategoryBlock eyebrow="CAT 5 · WASTE & WATER">
              {ITEMS.filter(it => it.group === 's3_cat5').map(it => (
                <Row key={it.id} label={it.label} sub={it.sub} unitLabel={it.unit} factorUnitLabel={it.factorUnit}
                  qtyNode={<NumInput value={v[it.id].qty} onChange={val => setQty(it.id, val)} disabled={disabled} />}
                  factorNode={<NumInput value={v[it.id].factor} onChange={val => setFactor(it.id, val)} disabled={disabled} />}
                  tco2e={tco2eOf(it.id) * mult} />
              ))}
            </CategoryBlock>

            <CategoryBlock eyebrow="SECTOR-SPECIFIC SCOPE 3">
              {ITEMS.filter(it => it.group === 's3_cat11').map(it => (
                <Row key={it.id} label={it.label} sub={it.sub} unitLabel={it.unit} factorUnitLabel={it.factorUnit}
                  qtyNode={<NumInput value={v[it.id].qty} onChange={val => setQty(it.id, val)} disabled={disabled} />}
                  factorNode={<NumInput value={v[it.id].factor} onChange={val => setFactor(it.id, val)} disabled={disabled} />}
                  tco2e={tco2eOf(it.id) * mult} />
              ))}
              <Row label="Financed emissions (Cat 15)" sub="PCAF — investee emissions × your share" unitLabel="uses AUM / loan book above" factorUnitLabel="tCO₂e / $m (sector avg)"
                qtyNode={<span style={{ color: MUTED, fontSize: 12.5 }}>{aum > 0 ? `$${fmt0(aum)}m` : 'set AUM above'}</span>}
                factorNode={<NumInput value={v.financed_emissions.factor} onChange={val => setV(p => ({ ...p, financed_emissions: { factor: val } }))} disabled={disabled} />}
                tco2e={cat15 * mult} />
              {aum === 0 && (
                <div style={{ fontSize: 11.5, color: MUTED, marginTop: 6, lineHeight: 1.5 }}>
                  Only relevant for financial institutions — set "Assets under mgmt ($m)" under Advanced denominators above to include financed emissions.
                </div>
              )}
            </CategoryBlock>
          </SectionCard>

          {/* Method, sources & limitations */}
          <div style={{ backgroundColor: CARD, borderRadius: 16, border: `1px solid ${BORDER}`, padding: 24, fontSize: 12.5, color: MUTED, lineHeight: 1.75 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: WHITE, marginBottom: 12, letterSpacing: '0.04em' }}>METHOD, SOURCES & LIMITATIONS</div>
            <p><strong style={{ color: WHITE }}>Approach.</strong> Every line totals activity data × emission factor, converted from kg to tonnes CO₂e. Refrigerant emissions are kg topped up × GWP ÷ 1,000. Process emissions and biogenic CO₂ are entered directly in tCO₂e.</p>
            <p><strong style={{ color: WHITE }}>Standards.</strong> Aligned to the GHG Protocol Corporate Accounting and Reporting Standard, the GHG Protocol Scope 2 Guidance (location- and market-based methods), and the Corporate Value Chain (Scope 3) Standard, Categories 1–15.</p>
            <p><strong style={{ color: WHITE }}>Emission factors.</strong> Stationary and mobile combustion factors follow UK Government GHG Conversion Factors (DESNZ 2026 release). Refrigerant GWPs follow IPCC AR5 by default. Grid factors are indicative regional averages (EEA-, EPA-, IEA- and CEA-style sources per region) — swap in your utility's disclosed factor where available; the Qatar/UAE/Saudi/GCC entries are our own working estimates, not sourced from a national grid operator. Spend-based Scope 3 factors (Cat 1, Cat 2, Cat 15) are the largest source of estimation error and vary widely by methodology — treat them as directional.</p>
            <p><strong style={{ color: WHITE }}>Sector benchmarks.</strong> 8 of 14 sectors (marked "data-backed" in the panel) are grounded in Crisóstomo, R. (2022), "Measuring Transition Risk in Investment Funds," CNMV Working Paper — real Scope 1+2 carbon intensity across 4,621 companies by NACE code, sourced from Refinitiv/Bloomberg/MSCI. That dataset is Scope 1+2 only; we rescaled it to match EcoLedger's own confirmed General/multi-sector figure (32.0) so the two sit on a comparable scale, but a Scope 1+2-derived benchmark will still generally understate a company's relative standing once Scope 3 — usually the largest share of the total — is added on the "your intensity" side. The remaining 6 sectors (marked "estimate") have no clean match in that dataset and remain our own working figures, in the same directional spirit as EcoLedger's own disclaimer for their numbers.</p>
            <p><strong style={{ color: WHITE }}>What this tool is not.</strong> A free directional calculator — not assurance-grade. It does not replace third-party verification (e.g. ISO 14064-3, ISAE 3410) and does not itself constitute regulatory disclosure under IFRS S2, CSRD/ESRS E1, or similar frameworks.</p>
            <p style={{ marginBottom: 0 }}><strong style={{ color: WHITE }}>Privacy.</strong> Calculations run in your browser. Inputs are saved to your browser's local storage so you can return to them — they are not sent to a server. Clicking "Enter my own data" or clearing your browser storage removes saved data. Your name and email are only sent to us if you unlock CSV/PDF export.</p>
          </div>
        </div>

        {/* Right: sticky results panel */}
        <div style={{ width: 340, flexShrink: 0 }}>
          <div style={{ position: 'sticky', top: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>

            <div style={{ backgroundColor: '#0D1B12', border: `1px solid ${EMERALD}40`, borderRadius: 16, padding: 22 }}>
              <div style={{ fontSize: 11, fontWeight: 800, color: MUTED, letterSpacing: '0.08em', marginBottom: 8 }}>ESTIMATED TOTAL FOOTPRINT</div>
              <div style={{ fontSize: 40, fontWeight: 900, color: WHITE, lineHeight: 1 }}>{fmt(total, 1)} <span style={{ fontSize: 16, color: MUTED, fontWeight: 700 }}>tCO₂e / year</span></div>
              <div style={{ fontSize: 11.5, color: MUTED, marginTop: 8, lineHeight: 1.5 }}>Across Scope 1, 2 (location-based) and 3 (directional), GHG-Protocol-aligned.</div>

              <div style={{ height: 8, borderRadius: 4, backgroundColor: CARD2, marginTop: 16, display: 'flex', overflow: 'hidden' }}>
                {scopeBlocks.map(s => (
                  <div key={s.label} style={{ width: `${pct(s.value / mult || 0)}%`, backgroundColor: s.color }} />
                ))}
              </div>
              <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {scopeBlocks.map(s => (
                  <div key={s.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 8, height: 8, borderRadius: 2, backgroundColor: s.color }} />
                      <span style={{ fontSize: 12.5, color: WHITE }}>{s.label}</span>
                    </div>
                    <span style={{ fontSize: 12.5, color: WHITE }}>{fmt(s.value)} <span style={{ color: MUTED }}>{pct(s.value / mult || 0)}%</span></span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ backgroundColor: CARD, borderRadius: 16, border: `1px solid ${BORDER}`, padding: 20 }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: WHITE, marginBottom: 12 }}>Carbon intensity</div>
              <div style={{ display: 'flex', borderRadius: 9, border: `1px solid ${BORDER}`, overflow: 'hidden', marginBottom: 14 }}>
                {DENOM_KEYS.map(d => (
                  <button key={d.key} onClick={() => setIntensityDenom(d.key)}
                    style={{ flex: 1, padding: '8px 4px', border: 'none', fontSize: 11, fontWeight: 700, cursor: 'pointer',
                      backgroundColor: intensityDenom === d.key ? EMERALD : 'transparent', color: intensityDenom === d.key ? '#000' : MUTED }}>
                    {d.label}
                  </button>
                ))}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div style={{ backgroundColor: CARD2, borderRadius: 10, padding: 12 }}>
                  <div style={{ fontSize: 18, fontWeight: 800, color: WHITE }}>{denomValue > 0 ? fmt(intensity) : '—'}</div>
                  <div style={{ fontSize: 10.5, color: MUTED, marginTop: 2 }}>{DENOM_KEYS.find(d => d.key === intensityDenom)?.suffix}</div>
                </div>
                <div style={{ backgroundColor: CARD2, borderRadius: 10, padding: 12 }}>
                  <div style={{ fontSize: 18, fontWeight: 800, color: WHITE }}>{headcount > 0 ? fmt(total / headcount) : '—'}</div>
                  <div style={{ fontSize: 10.5, color: MUTED, marginTop: 2 }}>tCO₂e / employee</div>
                </div>
              </div>

              <div style={{ backgroundColor: EMERALD + '12', border: `1px solid ${EMERALD}30`, borderRadius: 10, padding: 14, marginTop: 12 }}>
                <div style={{ fontSize: 20, fontWeight: 900, color: EMERALD }}>${fmt0(carbonValue)}</div>
                <div style={{ fontSize: 10.5, color: MUTED, marginTop: 2 }}>at internal carbon price of ${fmt0(carbonPrice)}/tCO₂e</div>
              </div>
            </div>

            <div style={{ backgroundColor: CARD, borderRadius: 16, border: `1px solid ${BORDER}`, padding: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: WHITE }}>Sector benchmark</div>
                <span style={{
                  fontSize: 9.5, fontWeight: 700, letterSpacing: '0.04em', padding: '3px 8px', borderRadius: 999,
                  color: sectorInfo?.sourced ? EMERALD : MUTED,
                  backgroundColor: sectorInfo?.sourced ? EMERALD + '15' : CARD2,
                }}>
                  {sectorInfo?.sourced ? 'DATA-BACKED' : 'ESTIMATE'}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ fontSize: 12.5, color: MUTED }}>Peer average</span>
                <span style={{ fontSize: 12.5, fontWeight: 700, color: WHITE }}>{fmt(sectorInfo?.benchmark ?? 0, 1)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 12.5, color: MUTED }}>Your intensity</span>
                <span style={{ fontSize: 12.5, fontWeight: 700, color: WHITE }}>{revenue > 0 ? fmt(total / revenue, 1) : '—'}</span>
              </div>
              {aboveBenchmark && (
                <div style={{ marginTop: 10, display: 'inline-block', fontSize: 11, fontWeight: 700, color: RED, backgroundColor: RED + '15', padding: '4px 10px', borderRadius: 999 }}>
                  above peer average
                </div>
              )}
              <div style={{ fontSize: 10.5, color: MUTED, marginTop: 12, lineHeight: 1.5 }}>
                {sectorInfo?.sourced
                  ? 'Peer average derived from real company Scope 1+2 data (CNMV/Refinitiv-Bloomberg-MSCI, n=4,621 issuers), rescaled to EcoLedger\u2019s confirmed calibration. Your intensity includes Scope 3, so this comparison likely understates your standing — see Method, Sources & Limitations.'
                  : 'Working estimate, sector-filtered, directional only — see Method, Sources & Limitations.'}
              </div>
            </div>

            <div style={{ backgroundColor: CARD, borderRadius: 16, border: `1px solid ${BORDER}`, padding: 20, fontSize: 11, color: MUTED, lineHeight: 1.7 }}>
              <div><strong style={{ color: WHITE }}>Factors:</strong> DESNZ-style · IPCC AR5 GWP · GHG Protocol Corporate Standard + Scope 2 Guidance + Scope 3 Standard</div>
              <div style={{ marginTop: 6 }}><strong style={{ color: WHITE }}>Calculated:</strong> {new Date().toLocaleDateString('en-GB', { year: 'numeric', month: 'short', day: 'numeric' })} · v1.0</div>
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: MUTED }}><Check style={{ width: 13, height: 13, color: EMERALD }} /> GHG Protocol aligned</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: MUTED }}><Check style={{ width: 13, height: 13, color: EMERALD }} /> ~5 minutes</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: MUTED }}><Lock style={{ width: 13, height: 13, color: EMERALD }} /> Inputs stay in your browser</div>
            </div>

            <button onClick={resetSample}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, padding: '10px 0', borderRadius: 10, border: `1px solid ${BORDER}`, backgroundColor: 'transparent', color: MUTED, fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
              <RotateCcw style={{ width: 13, height: 13 }} /> Reset to sample data
            </button>
          </div>
        </div>
      </div>

      {/* Unlock modal */}
      {showUnlockModal && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 50, backgroundColor: 'rgba(0,0,0,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}
          onClick={() => setShowUnlockModal(false)}>
          <div onClick={e => e.stopPropagation()}
            style={{ backgroundColor: '#fff', borderRadius: 20, padding: 32, maxWidth: 420, width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
              <div style={{ fontSize: 18, fontWeight: 900, color: '#111' }}>Unlock export</div>
              <button onClick={() => setShowUnlockModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X style={{ width: 18, height: 18, color: '#666' }} />
              </button>
            </div>
            <p style={{ fontSize: 13, color: '#555', marginBottom: 20, lineHeight: 1.6 }}>
              Your figures stay in your browser — we just need a name and email to send you the {pendingAction === 'csv' ? 'CSV' : 'PDF'} export.
            </p>

            <label style={{ fontSize: 11, fontWeight: 700, color: '#374151', letterSpacing: '0.06em', display: 'block', marginBottom: 6 }}>NAME</label>
            <input value={lead.name} onChange={e => setLead(p => ({ ...p, name: e.target.value }))}
              placeholder="Jane Smith"
              style={{ width: '100%', padding: '12px 14px', borderRadius: 10, border: '2px solid #D1D5DB', fontSize: 14, outline: 'none', marginBottom: 14, boxSizing: 'border-box' }} />

            <label style={{ fontSize: 11, fontWeight: 700, color: '#374151', letterSpacing: '0.06em', display: 'block', marginBottom: 6 }}>WORK EMAIL</label>
            <input type="email" value={lead.email} onChange={e => setLead(p => ({ ...p, email: e.target.value }))}
              placeholder="you@company.com"
              style={{ width: '100%', padding: '12px 14px', borderRadius: 10, border: '2px solid #D1D5DB', fontSize: 14, outline: 'none', marginBottom: 14, boxSizing: 'border-box' }} />

            <label style={{ fontSize: 11, fontWeight: 700, color: '#374151', letterSpacing: '0.06em', display: 'block', marginBottom: 6 }}>ROLE (OPTIONAL)</label>
            <input value={lead.role} onChange={e => setLead(p => ({ ...p, role: e.target.value }))}
              placeholder="Sustainability Manager"
              style={{ width: '100%', padding: '12px 14px', borderRadius: 10, border: '2px solid #D1D5DB', fontSize: 14, outline: 'none', marginBottom: 22, boxSizing: 'border-box' }} />

            <button disabled={unlockSending || !lead.name || !lead.email} onClick={submitUnlock}
              style={{
                width: '100%', padding: '14px 0', borderRadius: 12, border: 'none',
                backgroundColor: (!lead.name || !lead.email) ? '#9CA3AF' : '#1F2937',
                color: '#fff', fontSize: 14.5, fontWeight: 800, cursor: (!lead.name || !lead.email) ? 'not-allowed' : 'pointer',
              }}>
              {unlockSending ? 'Unlocking…' : `Unlock ${pendingAction === 'csv' ? 'CSV' : 'PDF'} export →`}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}