# Implementation Plan — EcoGap Analyzer Integration

## Context Summary

- **Backend**: Django REST API (`backend/`), no templates — pure JSON API
- **Settings**: `backend/core/settings.py` — uses `os.environ.get()` in the production-overrides block at the bottom (after `CSRF_COOKIE_SECURE`). Pattern: `SETTING = os.environ.get('ENV_VAR', fallback)`.
- **Env file**: `backend/.env` — uses `python-decouple` `config()` at the top of settings, but the bottom block uses plain `os.environ.get()`. The new secret must be appended to `.env` for local dev.
- **Tools app**: `backend/tools/` — existing views all extend `APIView`, use `permission_classes = [AllowAny]` for guest-accessible endpoints, return `Response(dict)`.
- **Root URL**: `core/urls.py` already has `path('api/tools/', include('tools.urls'))`.
- **User model**: `accounts.User` — fields: `email` (EmailField), `organisation` (CharField, blank=True).
- **Frontend**: React/Vite SPA at `frontend/`. API calls use `api` from `frontend/src/utils/api.js`, which is an axios instance with `baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api'` and automatic `Authorization: Bearer <token>` injection from `localStorage`.
- **Auth context**: `frontend/src/context/AuthContext.jsx` exports `useAuth()` hook → `{ user, isAuthenticated }`. `user.organisation` holds the company name.
- **Tools page**: `frontend/src/pages/ToolsPage.jsx` — has two distinct card arrays: `ECOREPORTING_TOOLS` (3 cards, use the existing `/tools/<path>` routes) and `ECOGAP_TOOLS` (5 cards: QNV 2030, EIA, Corporate Governance, QSE ESG, ESMS). EcoGap cards currently render as `<Link to={tool.path}>` inside a `ToolCard` component.
- **Individual tool pages**: Each EcoGap tool page (`QNV2030Tool.jsx`, `EIATool.jsx`, `CorporateGovernance.jsx`, `QSEAlignment.jsx`, `ESMSTool.jsx`) uses `ESGPulseLayout` with a static `ctaUrl="https://eco-gap-analyzer.onrender.com/"`. The layout currently shows a "Waiting for integration" placeholder — the full interactive flow is commented out behind `{false && ...}`.
- **No existing tests**: `tools/tests.py` and `accounts/tests.py` are empty stubs. Test command: `python manage.py test tools` from `backend/`.
- **No new dependencies needed**: HMAC-SHA256 with Python stdlib only (`hmac`, `hashlib`, `base64`, `json`, `time`).
- **EcoGap deep-link URL**: `https://eco-gap-analyzer.onrender.com/launch/?token=<token>&source=ecoveritas`
- **Tool slug mapping** (all map to `"upload"`): `qnv2030`, `eia`, `corporate_governance`, `qse`, `esms` → `"upload"`.

---

## Plan

- [ ] 1. Create `backend/tools/ecogap.py` — the token-generation helper.
      Build the signed deep-link URL using only Python stdlib. Header is `{"alg":"HS256"}`, payload is `{email, company, tool, source:"ecoveritas", exp: int(time.time())+600}`. Both are `base64url`-encoded (no padding: `rstrip('=')`). Signature is `hmac.new(secret.encode(), f"{hdr}.{pay}".encode(), hashlib.sha256).digest()` then base64url-encoded. Full URL: `https://eco-gap-analyzer.onrender.com/launch/?token={hdr}.{pay}.{sig}&source=ecoveritas`. Secret is read from `django.conf.settings.PARTNER_LAUNCH_SECRET`; raise `ValueError` with a clear message if it is empty.
      ```
      Function signature:
        generate_ecogap_launch_url(user_email: str, company_name: str, tool: str = 'upload') -> str
      ```
      Files: `backend/tools/ecogap.py` *(create)*
      Verify: `python manage.py test tools` — the new tests in step 2 pass.

- [ ] 2. Add tests for `generate_ecogap_launch_url` in `backend/tools/tests.py`.
      Replace the empty stub with tests covering:
      (a) happy-path: the returned URL starts with `https://eco-gap-analyzer.onrender.com/launch/?token=` and contains `&source=ecoveritas`; the token has exactly three dot-separated parts.
      (b) token structure: decode header and payload (no-padding base64url) and assert `alg=="HS256"`, `source=="ecoveritas"`, `tool=="upload"`, and `exp` is within 600 ± 5 seconds of now.
      (c) signature verification: re-compute HMAC-SHA256 over `{hdr}.{pay}` with the same secret and assert it matches the third token segment.
      (d) freshness: call the helper twice in sequence and assert the two tokens are different (expiry timestamps differ).
      (e) empty secret raises `ValueError`.
      Use `django.test.TestCase`; patch `django.conf.settings.PARTNER_LAUNCH_SECRET` in each test via `@override_settings`.
      Files: `backend/tools/tests.py` *(modify)*
      Verify: `python manage.py test tools` — all 5 new test cases pass.

