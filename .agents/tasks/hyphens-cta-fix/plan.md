# Implementation Plan — Hyphen→Semicolon + Internal CTA Fix (Ecoveritas Advisory frontend)

Scope: content-only changes across the 9 tool pages in
`frontend/src/pages/tools/` plus `frontend/src/components/ui/ESGPulseLayout.jsx`.
No new features, no backend, no tests, no new files. Only the files listed below are touched.

Build/test: `npm run build` from `frontend/` (runs `vite build`) must exit 0.
React Router v7 (`react-router-dom`) is a dependency, so `useNavigate`/`Link` are available.

---

## KEY FINDINGS (code reality vs. the task's stated assumptions)

The implementer MUST read these before editing, because the task description makes two
assumptions that do not match the actual code:

1. **ESGPulseLayout is NOT used by any tool page.** A search of all of `frontend/src` found
   `ESGPulseLayout` only in its own definition file and in a comment inside `EIATool.jsx`
   ("Standalone page — no ESGPulseLayout dependency"). None of the 9 tool pages import it.
   The 8 routed tools each implement their OWN landing page + embedded interactive tool with
   an internal `onStart` CTA (a `showTool` state gate in the main export:
   `if (!showTool) return <XxxLandingPage onStart={() => { setShowTool(true); ... }} />`).
   → CHANGE 3's "make sure tool pages pass ctaUrl/ctaLabel to ESGPulseLayout" has **no
   call-sites to update**. We still fix the ESGPulseLayout component itself (it is explicitly
   listed), but the change is to currently-dead code.

2. **Only EIATool.jsx has a CTA that actually redirects externally.** Its two `<a
   href={PLATFORM_URL} target="_blank">` buttons open `https://eco-gap-analyzer-eo0e.onrender.com/`
   (the external EcoGap instance). The other 8 tools' CTAs already reveal the embedded
   interactive tool internally via `onStart` — they do NOT redirect to ecoreporting/ecogap and
   must NOT be converted to route navigation (that would break the embedded flow). Only
   EIATool's external `<a>` CTAs are converted to internal navigation.

3. **External-platform strings in scope** (from grepping `pages/tools/`): EIATool.jsx
   (`PLATFORM_URL`, "via EcoGap", "Start Free EIA Assessment on EcoGap →", "EcoGap platform"),
   CarbonFootprint.jsx (prose "EcoGap Analysis and EcoReporting", and a formsubmit endpoint),
   ESGReadiness.jsx (a formsubmit endpoint, an email-body line, and a commented-out link).
   IFRSReadiness, CorporateGovernance, QNV2030Tool, QSEAlignment, ESMSTool, QDBSMEAlignment
   contain **no** ecoreporting/ecogap strings.

4. **QDB SME route does not exist.** `App.jsx` defines 8 tool routes
   (`/tools/esg-readiness`, `/tools/ifrs-readiness`, `/tools/qnv2030`, `/tools/carbon-footprint`,
   `/tools/eia`, `/tools/corporate-governance`, `/tools/qse-esg`, `/tools/esms`). There is **no
   `/tools/qdb-sme` route** and `QDBSMEAlignment.jsx` is **not imported/routed** in `App.jsx`
   (orphan file). `QDBSMEAlignment.jsx` is an internal 3-step interactive tool whose intro CTA
   "Start Assessment" already calls `setStep(1)` (internal), has no external references, and
   has no em dashes in its prose. → **No changes needed for QDBSMEAlignment.jsx.** Adding the
   route is out of scope (App.jsx is not a listed file).

---

## CHANGE 1 — GLOBAL RULES (read first, apply to every file)

**Convert:** em dashes (`—`) used as clause/phrase separators in user-visible prose on the
tool **landing/marketing page** (the section shown before the user clicks into the interactive
tool). This includes (a) inline JSX text nodes and (b) string literals that render as
descriptions on the landing page (e.g. `desc`/`meaning` fields of the `MATURITY_SCALE` /
`ESG_MATURITY` arrays shown in the landing "Maturity Scale" section, and landing-page data
arrays like `DIMENSIONS`/`STATS`/`AUDIENCE`/`OUTPUTS` where rendered on the landing).
Replacement is `; ` (semicolon + space). For a parenthetical `X — Y — Z` pattern, convert BOTH
em dashes to `; ` (→ `X; Y; Z`).

**Do NOT convert (preserve as-is):**
- **Numeric/date/category ranges using en dash (`–`):** e.g. `0–20`, `0–20%`, `21–40%`,
  `90–100%`, `0–100`, `0–5`, `Cat 1–15`, `Cat 9–15`, `Jan–Dec`. These are range indicators, not
  separators; converting would corrupt the meaning. (No en-dash prose separators were found
  anywhere — every en dash in these files is a numeric/date/category range.)
