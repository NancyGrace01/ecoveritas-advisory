# Implementation Plan — 5 Interactive Tools + Content Admin

## Codebase Context

- **Backend**: Django REST API (`backend/`), PostgreSQL, JWT auth via `rest_framework_simplejwt`. Existing apps: `accounts`, `tools`, `uploads`. Test command: `python manage.py test` from `backend/`.
- **Frontend**: React 19 / Vite SPA (`frontend/`). No TypeScript — plain `.jsx`. Build command: `npm run build` from `frontend/`. API calls via `frontend/src/utils/api.js` (axios, `baseURL: VITE_API_URL || 'http://localhost:8000/api'`, Bearer token from `localStorage['access_token']`).
- **Auth**: `accounts/views.py` — `LoginView` at `/api/auth/login/` returns `{user, access, refresh}`. `ProfileView` at `/api/auth/profile/`. `UserSerializer` currently exposes `[id, email, username, first_name, last_name, organisation, job_title, country, created_at]` — **`is_staff` is missing** and must be added.
- **Tool pattern to replicate**: `ESGReadiness.jsx` — `export default function ToolName() { const [showTool, setShowTool] = useState(false); if (!showTool) return <LandingPage onStart={() => { setShowTool(true); window.scrollTo(0,0) }} />; return <InteractiveTool /> }`. Left column of questions + right sticky score panel. Scale buttons (0–5 int, label per value). Section score = `(sum of answered values / (count of answered × 5)) × 100`. Total = weighted sum of section scores. 'See My Result' opens modal with lead capture (name + email optional). Reset button with `RefreshCw` icon.
- **5-point scale** (used in ESMS, QNV2030, CorporateGovernance, QSEAlignment, IFRSReadiness): 0 = Not Available, 1 = Initial Stage, 2 = Developing Stage, 3 = Moderate Maturity, 4 = Strong Maturity, 5 = Leading Practice. These are integer values 0–5; score per question = `value / 5 × 100`.
- **Existing stubs to fully replace**:
  - `ESMSTool.jsx` — currently uses `ESGPulseLayout` (old redirect pattern), full replacement.
  - `QNV2030Tool.jsx` — marketing/redirect page, full replacement.
  - `CorporateGovernance.jsx` — marketing/redirect page; existing landing content is REUSABLE (keep all DOMAINS, MATURITY_SCALE, STRATEGIC_BENEFITS, STATS, AUDIENCE, PRIORITY_DRIVERS arrays but replace `<a href>` CTA with `onStart` button).
  - `QSEAlignment.jsx` — marketing/redirect page; existing landing content is REUSABLE (same pattern as CorporateGovernance).
  - `IFRSReadiness.jsx` — marketing/redirect page; existing landing content is REUSABLE (keep DIMENSIONS, OUTPUTS, AUDIENCE, STATS but replace `<a href>` CTA with `onStart` button).
- **ResourcesPage / GuidesPage**: currently hardcoded flat arrays; must be replaced with API fetch from new `content` app.
- **Admin panel**: New standalone routes at `/admin/*`, outside `AppLayout`, using separate token key `'ecoveritas_admin_token'` in `localStorage`. Not the Django `/admin/` — a React SPA admin.
- **No existing tests for tools**: `tools/tests.py` and `accounts/tests.py` are empty stubs.

## Design Decisions

1. **Scale encoding for new tools**: Store answers as integers 0–5 (not 0–100 as ESGReadiness does). Section score = `mean(answered_values) / 5 × 100`. This is simpler arithmetic and consistent with the brief's stated formula. The score panel displays the computed 0–100 value.
2. **QNV2030 question expansion**: The brief gives 114 topic keywords across 4 sections. Each keyword becomes a question in the form `'Does your organisation track and report on [topic]?'` or `'Has your organisation implemented [initiative]?'` as appropriate per topic. The implementer must write all 114 questions in full — this plan flags the exact count per section to verify completeness.
3. **Lead capture modal**: Reuse the same modal structure visible in ESGReadiness — name + email fields, a 'Get My Results' submit button, and a 'Skip' link. No backend call required; the modal is purely cosmetic (future CRM integration point). Match ESGReadiness.jsx exactly.
4. **Content admin token**: Use a separate `localStorage` key `'ecoveritas_admin_token'` (not `'access_token'`) to avoid colliding with the main app's auth state. The admin panel attaches this token manually via `Authorization: Bearer` header on each fetch call — it does not use the shared `api.js` interceptor.
5. **Migration**: Write the migration file by hand following the exact pattern in `accounts/migrations/0001_initial.py`. Do not run `makemigrations` — the coder writes the file directly so it can be committed alongside the code.
6. **ResourcesPage / GuidesPage API fetch**: Replace hardcoded arrays with `useEffect` + `fetch` (not axios) to avoid importing the auth-aware api.js into public pages. Fall back to showing a spinner and then an empty state if the API is unavailable. Keep the existing JSX rendering structure — only the data source changes.

---

## Plan

- [ ] 1. Add `is_staff` to `UserSerializer` in `backend/accounts/serializers.py`.
      The admin panel login checks `/api/auth/profile/` for `is_staff`; it is currently absent from `UserSerializer`. Add `'is_staff'` to the `fields` list and `read_only_fields` list in `UserSerializer.Meta`.
      Files: `backend/accounts/serializers.py`
      Verify: `python manage.py check` from `backend/` exits 0.