- [ ] 3. Add `PARTNER_LAUNCH_SECRET` to `backend/core/settings.py`.
      In the production-overrides block, immediately after the `CSRF_COOKIE_SECURE` line, add:
      ```python
      PARTNER_LAUNCH_SECRET = os.environ.get('PARTNER_LAUNCH_SECRET', '')
      ```
      This follows the exact existing pattern (`SECRET_KEY`, `DEBUG`, `ALLOWED_HOSTS_ENV`, etc. all use `os.environ.get`). No default value is set — an empty string means the helper raises `ValueError` if the secret is not configured.
      Files: `backend/core/settings.py` *(modify)*
      Verify: `python -c "import django, os; os.environ['DJANGO_SETTINGS_MODULE']='core.settings'; django.setup(); from django.conf import settings; print(hasattr(settings, 'PARTNER_LAUNCH_SECRET'))"` run from `backend/` prints `True`.

- [ ] 4. Append `PARTNER_LAUNCH_SECRET` placeholder to `backend/.env`.
      Add one line at the end of the file:
      ```
      PARTNER_LAUNCH_SECRET=
      ```
      The value is intentionally left blank as a placeholder; the developer fills it in for local dev and it is set as an environment variable in production (Render). The empty value means the helper raises `ValueError` if called without it, which surfaces the misconfiguration immediately.
      Files: `backend/.env` *(modify — append)*
      Verify: `python manage.py test tools` still passes (tests use `@override_settings`, not the real `.env` value).

- [ ] 5. Add `EcoGapLaunchUrlView` to `backend/tools/views.py`.
      Add the new view class at the bottom of the file. It reads `tool` from `request.query_params.get('tool', 'upload')`. If the user is authenticated, use `request.user.email` and `request.user.organisation`; otherwise use empty strings. Map the incoming tool slug to the EcoGap tool type: all known slugs (`qnv2030`, `eia`, `corporate_governance`, `qse`, `esms`) map to `'upload'`; anything unrecognised also defaults to `'upload'` (no XBRL validator exists in this codebase). Call `generate_ecogap_launch_url(email, company, tool_type)` and return `Response({'url': launch_url})`. Catch `ValueError` (missing secret) and return `Response({'error': 'Integration not configured.'}, status=500)`.
      ```python
      from .ecogap import generate_ecogap_launch_url

      TOOL_SLUG_MAP = {
          'qnv2030': 'upload',
          'eia': 'upload',
          'corporate_governance': 'upload',
          'qse': 'upload',
          'esms': 'upload',
      }

      class EcoGapLaunchUrlView(APIView):
          permission_classes = [AllowAny]

          def get(self, request):
              tool_slug = request.query_params.get('tool', 'upload')
              tool_type = TOOL_SLUG_MAP.get(tool_slug, 'upload')
              email = request.user.email if request.user.is_authenticated else ''
              company = request.user.organisation if request.user.is_authenticated else ''
              try:
                  launch_url = generate_ecogap_launch_url(email, company, tool_type)
              except ValueError:
                  return Response({'error': 'Integration not configured.'}, status=500)
              return Response({'url': launch_url})
      ```
      Files: `backend/tools/views.py` *(modify — append)*
      Verify: `python manage.py test tools` — all existing tests plus the new ecogap tests pass. (The test suite does not require a real DB connection for this view since it uses `AllowAny` and no DB reads on the guest path.)

- [ ] 6. Wire the new view into `backend/tools/urls.py`.
      Add the import and URL pattern. The final `urlpatterns` list must look like:
      ```python
      from django.urls import path
      from .views import (
          SubmitToolView, UserToolHistoryView, CanvasView,
          UserDashboardView, ToolCheckView, EcoGapLaunchUrlView,
      )

      urlpatterns = [
          path('check/<str:tool_key>/', ToolCheckView.as_view()),
          path('submit/<str:tool_key>/', SubmitToolView.as_view()),
          path('history/', UserToolHistoryView.as_view()),
          path('canvas/<str:canvas_key>/', CanvasView.as_view()),
          path('dashboard/', UserDashboardView.as_view()),
          path('launch-url/', EcoGapLaunchUrlView.as_view()),
      ]
      ```
      Files: `backend/tools/urls.py` *(modify)*
      Verify: `python manage.py check` from `backend/` exits with no errors (confirms URL config is valid and Django can import all views).

