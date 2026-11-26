# Implementation Plan

## Context discovered during exploration

- **Stack**: React 19 + Vite 8, inline `style` objects throughout (no Tailwind utility classes on
  layout-critical elements), Tailwind 4 is present but used only for utility classes on
  `GuidesPage` / `ResourcesPage` (which use standard Tailwind classes like `grid-cols-1`,
  `sm:grid-cols-2`, etc.)
- **Build / preview**: `cd frontend && npm run dev` (dev), `npm run build` (prod build)
- **Lint**: `npm run lint`
- **No test suite** — verification is visual (browser resize) + a successful `npm run build`
- **viewport meta**: already present in `frontend/index.html` — no change needed
- **`useIsMobile` hook**: does not exist yet; must be created
- **Existing hooks dir**: `frontend/src/hooks/` (contains `useSEO.js` already)
- **EIA display name grep**: two files contain "Environmental Impact Score" without "Assessment":
  `HomePage.jsx` (FREE_TOOLS array) and `ToolsPage.jsx` (ECOGAP_TOOLS array)
- **GuidesPage / ResourcesPage**: use Tailwind classes already (`grid-cols-1 sm:grid-cols-2`), so
  they are already two-column on desktop / single-column on mobile. The only change needed is the
  page-level `h1` text color (uses `text-slate-900` which is fine), plus ensuring the outer
  container padding is touch-friendly. No `useIsMobile` needed for these two files.
- **AdminLayout**: uses inline styles only; sidebar is `width: 240` fixed — needs mobile overlay
  drawer (similar pattern already half-done in `AppLayout`)
- **Admin table pages (ResourcesAdmin, GuidesAdmin)**: raw `<table>` without an `overflowX` wrapper
- **CarbonFootprint, QNV2030Tool, QSEAlignment, IFRSReadiness, ESMSTool, CorporateGovernance**:
  all follow the same ESGReadiness / EIATool landing-page-then-tool pattern with large inline-style
  blocks; each needs `useIsMobile` imported and applied

---

## Plan

- [ ] 1. **Create `useIsMobile` hook**
  Add a new file at `frontend/src/hooks/useIsMobile.js` with the following content exactly as
  specified in the task brief:
  ```js
  import { useState, useEffect } from 'react'
  export function useIsMobile(breakpoint = 768) {
    const [isMobile, setIsMobile] = useState(() => window.innerWidth < breakpoint)
    useEffect(() => {
      const handler = () => setIsMobile(window.innerWidth < breakpoint)
      window.addEventListener('resize', handler)
      return () => window.removeEventListener('resize', handler)
    }, [breakpoint])
    return isMobile
  }
  ```
  Files: `frontend/src/hooks/useIsMobile.js`
  Verify: `cd frontend && npm run build` — build succeeds with 0 errors.

- [ ] 2. **Rename "Environmental Impact Score" → "Environmental Impact Assessment Score"**
  Two locations:
  - `frontend/src/pages/HomePage.jsx`: in `FREE_TOOLS` array, change
    `name:'Environmental Impact Score'` to `name:'Environmental Impact Assessment Score'`
  - `frontend/src/pages/ToolsPage.jsx`: in `ECOGAP_TOOLS` array, change
    `name: 'Environmental Impact Score'` to `name: 'Environmental Impact Assessment Score'`
    Also scan the `desc` field on that same object — currently reads "Score your EIA process
    quality…" which does not contain the wrong name, so only the `name` field changes.
  Do NOT change the route `/tools/eia`.
  Files: `frontend/src/pages/HomePage.jsx`, `frontend/src/pages/ToolsPage.jsx`
  Verify: `cd frontend && npm run build` — build succeeds. Visually confirm the EIA card on both
  pages shows the correct name "Environmental Impact Assessment Score".

