# Implementation Plan — ESIA Quality Assessment Tool

## Context

- **Workspace root**: `c:\Users\HomePC\Desktop\projects\ecoveritas-advisory`
- **Frontend root**: `frontend/`
- **Build command**: `npm run build` (Vite) run from `frontend/`
- **Pattern to follow**: `ESGReadiness.jsx` (landing page gated by `useState(false)` → interactive tool) and `IFRSReadiness.jsx` / `ESMSTool.jsx` (0–5 scale, weighted domain scoring).
- **Accent color**: `#0FA3B1` (same as `EIATool.jsx`, `ESMSTool.jsx`, `QSEAlignment.jsx`).
- **Route path**: `/tools/esia-quality` (keeps it distinct from the existing `/tools/eia` EIA compliance tool).
- **Scoring formula**: `totalScore = Σ (domainAvg / 5 × domainWeight × 100)` where `domainAvg` = average of answered questions on a 0–5 scale.

---

## Item 1 — Create `frontend/src/pages/tools/ESIATool.jsx`

**What to do**: Create the full component file. It exports a default `ESIATool` component that renders either `ESIALandingPage` or `ESIAAssessmentTool` based on a `showTool` state (identical gate to `ESGReadiness.jsx`). The file has three sections in order:

1. **Constants** — colors, `SCALE` (0–5), `DOMAINS` data array.
2. **`getMaturity(score)`** — returns label/color/desc from the six maturity bands.
3. **`ESIALandingPage({ onStart })`** — marketing/info page, same section structure as `IFRSReadiness.jsx`: header, hero, "What it covers" domain cards, maturity scale table, "What you get" checklist, "Who it's for" audience cards, bottom CTA.
4. **Default export `ESIATool()`** — `useState(false)` gate, renders landing page or tool.
5. **`ESIAAssessmentTool()`** — two-column layout (questions left, sticky score panel right), same structure as `IFRSReadiness.jsx`/`ESMSTool.jsx`.

### Complete data to embed

#### Color constants (top of file)
```js
const ACCENT = '#0FA3B1'
const BG     = '#0A0A0F'
const CARD   = '#111118'
const CARD2  = '#1A1A24'
const BORDER = '#1E1E2E'
const MUTED  = '#8892A4'
const WHITE  = '#FFFFFF'
```

#### SCALE (0–5, same as IFRSReadiness and ESMSTool)
```js
const SCALE = [
  { value: 0, label: 'Not Available' },
  { value: 1, label: 'Initial Stage' },
  { value: 2, label: 'Developing Stage' },
  { value: 3, label: 'Moderate Maturity' },
  { value: 4, label: 'Strong Maturity' },
  { value: 5, label: 'Leading Practice' },
]
```

#### DOMAINS array (8 domains, 76 questions total)

Weights are the decimal equivalents of the given percentages. Use `FileText` for Executive Summary, `Shield` for Legal, `Map` for Project Description, `Leaf` for Baseline, `BarChart2` for Impact, `TrendingUp` for Alternatives, `ClipboardList` for ESMP, and `Users` for Stakeholder (all from `lucide-react`; `ClipboardList` is available in lucide-react v1.x).