- [ ] 7. Update `frontend/src/pages/ToolsPage.jsx` — replace EcoGap card links with deep-link buttons.
      The `ECOGAP_TOOLS` array already has a `key` for each card (`'qnv2030'`, `'eia'`, `'corporate-governance'`, `'qse-esg'`, `'esms'`). These keys must map to the correct API slug:

      | `tool.key`             | API `?tool=` slug       |
      |------------------------|-------------------------|
      | `'qnv2030'`            | `'qnv2030'`             |
      | `'eia'`                | `'eia'`                 |
      | `'corporate-governance'` | `'corporate_governance'` |
      | `'qse-esg'`            | `'qse'`                 |
      | `'esms'`               | `'esms'`                |

      Changes to make:
      1. Add `useState` to the React import.
      2. Import `api` from `'../utils/api'`.
      3. Add a `loadingKey` state (string | null) at the top of `ToolsPage`.
      4. Add an `handleEcoGapLaunch(toolSlug)` async function inside `ToolsPage`:
         ```js
         async function handleEcoGapLaunch(toolSlug) {
           setLoadingKey(toolSlug)
           try {
             const res = await api.get(`/tools/launch-url/?tool=${toolSlug}`)
             window.location.href = res.data.url
           } catch {
             window.location.href = 'https://eco-gap-analyzer.onrender.com/'
           } finally {
             setLoadingKey(null)
           }
         }
         ```
         The fallback on error sends users to the EcoGap homepage rather than leaving them on a broken page.
      5. Add a `ECOGAP_SLUG_MAP` constant above the component:
         ```js
         const ECOGAP_SLUG_MAP = {
           'qnv2030': 'qnv2030',
           'eia': 'eia',
           'corporate-governance': 'corporate_governance',
           'qse-esg': 'qse',
           'esms': 'esms',
         }
         ```
      6. Create a new `EcoGapToolCard` component (or modify `ToolCard` via a prop — prefer a new component to avoid breaking the Ecoreporting cards). `EcoGapToolCard` is identical to `ToolCard` except:
         - It renders a `<div>` (not `<Link>`), with the same visual styles.
         - The bottom-right "Start free →" element becomes a `<button>` with `onClick={() => onLaunch(tool.key)}`.
         - When `isLoading` (prop) is true, show "Loading…" instead of "Start free →" and disable the button.
      7. In the EcoGap section of the JSX, replace `{ECOGAP_TOOLS.map(tool => <ToolCard key={tool.key} tool={tool} />)}` with:
         ```jsx
         {ECOGAP_TOOLS.map(tool => (
           <EcoGapToolCard
             key={tool.key}
             tool={tool}
             isLoading={loadingKey === ECOGAP_SLUG_MAP[tool.key]}
             onLaunch={(key) => handleEcoGapLaunch(ECOGAP_SLUG_MAP[key])}
           />
         ))}
         ```
      8. Update `SectionHeader` for the EcoGap section: change `platformUrl="#"` to `platformUrl="https://eco-gap-analyzer.onrender.com/"`.
      Files: `frontend/src/pages/ToolsPage.jsx` *(modify)*
      Verify: `cd frontend && npm run build` exits with code 0 and no TypeScript/lint errors. Then manually open `http://localhost:5173/tools` and confirm EcoGap cards show "Start free →", clicking one shows "Loading…" briefly then redirects.