- [ ] 3. **Make `AppLayout.jsx` mobile responsive**
  Read the full file before editing. `AppLayout` already has `mobileOpen` state and a backdrop div,
  but the sidebar does not close on route change and the hamburger button is correctly placed in the
  top bar. Apply these changes:
  - Import `useIsMobile` from `../../hooks/useIsMobile`.
  - Add `const isMobile = useIsMobile()` at the top of the component body.
  - When `isMobile` is true, set `sidebarW` to `'256px'` unconditionally (mobile drawer is always
    full width when open, never collapsed). The collapsed toggle button is hidden on mobile already
    via `hidden lg:flex`.
  - Wrap the sidebar `<aside>` so that on mobile it renders as a fixed overlay drawer: when
    `mobileOpen` is false it is `transform: 'translateX(-100%)'`; when true it is
    `transform: 'translateX(0)'`. This logic already exists via the className toggle — confirm it
    works and that `z-index` is `50` (already set).
  - Main content area: add `width: isMobile ? '100%' : undefined` to the `flex-1` main div so it
    takes full width when sidebar is hidden on mobile.
  - Close sidebar on nav item click: in `NavItem`'s `Link` and button click handlers, call a
    `onClose` prop passed down from `AppLayout`. Add `onClose` prop to `NavItem`, call it after
    navigation in the single-link branch and in the grouped-link `Link` click.
  - Top-bar search input container: on mobile, hide via `display: isMobile ? 'none' : 'flex'`.
  - The Ecoreporting external link in the top bar: hide on mobile (`display: isMobile ? 'none' : 'flex'`).
  Files: `frontend/src/components/layout/AppLayout.jsx`
  Verify: `cd frontend && npm run build` — build succeeds. In browser at <768 px wide, sidebar is
  hidden; hamburger button opens it as an overlay; main content fills full width.

- [ ] 4. **Make `HomePage.jsx` mobile responsive**
  Read the full file before editing. `HomePage` renders outside `AppLayout` (it has its own `<nav>`
  and `<footer>`). Apply these changes:
  - Import `useIsMobile` from `../hooks/useIsMobile`.
  - Add `const isMobile = useIsMobile()` inside the component.
  - **Nav**: on mobile, hide the desktop nav links and "Contact Us" button. Show a simple hamburger
    menu icon (use `Menu` from lucide-react, already imported). Add a `mobileMenuOpen` state and
    toggle a full-screen dropdown that lists the nav links. The "Free Tools" CTA button stays
    visible.
  - **Hero h1**: change `fontSize` from the implicit Tailwind `text-5xl lg:text-6xl` to an inline
    style that is `isMobile ? 28 : 48`. The `<h1>` currently uses Tailwind class
    `text-5xl lg:text-6xl` — replace with an inline style: `style={{ fontSize: isMobile ? 28 : 52 }}`.
  - **Hero description paragraph**: already uses `max-w-2xl` Tailwind, which is fine. Reduce
    `text-lg` to `text-base` on mobile by wrapping in `style={{ fontSize: isMobile ? 14 : 18 }}`.
  - **Ecosystem cards grid**: the `grid grid-cols-1 md:grid-cols-3` already collapses on mobile via
    Tailwind — no change needed.
  - **FREE_TOOLS grid**: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4` already collapses — no
    change needed.
  - **Services grid**: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3` already collapses — no
    change needed.
  - **About stats row**: `grid grid-cols-3` does NOT collapse on mobile. Change to
    `style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: 24 }}`.
  - **Section padding** (`max-w-7xl mx-auto px-6 py-16/py-20`): the `px-6` already provides
    adequate mobile padding via Tailwind. No change needed.
  - **CTA button in Services section**: add `style={{ maxWidth: isMobile ? 320 : undefined, width: isMobile ? '100%' : undefined }}` and wrap in a `width: '100%'` flex container on mobile.
  - **Footer**: `flex flex-col md:flex-row` already stacks — no change needed.
  Files: `frontend/src/pages/HomePage.jsx`
  Verify: `cd frontend && npm run build` — build succeeds. Visually at 375 px: hero heading is
  readable, stats stack vertically, nav collapses to hamburger.

