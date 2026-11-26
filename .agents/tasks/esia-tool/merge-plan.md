# Implementation Plan — Merge ESIA into EIA, revert to 8 tools

## Context

The codebase lives at `c:\Users\HomePC\Desktop\projects\ecoveritas-advisory\frontend`.
Build command: `npm run build` (Vite). No test suite exists; verification is `npm run build` + targeted greps as described below.

ESIATool.jsx is a fully self-contained file (~639 lines) with:
- Constants: `ACCENT = '#0FA3B1'`, `BG`, `CARD`, `CARD2`, `BORDER`, `MUTED`, `WHITE`, `SCALE` (6-point 0–5 scale), `DOMAINS` (8 domains, 81 questions), `TOTAL_Q = 81`, `getMaturity(score)`
- `ESIALandingPage({ onStart })` — the info/marketing page component
- `ESIAToolInteractive()` — the interactive scoring tool
- `export default function ESIATool()` — the `useState(false)` gate that renders the landing page first, then the tool

EIATool.jsx is currently a pure marketing page (no interactive tool) — it imports `Link` from react-router-dom, renders a static info page about Qatar MoE EIA, and links to `/tools/eia`. It has **no** `useState`, **no** `DOMAINS`, **no** scoring logic.

The gate pattern to follow is exactly as used in ESGReadiness.jsx (line 366–370) and IFRSReadiness.jsx: a named default export that holds `const [showTool, setShowTool] = useState(false)` and returns either the landing component or the interactive component.

---

## Steps

- [ ] 1. **Rewrite EIATool.jsx** to combine the EIA marketing page (currently in EIATool.jsx) with the full ESIA interactive tool (from ESIATool.jsx), gated by `useState(false)`.

  **Structure of the new EIATool.jsx (top to bottom):**

  1. **File header comment** — update to reflect EIA Assessment Score, not ESIA Quality.

  2. **Imports** — merge both files' imports into one block:
     ```js
     import { useState } from 'react'
     import {
       FileText, Shield, Users, TrendingUp, BarChart3, Building2,
       Briefcase, Globe, Award, CheckCircle, ArrowRight, RefreshCw, X,
       Leaf, BarChart2
     } from 'lucide-react'
     ```
     Remove `import { Link } from 'react-router-dom'` — the landing page CTA button becomes an `onClick={onStart}` button (same as ESIATool's landing page), not a `<Link>`. The old EIATool's static landing page is **replaced** by the ESIA landing page from ESIATool.jsx.

  3. **Constants** — copy verbatim from ESIATool.jsx:
     `ACCENT = '#0FA3B1'`, `BG`, `CARD`, `CARD2`, `BORDER`, `MUTED`, `WHITE`, `SCALE`, `DOMAINS` (all 8 domains with all 81 questions and their weights/bullets/icons/colors/pct/desc), `TOTAL_Q`, `getMaturity`.

  4. **EIALandingPage({ onStart })** — copy `ESIALandingPage` from ESIATool.jsx verbatim, with these changes:
     - Rename function to `EIALandingPage`.
     - In the mini tool header `<div>`, change the text from `ESIA <span>QUALITY ASSESSMENT</span>` to `ENVIRONMENTAL IMPACT <span>ASSESSMENT SCORE</span>` (keeping the accent span).
     - The icon in the header badge: keep `FileText` (already used there in ESIATool.jsx).
     - All other text, sections ("What it covers", maturity scale, "Why it matters", "Who it is for", bottom CTA), buttons, and styling remain identical to ESIATool.jsx's landing page. No other text changes.

  5. **EIAToolInteractive()** — copy `ESIAToolInteractive` from ESIATool.jsx verbatim, with these changes:
     - Rename function to `EIAToolInteractive`.
     - In the mini tool header `<div>` inside this component, change `ESIA <span>QUALITY ASSESSMENT</span>` to `ENVIRONMENTAL IMPACT <span>ASSESSMENT SCORE</span>`.
     - In the `<h1>` inside the tool, change `ESIA Quality Assessment` to `Environmental Impact Assessment Score`.
     - In the descriptive `<p>` below the h1, change `ESIA report` to `EIA report` and update any mention of "ESIA Quality Assessment" to "EIA Assessment Score".
     - In the results panel `<h2>`, change `Your ESIA Quality Results` to `Your EIA Assessment Results`.
     - All scoring logic, `DOMAINS` mapping, `SCALE`, `TOTAL_Q`, `setAnswer`, `reset`, `domainScores`, `totalScore`, `maturity`, the sticky sidebar, the progress bar, the domain breakdown, the "See My Results" button, the "See Full Results" button, and the reset button are all copied exactly from ESIATool.jsx without modification.

  6. **Default export gate** — copy the gate pattern from ESIATool.jsx, renaming to `EIATool`:
     ```jsx
     export default function EIATool() {
       const [showTool, setShowTool] = useState(false)
       if (!showTool) return <EIALandingPage onStart={() => setShowTool(true)} />
       return <EIAToolInteractive />
     }
     ```

  **Files:** `frontend/src/pages/tools/EIATool.jsx`

  **Verify:** `cd frontend && npm run build` — build must complete with 0 errors.

---

- [ ] 2. **Remove ESIATool import and route from App.jsx**.

  App.jsx currently has two lines to remove:

  - Line: `import ESIATool from './pages/tools/ESIATool'`
  - Line: `<Route path="/tools/esia-quality"          element={<ESIATool />} />`

  After removal, the file will have no reference to `ESIATool` or `/tools/esia-quality`.

  **Files:** `frontend/src/App.jsx`

  **Verify:** `cd frontend && npm run build` — build must complete with 0 errors. Then run:
  ```
  grep -r "esia-quality" frontend/src/
  ```
  Expected: no matches.

---

- [ ] 3. **Remove the ESIA nav entry from AppLayout.jsx**.

  In the `NAV` array inside AppLayout.jsx, the `'via EcoGap'` group's `items` array contains this object:
  ```js
  { label: 'ESIA Quality Assessment', path: '/tools/esia-quality', icon: FileText },
  ```
  Remove this object (including its trailing comma). The `'via EcoGap'` group will then have 5 items: QNV2030, Environmental Impact, Corporate Governance, QSE ESG Alignment, ESMS Self Assessment.

  **Files:** `frontend/src/components/layout/AppLayout.jsx`

  **Verify:** `cd frontend && npm run build` — build must complete with 0 errors. Then run:
  ```
  grep -n "esia-quality" frontend/src/components/layout/AppLayout.jsx
  ```
  Expected: no output.

---

- [ ] 4. **Update HomePage.jsx** — remove the ESIA tool entry and change all '9' tool count strings to '8'.

  Make these exact changes:

  **a) Remove from `FREE_TOOLS` array:**
  ```js
  { path:'/tools/esia-quality', name:'ESIA Quality Assessment', time:'20 min', color:'#0FA3B1' },
  ```
  The array will now have 8 entries.

  **b) Update the EIA tool entry's time** from `'8 min'` to `'25 min'`:
  ```js
  { path:'/tools/eia', name:'Environmental Impact Score', time:'25 min', color:'#0FA3B1' },
  ```
  (The ESIA landing page shows `'~25 min'` and 81 questions, which is now the actual EIA tool time.)

  **c) Change `'9 Free ESG Assessments'` heading** to `'8 Free ESG Assessments'`:
  ```jsx
  <h2 className="text-3xl font-black">8 Free ESG Assessments</h2>
  ```

  **d) Change the hero paragraph** — the sentence:
  > `Plus 9 free assessment tools you can use right now.`
  
  becomes:
  > `Plus 8 free assessment tools you can use right now.`

  **e) Change the "View all" link text** from:
  > `View all 9 tools + Strategic Canvases →`
  
  to:
  > `View all 8 tools + Strategic Canvases →`

  **f) Change the About section stat** — the grid entry `{ value:'9', label:'Free Assessment Tools' }` becomes `{ value:'8', label:'Free Assessment Tools' }`.

  **Files:** `frontend/src/pages/HomePage.jsx`

  **Verify:** `cd frontend && npm run build` — build must complete with 0 errors. Then run:
  ```
  grep -n "esia-quality\|9 free\|9 Free\|9 tools\|value:'9'" frontend/src/pages/HomePage.jsx
  ```
  Expected: no matches.

