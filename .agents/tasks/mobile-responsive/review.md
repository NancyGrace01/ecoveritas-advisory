# Mobile Responsiveness Review — Ecoveritas Advisory

## Verification Status

Reviewed changes against implementation plan at `.agents/tasks/mobile-responsive/plan.md` and original user requirement: "the project is not mobile responsive. Correct that."

Build verification: commit message reports `npm run build -- exit 0` with zero errors.

---

## Findings

### BLOCKER 1: CarbonFootprint calculator tool section not responsive

**Location:** `frontend/src/pages/tools/CarbonFootprint.jsx`, `CarbonFootprintTool` function (lines 567+)

**Requirement:** Plan step 11 — "Tool: any two-column grids for scope rows → `isMobile ? '1fr' : '1fr 1fr'`."

**Issue:** The `CarbonFootprintTool` component (the calculator tool, distinct from `CarbonLandingPage`) does not use `useIsMobile` and contains two fixed 2-column grids that will overflow on mobile:

1. Line 967: `gridTemplateColumns: '1fr 1fr'` — organisation card (Sector/Period, Headcount/Revenue fields)
2. Line 1382: `gridTemplateColumns: '1fr 1fr'` — intensity metrics card (intensity value and per-employee emissions)

**Evidence:**
```powershell
PS> Select-String -Path "frontend\src\pages\tools\CarbonFootprint.jsx" -Pattern "useIsMobile"
LineNumber Line
---------- ----
        23 import { useIsMobile } from '../../hooks/useIsMobile'
        86   const isMobile = useIsMobile()
```
Line 86 is inside `CarbonLandingPage` (lines 85–556). The `CarbonFootprintTool` function starts at line 567 and contains no `isMobile` reference.

**User-visible consequence:** On mobile devices (<768px wide), the organisation card and intensity metrics card will horizontally overflow or force horizontal scrolling, breaking the mobile user experience in the calculator tool.

**Required correction:**
1. Add `const isMobile = useIsMobile()` at the top of `CarbonFootprintTool` (after line 567).
2. Change line 967: `gridTemplateColumns: '1fr 1fr'` → `gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr'`
3. Change line 1382: `gridTemplateColumns: '1fr 1fr'` → `gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr'`

---

## Approved Elements

### 1. useIsMobile hook ✓
**Location:** `frontend/src/hooks/useIsMobile.js`

Present with correct implementation. Exports `useIsMobile(breakpoint = 768)`, uses `useState(() => window.innerWidth < breakpoint)` with resize event listener.

### 2. EIA tool rename ✓
**Locations:**
- `frontend/src/pages/HomePage.jsx` line 85: `name:'Environmental Impact Assessment Score'`
- `frontend/src/pages/ToolsPage.jsx` line 169: `name: 'Environmental Impact Assessment Score'`

Old name "Environmental Impact Score" (without "Assessment") has zero hits across both files. Verified with PowerShell `Select-String`.

### 3. AppLayout.jsx mobile drawer ✓
**Location:** `frontend/src/components/layout/AppLayout.jsx`

Implements:
- Mobile hamburger button (line 231: `onClick={() => setMobileOpen(v => !v)}`)
- Sidebar drawer with backdrop overlay (line 220: backdrop div with `onClick={() => setMobileOpen(false)}`)
- Tailwind class-based transform: `className={...mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`
- Search input hidden on mobile: line 236 `{!isMobile && (` wrapping the search container
- External Ecoreporting link hidden on mobile: `className="hidden sm:flex"` (line 243)
- Sidebar closes on nav click: `onClose={() => setMobileOpen(false)}` passed to `NavItem` (line 254), called in Link onClick handlers (lines 206, 196)

**Note:** The plan specified using inline style `display: isMobile ? 'none' : 'flex'` for search/external-link hiding, but the implementation uses `{!isMobile && (` conditional rendering and Tailwind `hidden sm:flex` respectively. These are functionally equivalent and arguably cleaner than the plan's approach. No correctness issue.

### 4. HomePage.jsx mobile responsive ✓
**Location:** `frontend/src/pages/HomePage.jsx`

Implements:
- `mobileMenuOpen` state (line ~95)
- Hamburger menu with `Menu` icon (confirmed via pattern match)
- Responsive hero h1: `fontSize: isMobile ? 28 : 52` (confirmed)
- Stacked stats grid: `gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)'` (confirmed)

### 5. ToolsPage.jsx canvas list single-column on mobile ✓
**Location:** `frontend/src/pages/ToolsPage.jsx`

Canvas list grid: `gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)'` (confirmed)

### 6. ContactPage.jsx name/email fields stack on mobile ✓
**Location:** `frontend/src/pages/ContactPage.jsx`

Name/email grid: `gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr'` (confirmed)

### 7. Tool files: score panel on mobile ✓
**Locations:** All 8 quiz-based tools