- [ ] 5. **Make `ToolsPage.jsx` mobile responsive**
  Read the full file before editing.
  - Import `useIsMobile`.
  - Add `const isMobile = useIsMobile()` inside `ToolsPage`.
  - Page heading container: `max-w-7xl mx-auto px-4 py-8` — `px-4` is already mobile-safe.
  - Each tool grid `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`: already collapses — no change.
  - **Strategic Canvases two-column layout**: currently
    `grid grid-cols-1 sm:grid-cols-2 gap-0` — already collapses, confirmed in source.
  - **SectionHeader**: the "Visit Platform" button uses `hidden sm:flex` — already hidden on mobile.
  - **Canvases list inside the right panel** (`grid grid-cols-2 gap-2`): change to
    `style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)', gap: 8 }}`.
  - **h1 text size**: `text-2xl` is fine on mobile.
  Files: `frontend/src/pages/ToolsPage.jsx`
  Verify: `cd frontend && npm run build` — build succeeds. Canvas list stacks single-column on
  mobile.

- [ ] 6. **Make `ContactPage.jsx` mobile responsive**
  Read the full file before editing.
  - Import `useIsMobile`.
  - Add `const isMobile = useIsMobile()` inside `ContactPage`.
  - **Tab buttons row**: `flex gap-2` is fine; buttons may overflow on very small screens. Add
    `flexWrap: 'wrap'` to the container div.
  - **Main grid** (`grid grid-cols-1 lg:grid-cols-3 gap-8`): already collapses via Tailwind — no
    change.
  - **Contact form inner grid** (`grid grid-cols-2 gap-4` for Name / Email fields): change to
    `style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: 16 }}`.
  - **Demo form inner grid** (same two-column pattern): same change.
  - **CTA button**: `w-full` already set — no change needed.
  Files: `frontend/src/pages/ContactPage.jsx`
  Verify: `cd frontend && npm run build` — build succeeds. On mobile the name/email fields stack
  vertically.

- [ ] 7. **Make `GuidesPage.jsx` and `ResourcesPage.jsx` mobile responsive**
  Read both files before editing. Both already use Tailwind `grid grid-cols-1 sm:grid-cols-2` for
  the card grids (confirmed from source), so grid layout is already responsive. The only remaining
  fix for each is:
  - **Page container**: add `px-4` or confirm existing `px-4` is used (confirmed: `px-4 py-10` is
    already on the outer div).
  - **Page h1 font size**: currently `text-3xl font-bold text-slate-900` — this is Tailwind and
    collapses fine.
  - No structural changes needed; these two files are essentially already responsive. Skip editing
    if confirmed by visual check. If the coder does open the files and finds any fixed-width element
    not visible in the truncated read, apply the standard mobile rules.
  Files: `frontend/src/pages/GuidesPage.jsx`, `frontend/src/pages/ResourcesPage.jsx`
  Verify: `cd frontend && npm run build` — build succeeds. Card grids confirmed single-column at
  375 px.

