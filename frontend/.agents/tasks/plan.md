# Implementation Plan — 5 Tool Info/Marketing Landing Pages

## Context Summary (from codebase exploration)

- **Framework**: React 19 + React Router v7 + Tailwind CSS v4 + Vite 8
- **Icons**: `lucide-react ^1.17.0` (all standard icons available)
- **Router**: `BrowserRouter` in `App.jsx`; all 8 tool routes already registered under `AppLayout`
- **Existing tool pattern**: `ESGReadiness.jsx` = standalone full-page component (no AppLayout header/footer — it has its own minimal header). `CarbonFootprint.jsx` = same pattern, already in-house.
- **Other 6 tools**: All currently import `ESGPulseLayout` and show a "Waiting for integration" placeholder. The interactive flow is preserved behind `{false && (...)}`.
- **Design language**: Dark theme `#0A0A0F` bg, `#111118` card, `#1E1E2E` borders, `#8892A4` muted text, `#2ECC71` emerald (Ecoreporting tools), `#0FA3B1` teal (EcoGap tools). Inline styles throughout — no Tailwind classes in tool pages.
- **Build command**: `cd frontend && npm run build` (Vite)
- **Dev command**: `cd frontend && npm run dev`
- **No test runner** configured — verification is by build success + visual inspection

## Scope of this task

The user attached 5 documents. The tools already implemented and NOT needing info pages:
- `CarbonFootprint.jsx` — fully built, stays as-is (users are taken there directly)
- `ESGReadiness.jsx` — fully interactive, stays as-is

**5 tools needing info/marketing landing pages** (replacing ESGPulseLayout placeholder):
1. `IFRSReadiness.jsx` → IFRS S1 & S2 Readiness (via Ecoreporting, emerald accent)
2. `QNV2030Tool.jsx` → QNV 2030 Alignment Score (via EcoGap, teal accent)
3. `EIATool.jsx` → Environmental Impact Score / EIA (via EcoGap, teal accent)
4. `CorporateGovernance.jsx` → Corporate Governance Index (via EcoGap, teal accent)
5. `QSEAlignment.jsx` → QSE ESG Alignment & Readiness (via EcoGap, teal accent)

`ESMSTool.jsx` (8th tool) is not included — the user said "waiting for ESMS doc from client" and will handle it separately.

## Page architecture decision

**Decision**: Each tool page is a **self-contained full-page info/marketing component** — no shared layout wrapper. This matches the established pattern of `ESGReadiness.jsx` (which has its own minimal header + its own sections). The `AppLayout` navbar/footer wraps these at the router level but the tool pages themselves control their content area entirely.

**Structure per page** (following document content and ESGReadiness.jsx conventions):
1. **Minimal top bar** — Ecoveritas logo + tool name badge (same as ESGReadiness header pattern)
2. **Hero section** — Tool name, tagline, what it assesses, key facts (time, questions, platform)
3. **What it covers** — The document's section breakdown (e.g., the 4–5 assessment dimensions with icons)
4. **Why it matters** — Context/rationale section (pulled from document narrative)
5. **What you get** — Outputs: score, maturity rating, recommendations (from document)
6. **Who it's for** — Target audience (from document)
7. **CTA bar** — Sticky bottom or prominent section → "Start Free Assessment" links to the platform (Ecoreporting or EcoGap)

**Decision on ESGPulseLayout**: The existing `ESGPulseLayout.jsx` will NOT be modified. Each of the 5 tool files will be fully rewritten as standalone info pages (same as `ESGReadiness.jsx` pattern). This avoids risking regressions in `ESGReadiness.jsx` (which also uses the same design but is already production-ready).

**Decision on routing**: No changes to `App.jsx` — all routes already exist and point to the right files.

**Decision on AppLayout z-index risk**: `AppLayout` renders a `<Navbar>` at `z-50`. The info pages must not use `position: fixed` on any internal headers/bars — only the top bar (non-fixed, `position: static`) is acceptable. This avoids z-index conflicts with AppLayout's navbar. Each page's own minimal header sits below AppLayout's navbar in render order since the router renders them inside `<Outlet>`.