- [ ] 2. Create the `content` Django app — package skeleton.
      Create the directory `backend/content/` and add the following empty/minimal files: `__init__.py`, `apps.py` (AppConfig with `name = 'content'`), `admin.py` (import models, register both), `migrations/__init__.py`. These are needed before models and migrations.
      Files: `backend/content/__init__.py`, `backend/content/apps.py`, `backend/content/admin.py`, `backend/content/migrations/__init__.py`
      Verify: `python manage.py check` from `backend/` exits 0 (after step 3 adds 'content' to INSTALLED_APPS).

- [ ] 3. Add `'content'` to `INSTALLED_APPS` in `backend/core/settings.py`.
      Insert `'content',` after `'uploads',` in the INSTALLED_APPS list.
      Files: `backend/core/settings.py`
      Verify: `python manage.py check` exits 0.

- [ ] 4. Create `backend/content/models.py` — `ResourceItem` and `GuideItem` models.
      Both models share the same field set:
      ```python
      title        = models.CharField(max_length=255)
      description  = models.TextField()
      url          = models.URLField(max_length=500)
      source       = models.CharField(max_length=100)
      item_type    = models.CharField(max_length=50)   # 'Standard', 'Article', 'PDF', 'Guide', etc.
      category     = models.CharField(max_length=100)  # e.g. 'IFRS Standards', 'Qatar Regulatory'
      color        = models.CharField(max_length=20, default='emerald')  # tailwind color name
      order        = models.PositiveIntegerField(default=0)
      is_published = models.BooleanField(default=True)
      created_at   = models.DateTimeField(auto_now_add=True)
      updated_at   = models.DateTimeField(auto_now=True)
      ```
      Both have `class Meta: ordering = ['order', 'created_at']`. `ResourceItem` and `GuideItem` are separate models (not proxy) so they have independent tables and ordering.
      Files: `backend/content/models.py`
      Verify: `python manage.py check` exits 0.

- [ ] 5. Create `backend/content/migrations/0001_initial.py` — initial migration.
      Write the migration by hand following the pattern in `backend/accounts/migrations/0001_initial.py`. Create both `content_resourceitem` and `content_guideitem` tables with all fields from step 4. Include `migrations.CreateModel` operations for both models.
      Files: `backend/content/migrations/0001_initial.py`
      Verify: `python manage.py migrate --run-syncdb` from `backend/` exits 0 and both tables exist in the database.

- [ ] 6. Create `backend/content/serializers.py` — `ResourceItemSerializer` and `GuideItemSerializer`.
      Both are `ModelSerializer` subclasses with `fields = '__all__'`. Add a second read-only serializer `ResourceItemPublicSerializer` and `GuideItemPublicSerializer` with the same fields but `read_only_fields = '__all__'` — used for the public GET endpoints.
      Files: `backend/content/serializers.py`
      Verify: `python manage.py check` exits 0.

- [ ] 7. Create `backend/content/views.py` — public list views and staff-only CRUD views.
      Public endpoints (permission: `AllowAny`):
      - `ResourceListView(ListAPIView)` — returns all `ResourceItem` objects where `is_published=True`, ordered by `order`.
      - `GuideListView(ListAPIView)` — same for `GuideItem`.

      Staff-only CRUD (permission: custom `IsAdminUser` check — `request.user.is_staff`):
      - `ResourceAdminListCreateView(ListCreateAPIView)` — list all (including unpublished) + create.
      - `ResourceAdminDetailView(RetrieveUpdateDestroyAPIView)` — get/update/delete by pk.
      - `GuideAdminListCreateView` and `GuideAdminDetailView` — same for GuideItem.
      - `ResourceReorderView(APIView)` — POST `{order: [{id: 1, order: 0}, ...]}`, bulk-update `order` field. Return 200.
      - `GuideReorderView(APIView)` — same for GuideItem.

      Use `IsAuthenticated` + explicit `is_staff` check in `get_permissions` or `check_permissions` for admin views. Return 403 if not staff.
      Files: `backend/content/views.py`
      Verify: `python manage.py check` exits 0.

- [ ] 8. Create `backend/content/urls.py` and wire into `backend/core/urls.py`.
      `content/urls.py`:
      ```python
      urlpatterns = [
          path('resources/', ResourceListView.as_view()),
          path('guides/', GuideListView.as_view()),
          path('admin/resources/', ResourceAdminListCreateView.as_view()),
          path('admin/resources/<int:pk>/', ResourceAdminDetailView.as_view()),
          path('admin/resources/reorder/', ResourceReorderView.as_view()),
          path('admin/guides/', GuideAdminListCreateView.as_view()),
          path('admin/guides/<int:pk>/', GuideAdminDetailView.as_view()),
          path('admin/guides/reorder/', GuideReorderView.as_view()),
      ]
      ```
      In `core/urls.py`, add `path('api/content/', include('content.urls'))` after the existing `api/uploads/` line.
      Files: `backend/content/urls.py`, `backend/core/urls.py`
      Verify: `python manage.py check` exits 0. `curl http://localhost:8000/api/content/resources/` returns `[]` (empty list, not 404).

- [ ] 9. Create `backend/content/management/commands/seed_content.py` — seed initial data.
      This command populates both tables with the content currently hardcoded in `ResourcesPage.jsx` and `GuidesPage.jsx`. Read both files before writing this command to extract exact titles, descriptions, URLs, sources, and types.

      For `ResourceItem`, seed the three categories from `ResourcesPage.jsx`:
      - 'IFRS Standards' (color: 'emerald'): 3 items
      - 'Qatar Regulatory' (color: 'blue'): 4 items
      - 'Global Standards' (color: 'purple'): 4 items

      For `GuideItem`, seed the three categories from `GuidesPage.jsx`:
      - 'IFRS S1 & S2' (color: 'emerald'): 5 items
      - 'Qatar & GCC Regulatory' (color: 'blue'): 5 items
      - 'ESG Strategy' (color: 'purple'): 5 items

      Set `order` sequentially within each category (0, 1, 2, …). Use `get_or_create(title=..., defaults={...})` so the command is idempotent.
      Also create the management command package skeleton: `backend/content/management/__init__.py` and `backend/content/management/commands/__init__.py`.
      Files: `backend/content/management/__init__.py`, `backend/content/management/commands/__init__.py`, `backend/content/management/commands/seed_content.py`
      Verify: `python manage.py seed_content` runs without error and prints "Seeded X resources, Y guides". Running it twice does not duplicate records.