- [ ] 8. **Make `ESGReadiness.jsx` mobile responsive (landing page + tool)**
  Read the full file before editing. The file has two top-level components: `ESGLandingPage` and
  `ESGReadinessTool`.

  **Landing page (`ESGLandingPage`):**
  - Import and add `const isMobile = useIsMobile()`.
  - Header bar padding: `'16px 32px'` → `isMobile ? '12px 16px' : '16px 32px'`.
  - Outer content padding: `'48px 32px 80px'` → `isMobile ? '32px 16px 60px' : '48px 32px 80px'`.
  - Hero `h1` fontSize: `42` → `isMobile ? 28 : 42`.
  - Stat pills row: add `justifyContent: 'center'` and confirm `flexWrap: 'wrap'` is set (it is).
  - CTA button: add `width: isMobile ? '100%' : undefined, maxWidth: isMobile ? 360 : undefined`.
  - "What it covers" grid (`gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))'`): change to
    `isMobile ? '1fr' : 'repeat(auto-fit, minmax(300px, 1fr))'`.
  - Maturity scale rows (`gridTemplateColumns: '110px 1fr'`): on mobile this is fine; keep.
  - "Why it matters" two-column grid (`gridTemplateColumns: '1fr 1fr'`): change to
    `isMobile ? '1fr' : '1fr 1fr'`.
  - Benefits grid inside the card (`gridTemplateColumns: '1fr 1fr'`): change to
    `isMobile ? '1fr' : '1fr 1fr'`.
  - "Who it's for" grid (`gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))'`): change to
    `isMobile ? '1fr' : 'repeat(auto-fit, minmax(230px, 1fr))'`.
  - Bottom CTA card padding `'48px 40px'` → `isMobile ? '32px 20px' : '48px 40px'`.
  - Bottom CTA h2 fontSize `32` → `isMobile ? 22 : 32`.

  **Tool (`ESGReadinessTool`):**
  - Import/pass `isMobile` down or call `useIsMobile()` at the top of `ESGReadinessTool`.
  - Main layout `display: 'flex'` (questions left, score right): on mobile, reverse to column so the
    score panel appears ABOVE the questions: `flexDirection: isMobile ? 'column-reverse' : 'row'`.
    Wait — the spec says score should be ABOVE questions on mobile, so use `'column'` and move the
    score panel JSX to render first, OR use `flexDirection: 'column'` and render the right panel
    first in JSX order. Simplest: render the score panel div before the questions div on mobile by
    using CSS order. Use `order: isMobile ? -1 : 0` on the right panel div.
  - Right score panel: when `isMobile`, change `width: 340, flexShrink: 0` to
    `width: '100%', padding: '16px 16px 0'` and remove `position: 'sticky'` (makes no sense in
    column flow).
  - Left questions padding `'32px 40px'` → `isMobile ? '16px 16px' : '32px 40px'`.
  - Industry selector grid `'repeat(4, 1fr)'` → `isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)'`.
  - Answer scale buttons row (`display: 'flex', gap: 8`): on mobile, wrap into a 3-column grid:
    `isMobile ? { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 } : { display: 'flex', gap: 8 }`.
  - Bottom action bar: already `display: 'flex', gap: 12` — fine.
  - Header padding: `'16px 32px'` → `isMobile ? '12px 16px' : '16px 32px'`.

  Files: `frontend/src/pages/tools/ESGReadiness.jsx`
  Verify: `cd frontend && npm run build` — build succeeds. At 375 px: score panel appears above
  questions, answer buttons grid into 3 columns, two-column sections stack.

- [ ] 9. **Make `EIATool.jsx` mobile responsive (landing page + tool)**
  Read the full file before editing. Same pattern as `ESGReadiness.jsx`.

  **Landing page (`EIALandingPage`):**
  - Import and add `const isMobile = useIsMobile()`.
  - Outer content padding `'48px 32px 80px'` → `isMobile ? '32px 16px 60px' : '48px 32px 80px'`.
  - Hero `h1` fontSize `42` → `isMobile ? 28 : 42`.
  - Stat pills row: confirm `flexWrap: 'wrap'` and add `justifyContent: 'center'`.
  - CTA button: add `width: isMobile ? '100%' : undefined`.
  - "What it covers" grid `'repeat(auto-fit, minmax(280px, 1fr))'` → `isMobile ? '1fr' : 'repeat(auto-fit, minmax(280px, 1fr))'`.
  - Maturity scale rows `gridTemplateColumns: '110px 1fr'` → keep (readable on mobile).
  - "Who it's for" grid (from AUDIENCE array): same `auto-fit` → `isMobile ? '1fr' : 'repeat(auto-fit, ...)'`.
  - h2 fontSize `26` → `isMobile ? 20 : 26` for each section header.

  **Tool (`EIAAssessmentTool` or similar — read actual component name from full file):**
  - Same responsive treatment as `ESGReadinessTool`:
    - Flex layout → `column` with score panel above (`order: -1` on score div).
    - Score panel: full width, non-sticky on mobile.
    - Questions padding: reduced on mobile.
    - Answer scale buttons (0–5 labels): grid 3 columns on mobile.
    - Domain score grid inside the right panel: stack on mobile.

  Files: `frontend/src/pages/tools/EIATool.jsx`
  Verify: `cd frontend && npm run build` — build succeeds.