```js
const DOMAINS = [
  {
    key: 'executive_summary',
    label: 'Executive Summary',
    weight: 0.0480,
    color: ACCENT,
    icon: FileText,
    questions: [
      'Does the executive summary provide a concise and accurate overview of the entire ESIA?',
      'Does it clearly state the project purpose, location, and proponent?',
      'Are the key environmental and social impacts summarised with their significance ratings?',
      'Are the main mitigation measures and ESMP commitments identified?',
      'Are the stakeholder consultation outcomes and key concerns summarised?',
      'Are conclusions on project acceptability stated with clear conditions or recommendations?',
    ],
  },
  {
    key: 'legal_framework',
    label: 'Legal and Administrative Framework',
    weight: 0.0945,
    color: '#3B82F6',
    icon: Shield,
    questions: [
      'Does the ESIA identify all applicable national environmental laws and regulations?',
      'Are relevant international conventions, protocols, and standards identified?',
      'Are the roles and responsibilities of regulatory bodies and permitting authorities described?',
      'Are applicable international lender standards (IFC Performance Standards, Equator Principles) identified?',
      'Does the report describe the EIA process and regulatory approval pathway for this project type?',
      'Are gaps between national requirements and international best practice identified and addressed?',
      'Is the legal framework for land acquisition, resettlement, and community rights addressed?',
      'Are permit and approval requirements, timelines, and conditions clearly outlined?',
      'Does the ESIA confirm compliance with all identified legal and administrative requirements?',
      'Are transboundary environmental obligations and cross-border regulatory frameworks addressed where relevant?',
    ],
  },
  {
    key: 'project_description',
    label: 'Project Description',
    weight: 0.2045,
    color: '#F59E0B',
    icon: FileText,
    questions: [
      'Is the project purpose, rationale, and need clearly described?',
      'Is the project location described with maps, coordinates, and site boundaries?',
      'Are all project components (infrastructure, facilities, ancillary works) fully described?',
      'Are project phases (construction, operation, decommissioning) described with timelines?',
      'Are raw material inputs, energy and water requirements quantified?',
      'Are waste streams, emissions, and discharges identified and quantified for each phase?',
      'Is the project footprint, land use change, and buffer zone defined?',
      'Are workforce requirements, accommodation, and camp facilities described?',
      'Are logistics, transportation routes, and traffic volumes described?',
      'Are hazardous materials, storage arrangements, and accident risk sources identified?',
      'Are construction methodologies and sequencing described in sufficient detail?',
      'Are design alternatives for project layout or technology considered at this stage?',
      'Are decommissioning and site restoration plans or commitments outlined?',
      'Are cumulative project components and associated facilities (pipelines, roads, ports) described?',
      'Is a project map or layout plan included that is of sufficient scale and quality?',
      'Are climate-related project design considerations (resilience, adaptation) addressed?',
      'Are the key assumptions and uncertainties in the project description acknowledged?',
    ],
  },
  {
    key: 'baseline',
    label: 'Environmental and Social Baseline',
    weight: 0.1350,
    color: '#2ECC71',
    icon: Leaf,
    questions: [
      'Does the baseline describe the physical environment (geology, soils, topography, hydrology)?',
      'Is air quality and meteorological data collected and presented for the study area?',
      'Are surface water and groundwater resources characterised with quality data?',
      'Is the ecological baseline (habitats, flora, fauna, protected species) adequately described?',
      'Are sensitive ecological receptors (protected areas, critical habitat, migratory routes) identified?',
      'Is the socioeconomic baseline (demographics, livelihoods, land use) adequately characterised?',
      'Are vulnerable groups (women, migrants, indigenous peoples, elderly, disabled) identified?',
      'Is the cultural heritage and archaeological baseline addressed?',
      'Are existing noise, vibration, and light conditions characterised?',
      'Is the baseline area of influence (direct and indirect) appropriately defined?',
      'Are baseline data sources, survey methods, and collection dates documented?',
      'Is the baseline of sufficient temporal coverage and spatial resolution for impact prediction?',
      'Are transboundary or regional environmental conditions described where relevant?',
    ],
  },
  {
    key: 'impact_assessment',
    label: 'Environmental and Social Impact',
    weight: 0.2730,
    color: '#EF4444',
    icon: BarChart2,
    questions: [
      'Is a systematic methodology for impact identification and significance assessment described?',
      'Are direct, indirect, and induced impacts assessed for each project phase?',
      'Are short-term, medium-term, and long-term impacts differentiated?',
      'Are reversible and irreversible impacts identified and distinguished?',
      'Is the significance of each impact assessed using consistent criteria (magnitude, extent, duration, probability)?',
      'Are impacts on air quality assessed with appropriate modelling or estimation methods?',
      'Are impacts on surface water and groundwater quality and quantity assessed?',
      'Are impacts on soils, land use, and land stability (erosion, contamination, subsidence) assessed?',
      'Are impacts on biodiversity (habitats, species, ecosystem services) assessed?',
      'Are greenhouse gas emissions (Scope 1 and 2) estimated and assessed?',
      'Are noise and vibration impacts assessed for sensitive receptors?',
      'Are visual and landscape impacts assessed?',
      'Are socioeconomic impacts (livelihoods, employment, local economy) assessed?',
      'Are involuntary resettlement and land acquisition impacts assessed against IFC PS 5?',
      'Are impacts on community health, safety, and security assessed?',
      'Are impacts on cultural heritage and physical cultural resources assessed?',
      'Are impacts on vulnerable groups specifically assessed?',
      'Are cumulative impacts (with other projects, past or future) assessed?',
      'Are transboundary impacts assessed where relevant?',
      'Are climate change risks and project vulnerability assessed?',
      'Are gender-differentiated impacts assessed where applicable?',
      'Are induced access impacts (road-enabled deforestation, encroachment) assessed?',
      'Are risks associated with contractor and labour influx assessed?',
      'Are impacts of decommissioning and site closure assessed?',
      'Are residual impacts (after mitigation) clearly identified and assessed?',
      'Is an impact register or summary matrix included?',
    ],
  },
  {
    key: 'alternatives',
    label: 'Analysis of Alternatives',
    weight: 0.1070,
    color: '#8B5CF6',
    icon: TrendingUp,
    questions: [
      'Is a no-project alternative considered and assessed?',
      'Are alternative project locations evaluated on environmental and social grounds?',
      'Are alternative designs, technologies, or processes evaluated?',
      'Are alternative construction methods or timing options evaluated?',
      'Are the criteria used for comparing alternatives clearly defined?',
      'Is the preferred alternative justified on environmental, social, and technical grounds?',
      'Are trade-offs between alternatives (cost, environmental impact, social impact) transparently described?',
      'Is the assessment of alternatives integrated with the impact assessment findings?',
    ],
  },
  {
    key: 'esmp',
    label: 'Environmental and Social Management Plan',
    weight: 0.0940,
    color: '#10B981',
    icon: FileText,
    questions: [
      'Does the ESMP specify mitigation measures for each significant impact identified?',
      'Are mitigation measures specific, actionable, and assigned to responsible parties?',
      'Are mitigation measures costed and budgeted?',
      'Does the ESMP include a monitoring programme with indicators, methods, and frequency?',
      'Are monitoring responsibilities, reporting lines, and escalation procedures defined?',
      'Are institutional arrangements and staffing requirements for ESMP implementation described?',
      'Is a training and capacity-building plan for ESMP implementation included?',
      'Is a grievance mechanism for project-affected communities described?',
      'Is emergency response and incident management planning addressed?',
      'Is the ESMP structured across project phases (construction, operation, closure)?',
    ],
  },
  {
    key: 'stakeholder',
    label: 'Stakeholder Consultation',
    weight: 0.0440,
    color: '#EC4899',
    icon: Users,
    questions: [
      'Is the stakeholder identification and mapping process described?',
      'Were affected communities and vulnerable groups meaningfully included in consultations?',
      'Is the consultation process documented with dates, locations, and participant records?',
      'Are the methods used for consultation (meetings, surveys, focus groups) described?',
      'Are the key concerns and issues raised by stakeholders recorded?',
      'Are stakeholder responses to the ESIA findings and mitigation measures documented?',
      'Is a free, prior, and informed consultation process described where indigenous peoples are affected?',
      'Is an ongoing consultation and engagement plan for the construction and operation phases included?',
    ],
  },
]
```