- [ ] 8. Update `frontend/src/components/ui/ESGPulseLayout.jsx` — update the placeholder CTA to use the signed deep-link.
      The layout currently shows a "Waiting for {platform} integration" placeholder with a static `ctaUrl` prop (passed as `"https://eco-gap-analyzer.onrender.com/"` by all 5 EcoGap tool pages). The goal is to make the "deep link" button in the placeholder section call the API and redirect.

      The `ESGPulseLayout` component needs a new optional prop: `toolSlug` (string, default `null`). When `toolSlug` is provided (it will be for EcoGap tools) and the component is in "placeholder" mode (the current `{false && ...}` block means the question flow is disabled), the "visit" link should be replaced by a button that calls the launch-url API.

      Changes:
      1. Add `useState` to the React import at the top.
      2. Add `toolSlug = null` to the destructured props.
      3. Import `api` from `'../../utils/api'`.
      4. Inside the component, add state: `const [launching, setLaunching] = useState(false)`.
      5. Add an `handleLaunch` async function:
         ```js
         async function handleLaunch() {
           setLaunching(true)
           try {
             const res = await api.get(`/tools/launch-url/?tool=${toolSlug}`)
             window.location.href = res.data.url
           } catch {
             window.location.href = ctaUrl
           } finally {
             setLaunching(false)
           }
         }
         ```
      6. In the placeholder `<div>` body, replace the static `<p>` description block with a launch button. Add below the existing `<p style={{ color: MUTED, ... }}>{description}</p>`:
         ```jsx
         {toolSlug && (
           <button
             onClick={handleLaunch}
             disabled={launching}
             style={{
               marginTop: 24,
               padding: '14px 32px',
               borderRadius: 12,
               background: `linear-gradient(135deg, ${accentColor}, ${accentColor}CC)`,
               border: 'none',
               color: '#000',
               fontSize: 15,
               fontWeight: 800,
               cursor: launching ? 'not-allowed' : 'pointer',
               opacity: launching ? 0.7 : 1,
             }}
           >
             {launching ? 'Opening EcoGap…' : `Start free on ${platform} →`}
           </button>
         )}
         ```
      7. Update each of the 5 EcoGap tool pages to pass the new `toolSlug` prop:
         - `QNV2030Tool.jsx`: add `toolSlug="qnv2030"` to `<ESGPulseLayout>`
         - `EIATool.jsx`: add `toolSlug="eia"`
         - `CorporateGovernance.jsx`: add `toolSlug="corporate_governance"`
         - `QSEAlignment.jsx`: add `toolSlug="qse"`
         - `ESMSTool.jsx`: add `toolSlug="esms"`
      Files:
        - `frontend/src/components/ui/ESGPulseLayout.jsx` *(modify)*
        - `frontend/src/pages/tools/QNV2030Tool.jsx` *(modify)*
        - `frontend/src/pages/tools/EIATool.jsx` *(modify)*
        - `frontend/src/pages/tools/CorporateGovernance.jsx` *(modify)*
        - `frontend/src/pages/tools/QSEAlignment.jsx` *(modify)*
        - `frontend/src/pages/tools/ESMSTool.jsx` *(modify)*
      Verify: `cd frontend && npm run build` exits 0. Navigating to `/tools/qnv2030` shows the "Start free on EcoGap Analyzer →" button (not a plain link). Clicking it calls the API and redirects.

---

## Files to create

| File | Action |
|------|--------|
| `backend/tools/ecogap.py` | Create |

## Files to modify

| File | Change |
|------|--------|
| `backend/tools/tests.py` | Replace stub with 5 test cases for `generate_ecogap_launch_url` |
| `backend/core/settings.py` | Add `PARTNER_LAUNCH_SECRET = os.environ.get('PARTNER_LAUNCH_SECRET', '')` after `CSRF_COOKIE_SECURE` line |
| `backend/.env` | Append `PARTNER_LAUNCH_SECRET=` |
| `backend/tools/views.py` | Append `TOOL_SLUG_MAP`, `EcoGapLaunchUrlView` |
| `backend/tools/urls.py` | Add import + `path('launch-url/', EcoGapLaunchUrlView.as_view())` |
| `frontend/src/pages/ToolsPage.jsx` | Add `EcoGapToolCard`, `handleEcoGapLaunch`, `loadingKey` state, `ECOGAP_SLUG_MAP`; update EcoGap grid and SectionHeader `platformUrl` |
| `frontend/src/components/ui/ESGPulseLayout.jsx` | Add `toolSlug` prop, `handleLaunch`, launch button in placeholder section |
| `frontend/src/pages/tools/QNV2030Tool.jsx` | Add `toolSlug="qnv2030"` |
| `frontend/src/pages/tools/EIATool.jsx` | Add `toolSlug="eia"` |
| `frontend/src/pages/tools/CorporateGovernance.jsx` | Add `toolSlug="corporate_governance"` |
| `frontend/src/pages/tools/QSEAlignment.jsx` | Add `toolSlug="qse"` |
| `frontend/src/pages/tools/ESMSTool.jsx` | Add `toolSlug="esms"` |

## Dependency order

Steps 1 → 2 (tests need ecogap.py) → 3 → 4 → 5 (needs ecogap.py imported) → 6 (needs the view class) → 7 (frontend, independent of 3–4 but calls the endpoint registered in 6) → 8 (depends on 6 for the API endpoint; depends on 7's `api.js` pattern already confirmed).

Steps 3 and 4 are independent of each other and can be done in either order.
Step 7 and Step 8 are independent of each other (both call the same `/api/tools/launch-url/` endpoint).
