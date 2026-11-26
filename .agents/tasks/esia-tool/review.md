# ESIA tool removed; EIA tool completed with full questionnaire

The ESIA (esia-quality) route, component, and navigation entry have been fully removed. The EIA tool (`/tools/eia`) now incorporates the ESIA landing page content, the complete 81-question assessment across 8 weighted domains, and the interactive scoring tool — all within a single `EIATool.jsx` file. The `useState(false)` gate on the default export controls the landing-to-tool transition. The tool count across the codebase has been corrected to 8 everywhere.

**Watch for:** none — all five acceptance criteria are met. *(confirmed)*

**Verdict**: APPROVED

---

## High-level view

**ESIATool.jsx removal** is clean. The file does not exist on disk, it is not imported in `App.jsx`, and no `/tools/esia-quality` route is registered. `AppLayout.jsx` and `HomePage.jsx` contain no `esia-quality` references. The deletion is complete.

**EIATool.jsx completeness** is verified. The `DOMAINS` array covers all 8 domains (exec_summary, legal_framework, project_description, baseline, impact_assessment, alternatives, esmp, consultation) with question arrays totalling exactly 81 entries. Question 3.7 uses double-quote delimiters because it contains an apostrophe, which is correct JSX. `TOTAL_Q` is computed dynamically from `DOMAINS.reduce`, so it will always reflect the actual question count.

**Gate pattern** is present and correct. The default export is `EIATool()`, which calls `useState(false)` as `showTool` and conditionally renders `EIALandingPage` or `EIAToolInteractive`. The `onStart` callback sets `showTool` to `true` with no intermediate steps.

**Accent color and header** match the spec. The `ACCENT` constant is `#0FA3B1`. Both the landing page header and the interactive tool header render `ENVIRONMENTAL IMPACT <span style={{ color: ACCENT }}>ASSESSMENT SCORE</span>`.

**Tool count** is 8 everywhere in `HomePage.jsx`. The `FREE_TOOLS` array has 8 entries, the hero paragraph reads "Plus 8 free assessment tools", the section heading reads "8 Free ESG Assessments", the footer link reads "View all 8 tools", and the About stats grid shows `8` for "Free Assessment Tools". No instance of "9 tools" or "9 free" is present.

**EIA time** is `'25 min'` in the `FREE_TOOLS` entry for `/tools/eia`, and the landing page badge chips also display `~25 min`. Both match the spec.

---

<details>
<summary>Issues (0)</summary>

No issues.

</details>

---

<details>
<summary>Details</summary>

### ESIA removal completeness

`ESIATool.jsx` is absent from `frontend/src/pages/tools/`. `App.jsx` imports only `EIATool` for the EIA route and registers it at `/tools/eia`. There is no `import ESIATool` and no `<Route path="/tools/esia-quality" ...>` anywhere in the routing tree. `AppLayout.jsx`'s `NAV` array lists Environmental Impact at `/tools/eia` under the "via EcoGap" group with no sibling esia entry. `HomePage.jsx`'s `FREE_TOOLS` array has no `/tools/esia-quality` entry.

### Question count verification

Domain-by-domain breakdown confirms all 81 questions are present:

| Domain | Questions | Weight |
|---|---|---|
| Executive Summary | 4 | 4.80% |
| Legal & Administrative Framework | 6 | 9.45% |
| Project Description | 19 | 20.45% |
| Environmental & Social Baseline | 11 | 13.50% |
| Environmental & Social Impact | 19 | 27.30% |
| Analysis of Alternatives | 10 | 10.70% |
| Environmental & Social Management Plan | 6 | 9.40% |
| Stakeholder Consultation | 6 | 4.40% |
| **Total** | **81** | **100%** |

The weights sum to 100%. `TOTAL_Q` is derived at runtime from `DOMAINS.reduce((s, d) => s + d.questions.length, 0)`, so the progress tracker and scoring logic are always consistent with the actual question set.

</details>

---

<details>
<summary>File map</summary>

| File | Change |
|---|---|
| `frontend/src/pages/tools/EIATool.jsx` | Merged ESIA landing page content and all 81 questions into the existing EIA tool; added `EIALandingPage` component and `useState(false)` gate |
| `frontend/src/pages/tools/ESIATool.jsx` | Deleted |
| `frontend/src/App.jsx` | Removed ESIATool import and `/tools/esia-quality` route |
| `frontend/src/components/layout/AppLayout.jsx` | Removed esia-quality nav entry |
| `frontend/src/pages/HomePage.jsx` | Updated tool count to 8, EIA time to 25 min, removed esia-quality FREE_TOOLS entry |

</details>