- [ ] 10. Update `backend/content/admin.py` — register both models with Django admin.
       Register `ResourceItem` and `GuideItem` using `@admin.register`. Add `list_display = ['title', 'category', 'item_type', 'order', 'is_published']` and `list_editable = ['order', 'is_published']` for both.
       Files: `backend/content/admin.py`
       Verify: `python manage.py check` exits 0.

- [ ] 11. Update `frontend/src/pages/ResourcesPage.jsx` — replace hardcoded array with API fetch.
       Remove the `RESOURCES` constant. Add `useState` and `useEffect`. On mount, fetch `GET /api/content/resources/` using the browser `fetch` API (not axios — this is a public page). Group the returned flat array into categories by their `category` field, preserving `color`. Show a spinner while loading. If the fetch fails or returns empty, show a "Resources are being updated" message. Keep the existing JSX rendering structure exactly — only swap the data source.
       Files: `frontend/src/pages/ResourcesPage.jsx`
       Verify: `npm run build` from `frontend/` exits 0.

- [ ] 12. Update `frontend/src/pages/GuidesPage.jsx` — replace hardcoded array with API fetch.
       Same pattern as step 11: remove `CATEGORIES` constant, fetch `GET /api/content/guides/`, group by `category`/`color`, show spinner, keep existing JSX structure.
       Files: `frontend/src/pages/GuidesPage.jsx`
       Verify: `npm run build` from `frontend/` exits 0.

- [ ] 13. Create `frontend/src/pages/admin/AdminLogin.jsx` — standalone admin login page.
       Dark-themed login form matching the tool pages' BG `#0A0A0F`, CARD `#111118`, BORDER `#1E1E2E`. Logo header with Shield icon and "ECOVERITAS ADMIN" text. Email + password fields with inline error display. On submit: POST to `/api/auth/login/` using `fetch` (not axios). On success, GET `/api/auth/profile/` with the returned access token. If `profile.is_staff === true`, store the token in `localStorage['ecoveritas_admin_token']` and navigate to `/admin/resources`. If not staff, show error "Access denied — staff account required." Accent color `#0FA3B1`.
       Files: `frontend/src/pages/admin/AdminLogin.jsx`
       Verify: `npm run build` exits 0.

- [ ] 14. Create `frontend/src/pages/admin/AdminLayout.jsx` — dark sidebar layout with auth guard.
       Left sidebar (240px wide): Ecoveritas logo text + "Admin Panel" label, nav links for Resources and Guides (using react-router-dom `NavLink`), Logout button at bottom. Main content area renders `<Outlet />`. Auth guard: on mount, check `localStorage['ecoveritas_admin_token']`. If absent, redirect to `/admin/login`. Sidebar colors: BG `#0A0A0F`, item hover/active `#111118`, border `#1E1E2E`, accent `#0FA3B1`.
       Files: `frontend/src/pages/admin/AdminLayout.jsx`
       Verify: `npm run build` exits 0.

- [ ] 15. Create `frontend/src/pages/admin/ResourcesAdmin.jsx` — CRUD table for ResourceItem.
       Uses `localStorage['ecoveritas_admin_token']` for all API calls via `Authorization: Bearer <token>` header. On mount, fetch `GET /api/content/admin/resources/`. Display a table with columns: Order, Title, Category, Type, Published, Actions (Edit / Delete). Above the table, an "Add New Resource" button opens an inline form or modal. The form has fields: Title, Description, URL, Source, Type (select), Category, Color (select: emerald/blue/purple), Published (checkbox). On save, POST to `admin/resources/` or PUT to `admin/resources/<id>/`. Delete calls DELETE. Up/Down arrow buttons on each row call POST `/api/content/admin/resources/reorder/` with the full reordered `{order: [...]}` payload after moving the item. Dark-themed, consistent with `#0A0A0F` BG.
       Files: `frontend/src/pages/admin/ResourcesAdmin.jsx`
       Verify: `npm run build` exits 0.

- [ ] 16. Create `frontend/src/pages/admin/GuidesAdmin.jsx` — CRUD table for GuideItem.
       Identical structure to `ResourcesAdmin.jsx` but calls `/api/content/admin/guides/` and `/api/content/admin/guides/<id>/` and `/api/content/admin/guides/reorder/`.
       Files: `frontend/src/pages/admin/GuidesAdmin.jsx`
       Verify: `npm run build` exits 0.

- [ ] 17. Update `frontend/src/App.jsx` — add admin routes outside `AppLayout`.
       Add imports for the four new admin components. Add routes **outside** the `<Route element={<AppLayout />}>` block:
       ```jsx
       <Route path="/admin/login" element={<AdminLogin />} />
       <Route element={<AdminLayout />}>
         <Route path="/admin" element={<Navigate to="/admin/resources" replace />} />
         <Route path="/admin/resources" element={<ResourcesAdmin />} />
         <Route path="/admin/guides" element={<GuidesAdmin />} />
       </Route>
       ```
       Files: `frontend/src/App.jsx`
       Verify: `npm run build` exits 0. Navigate to `/admin/login` in the browser and confirm the dark login form renders without a Navbar/Footer.