- **Plain hyphens `-`:** none were found used as prose separators; all hyphens in these files are
  in compound words, CSS class names, or code. Do not convert any plain hyphen.
- **Code comments** (`/* */`, `//`, `/** */`), **CSS class names** (Tailwind), **URLs**,
  **variable/prop names**, **JSX attributes**, **style objects**, **math symbols** (`×`, `=`),
  and the **middle-dot `·`** used in pill badges (not a hyphen/dash).
- **Compound words** (hyphenated) — preserve ALL of these (this list is the authoritative
  "do-not-touch" compound list across these files):
  `step-by-step`, `long-term`, `sector-specific`, `third-party`, `market-based`, `net-zero`,
  `science-based`, `target-setting`, `climate-related`, `Qatar-adapted`, `Qatar-based`,
  `Qatar-listed`, `last-minute`, `Board-level`/`board-level`, `root-cause`,
  `Dimension-by-dimension`, `Domain-by-domain`, `highest-weighted`, `best-practice`,
  `knowledge-based`, `public-sector`, `private-sector`, `real-time`, `non-hydrocarbon`,
  `future-ready`, `Industry-leading`/`industry-leading`, `sign-up`, `self-assessment`/
  `SELF-ASSESSMENT`, `non-compliant`, `short-haul`, `long-haul`, `on-site`, `day-to-day`.
  (Also preserve slash-separated identifiers like `E/S/G`, `E&S`, `S1/S2` — not hyphens.)