**ESGReadiness.jsx:**
- Uses `{isMobile && ( <div style={{...order: -1}}>...mobile score panel... )}` pattern
- Full sticky panel rendered only when `{!isMobile && ...}`

**EIATool, IFRSReadiness, QSEAlignment, QNV2030Tool, ESMSTool, CorporateGovernance:**
- Use `{isMobile && ( <compact score panel above> )}` pattern (renders score summary above questions in JSX order when isMobile is true)
- Full sticky panel rendered only when `{!isMobile && ...}`

Both approaches achieve the required "score panel above questions on mobile" behavior. The `order: -1` in ESGReadiness is defensive (the div only renders on mobile anyway), while the other tools conditionally render two separate panels (mobile compact vs desktop sticky). Functionally equivalent.

**Note:** The plan specified `order: isMobile ? -1 : 0` on the score panel div. ESGReadiness uses `order: -1` inside a `{isMobile && ...}` conditional (so order never affects desktop), and the other 6 tools render separate mobile and desktop panels. Both satisfy the requirement that the score panel appears above questions on mobile.

### 8. Tool files: answer button 3-column grid on mobile ✓
**All 8 quiz tools verified.**

Each uses: `style={isMobile ? { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 } : { display: 'flex', gap: 6, flexWrap: 'wrap' }}`

### 9. Tool files: landing page responsive ✓
**All 8 tools verified.**

Each landing page component implements:
- `const isMobile = useIsMobile()`
- Reduced padding on mobile: `padding: isMobile ? '12px 16px' : '16px 32px'` (header), `padding: isMobile ? '32px 16px 60px' : '48px 32px 80px'` (content)
- Responsive h1: `fontSize: isMobile ? 28 : 42` (or similar ratios)
- Single-column grids on mobile: `gridTemplateColumns: isMobile ? '1fr' : 'repeat(...)'` for "What it covers", "Who it's for", maturity scale benefits, etc.
- CTA buttons with `width: isMobile ? '100%' : undefined`

**CarbonFootprint.jsx landing page (CarbonLandingPage, lines 85–556):** ✓ fully responsive.

### 10. AdminLogin.jsx mobile responsive ✓
**Location:** `frontend/src/pages/admin/AdminLogin.jsx`

Confirmed: imports `useIsMobile`, uses `const isMobile`, adjusts card padding on mobile.

### 11. AdminLayout.jsx mobile responsive ✓
**Location:** `frontend/src/pages/admin/AdminLayout.jsx`

Implements:
- `drawerOpen` state
- `Menu` icon hamburger button
- Backdrop overlay: `rgba(0,0,0,0.6)` (confirmed)
- Sidebar with `translateX` transform (confirmed)
- `position: 'fixed'` on mobile drawer (confirmed)

### 12. ResourcesAdmin.jsx and GuidesAdmin.jsx table wrappers ✓
**Locations:**
- `frontend/src/pages/admin/ResourcesAdmin.jsx` line 195: `<div style={{ overflowX: 'auto' }}>`
- `frontend/src/pages/admin/GuidesAdmin.jsx` line 194: `<div style={{ overflowX: 'auto' }}>`

Both wrap the table card div with horizontal scroll wrapper as required.

### 13. No Tailwind classes added to inline-style tool files ✓
Verified all 8 tools in `frontend/src/pages/tools/` for Tailwind utility class patterns (`sm:`, `md:`, `lg:`, `xl:`, `grid-cols`, `flex-col`, `text-`, `font-`, `px-`, `py-`). Zero matches. All styling uses inline `style` objects as required.

### 14. Routes unchanged ✓
`frontend/src/App.jsx` routes verified: 8 tool routes present (`/tools/esg-readiness`, `/tools/ifrs-readiness`, `/tools/qnv2030`, `/tools/carbon-footprint`, `/tools/eia`, `/tools/corporate-governance`, `/tools/qse-esg`, `/tools/esms`). No ESIA route. No new routes. All existing routes preserved.

### 15. No content/copy/logic/API changes ✓
Verified: EIA rename is the only copy change (approved requirement). No route paths changed. No API calls modified. No business logic altered. All changes are style/layout/responsive-only as required.

---

## Summary

**Verdict:** CHANGES_REQUESTED

**Blocker count:** 1

**Blocker:** CarbonFootprint calculator tool section (CarbonFootprintTool function, lines 567+) is not responsive. Two `'1fr 1fr'` grids at lines 967 and 1382 will overflow on mobile.

**Non-blockers:** All other requirements met. The implementation correctly handles mobile responsiveness for all pages and 7.5/8 tools (CarbonFootprint landing is responsive; calculator is not). EIA rename verified. useIsMobile hook present and correct. Admin pages responsive. No unintended changes to routes, content, or logic.

Once the CarbonFootprint calculator tool section is made responsive (3-line fix: add `useIsMobile` call + make 2 grids conditional), the implementation will be APPROVED.