#### `getMaturity(score)` function
```js
function getMaturity(score) {
  if (score >= 85) return { label: 'Exceptional Quality',  color: '#10B981', desc: 'ESIA meets or exceeds international best practice across all domains.' }
  if (score >= 70) return { label: 'High Quality',         color: '#22C55E', desc: 'ESIA demonstrates strong quality with minor gaps only.' }
  if (score >= 55) return { label: 'Adequate Quality',     color: '#84CC16', desc: 'ESIA meets minimum standards; targeted improvements are needed.' }
  if (score >= 40) return { label: 'Partial Quality',      color: '#F59E0B', desc: 'ESIA has notable gaps; significant improvements are required.' }
  if (score >= 25) return { label: 'Poor Quality',         color: '#F97316', desc: 'ESIA falls short of acceptable standards across multiple domains.' }
  return               { label: 'Inadequate',              color: '#EF4444', desc: 'ESIA does not meet minimum requirements; a substantial revision is needed.' }
}
```

#### Maturity scale table data (for landing page)
```js
const MATURITY_SCALE = [
  { range: '85–100', level: 'Exceptional Quality', color: '#10B981', desc: 'Meets or exceeds international best practice across all ESIA domains' },
  { range: '70–84',  level: 'High Quality',        color: '#22C55E', desc: 'Strong quality ESIA with minor gaps that can be addressed in conditions of approval' },
  { range: '55–69',  level: 'Adequate Quality',    color: '#84CC16', desc: 'Meets minimum standards; targeted improvement areas identified' },
  { range: '40–54',  level: 'Partial Quality',     color: '#F59E0B', desc: 'Notable gaps exist; significant improvements required before approval' },
  { range: '25–39',  level: 'Poor Quality',        color: '#F97316', desc: 'Falls short of acceptable standards across multiple domains' },
  { range: '0–24',   level: 'Inadequate',          color: '#EF4444', desc: 'Does not meet minimum requirements; substantial revision required' },
]
```

