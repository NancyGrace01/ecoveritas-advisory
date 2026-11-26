# Admin Login 404 — Investigation & Minimal-Fix Plan

Repo root: `c:\Users\HomePC\Desktop\projects\ecoveritas-advisory`
Backend: `backend/` (Django + DRF, run with `python manage.py runserver` from `backend/`)
Frontend: `frontend/` (React + Vite; scripts: `npm run dev`, `npm run build`, `npm run lint`, `npm run preview`)

## Root cause (definitive)

**"Network error. Please try again." is NOT a Django admin message.** It is defined only in the React frontend's admin login page, `frontend/src/pages/admin/AdminLogin.jsx`, inside the `catch` block of its `fetch`. The user is on the frontend's React route `/admin/login` (`frontend/src/App.jsx`: `<Route path="/admin/login" element={<AdminLogin />} />`), **not** Django's built-in `/admin/login/`. A repo-wide grep for `Network error` found it only in that React file and its built bundle — nowhere in the backend.

That page POSTs credentials like this:

```js
const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000'
fetch(`${apiUrl}/api/auth/login/`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: ... })
```

- **Dev:** `VITE_API_URL` is unset (`frontend/.env.development` sets nothing), so the request goes to `http://localhost:8000/api/auth/login/`. That route **exists** (`core/urls.py` → `api/auth/` → `accounts/urls.py` `login/` → `LoginView`). So the bug is invisible in `npm run dev`.
- **Production:** `frontend/.env.production` sets `VITE_API_URL=https://ecoveritas-advisory.onrender.com/api` — **already including `/api`**. The page then appends `/api/auth/login/`, producing `https://ecoveritas-advisory.onrender.com/api/api/auth/login/` — a **doubled `/api`** segment. Django has no route under `/api/api/...`, so it returns **404** (the console's "Failed to load resource: the server responded with a status of 404"). That 404 is a cross-origin error response that the browser blocks (preflight/CORS), so `fetch()` rejects, the `catch` runs, and the UI shows **"Network error. Please try again."**

The rest of the app uses a **different, correct** pattern in `frontend/src/utils/api.js`:

```js
baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api'   // fallback INCLUDES /api
// requests use RELATIVE paths, no leading /api:  api.post('/auth/login/', ...)
```

This yields `…/api/auth/login/` in **both** dev and prod. The regular user login (`AuthContext.login` → `api.post('/auth/login/', ...)`) works; the standalone-`fetch` admin pages do not.

**The identical doubled-`/api` bug exists in 4 other standalone-`fetch` files** (same one-line pattern). The two admin-panel ones will 404 the instant the user logs in, because `AdminLogin` navigates to `/admin/resources` → `ResourcesAdmin`:

| File | Current code | Production result |
|------|--------------|-------------------|
| `frontend/src/pages/admin/ResourcesAdmin.jsx` | `(VITE_API_URL \|\| 'http://localhost:8000') + '/api/content/admin/resources'` | `…/api/api/content/admin/resources` → 404 |
| `frontend/src/pages/admin/GuidesAdmin.jsx` | `... + '/api/content/admin/guides'` | `…/api/api/content/admin/guides` → 404 |
| `frontend/src/pages/ResourcesPage.jsx` | `fetch(\`${apiUrl}/api/content/resources/\`)` | `…/api/api/content/resources/` → 404 |
| `frontend/src/pages/GuidesPage.jsx` | `fetch(\`${apiUrl}/api/content/guides/\`)` | `…/api/api/content/guides/` → 404 |

**The backend is correctly configured and needs NO change.** Verified: admin mounted at `/admin/`; `api/auth/` → `accounts.urls` (`login/` → `LoginView`); `api/content/` → `content.urls` (`admin/resources/`, `admin/guides/`, `resources/`, `guides/`, and the `reorder/` routes all present); CORS allows `http://localhost:5173` and the Vercel origin; `AUTH_USER_MODEL='accounts.User'` (custom email-login user; `LoginView.authenticate` by email). The 404 is purely a malformed frontend URL.

## Decision (direction of the fix)

Make the 5 standalone-`fetch` pages match `api.js`'s canonical pattern: **dev fallback includes `/api`; per-request paths are relative with no leading `/api`.**

Do **not** change `.env.production` to drop `/api` — that would invert the working pattern and break `api.js` plus every page that uses it (AuthContext, tools, uploads). The standalone-`fetch` pages are the outliers; align them to the majority pattern. This preserves dev behavior and fixes production.

## How to reproduce locally (before/after the fix)

In `frontend/`, create `frontend/.env.local` containing exactly:
```
VITE_API_URL=http://localhost:8000/api
```
(Vite loads `.env.local` in all modes and it overrides `.env.development`; this mimics production's "/api included" value locally.) Start the backend (`python manage.py runserver` from `backend/`), run `npm run dev` in `frontend/`, open `http://localhost:5173/admin/login`, submit any credentials. **Before the fix:** console shows 404 on `…/api/api/auth/login/` and the page shows "Network error. Please try again." **After the fix:** the request goes to `…/api/auth/login/` and returns 401 (invalid creds) or logs in. Delete `frontend/.env.local` when done.

---

# Implementation Plan

- [ ] 1. Fix the doubled-`/api` URL in `AdminLogin.jsx` (the reported symptom).
      Change the dev fallback to include `/api` and drop the leading `/api` from the login fetch path, matching `frontend/src/utils/api.js`.
      Exact edits in `frontend/src/pages/admin/AdminLogin.jsx`:
      - `const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000'` → `const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'`
      - `const res = await fetch(\`${apiUrl}/api/auth/login/`, {` → `const res = await fetch(\`${apiUrl}/auth/login/`, {`
      (The rest of the handler — `data.user.is_staff` check, `localStorage.setItem('ecoveritas_admin_token', data.access)`, `navigate('/admin/resources')` — is unchanged and correct.)
      Files: `frontend/src/pages/admin/AdminLogin.jsx`
      Verify: with the reproduction env above, submit `/admin/login` — no 404 in console, no "Network error" banner. Also, with the backend running, confirm the corrected path reaches the route and the bug path does not:
      ```powershell
      try { Invoke-WebRequest -Method Post -Uri 'http://localhost:8000/api/api/auth/login/' -ContentType 'application/json' -Body '{"email":"a@b.c","password":"x"}' -UseBasicParsing | Select-Object -ExpandProperty StatusCode } catch { $_.Exception.Response.StatusCode.value__ }
      # expect 404 (the bug path)
      try { Invoke-WebRequest -Method Post -Uri 'http://localhost:8000/api/auth/login/' -ContentType 'application/json' -Body '{"email":"a@b.c","password":"x"}' -UseBasicParsing | Select-Object -ExpandProperty StatusCode } catch { $_.Exception.Response.StatusCode.value__ }
      # expect 401 (the corrected path reaches LoginView; 401 = invalid creds, NOT 404)
      ```

- [ ] 2. Apply the identical one-line fix to the two admin-panel pages so the panel works after login.
      For each file, change the dev fallback to include `/api` and remove the leading `/api` from the appended string:
      - `frontend/src/pages/admin/ResourcesAdmin.jsx`: `const API = (import.meta.env.VITE_API_URL || 'http://localhost:8000') + '/api/content/admin/resources'` → `const API = (import.meta.env.VITE_API_URL || 'http://localhost:8000/api') + '/content/admin/resources'`
      - `frontend/src/pages/admin/GuidesAdmin.jsx`: `const API = (import.meta.env.VITE_API_URL || 'http://localhost:8000') + '/api/content/admin/guides'` → `const API = (import.meta.env.VITE_API_URL || 'http://localhost:8000/api') + '/content/admin/guides'`
      The existing usages stay valid: `API` still ends at `.../admin/resources` (no trailing slash), so `${API}/`, `${API}/${editingId}/`, and `API.replace('/resources','/resources/reorder')` resolve exactly as before (matching `content/urls.py` routes `admin/resources/`, `admin/resources/<int:pk>/`, `admin/resources/reorder/`).
      Files: `frontend/src/pages/admin/ResourcesAdmin.jsx`, `frontend/src/pages/admin/GuidesAdmin.jsx`
      Verify: after logging in via `/admin/login`, `/admin/resources` and `/admin/guides` load their lists with no 404/console error. Backend route check (with admin JWT in `Authorization: Bearer <token>`):
      ```powershell
      try { Invoke-WebRequest -Uri 'http://localhost:8000/api/content/admin/resources/' -Headers @{Authorization='Bearer <admin jwt>'} -UseBasicParsing | Select-Object -ExpandProperty StatusCode } catch { $_.Exception.Response.StatusCode.value__ }
      # expect 200 (not 404)
      ```

- [ ] 3. Apply the identical fix to the two public content pages (same latent production 404).
      - `frontend/src/pages/ResourcesPage.jsx`: change `const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000'` → `... || 'http://localhost:8000/api'`, and `fetch(\`${apiUrl}/api/content/resources/\`)` → `fetch(\`${apiUrl}/content/resources/\`)`.
      - `frontend/src/pages/GuidesPage.jsx`: same change, with `fetch(\`${apiUrl}/content/guides/\`)`.
      Files: `frontend/src/pages/ResourcesPage.jsx`, `frontend/src/pages/GuidesPage.jsx`
      Verify: with the reproduction env, `/resources` and `/guides` render lists without a 404/console error. Backend route check:
      ```powershell
      try { Invoke-WebRequest -Uri 'http://localhost:8000/api/content/resources/' -UseBasicParsing | Select-Object -ExpandProperty StatusCode } catch { $_.Exception.Response.StatusCode.value__ }
      # expect 200 (not 404)
      ```

- [ ] 4. Clean up the reproduction env and run the full build.
      Delete `frontend/.env.local` (created only for local reproduction). Run the project's real build/lint from `frontend/`.
      Files: remove `frontend/.env.local`
      Verify:
      ```powershell
      Test-Path frontend/.env.local          # expect False
      cd frontend; npm run build             # expect exit code 0 (bundle builds; edits are syntactically valid)
      cd frontend; npm run lint              # expect no new errors introduced by the edits
      ```
      Then a final manual end-to-end check in pure dev (no `.env.local`): start backend (`python manage.py runserver` from `backend/`) and `npm run dev` from `frontend/`; open `http://localhost:5173/admin/login`, enter the superuser email + password, click Sign in → expect redirect to `/admin/resources` with the resources list loaded, no "Network error" banner, no 404 in the console.