---

- [ ] 5. **Delete ESIATool.jsx**.

  Delete the file `frontend/src/pages/tools/ESIATool.jsx`.

  On Windows PowerShell:
  ```powershell
  Remove-Item "frontend\src\pages\tools\ESIATool.jsx"
  ```

  **Files:** `frontend/src/pages/tools/ESIATool.jsx` (deleted)

  **Verify:**
  ```powershell
  Test-Path "frontend\src\pages\tools\ESIATool.jsx"
  ```
  Expected output: `False`.

  Then run `cd frontend && npm run build` once more — the final build must complete with 0 errors with ESIATool.jsx gone.

---

## Final verification checklist

Run all of these after all five steps are complete:

1. **Build passes:**
   ```
   cd c:\Users\HomePC\Desktop\projects\ecoveritas-advisory\frontend && npm run build
   ```
   Expected: `✓ built in Xs` with 0 errors.

2. **No /tools/esia-quality references remain:**
   ```
   grep -rn "esia-quality" frontend/src/
   ```
   Expected: no matches.

3. **ESIATool.jsx is gone:**
   ```powershell
   Test-Path "c:\Users\HomePC\Desktop\projects\ecoveritas-advisory\frontend\src\pages\tools\ESIATool.jsx"
   ```
   Expected: `False`.

4. **EIATool.jsx contains the DOMAINS array and 81 questions:**
   ```
   grep -n "DOMAINS" frontend/src/pages/tools/EIATool.jsx
   grep -c "Does the" frontend/src/pages/tools/EIATool.jsx
   ```
   First command should return a `const DOMAINS` definition line. Second should return `81` (each question contains "Does the" or similar — confirm count ≥ 75 to allow for the two or three questions that begin differently).

   Alternative exact check:
   ```
   grep -n "TOTAL_Q" frontend/src/pages/tools/EIATool.jsx
   ```
   Expected: a line like `const TOTAL_Q = DOMAINS.reduce(...)` and its value at runtime will be 81.

5. **No '9 tools' or '9 free' references remain in HomePage.jsx:**
   ```
   grep -n "9 tools\|9 free\|9 Free\|value:'9'" frontend/src/pages/HomePage.jsx
   ```
   Expected: no matches.

6. **EIA time pill updated:**
   ```
   grep -n "25 min" frontend/src/pages/tools/EIATool.jsx
   ```
   Expected: at least one match (the `'~25 min'` stat pill in the landing page).

   Also confirm the old `'8 min'` for EIA is gone from HomePage.jsx:
   ```
   grep -n "eia.*8 min\|8 min.*eia" frontend/src/pages/HomePage.jsx
   ```
   Expected: no matches.