#### Landing page content (for `ESIALandingPage`)

**Hero text**:
- Badge: `Free · No sign-up required · Instant results`
- h1: `Assess the quality of your ESIA against` / `international best practice`
- Tagline: stat pills `~20 min`, `76 questions`, `Free`, `8 Domains`
- Intro paragraph: "An Environmental and Social Impact Assessment (ESIA) is only as valuable as its quality. This free tool evaluates your ESIA document across all eight internationally recognised domains; from project description and baseline to impact assessment and stakeholder consultation. It answers the question that lenders, regulators, and review panels ask: does this ESIA meet the standard required for project approval and financing?"
- CTA button text: `Start Free Assessment`

**"What it covers" section**: render one card per entry in `DOMAINS`. Each card has the domain's label, color-coded header, and 3–4 bullet points drawn from the question set (pick the most representative questions as bullets rather than re-listing them verbatim — the coder should synthesize these).

**"Why it matters" section**: Two-column layout (same as ESGReadiness). Left column text about ESIA quality implications for IFC, Equator Principles, and regulatory approval. Right column `CheckCircle` list:
- Satisfy IFC Performance Standard review requirements
- Meet Equator Principles lender due diligence
- Pass regulatory authority EIA review
- Reduce conditions of approval and project delays
- Demonstrate social license to operate
- Secure project finance from international lenders
- Identify and close quality gaps before submission
- Strengthen credibility with affected communities

**"Who it's for" audience cards** (use `Building2`, `Briefcase`, `Globe`, `Shield`, `TrendingUp`, `Users` icons):
- `Project Developers` — Score your ESIA before submission to regulators and lenders.
- `Environmental Consultants` — Benchmark ESIA quality against international standards before client submission.
- `Project Finance Lenders` — Assess ESIA quality as part of Equator Principles due diligence.
- `Government Reviewers` — Apply a consistent scoring framework to ESIA submissions.
- `EPC Contractors` — Understand ESIA quality implications for construction permitting.
- `NGOs & Community Representatives` — Evaluate whether project ESIAs meet participation and disclosure standards.

**Bottom CTA**: `FREE · 76 QUESTIONS · INSTANT RESULTS` / `Know your ESIA quality score` / button `Start Free Assessment`.

### Interactive tool (`ESIAAssessmentTool`)

Follow the `IFRSReadiness.jsx` / `ESMSTool.jsx` pattern exactly:

- **State**: `answers` (object, keyed `${domain.key}_${qi}`), `showModal` (boolean), `lead` (name, email), `leadSent` (boolean).
- **Score computation**:
  ```js
  const domainScores = DOMAINS.map(dom => {
    const vals = dom.questions.map((_, qi) => answers[`${dom.key}_${qi}`]).filter(v => v !== undefined)
    const avg = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 0
    return {
      ...dom,
      score: Math.round((avg / 5) * 100),
      answered: vals.length,
      total: dom.questions.length,
    }
  })
  const totalScore = Math.round(domainScores.reduce((sum, d) => sum + (d.score * d.weight), 0))
  ```
- **Layout**: two columns — question list on the left (`flex: 1`, `padding: '32px 40px'`), sticky score panel on the right (`width: 340`, `padding: '32px 24px 32px 0'`).
- **Question cards**: one `CARD`-background card per domain, same section header pattern (icon + label + weight% + answered count), questions rendered with the 6-option `SCALE` button row.
- **Sticky right panel**: progress bar (answered / 76), live total score number in `ACCENT` color, maturity label with color, domain breakdown list (each domain: label, weight%, score bar, score%).
- **"See My Result" button**: opens `showModal` → overlay modal showing full results, domain breakdown table, maturity band, and an optional lead-capture form (name + email, same minimal pattern as `IFRSReadiness`).
- **Reset button**: `RefreshCw` icon, clears `answers` and `showModal`.
- **Header**: same mini-header as other tools — teal square with `ClipboardList` icon (or `Shield` as fallback if `ClipboardList` is not in this lucide version), `ESIA QUALITY` in white + `ASSESSMENT` in `ACCENT`, `ECOVERITAS ADVISORY` subtext.