**Wait** — re-reading App.jsx: `ESGReadiness.jsx` is NOT inside `<AppLayout>`. It is under the standalone `<Route path="/" element={<HomePage />} />` section. Actually no — let me re-read: ESGReadiness IS inside AppLayout (`<Route element={<AppLayout />}>`). So AppLayout's Navbar will render on top of these pages. The info pages should NOT include their own top nav bar — that would duplicate the navigation.

**Revised structure per page** (AppLayout provides the outer chrome):
1. **Tool hero** — Full-width banner: tool name, tagline, platform badge, time/question count, "Start Free Assessment" CTA button
2. **What it covers** — 4–5 dimension cards with icons and descriptions
3. **Why it matters** — Narrative section with key stats or callouts
4. **What you get** — Output list (score, maturity band, recommendations)
5. **Who it's for** — Audience badges/list
6. **CTA section** — Full-width call to action, links to platform

**Re-check**: Looking at ESGReadiness.jsx again — it IS inside AppLayout (confirmed in App.jsx lines 25–42). But ESGReadiness.jsx renders its OWN header bar (`<div style={{ borderBottom... }}>`) — this means the page has BOTH AppLayout's Navbar AND ESGReadiness's own mini-header. The ESGReadiness mini-header is a small tool identifier bar, not a full nav. This pattern is acceptable and used in production.

**Final decision**: Follow the exact same ESGReadiness.jsx pattern — each info page has the same mini tool-identifier header (tool icon + name + "ECOVERITAS ADVISORY" sub-label), then its content sections.

---

## Ordered Implementation Steps

---

- [ ] 1. Create a shared `ToolInfoPage` component (optional helper, inline styles, no deps beyond lucide-react) — OR proceed directly with 5 standalone files. **Decision**: Write 5 standalone files (no shared helper). Rationale: the documents have different content, different accent colors, and different section structures. A shared layout would need so many props it adds no value. Standalone files are easier to modify independently.

---

- [ ] 1. **Build `IFRSReadiness.jsx` info page** — replace the ESGPulseLayout import and usage with a full standalone marketing/info page.

  **Content to implement** (from attached IFRS S1 & S2 Readiness document):
  - Accent color: `#2ECC71` (Ecoreporting tool)
  - Platform: Ecoreporting (`https://ecoreporting.org`)
  - Tool tagline: "Assess your IFRS S1 & S2 disclosure readiness in 10 minutes"
  - Sections covered:
    - IFRS S1 — General Sustainability Disclosures (Governance, Strategy, Risk Management, Metrics & Targets)
    - IFRS S2 — Climate-related Disclosures (physical risks, transition risks, Scope 1/2/3, net zero targets)
    - Reporting Quality (assurance, comparatives, TCFD alignment)
  - What you get: Readiness score 0–100, maturity band (Leader/Advanced/Developing/Initial/Laggard), gap breakdown by pillar, recommended next steps, full report emailed
  - Who it's for: CFOs, sustainability managers, IR teams at listed companies or companies preparing for IFRS S2 adoption
  - CTA: "Start IFRS Readiness Assessment on Ecoreporting →" → `https://ecoreporting.org`

  **File to modify**: `frontend/src/pages/tools/IFRSReadiness.jsx`

  **Verify**: `cd frontend && npm run build` — zero errors; navigate to `/tools/ifrs-readiness` in `npm run dev` and confirm the info page renders with the hero, sections, and CTA.

---

- [ ] 2. **Build `QNV2030Tool.jsx` info page** — replace ESGPulseLayout with standalone info page.

  **Content** (from attached QNV 2030 Alignment document):
  - Accent color: `#0FA3B1` (EcoGap tool)
  - Platform: EcoGap (`https://eco-gap-analyzer-eo0e.onrender.com/`)
  - Tool tagline: "Measure how your organisation contributes to Qatar National Vision 2030"
  - Sections covered:
    - Human Development (Qatarisation, workforce training, education)
    - Social Development (community, culture, labour welfare)
    - Economic Development (diversification, local procurement, SME support)
    - Environmental Development (sustainability, emissions, biodiversity)
  - What you get: QNV 2030 alignment score, pillar-by-pillar breakdown, national benchmarks, improvement roadmap
  - Who it's for: Qatar-based organisations, government entities, QDB applicants, CSR teams
  - CTA: "Start QNV 2030 Assessment on EcoGap →" → EcoGap URL

  **File to modify**: `frontend/src/pages/tools/QNV2030Tool.jsx`

  **Verify**: `npm run build` — zero errors; `/tools/qnv2030` renders correctly.