- [ ] 10. **Make `IFRSReadiness.jsx` mobile responsive (landing page + tool)**
  Read the full file before editing. Same pattern as items 8 and 9.
  - `useIsMobile` import at top of file.
  - Landing page: same padding, h1, grid, pills, CTA rules as item 8.
  - Tool layout: same flex → column, score panel above (order: -1), answer buttons 3-col grid.
  - Any two-column grids in the landing page: `'1fr 1fr'` → `isMobile ? '1fr' : '1fr 1fr'`.
  Files: `frontend/src/pages/tools/IFRSReadiness.jsx`
  Verify: `cd frontend && npm run build` — build succeeds.

- [ ] 11. **Make `CarbonFootprint.jsx` mobile responsive (landing page + tool)**
  Read the full file before editing. Carbon footprint has a different tool structure (scope
  categories with numeric inputs rather than scale buttons), but the same landing-page pattern.
  - Landing page: same padding, h1 fontSize, grid, pills rules.
  - Tool: any two-column grids for scope rows → `isMobile ? '1fr' : '1fr 1fr'`.
  - Scope category accordion cards: already vertical flow — confirm no fixed widths.
  - CTA buttons: add `width: isMobile ? '100%' : undefined`.
  Files: `frontend/src/pages/tools/CarbonFootprint.jsx`
  Verify: `cd frontend && npm run build` — build succeeds.

- [ ] 12. **Make `CorporateGovernance.jsx` mobile responsive (landing page + tool)**
  Read the full file before editing. Same pattern as item 8.
  - `useIsMobile` import.
  - Landing page: standard padding/h1/grid/pills/CTA rules.
  - Tool layout: same flex → column, score panel above, answer buttons 3-col or wrap.
  - Industry/category selector grid: `'repeat(4, 1fr)'` → `isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)'` if present.
  Files: `frontend/src/pages/tools/CorporateGovernance.jsx`
  Verify: `cd frontend && npm run build` — build succeeds.

- [ ] 13. **Make `ESMSTool.jsx` mobile responsive (landing page + tool)**
  Read the full file before editing. Same pattern.
  - `useIsMobile` import.
  - Landing page: standard rules.
  - Tool layout: flex → column, score panel above, answer buttons 3-col grid.
  Files: `frontend/src/pages/tools/ESMSTool.jsx`
  Verify: `cd frontend && npm run build` — build succeeds.

- [ ] 14. **Make `QNV2030Tool.jsx` mobile responsive (landing page + tool)**
  Read the full file before editing. Same pattern.
  - `useIsMobile` import.
  - Landing page: standard rules.
  - Tool layout: flex → column, score panel above, answer buttons 3-col grid.
  Files: `frontend/src/pages/tools/QNV2030Tool.jsx`
  Verify: `cd frontend && npm run build` — build succeeds.

- [ ] 15. **Make `QSEAlignment.jsx` mobile responsive (landing page + tool)**
  Read the full file before editing. Same pattern.
  - `useIsMobile` import.
  - Landing page: standard rules.
  - Tool layout: flex → column, score panel above, answer buttons 3-col grid.
  Files: `frontend/src/pages/tools/QSEAlignment.jsx`
  Verify: `cd frontend && npm run build` — build succeeds.