**Files to create**:
- `frontend/src/pages/tools/ESIATool.jsx`

**Verify**: `cd frontend && npm run build` — zero errors, zero warnings about missing imports.

---

## Item 2 — Add route in `frontend/src/App.jsx`

**What to do**: Add one import and one `<Route>` inside the `<AppLayout>` route group, following the pattern of the eight existing tool routes.

**Import to add** (after the last tool import, before the `CanvasRedirect` function):
```js
import ESIATool from './pages/tools/ESIATool'
```

**Route to add** (after the `esms` route, before the `guides` route):
```jsx
<Route path="/tools/esia-quality" element={<ESIATool />} />
```

**Files to modify**:
- `frontend/src/App.jsx`

**Verify**: `cd frontend && npm run build` — build succeeds; navigating to `/tools/esia-quality` in the preview renders the landing page.

---

## Item 3 — Add sidebar nav entry in `frontend/src/components/layout/AppLayout.jsx`

**What to do**: Add `ESIA Quality Assessment` to the `via EcoGap` group inside the `NAV` array. The entry goes after the `ESMS Self Assessment` item (the last item in that group). Use `Layers` or `BarChart2` as the icon — use `BarChart2` since it's already imported and no new import is needed.

**Change to make** in the `via EcoGap` items array:
```js
{ label: 'ESIA Quality Assessment', path: '/tools/esia-quality', icon: BarChart2 },
```

Add it as the sixth item in the `via EcoGap` items array, after `{ label: 'ESMS Self Assessment', path: '/tools/esms', icon: FileText }`.

**Files to modify**:
- `frontend/src/components/layout/AppLayout.jsx`

**Verify**: `cd frontend && npm run build` — build succeeds; the sidebar renders "ESIA Quality Assessment" under the EcoGap group and clicking it navigates to `/tools/esia-quality`.

---

## Item 4 — Add entry to `FREE_TOOLS` in `frontend/src/pages/HomePage.jsx`

**What to do**: Append one entry to the `FREE_TOOLS` array. The existing array has 8 entries; this becomes the 9th. Update the hero paragraph text that says "Plus 8 free assessment tools" to "Plus 9 free assessment tools", the section heading "8 Free ESG Assessments" to "9 Free ESG Assessments", the bottom-of-section link text from "View all 8 tools" to "View all 9 tools", and the About section stat value `'8'` → `'9'` for `Free Assessment Tools`.

**Entry to append**:
```js
{ path: '/tools/esia-quality', name: 'ESIA Quality Assessment', time: '20 min', color: '#0FA3B1' },
```

**Four text changes in `HomePage.jsx`**:
1. Hero paragraph: `"Plus 8 free assessment tools"` → `"Plus 9 free assessment tools"`
2. Section badge: `"8 Free ESG Assessments"` → `"9 Free ESG Assessments"`
3. Bottom link: `"View all 8 tools + Strategic Canvases →"` → `"View all 9 tools + Strategic Canvases →"`
4. About stats: `{ value:'8', label:'Free Assessment Tools' }` → `{ value:'9', label:'Free Assessment Tools' }`

**Files to modify**:
- `frontend/src/pages/HomePage.jsx`

**Verify**: `cd frontend && npm run build` — build succeeds; the homepage tools grid shows 9 cards.

---

## Item 5 — Final build verification

**What to do**: Run the production build from the `frontend/` directory and confirm it exits with code 0 and no TypeScript/ESLint errors about undefined variables or missing imports.

**Command**:
```
cd c:\Users\HomePC\Desktop\projects\ecoveritas-advisory\frontend && npm run build
```

**Expected outcome**: Vite outputs `dist/` successfully, prints chunk sizes, and exits with code 0. If the build fails, the most likely causes are:
- A lucide-react icon name that doesn't exist in v1.x (e.g. `ClipboardList` — substitute `FileCheck` or `Shield` if the build errors on it).
- A missing comma in the `DOMAINS` array.
- A `weight` summing issue (the eight weights sum to 1.000: 0.0480 + 0.0945 + 0.2045 + 0.1350 + 0.2730 + 0.1070 + 0.0940 + 0.0440 = 1.0000 ✓).

**Files**: no new changes — this is verification only.

**Verify**: Exit code 0, `dist/index.html` exists.