---

- [ ] 3. **Build `EIATool.jsx` info page** — replace ESGPulseLayout with standalone info page.

  **Content** (from attached EIA document):
  - Accent color: `#0FA3B1` (EcoGap tool)
  - Platform: EcoGap
  - Tool tagline: "Score your Environmental Impact Assessment process against Qatar MoE requirements"
  - Sections covered:
    - EIA Process & Governance (MoE compliance, qualified specialists, board oversight)
    - Stakeholder Consultation (community engagement, grievance mechanisms)
    - Environmental Mitigation (mitigation measures, monitoring plans)
    - Monitoring & Reporting (ongoing tracking, disclosure)
  - What you get: EIA readiness score, compliance gaps vs Qatar MoE requirements, stakeholder consultation quality rating, recommended actions
  - Who it's for: Project developers, environmental consultants, infrastructure companies, real estate developers operating in Qatar
  - CTA: "Start EIA Assessment on EcoGap →"

  **File to modify**: `frontend/src/pages/tools/EIATool.jsx`

  **Verify**: `npm run build` — zero errors; `/tools/eia` renders correctly.

---

- [ ] 4. **Build `CorporateGovernance.jsx` info page** — replace ESGPulseLayout with standalone info page.

  **Content** (from attached Corporate Governance document):
  - Accent color: `#0FA3B1` (EcoGap tool)
  - Platform: EcoGap
  - Tool tagline: "Index your governance structure against Qatar and GCC best-practice standards"
  - Sections covered:
    - Board Structure & Composition (independence, diversity, evaluation)
    - Executive Oversight & Accountability (CEO/chair separation, remuneration, succession)
    - Risk Management & Internal Controls (audit, internal controls, enterprise risk)
    - Transparency & Disclosure (related-party transactions, anti-corruption, ESG disclosure)
    - Shareholder Rights (voting, minority protections, AGM quality)
  - What you get: Governance index score, pillar-by-pillar scores, QSE CGC alignment gaps, board improvement recommendations
  - Who it's for: Board members, company secretaries, audit committees, QSE-listed companies, GCC private companies preparing for listing
  - CTA: "Start Governance Assessment on EcoGap →"

  **File to modify**: `frontend/src/pages/tools/CorporateGovernance.jsx`

  **Verify**: `npm run build` — zero errors; `/tools/corporate-governance` renders correctly.

---

- [ ] 5. **Build `QSEAlignment.jsx` info page** — replace ESGPulseLayout with standalone info page.

  **Content** (from attached QSE ESG document):
  - Accent color: `#0FA3B1` (EcoGap tool)
  - Platform: EcoGap
  - Tool tagline: "Check your readiness for QSE ESG Disclosure Guidelines compliance"
  - Sections covered:
    - QSE ESG Disclosure Requirements (annual ESG report, quantitative metrics, third-party assurance)
    - Environmental Performance (GHG emissions Scope 1/2, energy, water, waste disclosure)
    - Social Performance (workforce diversity, Qatarisation, health & safety, community)
    - Governance Performance (board oversight, ESG committee, anti-corruption)
  - What you get: QSE ESG compliance score, disclosure gap analysis, IFRS/GRI alignment check, QSE-specific filing checklist
  - Who it's for: QSE-listed companies, companies preparing for listing, investor relations teams, sustainability officers
  - CTA: "Start QSE ESG Assessment on EcoGap →"

  **File to modify**: `frontend/src/pages/tools/QSEAlignment.jsx`

  **Verify**: `npm run build` — zero errors; `/tools/qse-esg` renders correctly.

---

- [ ] 6. **Final build verification** — run `npm run build` from the frontend directory and confirm zero errors, zero warnings related to the 5 modified files.

  **Files touched in this task** (complete list):
  - `frontend/src/pages/tools/IFRSReadiness.jsx` — rewritten
  - `frontend/src/pages/tools/QNV2030Tool.jsx` — rewritten
  - `frontend/src/pages/tools/EIATool.jsx` — rewritten
  - `frontend/src/pages/tools/CorporateGovernance.jsx` — rewritten
  - `frontend/src/pages/tools/QSEAlignment.jsx` — rewritten

  **Files NOT changed**:
  - `frontend/src/App.jsx` — routes already registered, no changes needed
  - `frontend/src/pages/HomePage.jsx` — FREE_TOOLS array paths unchanged
  - `frontend/src/components/ui/ESGPulseLayout.jsx` — untouched (still used if reinstated)
  - `frontend/src/pages/tools/CarbonFootprint.jsx` — already complete
  - `frontend/src/pages/tools/ESGReadiness.jsx` — already complete
  - `frontend/src/pages/tools/ESMSTool.jsx` — awaiting client ESMS document, NOT in scope