- [ ] 16. **Make `AdminLogin.jsx` mobile responsive**
  Read the full file before editing (already fully read above).
  The login card is already `maxWidth: 420` with `padding: '32px 16px'` on the outer container.
  The only fix needed:
  - Card inner padding `'40px 36px'` → `isMobile ? '28px 20px' : '40px 36px'`.
  - Import and use `useIsMobile` from `../../hooks/useIsMobile`.
  Files: `frontend/src/pages/admin/AdminLogin.jsx`
  Verify: `cd frontend && npm run build` — build succeeds.

- [ ] 17. **Make `AdminLayout.jsx` mobile responsive**
  Read the full file before editing (already fully read above).
  `AdminLayout` has a fixed `width: 240` sidebar with no mobile collapse mechanism at all.
  - Import `useIsMobile` from `../../hooks/useIsMobile`.
  - Add `const isMobile = useIsMobile()` and a `const [drawerOpen, setDrawerOpen] = useState(false)`.
  - On mobile (`isMobile === true`):
    - Hide the sidebar by default: add `transform: isMobile && !drawerOpen ? 'translateX(-100%)' : 'translateX(0)'` and `position: 'fixed'`, `zIndex: 50`, `height: '100vh'` to the sidebar div.
    - Render a backdrop overlay div (semi-transparent, `position: 'fixed', inset: 0, zIndex: 49, backgroundColor: 'rgba(0,0,0,0.6)'`) when `drawerOpen` is true; clicking it closes the drawer.
    - Main content div: add a top bar strip (height 48 px) on mobile that contains a hamburger button (`Menu` icon from lucide-react, already in scope via imports from `'lucide-react'`; add `Menu` to imports) to toggle `drawerOpen`, plus the ECOVERITAS brand text.
    - Set `flex: 1` and `width: '100%'` on the main content div on mobile.
  - On desktop the layout is unchanged.
  Files: `frontend/src/pages/admin/AdminLayout.jsx`
  Verify: `cd frontend && npm run build` — build succeeds. Admin sidebar shows hamburger drawer
  on mobile.

- [ ] 18. **Make `ResourcesAdmin.jsx` and `GuidesAdmin.jsx` tables mobile-safe**
  Read the relevant table sections (already fully read above).
  For each file:
  - Wrap the `<div style={{ backgroundColor: CARD, ... borderRadius: 16, overflow: 'hidden' }}>` that
    wraps the `<table>` in an additional div with `style={{ overflowX: 'auto' }}`.
  - Reduce outer container padding on mobile: change `padding: '32px 40px'` to
    `isMobile ? '20px 16px' : '32px 40px'` (import `useIsMobile` in each file).
  Files:
  - `frontend/src/pages/admin/ResourcesAdmin.jsx`
  - `frontend/src/pages/admin/GuidesAdmin.jsx`
  Verify: `cd frontend && npm run build` — build succeeds. Admin table scrolls horizontally on
  narrow screens without overflowing the viewport.

- [ ] 19. **Final full build verification**
  Run `cd frontend && npm run build` and confirm zero errors. Then run `npm run dev` and manually
  check the following at viewport width 375 px:
  1. `HomePage` — hamburger nav, stacked stats, readable hero.
  2. `ToolsPage` — single-column tool cards.
  3. Any one tool landing page (e.g. `/tools/esg-readiness`) — single-column sections, readable h1.
  4. Any one tool interactive page — score panel above questions, 3-col answer buttons.
  5. `ContactPage` — name/email fields stacked.
  6. `AppLayout` with `ToolsPage` — sidebar hidden, hamburger opens drawer.
  7. `AdminLayout` — sidebar hidden, hamburger opens drawer.
  8. `ResourcesAdmin` table — scrolls horizontally.
  Files: none (read-only verification step)
  Verify: `cd frontend && npm run build` exits 0.