- **Interactive-tool strings (OUT of CHANGE 1 scope):** the `getMaturity(...)` return
  `desc` strings are rendered in the interactive **results/score panel**, not the marketing
  landing. Per the task scope ("marketing section users see before clicking through"), do NOT
  touch `getMaturity` desc strings even though some contain em dashes, e.g. in ESGReadiness
  ("Exceptional ESG performance — industry benchmark", "ESG programme in progress — key gaps
  remain", "Early-stage ESG awareness — significant opportunity"), IFRSReadiness ("Moderate
  alignment with IFRS S1/S2 requirements — important improvement areas remain"), QSEAlignment
  ("Exceeds QSE requirements — industry-leading…", "Partial QSE compliance — …", etc.), and the
  CarbonFootprint calculator's `getMaturity`/methodology text. Likewise do not touch
  `SECTIONS[].questions` (interactive question text), or the CarbonFootprint calculator's
  `ITEMS`/`EVIDENCE_TYPES`/`REPORTING_PERIODS`/disclaimer strings — those are interactive-tool
  content, not landing marketing copy.

> Note for the implementer: the landing "Maturity Scale" arrays (`MATURITY_SCALE`/`ESG_MATURITY`)
> and the interactive `getMaturity()` sometimes contain near-identical text. Convert em dashes
> ONLY in the landing-page arrays listed per file below; leave the `getMaturity()` returns alone.

---

## CHANGE 2 — CTA fix rules

- For the **8 `onStart` tools** (IFRSReadiness, ESGReadiness, CarbonFootprint,
  CorporateGovernance, QNV2030Tool, QSEAlignment, ESMSTool, QDBSMEAlignment): their landing CTAs
  already call `onStart` (revealing the embedded interactive tool). **Leave these CTAs
  untouched.** Do NOT change them to route navigation — that would break the embedded flow.
  Their labels are already natural ("Start Free Assessment", "Calculate My Carbon Footprint",
  "Start Free Governance Assessment", "Start Free QSE ESG Assessment", etc.).
- The only CTA-button mechanism to change is **EIATool.jsx** (external `<a>` → internal route),
  plus removing/rewriting the external-platform *prose* references in EIATool, CarbonFootprint
  and ESGReadiness (badges, paragraphs, commented link, email body) so no `ecoreporting`/
  `ecogap` strings remain in `pages/tools/`.

---

## CHANGE 3 — ESGPulseLayout.jsx + callers

- Fix `frontend/src/components/ui/ESGPulseLayout.jsx` so the placeholder CTA navigates
  internally to the `ctaUrl` prop and uses the `ctaLabel` prop for its text, removing the
  hardcoded `Start free on ${platform} →` / `Opening EcoGap…`. Details in its file section below.
- **Callers:** none. No tool page imports ESGPulseLayout (see Finding 1). There are no
  `ctaUrl`/`ctaLabel` call-sites to update. (If a future caller wires this component up, they must
  pass the tool's internal route as `ctaUrl` and a label like "Start Assessment" as `ctaLabel`.)
- **Out of scope (do NOT modify):** `Footer.jsx`, `AppLayout.jsx` (sidebar "via Ecoreporting" /
  "via EcoGap" group labels + the tool links), `HomePage.jsx` (`FREE_TOOLS` `via` platform
  cards), `ContactPage.jsx`, `Navbar.jsx`, `ToolsPage.jsx`. These are intentional cross-platform
  links/labels outside `pages/tools/`.

---

## PER-FILE PLAN

### 1. `frontend/src/pages/tools/EIATool.jsx`  (CHANGE 1 + CHANGE 2 — the main CTA file)
This file is a pure marketing/info page with **no embedded interactive tool** and **no
ESGPulseLayout**. Its two CTAs open the external EcoGap instance. After the fix the page will
have no `ecoreporting`/`ecogap` strings.

**CHANGE 1 — em-dash prose → `; `** (3 strings):
- Hero paragraph: `…mitigation, and monitoring — and tells you exactly where you stand before MoE submission.`
  → `…mitigation, and monitoring; and tells you exactly where you stand before MoE submission.`
- "Why it matters" paragraph: `…project finance lenders — including international banks and development finance institutions active in Qatar — require EIA compliance as a condition of financing…`
  → `…project finance lenders; including international banks and development finance institutions active in Qatar; require EIA compliance as a condition of financing…` (convert BOTH em dashes)
- Bottom CTA paragraph: `The EcoGap platform walks you through 16 questions mapped to Qatar MoE requirements and delivers a scored compliance report with prioritised next steps — at no cost.`
  → `This assessment walks you through 16 questions mapped to Qatar MoE requirements and delivers a scored compliance report with prioritised next steps; at no cost.` (converts the em dash AND removes the "EcoGap platform" reference — see CHANGE 2)

Preserve compounds here: `Board-level`, `root-cause`, `Qatar-based`, `Dimension-by-dimension`;
en dashes: none in prose. Leave code comments (L3–5) untouched.

**CHANGE 2 — convert external CTAs to internal route `/tools/eia`:**
- Remove the constant `const PLATFORM_URL = 'https://eco-gap-analyzer-eo0e.onrender.com/'` (L16).
- Add `import { Link } from 'react-router-dom'` (react-router-dom v7 is installed). Remove
  `ExternalLink` from the `lucide-react` import if it becomes unused after the CTA edits (it is
  only used by the two CTAs).
- Hero "via EcoGap" badge (the `<span…>via EcoGap</span>`): change text to `via Ecoveritas`
  (removes the `EcoGap` string; keeps the badge). (Removing the badge entirely is also acceptable.)
- Hero CTA (the `<a href={PLATFORM_URL} target="_blank" rel="noreferrer" …>Start Free EIA Assessment on EcoGap → <ExternalLink/></a>`):
  replace with `<Link to="/tools/eia" style={{…same styles…}}>Start Free EIA Assessment</Link>`
  (drop `href`, `target`, `rel`; drop the `ExternalLink` icon; drop "on EcoGap →").
- Bottom CTA (the `<a href={PLATFORM_URL} target="_blank" rel="noreferrer" …>Start Free EIA Assessment →</a>`):
  replace with `<Link to="/tools/eia" style={{…same styles…}}>Start Free EIA Assessment</Link>`.
- Reword the bottom CTA paragraph as shown in CHANGE 1 (removes "EcoGap platform").

> ⚠️ GAP (flag, do not block): `/tools/eia` renders this same `EIATool` marketing page (App.jsx
> maps `/tools/eia → <EIATool />`), and this file has no embedded interactive EIA flow (unlike
> the other tools). So the CTA now navigates to the same route (effectively a no-op reload),
> satisfying "no external redirect / internal route per mapping" but not delivering an
> interactive assessment. Building an embedded EIA assessment is a new feature and is OUT of
> scope for this content task. Leave the CTA as an internal `<Link to="/tools/eia">` per the
> mapping and record this gap; do not invent a different target.

Verify after: `grep -ri "ecogap\|ecoreporting\|eco-gap" frontend/src/pages/tools/EIATool.jsx` → no matches; `npm run build` exits 0.

---

### 2. `frontend/src/pages/tools/CarbonFootprint.jsx`  (CHANGE 1 only on the landing section; CHANGE 2 prose)
Landing = `CarbonLandingPage({ onStart })` (≈L84–260). The calculator below it is the
interactive tool (OUT of CHANGE 1 scope — its `ITEMS`/`EVIDENCE_TYPES`/`REPORTING_PERIODS`/
`getMaturity`/disclaimer text and all code comments contain many em dashes but are NOT landing
marketing copy; leave them). Landing CTAs already use `onStart` (internal) — leave them.

**CHANGE 1 — em-dash prose → `; `** (4 strings, 5 em dashes):
- Hero paragraph: `…Understanding your emissions is no longer optional — it's a business necessity. The EcoCarbon Free Business Carbon Footprint Calculator…`
  → `…Understanding your emissions is no longer optional; it's a business necessity. The EcoCarbon Free Business Carbon Footprint Calculator…`
- "What it measures" paragraph: `Full Scope 1, 2, and 3 coverage — all 15 GHG Protocol Scope 3 categories — using DEFRA 2025 conversion factors.`
  → `Full Scope 1, 2, and 3 coverage; all 15 GHG Protocol Scope 3 categories; using DEFRA 2025 conversion factors.` (convert BOTH em dashes)
- "Who it's for" paragraph: `Any business wanting to understand and baseline its carbon impact — from startups to multinationals.`
  → `Any business wanting to understand and baseline its carbon impact; from startups to multinationals.`
- Bottom CTA paragraph: `Start with the Free Carbon Footprint Calculator to establish your baseline — then use EcoGap Analysis and EcoReporting to build your decarbonisation roadmap and sustainability report.`
  → `Start with the Free Carbon Footprint Calculator to establish your baseline; then take the next step to build your decarbonisation roadmap and sustainability report.` (converts the em dash AND removes the `EcoGap`/`EcoReporting` platform names)

Preserve en-dash ranges on the landing: `Value Chain (Cat 1–15)` and `…(Cat 9–15)` in
`SCOPE_ITEMS` (these are ranges). Preserve compounds: `market-based` ("location & market-based"),
`climate-related`, `Qatar-adapted`, `net-zero`, `target-setting`. Do NOT touch the file-header
comment (L1–13) or any calculator-section em dashes (comments/`ITEMS` labels like
`Flights — short-haul`, `Scope 1 — stationary combustion`, etc. are interactive-tool content).

**CHANGE 2:** the only external-platform reference on the landing is the "EcoGap Analysis and
EcoReporting" phrase above — removed via the CHANGE 1 reword. Landing CTAs (`onStart`) stay.
> ⚠️ Residual `ecoreporting.org` string (FLAG — see "Formsubmit gap" at end): the calculator's
> export-unlock `fetch('https://formsubmit.co/ajax/ecoreporting.org@gmail.com', …)` (≈L842) is a
> functional lead-capture endpoint, not a user-visible CTA. Leave it functional unless the client
> confirms a replacement lead inbox (see final section).

Verify after: `grep -ri "ecogap\|ecoreporting\|eco-gap" frontend/src/pages/tools/CarbonFootprint.jsx` → only the formsubmit endpoint line should remain (flagged); `npm run build` exits 0.

---

### 3. `frontend/src/pages/tools/ESGReadiness.jsx`  (CHANGE 1 on landing; CHANGE 2 in lead-capture)
Landing = `ESGLandingPage({ onStart })` (≈L180–360). `ESGReadinessTool` (interactive) below.

**CHANGE 1 — em-dash prose → `; `** (4 strings):
- Hero paragraph: `…integrate Environmental, Social, and Governance principles — across governance, strategy, operations, data, and reporting. It answers…`
  → `…integrate Environmental, Social, and Governance principles; across governance, strategy, operations, data, and reporting. It answers…`
- Maturity-scale intro paragraph: `The scoring model communicates organisational reality and strategic direction — not just a number.`
  → `The scoring model communicates organisational reality and strategic direction; not just a number.`
- "Who it's for" paragraph: `…understand, benchmark, or improve its ESG capability — from startups to large enterprises.`
  → `…understand, benchmark, or improve its ESG capability; from startups to large enterprises.`
- Bottom CTA paragraph: `…maturity level, domain breakdown, and recommended next steps — entirely free.`
  → `…maturity level, domain breakdown, and recommended next steps; entirely free.`

Preserve en-dash range `0–5` ("standardised 0–5 maturity scale") and `ESG_MATURITY` ranges
(`0–19%` … `90–100%`). Preserve compounds: `long-term`, `future-ready`, `Industry-leading`,
`sign-up` (badge "No sign-up required"). Do NOT touch the interactive `getMaturity()` desc strings
(e.g. "Exceptional ESG performance — industry benchmark") — they are results-panel text, out of
scope. Landing CTAs (`onStart`) stay.

**CHANGE 2 — lead-capture clean-up (in `ESGReadinessTool`):**
- Autoresponse email body (the `_autoresponse` template string, ≈L687): change
  `To get the full report with recommendations and next steps, visit Ecoreporting:\nhttps://ecoreporting.org\n\nBest regards,`
  → `To get the full report with recommendations and next steps, visit Ecoveritas Advisory:\nhttps://ecoveritas-advisory.vercel.app\n\nBest regards,`
  (removes both `Ecoreporting` and `https://ecoreporting.org` from the user-facing email body).
- Delete the commented-out external link block (≈L764–773): the `{/* <a href="https://ecoreporting.org" target="_blank" rel="noreferrer" …>Start Free Trial on Ecoreporting <ExternalLink …/></a> */}` comment. It is dead code containing `https://ecoreporting.org` and `Ecoreporting`; remove the whole comment.
> ⚠️ Residual `ecoreporting.org` string (FLAG — see "Formsubmit gap" at end): the
> `fetch('https://formsubmit.co/ajax/ecoreporting.org@gmail.com', …)` (≈L678) lead-capture
> endpoint. Leave functional unless the client confirms a replacement lead inbox.

Verify after: `grep -ri "ecogap\|ecoreporting\|eco-gap" frontend/src/pages/tools/ESGReadiness.jsx` → only the formsubmit endpoint line should remain (flagged); `npm run build` exits 0.

---

### 4. `frontend/src/pages/tools/IFRSReadiness.jsx`  (CHANGE 1 only)
Landing = `IFRSLandingPage({ onStart })`. CTAs already internal (`onStart`) — no CHANGE 2.
No external-platform strings in this file.

**CHANGE 1 — em-dash prose → `; `** (5 strings):
- `STATS` label: `Governance, Strategy, Risk, Climate Metrics & Targets, and Quality Assessment — with weighted scoring`
  → `Governance, Strategy, Risk, Climate Metrics & Targets, and Quality Assessment; with weighted scoring`
- Hero paragraph: `…gives you a clear, scored baseline across all five IFRS domains — in a single session.`
  → `…gives you a clear, scored baseline across all five IFRS domains; in a single session.`
- "What it covers" paragraph: `Five weighted domains aligned to the full IFRS S1 & S2 framework — Governance (20%), Strategy (30%), Risk Management (15%), Climate Metrics & Targets (25%), and Quality Assessment (10%).`
  → `Five weighted domains aligned to the full IFRS S1 & S2 framework; Governance (20%), Strategy (30%), Risk Management (15%), Climate Metrics & Targets (25%), and Quality Assessment (10%).`
- "Why it matters" paragraph: `…Early readiness assessment prevents a last-minute compliance scramble — identifying gaps now saves significant reporting costs, investor pressure, and reputational risk later.`
  → `…Early readiness assessment prevents a last-minute compliance scramble; identifying gaps now saves significant reporting costs, investor pressure, and reputational risk later.`
- Bottom CTA paragraph: `…domain breakdown, and prioritised improvement roadmap — entirely free.`
  → `…domain breakdown, and prioritised improvement roadmap; entirely free.`

Preserve en-dash ranges `0–20%`…`81–100%` (`MATURITY_SCALE`) and `0–100` (`OUTPUTS`). Preserve
compounds: `Board-level`, `Net-zero`, `science-based`, `third-party`, `Domain-by-domain`,
`Qatar-listed`, `last-minute`. Do NOT touch the interactive `getMaturity()` desc (out of scope).

Verify after: `npm run build` exits 0 (no CTA/external-string changes here).

---

### 5. `frontend/src/pages/tools/CorporateGovernance.jsx`  (CHANGE 1 only)
Landing = `CGLandingPage({ onStart })`. CTAs already internal — no CHANGE 2. No external strings.

**CHANGE 1 — em-dash prose → `; `** (6 strings):
- `DOMAINS` board `desc`: `The highest-weighted domain — effective governance begins with an effective Board.`
  → `The highest-weighted domain; effective governance begins with an effective Board.` (preserve `highest-weighted`)
- `MATURITY_SCALE` desc: `Governance systems are highly inadequate — significant governance and operational risk exposure`
  → `Governance systems are highly inadequate; significant governance and operational risk exposure`
- `STATS` label: `Board, Shareholder Rights, Stakeholders, Ethics, Risk Management, and Transparency — with weighted scoring`
  → `Board, Shareholder Rights, Stakeholders, Ethics, Risk Management, and Transparency; with weighted scoring`
- Hero paragraph: `…risk oversight, and institutional resilience — across seven weighted domains. Aligned to Qatar's Corporate Governance Code…`
  → `…risk oversight, and institutional resilience; across seven weighted domains. Aligned to Qatar's Corporate Governance Code…`
- "Seven governance domains" intro: `…Board Operations & Control carries the highest weight at 35.12% — because effective governance begins with an effective Board.`
  → `…Board Operations & Control carries the highest weight at 35.12%; because effective governance begins with an effective Board.`
- Bottom CTA paragraph: `Score your governance across seven domains aligned to Qatar's Corporate Governance Code — delivering a structured report with board-level action points at no cost.`
  → `Score your governance across seven domains aligned to Qatar's Corporate Governance Code; delivering a structured report with board-level action points at no cost.` (preserve `board-level`)

Preserve en-dash ranges `0–20`…`81–100` (`MATURITY_SCALE`) and `0–100` (`OUTPUTS` + maturity
intro "0–100 scale"). Preserve compounds: `highest-weighted`, `board-level`, `Domain-by-domain`,
`Qatar-listed`, `best-practice` (h1 "best-practice standards"). Do NOT touch interactive
`getMaturity()` (no desc here anyway) or `SECTIONS` questions.

Verify after: `npm run build` exits 0.

---

### 6. `frontend/src/pages/tools/QNV2030Tool.jsx`  (CHANGE 1 only)
Landing = `QNV2030LandingPage({ onStart })`. CTAs already internal — no CHANGE 2. No external strings.

**CHANGE 1 — em-dash prose → `; `** (4 strings, 5 em dashes):
- Hero paragraph: `…across four equally weighted pillars — Human, Social, Economic, and Environmental. This free assessment…`
  → `…across four equally weighted pillars; Human, Social, Economic, and Environmental. This free assessment…`
- `STATS` label: `Human, Social, Economic, and Environmental Development — the four equally weighted dimensions of Qatar's national vision`
  → `Human, Social, Economic, and Environmental Development; the four equally weighted dimensions of Qatar's national vision`
- "Why it matters" paragraph 2: `Companies that can evidence their contribution — with scored data rather than narrative claims — are better positioned for public-sector partnerships, government approvals, and institutional capital.`
  → `Companies that can evidence their contribution; with scored data rather than narrative claims; are better positioned for public-sector partnerships, government approvals, and institutional capital.` (convert BOTH em dashes; preserve `public-sector`)
- Bottom CTA paragraph: `…receive a scored, structured report with actionable next steps — at no cost.`
  → `…receive a scored, structured report with actionable next steps; at no cost.`

Preserve en-dash ranges `0–20%`…`81–100%` (`MATURITY_SCALE`) and `0–100` (`OUTPUTS` "Alignment
score 0–100"). Preserve compounds: `long-term`, `knowledge-based`, `public-sector`,
`private-sector`, `real-time` (interactive intro, out of scope anyway), `non-hydrocarbon`
(interactive questions). Do NOT touch interactive `getMaturity()` (no desc) or `SECTIONS` questions.

Verify after: `npm run build` exits 0.

---

### 7. `frontend/src/pages/tools/QSEAlignment.jsx`  (CHANGE 1 only)
Landing = `QSELandingPage({ onStart })`. CTAs already internal — no CHANGE 2. No external strings.

**CHANGE 1 — em-dash prose → `; `** (8 strings, 9 em dashes):
- `MATURITY_SCALE` desc (`Minimal ESG disclosure — non-compliant with QSE mandatory requirements`):
  → `Minimal ESG disclosure; non-compliant with QSE mandatory requirements` (preserve `non-compliant`)
- `MATURITY_SCALE` desc (`Limited ESG disclosure in place — significant gaps across all pillars`):
  → `Limited ESG disclosure in place; significant gaps across all pillars`
- `MATURITY_SCALE` desc (`Partial QSE compliance — key metrics missing in one or more pillars`):
  → `Partial QSE compliance; key metrics missing in one or more pillars`
- `MATURITY_SCALE` desc (`Exceeds QSE requirements — strong E/S/G integration and investor-grade transparency`):
  → `Exceeds QSE requirements; strong E/S/G integration and investor-grade transparency` (preserve `E/S/G`, `investor-grade`)
- `STATS` label: `Environmental (35%), Social (35%), Governance (30%) — the full QSE ESG reporting scope with exact QSE weights`
  → `Environmental (35%), Social (35%), Governance (30%); the full QSE ESG reporting scope with exact QSE weights`
- Hero paragraph: `…across all three reporting pillars — Environmental (35%), Social (35%), and Governance (30%) — and shows exactly what is missing before your next annual submission.`
  → `…across all three reporting pillars; Environmental (35%), Social (35%), and Governance (30%); and shows exactly what is missing before your next annual submission.` (convert BOTH em dashes)
- "What it covers" paragraph: `Three disclosure pillars covering the full scope of QSE ESG mandatory guidelines — with QSE-exact pillar weights.`
  → `Three disclosure pillars covering the full scope of QSE ESG mandatory guidelines; with QSE-exact pillar weights.` (preserve `QSE-exact`)
- Bottom CTA paragraph: `…pillar breakdown, and a prioritised improvement roadmap — entirely free.`
  → `…pillar breakdown, and a prioritised improvement roadmap; entirely free.`

Preserve en-dash ranges `0–20%`…`81–100%`. Preserve compounds: `non-compliant`, `QSE-exact`,
`investor-grade`, `Stock Exchange-listed`. Do NOT touch interactive `getMaturity()` desc strings
(out of scope, even though some mirror the `MATURITY_SCALE` text).

Verify after: `npm run build` exits 0.

---

### 8. `frontend/src/pages/tools/ESMSTool.jsx`  (CHANGE 1 only)
Landing = `ESMSLandingPage({ onStart })`. CTAs already internal — no CHANGE 2. No external strings.
Note: the landing "Nine ESMS elements" cards render `SECTIONS[].desc` — those desc strings were
checked and contain NO em dashes, so nothing to convert there.

**CHANGE 1 — em-dash prose → `; `** (5 strings):
- `MATURITY_SCALE` desc: `ESMS is largely absent — urgent attention required across all nine elements`
  → `ESMS is largely absent; urgent attention required across all nine elements`
- `MATURITY_SCALE` desc: `Leading ESMS maturity — comprehensive, integrated, and continuously improving`
  → `Leading ESMS maturity; comprehensive, integrated, and continuously improving`
- Hero paragraph: `…evaluates the maturity of your ESMS across all nine elements — from Policy through Monitoring & Review.`
  → `…evaluates the maturity of your ESMS across all nine elements; from Policy through Monitoring & Review.`
- "Why it matters" paragraph 2: `…can identify, manage, and disclose environmental and social risks — a prerequisite for sustainable finance eligibility.`
  → `…can identify, manage, and disclose environmental and social risks; a prerequisite for sustainable finance eligibility.`
- Bottom CTA paragraph: `…element breakdown and recommended next steps — entirely free.`
  → `…element breakdown and recommended next steps; entirely free.`

Preserve en-dash ranges `0–20`…`81–100` (`MATURITY_SCALE`). Preserve compounds: `self-assessment`/
`SELF-ASSESSMENT` (header), `real-time` (interactive intro), `day-to-day` (interactive question).
Do NOT touch interactive `getMaturity()` (no desc) or `SECTIONS` questions.

Verify after: `npm run build` exits 0.

---

### 9. `frontend/src/pages/tools/QDBSMEAlignment.jsx`  (NO CHANGES)
No em dashes in its prose, no external-platform references, and its intro CTA "Start Assessment"
already calls `setStep(1)` (internal). The component is not routed (no `/tools/qdb-sme` in
`App.jsx`); routing it is out of scope. Leave this file unchanged.

---

### 10. `frontend/src/components/ui/ESGPulseLayout.jsx`  (CHANGE 3 — currently dead code, still fix as instructed)
No tool page imports this component (Finding 1), but it is explicitly listed, so fix its CTA
behavior so it navigates internally to `ctaUrl` using `ctaLabel`, and remove the hardcoded
`Start free on ${platform} →` / `Opening EcoGap…`.

Edits:
- Imports: remove `import api from '../../utils/api'` (no longer needed). Add
  `import { useNavigate } from 'react-router-dom'`.
- Inside the component: remove `const [launching, setLaunching] = useState(false)`. Add
  `const navigate = useNavigate()`. Replace `handleLaunch` with `function handleLaunch() { navigate(ctaUrl) }`
  (the old `api.get('/tools/launch-url/…')` + external `window.location.href = res.data.url` is
  removed).
- Placeholder CTA button (the `{toolSlug && (<button onClick={handleLaunch} disabled={launching} …>{launching ? 'Opening EcoGap…' : \`Start free on ${platform} →\`}</button>)}`):
  replace with an unconditional `<button onClick={handleLaunch} style={{…keep the existing gradient styles, drop the disabled/launching-opacity logic…}}>{ctaLabel}</button>` (drop the `{toolSlug && …}` guard so the CTA always renders, since navigation now uses `ctaUrl`, not `toolSlug`).
- Change the `platform` prop default from `platform = 'Ecoreporting'` to `platform = 'Ecoveritas'`
  so the (unused) "Waiting for {platform} integration" badge no longer embeds `Ecoreporting`. (The
  badge itself can stay; only the default changes.) This is optional but removes the last
  `Ecoreporting` literal from the component.
- The comment block above the placeholder body (≈L108) explaining the placeholder rationale:
  optionally update its wording to note the CTA now navigates internally to `ctaUrl` (cosmetic;
  not required).
- Leave the dead `{false && (…)}` block (the hidden interactive flow) as-is — it is never
  rendered. Its two `<a href={ctaUrl} target="_blank">{ctaLabel} <ExternalLink/></a>` tags are
  dead code; do not spend effort on them (they are not in `pages/tools/`, so not in the grep
  scope, and never render).

Verify after: `npm run build` exits 0 (this component is unused, so behavior is unchanged at
runtime; the build just must not break).

---

## FLAGGED GAPS (require client confirmation; do not block the build)

### Formsubmit lead-capture endpoints (affects verification grep #2)
`CarbonFootprint.jsx` (≈L842) and `ESGReadiness.jsx` (≈L678) both hard-code
`fetch('https://formsubmit.co/ajax/ecoreporting.org@gmail.com', …)` as the lead-capture endpoint.
This is functional plumbing (where the client receives submitted leads / results), NOT a
user-visible CTA or redirect. The strict verification ("grep for `ecoreporting.org`/`ecogap` in
`pages/tools/` → none") would still flag these two lines.

**Decision (data-loss-safe default):** LEAVE both formsubmit endpoints unchanged so lead
delivery keeps working (changing the recipient to an unconfirmed address would silently lose
leads — a hard-to-detect data-loss risk, which we avoid). The user-visible `Ecoreporting`
references (email-body line in ESGReadiness, commented link in ESGReadiness, "EcoGap
Analysis/EcoReporting" prose in CarbonFootprint) ARE removed per the plan above.

**Net effect on verification grep #2:** after the plan, the only remaining matches in
`pages/tools/` will be the two formsubmit endpoint lines (`…ecoreporting.org@gmail.com…`).
Confirm with the client whether to also change the lead inbox: if they provide a confirmed
Ecoveritas-branded address (and complete formsubmit.co's one-time activation email for it),
update both `fetch` URLs to that address to reach zero matches. Do NOT guess an address.

### EIATool CTA circularity
See the ⚠️ note in the EIATool section: `/tools/eia` renders the same marketing page (no embedded
interactive EIA flow exists). The CTA becomes an internal `<Link to="/tools/eia">` per the
mapping, removing the external redirect, but it will not deliver an interactive assessment until
an EIA flow is built (separate feature, out of scope). Record this; do not invent a different
target.

---

## VERIFICATION (run from `c:/Users/HomePC/Desktop/projects/ecoveritas-advisory/frontend`)

1. `npm run build` — must exit 0 (chunk-size warning is acceptable; actual errors are not).
   Confirm the build output lists the changed files (CarbonFootprint.jsx, CorporateGovernance.jsx,
   EIATool.jsx, ESGReadiness.jsx, ESMSTool.jsx, IFRSReadiness.jsx, QNV2030Tool.jsx, QSEAlignment.jsx,
   ESGPulseLayout.jsx) in the transform list.
2. `grep -rni "ecoreporting\|ecogap\|eco-gap" src/pages/tools/` — expected: only the two formsubmit
   endpoint lines in CarbonFootprint.jsx and ESGReadiness.jsx (the flagged functional endpoints).
   No CTA, badge, prose, email-body, or commented-link matches should remain.
3. Sanity grep for em dashes left in landing prose is not required (judgment-based); the build is
   the authoritative check.

## DO NOT MODIFY (out of scope)
`Footer.jsx`, `AppLayout.jsx`, `HomePage.jsx`, `ContactPage.jsx`, `Navbar.jsx`, `ToolsPage.jsx`,
`App.jsx`, and any file other than the 9 tool pages + `ESGPulseLayout.jsx` listed above. Their
`Ecoreporting`/`EcoGap` references (footer links, sidebar "via Ecoreporting"/"via EcoGap" group
labels, HomePage `via` platform cards) are intentional cross-platform links outside `pages/tools/`.

## COMMIT MESSAGE (final, use exactly)
`fix: replace hyphens with semicolons in tool pages; fix CTAs to point to internal routes`