- [ ] 18. Build `frontend/src/pages/tools/ESMSTool.jsx` — ESMS Self-Assessment (IFC PS1).
       **Read the existing file first** — it uses `ESGPulseLayout` with 5 sections (different from the brief's 9). The entire file is replaced.

       Accent: `#0FA3B1`, Icon: `Shield`.

       **Landing page** (`ESMSLandingPage`): Header bar with Shield icon and "ESMS SELF-ASSESSMENT" / "ECOVERITAS ADVISORY". Hero: title "Assess your ESMS maturity against IFC Performance Standards", badge "Free · IFC PS1 Aligned · Instant results", stats pills "~15 min / 50 questions / Free / 9 elements". Domain cards section (9 cards, one per section listed below — icon, label, brief desc). Maturity scale section. Why-it-matters section (IFC PS1, QDB financing). Audience cards. Bottom CTA.

       **Interactive tool** (`ESMSAssessmentTool`): Uses the shared ESGReadiness pattern with the 5-point scale (0–5 integers). 9 sections, each weighted 11.1% (11.11% × 9 ≈ 100%; use `1/9` in JS for precision). Left column questions, right sticky panel.

       **Section data** (write verbatim):
       1. `policy` — 'Policy' — 7 questions:
          'Does your organisation have a formal Environmental & Social policy aligned with IFC Performance Standards?'
          'Does your E&S policy cover occupational health & safety objectives and principles?'
          'Does your E&S policy address labour and working conditions requirements?'
          'Does your E&S policy address community health, safety, and security?'
          'How regularly do you review and revise your E&S policies?'
          'How do you communicate your E&S policies to employees and stakeholders?'
          'What level of commitment do senior management and the board demonstrate to E&S policies?'

       2. `risks` — 'Identification of Risks & Impacts' — 9 questions:
          'Does your risk assessment cover environmental factors (energy, water, waste, climate change, habitat, wastewater, hazardous materials)?'
          'Does your risk assessment evaluate occupational health and safety hazards by frequency and severity?'
          'Does your risk assessment address labour and working conditions factors (age profiles, gender, migrants, temporary workers)?'
          'Does your risk assessment cover community health, safety, and security impacts?'
          'How formally do you identify and assess environmental risks across all business processes?'
          'How formally do you identify and assess occupational health and safety risks?'
          'How formally do you assess labour and working conditions risks?'
          'How formally do you assess risks to community health and safety?'
          'How inclusive is your risk identification process (who participates)?'

       3. `programs` — 'Management Programs' — 5 questions:
          'How do you respond when environmental and social problems are discovered?'
          'How well do your procedures address identified E&S risks and impacts?'
          'How are your E&S action plans developed?'
          'How structured are your E&S action plans?'
          'How do you ensure action plans are implemented and monitored?'

       4. `capacity` — 'Organizational Capacity & Competency' — 11 questions:
          'What functional areas of your company have day-to-day involvement in managing E&S risks?'
          'What responsibilities and authority do your E&S risk management personnel have?'
          'What is your current level of expertise in developing and managing your ESMS?'
          'How comprehensive is your employee training on the ESMS?'
          'Does senior management or the board accept accountability for implementing all ESMS elements?'
          'What resource commitments has senior management made to implement the ESMS?'
          'Does the company have a centralised E&S risk management system with KPI tracking?'
          'How many KPIs measuring E&S performance are tied to senior management reviews?'
          'Are regular internal or external reviews/audits of E&S risks conducted and reported to the board?'
          'How are risks associated with change management addressed in operations?'
          'Which key E&S commitments does the board discuss regularly?'

       5. `emergency` — 'Emergency Preparedness & Response' — 4 questions:
          'How comprehensive is your emergency preparedness and response plan?'
          'How do you develop practical skills for emergency response?'
          'How do you train your workforce on emergency management?'
          'How well do you manage emergency detection, alarm, and response equipment?'

       6. `stakeholder` — 'Stakeholder Engagement' — 3 questions:
          'How do you identify external groups that could be affected by or influence your company?'
          'How do you involve external stakeholders in your E&S management programme?'
          'With which external organisations do you work to improve E&S performance?'

       7. `grievance` — 'External Communications & Grievance Mechanisms' — 3 questions:
          'How would you respond if local community representatives complained about negative E&S impacts?'
          'How comprehensive is your external stakeholder grievance mechanism?'
          'Who is responsible for handling stakeholder inquiries and formal complaints?'

       8. `reporting` — 'Ongoing Reporting to Affected Communities' — 4 questions:
          'How do you communicate with affected communities about E&S risks and impacts?'
          'What information do you report to affected communities?'
          'What channels do you use for reporting to and receiving feedback from affected communities?'
          'How do you perform and disclose E&S regulatory reporting to relevant authorities?'

       9. `monitoring` — 'Monitoring & Review' — 4 questions:
          'How comprehensive is your E&S monitoring plan?'
          'How do you use monitoring results to improve performance?'
          'What resources and methods do you use to monitor E&S performance?'
          "What is senior management's level of involvement in reviewing the ESMS?"

       **Total: 50 questions across 9 sections.**

       **Maturity bands**: 0–20 'Critical Deficiency' `#EF4444`, 21–40 'Early Stage' `#F97316`, 41–60 'Developing' `#F59E0B`, 61–80 'Operational' `#22C55E`, 81–100 'Advanced' `#10B981`.

       Section colors (use accent `#0FA3B1` for all 9 sections — single-color tool).

       **Scoring**: `sectionScore = (sum of answered answers / (count × 5)) × 100`. Total = simple average of all 9 section scores (each is 1/9 weight).

       Files: `frontend/src/pages/tools/ESMSTool.jsx`
       Verify: `npm run build` exits 0.

- [ ] 19. Build `frontend/src/pages/tools/QNV2030Tool.jsx` — QNV 2030 Alignment Score.
       **Read the existing file first** — it is a redirect/marketing page. The landing content (DIMENSIONS, MATURITY_SCALE, STATS, STRATEGIC_BENEFITS, AUDIENCE sections) is excellent and must be preserved for the `QNV2030LandingPage` component; replace only the `<a href>` CTA with an `onStart` button call.

       Accent: `#0FA3B1`, Icon: `Globe`. 4 sections at 25% weight each. Section colors: Human `#0FA3B1`, Social `#8B5CF6`, Economic `#F59E0B`, Environmental `#2ECC71`.

       **⚠️ QNV2030 QUESTION EXPANSION NOTE**: The brief provides 33 + 27 + 27 + 27 = 114 topic keywords. Each keyword must be written as a complete question sentence. Use this conversion rule:
       - For practices/programmes/systems: "Has your organisation implemented [topic]?" 
       - For tracking/measurement/metrics: "Does your organisation track and report on [topic]?"
       - For policies/commitments: "Does your organisation have a formal [topic] policy or commitment?"
       The implementer must expand all 114 keywords into full sentences. The plan records the exact keyword lists below so the implementer has them verbatim.

       **Section 1 — Human Development** (33 questions, 25% weight, color `#0FA3B1`):
       Keywords (expand each to a full question): employee training hours, professional certifications, research partnerships, graduate development programs, scholarship initiatives, workforce capability building, leadership development, talent retention rate, Qatari workforce participation, Qatari leadership representation, national workforce development, employee wellness programs, occupational health performance, mental wellbeing initiatives, health coverage, internship programs, youth innovation initiatives, graduate employment opportunities, research investment, innovation hubs, academic collaboration, digital literacy training, artificial intelligence capability, future workforce readiness, female workforce participation, leadership diversity, inclusion policies, fair wages, non-discrimination policies, grievance mechanisms, labor rights protection, continuous learning systems, knowledge sharing frameworks.

       **Section 2 — Social Development** (27 questions, 25% weight, color `#8B5CF6`):
       Keywords: community investment programs, local engagement initiatives, social impact projects, stakeholder consultation mechanisms, grievance procedures, engagement frequency, anti-corruption systems, ethics training, whistleblowing mechanisms, code of conduct implementation, human rights due diligence, forced labor prevention, supply chain human rights screening, cultural sponsorships, national identity promotion, accessibility initiatives, equal opportunity programs, volunteerism programs, charitable initiatives, customer satisfaction systems, data privacy protection, responsible marketing, workplace safety performance, safety training, incident management systems, supplier ESG screening, responsible sourcing.

       **Section 3 — Economic Development** (27 questions, 25% weight, color `#F59E0B`):
       Keywords: non-hydrocarbon business activities, diversification investments, local supplier spending, SME partnerships, green financing, ESG investment integration, innovation investment, startup support, operational efficiency, technology adoption, in-country value generation, local procurement ratio, revenue sustainability, long-term investment strategy, smart technologies, automation systems, infrastructure contribution, industrial ecosystem participation, employment creation, workforce localization, supplier continuity planning, procurement governance, crisis preparedness, operational resilience, export growth, international partnerships, corporate governance maturity, regulatory compliance.

       **Section 4 — Environmental Development** (27 questions, 25% weight, color `#2ECC71`):
       Keywords: greenhouse gas reduction, net zero strategy, climate risk assessment, adaptation planning, renewable energy adoption, energy efficiency initiatives, water efficiency, wastewater management, recycling programs, circular resource utilization, biodiversity conservation, air emissions management, spill prevention systems, raw material efficiency, sustainable sourcing, green certification, sustainable facility design, fleet emissions reduction, sustainable logistics, environmental audits, environmental management systems, eco-friendly products, sustainable packaging, carbon accounting systems, climate disclosures, sustainability training, employee sustainability engagement.

       **Maturity bands**: 0–20 'Critical Deficiency' `#EF4444`, 21–40 'Early Stage Alignment' `#F97316`, 41–60 'Developing Alignment' `#F59E0B`, 61–80 'Strong Alignment' `#22C55E`, 81–100 'Advanced National Sustainability Maturity' `#10B981`.

       Files: `frontend/src/pages/tools/QNV2030Tool.jsx`
       Verify: `npm run build` exits 0. Component renders landing page with 4 pillar cards; clicking CTA renders the tool with 4 sections visible in left column.

- [ ] 20. Build `frontend/src/pages/tools/CorporateGovernance.jsx` — Sustainable Corporate Governance Index (SCGI).
       **Read the existing file first** — landing content (DOMAINS, MATURITY_SCALE, STRATEGIC_BENEFITS, STATS, PRIORITY_DRIVERS, AUDIENCE) is fully reusable. Preserve all JSX of the landing page. Replace the `<a href={PLATFORM_URL}>` buttons with `<button onClick={onStart}>` buttons.

       Accent: `#0FA3B1`, Icon: `Shield`. 7 domains with exact weights as percentages.

       **Section data** (write verbatim, expand descriptions into scoring-scale questions):
       1. `foundation` — 'Intro & Governance Foundation' — weight `0.0648` — 7 questions:
          'Does your organisation have a documented governance philosophy and framework?'
          'Are governance structures formally defined with clear roles and responsibilities?'
          'Does your governance framework align with Qatar Corporate Governance Code or equivalent standards?'
          'Is strategic oversight formally assigned at board or senior executive level?'
          'Does your organisation integrate sustainability into its governance philosophy?'
          'Are governance policies and procedures regularly reviewed and updated?'
          'Does senior leadership demonstrate clear accountability for governance outcomes?'

       2. `board` — 'Board Operations & Control' — weight `0.3512` — 12 questions:
          'Does your board have an appropriate mix of independent and non-executive directors?'
          'Is the board composition aligned with the required governance code independence thresholds?'
          'Does the board conduct formal effectiveness evaluations on a regular basis?'
          'Is there a documented board succession planning process in place?'
          'Does your board have a dedicated audit committee with independent members?'
          'Does your board have a sustainability or ESG oversight committee?'
          'Are board meeting attendance records formally tracked and disclosed?'
          'Is executive remuneration linked to performance and disclosed transparently?'
          'Does the board exercise effective oversight of management and company strategy?'
          'Are board decisions and resolutions formally documented and accessible?'
          'Does your board receive regular management reporting on key performance indicators?'
          'Is there a formal board induction and continuing education programme?'

       3. `shareholders` — 'Rights of Shareholders' — weight `0.0653` — 5 questions:
          'Are minority shareholder rights formally protected in governance documents?'
          'Do shareholders have transparent access to material company information?'
          'Is there a formal process for shareholder participation and voting at AGMs?'
          'Are AGMs held with adequate notice and transparent access for all shareholders?'
          'Does your organisation maintain fair and equal treatment of all shareholder classes?'

       4. `stakeholders` — 'Stakeholder Relations' — weight `0.0877` — 7 questions:
          'Has your organisation formally identified and mapped all key stakeholder groups?'
          'Is there a structured and documented stakeholder engagement process?'
          'Does your organisation actively seek and respond to stakeholder feedback?'
          'Are stakeholder communication channels formally established and maintained?'
          'Does the organisation have a dedicated investor relations function or process?'
          'Are stakeholder concerns formally escalated to board level when material?'
          'Does your organisation publish stakeholder engagement outcomes in annual reporting?'

       5. `ethics` — 'Ethics & Social Responsibility' — weight `0.1375` — 10 questions:
          'Does your organisation have a formal code of conduct applicable to all employees?'
          'Is there a functioning whistleblowing mechanism with protections for reporters?'
          'Does your organisation have a formal anti-bribery and anti-corruption policy?'
          'Is ethics training conducted regularly for all staff and leadership?'
          'Does your governance framework integrate corporate social responsibility commitments?'
          'Are ethical standards formally enforced with documented disciplinary procedures?'
          'Does your organisation conduct regular ethics risk assessments?'
          'Is there a formal process for identifying and managing conflicts of interest?'
          'Does senior leadership visibly model and enforce the organisation ethical standards?'
          'Are ESG and sustainability outcomes formally integrated into governance objectives?'

       6. `risk` — 'Accountability, Risk Mgmt & Internal Control' — weight `0.1441` — 9 questions (brief allows 9 for this domain):
          'Does your organisation have a formal enterprise risk management framework?'
          'Is there an independent internal audit function reporting to the board?'
          'Are financial controls formally documented and regularly tested?'
          'Does the board receive regular risk management reporting from management?'
          'Is cybersecurity risk formally governed at board or senior management level?'
          'Are organisational accountability structures clearly defined and enforced?'
          'Does your risk management process cover ESG and sustainability risks?'
          'Is there a formal process for escalating significant risks to the board?'
          'Are internal audit findings formally tracked and acted upon by management?'

       7. `transparency` — 'Transparency & Disclosure' — weight `0.1494` — 10 questions:
          'Does your organisation publish an annual governance or sustainability report?'
          'Is the full ownership and beneficial ownership structure publicly disclosed?'
          'Are related-party transactions disclosed transparently in annual reporting?'
          'Does your governance reporting align with Qatar CGC, GRI, or IFRS S1/S2 requirements?'
          'Is ESG performance data disclosed with consistent methodology year-on-year?'
          'Does your organisation have documented data quality assurance processes for disclosures?'
          'Are governance disclosures independently verified or assured?'
          'Does your organisation disclose material risks and opportunities in annual reporting?'
          'Is governance information accessible and comprehensible to all stakeholders?'
          'Does your organisation proactively communicate governance improvements to stakeholders?'

       **Maturity bands**: 0–20 'Critical Governance Risk' `#EF4444`, 21–40 'Weak Governance Performance' `#F97316`, 41–60 'Emerging Governance Structure' `#F59E0B`, 61–80 'Strong Governance Performance' `#22C55E`, 81–100 'Leading Governance Practice' `#10B981`.

       Files: `frontend/src/pages/tools/CorporateGovernance.jsx`
       Verify: `npm run build` exits 0.

- [ ] 21. Build `frontend/src/pages/tools/QSEAlignment.jsx` — QSE ESG Alignment & Readiness.
       **Read the existing file first** — landing content (DIMENSIONS, STATS, OUTPUTS, AUDIENCE sections) is reusable. Preserve landing JSX, replace `<a href={PLATFORM_URL}>` buttons with `<button onClick={onStart}>`.

       Accent: `#0FA3B1`, Icon: `BarChart2`. 3 pillars.

       **Section data**:
       1. `environmental` — 'Environmental' — weight `0.35` — 9 questions:
          'Does your organisation measure and disclose Scope 1 and Scope 2 GHG emissions as required by QSE ESG guidelines?'
          'Does your organisation track and report energy consumption and energy intensity metrics?'
          'Does your organisation measure and disclose water consumption and recycling rates?'
          'Does your organisation track and report waste generation, disposal methods, and recycling rates?'
          'Does your organisation have a formal energy efficiency programme with targets?'
          'Has your organisation set GHG emissions reduction targets aligned with science-based or regulatory pathways?'
          'Does your organisation manage and disclose air quality emissions from operations?'
          'Does your organisation track and report biodiversity impacts from its activities?'
          'Does your organisation have a formal environmental management system (ISO 14001 or equivalent)?'

       2. `social` — 'Social' — weight `0.35` — 13 questions:
          'Does your organisation disclose workforce diversity data including gender and nationality breakdown?'
          'Does your organisation track and report the Qatarisation (nationalisation) ratio?'
          'Does your organisation measure and disclose health and safety performance including LTIFR?'
          'Does your organisation report employee training hours and investment per employee?'
          'Does your organisation disclose employee turnover rate and retention data?'
          'Does your organisation have a formal human rights policy covering all operations?'
          'Does your organisation conduct supply chain due diligence for human rights risks?'
          'Does your organisation have a functioning employee grievance mechanism?'
          'Does your organisation track and report community investment and social spending?'
          'Does your organisation conduct and disclose stakeholder engagement outcomes?'
          'Does your organisation have formal policies against forced and child labour?'
          'Does your organisation measure and disclose customer satisfaction performance?'
          'Does your organisation have a formal data privacy and cybersecurity governance policy?'

       3. `governance` — 'Governance' — weight `0.30` — 10 questions:
          'Does your board have a formally constituted ESG or sustainability committee?'
          'Is ESG performance formally linked to executive remuneration targets?'
          'Does your organisation have a board-approved ESG strategy with formal KPIs?'
          'Does your organisation conduct and disclose an ESG materiality assessment?'
          'Does your organisation have a formal anti-corruption and ethics policy?'
          'Is ESG data independently verified or assured by a third party?'
          'Does your organisation align ESG reporting with QSE, GRI, or IFRS S1/S2 requirements?'
          'Does your organisation disclose the full board composition and independence status?'
          'Does your organisation have a formal stakeholder engagement and feedback process?'
          'Does your organisation publish an annual ESG or sustainability report?'

       **Maturity bands**: 0–20 'Critical Deficiency' `#EF4444`, 21–40 'Early Stage' `#F97316`, 41–60 'Developing' `#F59E0B`, 61–80 'Compliant' `#22C55E`, 81–100 'Leading Disclosure' `#10B981`.

       Files: `frontend/src/pages/tools/QSEAlignment.jsx`
       Verify: `npm run build` exits 0.

- [ ] 22. Build `frontend/src/pages/tools/IFRSReadiness.jsx` — IFRS S1 & S2 Readiness Score.
       **Read the existing file first** — landing content (DIMENSIONS, OUTPUTS, AUDIENCE, STATS) is reusable. Preserve landing JSX, replace `<a href={PLATFORM_URL}>` buttons with `<button onClick={onStart}>`. Update the stat pills from '~10 min / 18 questions' to '~15 min / 53 questions'.

       Accent: `#2ECC71`, Icon: `FileText`. 5 domains.

       **Section data**:
       1. `governance` — 'Governance' — weight `0.20` — 12 questions:
          'Does your board have a formal sustainability governance committee or oversight structure?'
          'Are sustainability-related responsibilities formally assigned to named board members?'
          'Is board-level sustainability expertise formally assessed and developed?'
          'Does senior management have formal responsibility for sustainability risk oversight?'
          'Are sustainability governance processes documented in publicly available governance reports?'
          'Is executive remuneration formally linked to sustainability performance targets?'
          'Does your governance structure include oversight of climate-related risks and opportunities?'
          'Are climate-related governance processes subject to board approval and review?'
          'Does the board receive regular management reporting on sustainability risks and performance?'
          'Are board decisions on sustainability matters formally recorded and disclosed?'
          'Does your governance framework align with IFRS S1 governance disclosure requirements?'
          'Is sustainability governance independently reviewed or externally assured?'

       2. `strategy` — 'Strategy' — weight `0.30` — 12 questions:
          'Has your organisation identified material sustainability risks and opportunities aligned with IFRS S1?'
          'Does your organisation conduct formal climate scenario analysis for physical and transition risks?'
          'Are sustainability risks formally integrated into enterprise risk management processes?'
          'Does your strategy address both short-term and long-term sustainability risk horizons?'
          'Has your organisation quantified the financial impact of material sustainability risks?'
          'Does your organisation have a documented climate transition plan with milestones?'
          'Are sustainability risks and opportunities disclosed in the financial reporting cycle?'
          'Does your strategy address value chain sustainability risks beyond direct operations?'
          'Has your organisation assessed climate-related financial risks under multiple scenarios?'
          'Does your strategy include sustainability-related opportunities and their financial implications?'
          'Are sustainability strategy assumptions reviewed and updated at least annually?'
          'Does your sustainability strategy align with TCFD recommendations and IFRS S2 requirements?'

       3. `risk` — 'Risk Management' — weight `0.15` — 9 questions:
          'Does your organisation have a formal process for identifying sustainability-related risks?'
          'Are sustainability risks formally assessed and prioritised using a risk matrix?'
          'Is the sustainability risk management process integrated with enterprise risk management?'
          'Does your organisation identify both physical and transition climate risks separately?'
          'Are climate risk assessments updated to reflect current scientific and regulatory developments?'
          'Does your risk management process cover sustainability risks across the value chain?'
          'Are sustainability risk management processes formally reviewed by the board?'
          'Does your organisation have formal risk response plans for material sustainability risks?'
          'Are sustainability risk management processes documented and subject to assurance?'

       4. `metrics` — 'Climate-Related Metrics & Targets' — weight `0.25` — 12 questions:
          'Does your organisation measure and disclose Scope 1 GHG emissions?'
          'Does your organisation measure and disclose Scope 2 GHG emissions?'
          'Does your organisation measure and disclose material Scope 3 GHG emissions?'
          'Has your organisation set formal emissions reduction targets with defined timelines?'
          'Are emissions targets aligned with science-based pathways (SBTi or equivalent)?'
          'Does your organisation track and report progress against emissions reduction targets?'
          'Does your organisation disclose climate-related financial metrics as required by IFRS S2?'
          'Are industry-specific sustainability metrics disclosed in accordance with IFRS S2 requirements?'
          'Does your organisation disclose the carbon price used in internal decision-making?'
          'Are GHG emissions calculated using internationally recognised methodologies (GHG Protocol)?'
          'Does your organisation disclose remuneration linked to climate-related metrics?'
          'Is the GHG emissions inventory independently verified or externally assured?'

       5. `quality` — 'Quality Assessment' — weight `0.10` — 8 questions:
          'Does your organisation publish an annual sustainability or integrated report?'
          'Does sustainability reporting align with GRI, IFRS S1/S2, TCFD, or SASB frameworks?'
          'Are sustainability disclosures published on the same cycle as financial reporting?'
          'Is sustainability data subject to independent third-party verification or assurance?'
          'Does your organisation maintain consistent ESG data collection and measurement processes?'
          'Are prior-year sustainability disclosures restated when methodology changes?'
          'Does your sustainability reporting address completeness, comparability, and accuracy?'
          'Does your organisation have a documented sustainability data governance process?'

       **Maturity bands**: 0–20 'Critical Readiness Deficiency' `#EF4444`, 21–40 'Early Stage Readiness' `#F97316`, 41–60 'Developing Sustainability Readiness' `#F59E0B`, 61–80 'Strong Sustainability Disclosure Readiness' `#22C55E`, 81–100 'Advanced IFRS Sustainability Maturity' `#10B981`.

       Files: `frontend/src/pages/tools/IFRSReadiness.jsx`
       Verify: `npm run build` exits 0.

---

## Files to Create

| File | Description |
|------|-------------|
| `backend/content/__init__.py` | Empty package marker |
| `backend/content/apps.py` | AppConfig for 'content' |
| `backend/content/models.py` | ResourceItem and GuideItem models |
| `backend/content/serializers.py` | Serializers for both models |
| `backend/content/views.py` | Public list views + staff CRUD views |
| `backend/content/urls.py` | URL patterns for content app |
| `backend/content/admin.py` | Django admin registration |
| `backend/content/migrations/__init__.py` | Empty migrations package marker |
| `backend/content/migrations/0001_initial.py` | Handwritten initial migration |
| `backend/content/management/__init__.py` | Empty package marker |
| `backend/content/management/commands/__init__.py` | Empty package marker |
| `backend/content/management/commands/seed_content.py` | Seed command with current ResourcesPage + GuidesPage data |
| `frontend/src/pages/admin/AdminLogin.jsx` | Dark-themed standalone admin login |
| `frontend/src/pages/admin/AdminLayout.jsx` | Sidebar layout + auth guard |
| `frontend/src/pages/admin/ResourcesAdmin.jsx` | CRUD table for ResourceItem |
| `frontend/src/pages/admin/GuidesAdmin.jsx` | CRUD table for GuideItem |

## Files to Modify

| File | Change |
|------|--------|
| `backend/accounts/serializers.py` | Add `'is_staff'` to UserSerializer fields and read_only_fields |
| `backend/core/settings.py` | Add `'content'` to INSTALLED_APPS |
| `backend/core/urls.py` | Add `path('api/content/', include('content.urls'))` |
| `frontend/src/App.jsx` | Add admin routes outside AppLayout |
| `frontend/src/pages/ResourcesPage.jsx` | Replace hardcoded RESOURCES with API fetch |
| `frontend/src/pages/GuidesPage.jsx` | Replace hardcoded CATEGORIES with API fetch |
| `frontend/src/pages/tools/ESMSTool.jsx` | Full replacement — 9-section interactive tool |
| `frontend/src/pages/tools/QNV2030Tool.jsx` | Full replacement — 4-section interactive tool (114 questions) |
| `frontend/src/pages/tools/CorporateGovernance.jsx` | Full replacement — reuse landing, add 7-section interactive tool |
| `frontend/src/pages/tools/QSEAlignment.jsx` | Full replacement — reuse landing, add 3-section interactive tool |
| `frontend/src/pages/tools/IFRSReadiness.jsx` | Full replacement — reuse landing, add 5-section interactive tool |

## Dependency Order

```
1 (is_staff)       → independent, do first
2 → 3              content app skeleton → INSTALLED_APPS
4 → 5              models → migration (run after 3)
6                  serializers (after models)
7                  views (after serializers)
8                  urls (after views; core/urls after content/urls)
9                  seed command (after migration; reads ResourcesPage + GuidesPage for data)
10                 admin.py (after models)
11, 12             frontend pages (after step 8 — API must exist)
13, 14, 15, 16     admin panel components (independent of each other; 14 needed before 15/16 for layout)
17                 App.jsx routes (after 13–16)
18, 19, 20, 21, 22 tool rewrites — independent of each other and of steps 1–17
```

Steps 18–22 (tool rewrites) are independent of the content/admin work (steps 1–17) and can be done in any order relative to each other.