---

## Component template for each info page

Each rewritten tool file should follow this structure (using IFRSReadiness as reference):

```jsx
// No imports from ESGPulseLayout
import { ExternalLink, [relevant icons] } from 'lucide-react'

const ACCENT = '#2ECC71'   // or '#0FA3B1' for EcoGap tools
const BG     = '#0A0A0F'
const CARD   = '#111118'
const CARD2  = '#1A1A24'
const BORDER = '#1E1E2E'
const MUTED  = '#8892A4'
const WHITE  = '#FFFFFF'

const PLATFORM_URL = 'https://ecoreporting.org'  // or EcoGap URL
const PLATFORM_NAME = 'Ecoreporting'

export default function IFRSReadiness() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: BG, fontFamily: 'Inter, system-ui, sans-serif' }}>

      {/* Mini tool header — same as ESGReadiness pattern */}
      <div style={{ borderBottom: `1px solid ${BORDER}`, padding: '16px 32px', display: 'flex', alignItems: 'center', gap: 12 }}>
        {/* icon + tool name */}
      </div>

      {/* Hero — tool name, tagline, platform badge, time, CTA */}
      <section style={{ ... }}>
        {/* ... */}
      </section>

      {/* What it covers — dimension cards */}
      <section style={{ ... }}>
        {/* ... */}
      </section>

      {/* Why it matters */}
      <section style={{ ... }}>
        {/* ... */}
      </section>

      {/* What you get */}
      <section style={{ ... }}>
        {/* ... */}
      </section>

      {/* Who it's for */}
      <section style={{ ... }}>
        {/* ... */}
      </section>

      {/* CTA */}
      <section style={{ ... }}>
        <a href={PLATFORM_URL} target="_blank" rel="noreferrer" style={{ ... }}>
          Start Free Assessment on {PLATFORM_NAME} →
        </a>
      </section>

    </div>
  )
}
```

---

## Risk areas

1. **AppLayout navbar z-index**: AppLayout's `<Navbar>` uses `z-50`. Tool pages must not use `position: fixed` on internal elements (sticky score panels would conflict). Info pages are static/scrollable — no sticky panels needed. ✅ No risk.

2. **ESGPulseLayout import removal**: Each rewritten file must NOT import `ESGPulseLayout`. The old component stays in `/components/ui/` untouched — it's still referenced nowhere once these 5 files are rewritten, but removing it is out of scope.

3. **ESMSTool.jsx**: Still imports `ESGPulseLayout` and will keep showing the placeholder. No change. The user confirmed this is intentional for now.

4. **Router nesting**: All 5 routes sit inside `<Route element={<AppLayout />}>`. The info page content renders inside `<Outlet>`. AppLayout provides the outer navbar and footer. Each info page's mini tool-header bar stacks below the AppLayout navbar — this is intentional (matches ESGReadiness.jsx production behaviour).

5. **CTA link target**: `ESGPulseLayout` uses `toolSlug` + a backend API call to get the launch URL. The info pages should use the direct external URLs (Ecoreporting / EcoGap) with `target="_blank"` — no backend dependency.

6. **Document content**: The user provided 5 documents but they were attached to the chat session, not committed to the repo. The implementer must draw content from those documents as context. The plan above captures the section structure from what is already reflected in the existing question arrays (`SECTIONS` in each tool file) — those question arrays ARE the document content translated to questionnaire form. The info pages should describe those same dimensions in prose/marketing copy.

7. **`lucide-react ^1.17.0`**: This is the latest major version and exports icons under the same names as v0.x. All icons used in existing files (`FileText`, `Shield`, `BarChart2`, `Users`, `Leaf`, `TrendingUp`, `Globe`, `ExternalLink`, `ChevronRight`, `ArrowRight`, `Check`, `Target`) are available.
