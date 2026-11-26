# Corrected doubled `/api` prefix in admin and content fetch URLs

The admin login screen showed "Network error. Please try again." with a 404 in the browser console. The cause is not a missing backend route but a malformed frontend URL: five standalone-`fetch` pages built their API base *without* `/api` in the dev fallback and then prepended `/api` to every request path. In production `VITE_API_URL` already ends in `/api` (`frontend/.env.production`), so each request became `…/api/api/...`, for which Django has no route and returns 404. The `fetch()` rejects on that cross-origin 404 and the `catch` block renders the network-error banner. The fix aligns these five pages to the canonical pattern already used by `frontend/src/utils/api.js` — dev fallback includes `/api`, per-request paths are relative — changing only the URL string construction in each file. Verification recorded in the commit confirms the bug path 404s and the corrected path reaches the route (401 with invalid creds, 200 with valid), with the Django admin login page returning 200.

**Watch for:** The fix reaches beyond the single reported admin-login symptom to four sibling pages sharing the identical doubled-`/api` pattern (confirmed — the diff edits five files, all with the same two-line change), a deliberate scope call from the plan; the two admin-panel pages sit directly in the post-login flow (`/admin/login` → navigate to `/admin/resources`), the two public content pages are the same latent bug. Also, two content endpoints returned 500 in verification, not 404 (confirmed — recorded in the commit message as a separate pre-existing local-DB issue, unmigrated content tables), out of scope for a URL fix.

**Verdict**: APPROVED

## High-level view

The change fixes one root cause — a doubled `/api` segment — across five pages that all used the same broken fallback-plus-path pattern. Rather than editing `.env.production` to drop `/api` (which would invert the working majority pattern and break `api.js` and every page that depends on it), the fix makes the five outliers match the canonical `api.js` shape: the dev fallback gains `/api` and each request path drops its leading `/api`. Dev and production now resolve to the same correct URLs.

Scope is wider than the literal report. The plan identified that the identical anti-pattern lives in four other standalone-`fetch` files and that the two admin-panel pages are reached immediately after a successful admin login, so leaving them broken would ship a known-broken flow. All five edits are the same mechanical two-line change; no unrelated files, features, or refactors are bundled in.

Recorded verification proves the fix's goal: the previously-404 login resource now resolves, and no corrected path returns 404. The content endpoints returned 500, but 500 means the route was reached — the failure is a pre-existing missing-tables condition in the local database, not the URL bug, and the coder documented it as such.

The diff touches a credential-bearing request (the admin login POST) but changes only the target URL string; the auth logic — email/password body, `is_staff` gate, JWT persisted to `localStorage` — is unchanged.

<details>
<summary>Issues (0)</summary>

No actionable findings. The fix is minimal and correct, and the recorded verification proves the previously-404 login resource now resolves with no remaining 404 on any corrected path. The two content-endpoint 500s are a pre-existing local-database issue (unmigrated content tables) and are out of scope for this URL fix, so they are noted as context rather than action items.

</details>

<details>
<summary>Details</summary>

### Doubled `/api` from a mismatched fallback-and-path pattern

`frontend/src/utils/api.js` is the working baseline: `baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api'` (fallback *includes* `/api`), with calls using relative paths (`api.post('/auth/login/', ...)`). The five standalone-`fetch` pages inverted half of that pattern: their dev fallback omitted `/api` *and* every request path began with `/api`:

```
dev :  http://localhost:8000        + /api/auth/login/   -> .../api/auth/login/      (worked, by accident)
prod:  https://...render.com/api    + /api/auth/login/   -> .../api/api/auth/login/  (404 — no route)
```

Dev masked the bug because the fallback's missing `/api` and the path's leading `/api` cancelled out; production exposed it because `VITE_API_URL` already supplies `/api`, so the leading `/api` doubled it. The fix moves each page to the canonical shape (fallback includes `/api`; path is relative), so both environments converge on `…/api/<route>`:

```
after, prod: https://...render.com/api + /auth/login/         -> .../api/auth/login/   (route reached)
after, dev : http://localhost:8000/api + /auth/login/         -> .../api/auth/login/   (route reached)
```

Aligning the outliers to the majority pattern was the right call over editing `.env.production` to drop `/api`. Dropping `/api` from the production env var would invert the contract that `api.js` and every `api.*` caller already depend on, breaking the working paths to fix the broken ones. The standalone-`fetch` pages are the minority; moving them to the established shape preserves dev behavior and fixes production without touching the env layer.

### Fix scope: one symptom, five files

The reported symptom is `AdminLogin.jsx` only, but the commit also edits `ResourcesAdmin.jsx`, `GuidesAdmin.jsx`, `ResourcesPage.jsx`, and `GuidesPage.jsx`. This is the same root cause — the identical fallback-without-`/api`-plus-leading-`/api` anti-pattern — not unrelated churn: each file gets the same two-line mechanical change, nothing else in those files moved, and no file outside these five was touched. The two admin-panel pages are directly in the post-login path (`AdminLogin` calls `navigate('/admin/resources')` on success), so a one-file fix would land the user on a panel that 404s immediately. The two public content pages carry the same latent production 404. Fixing all five manifestations of one bug is defensible; the alternatives (fix only the login, or split into separate commits) trade completeness for a narrower diff.

### Recorded verification and the 401/500 distinction

The commit message records `python manage.py check` (no issues) and `Invoke-WebRequest` against the dev server:

- `POST /api/api/auth/login/` (the bug path) → **404** — confirms the doubled-prefix route does not exist.
- `POST /api/auth/login/` (the corrected path, invalid creds) → **401** — the route is reached and `LoginView` rejected the dummy credentials. 401 here is the success signal: a 404 would mean the route is missing; 401 means it resolved and ran auth. The commit notes 200 with valid creds.
- `GET /admin/login/` → **200** — the Django admin login page loads cleanly.
- `GET /api/content/resources/` → **500**, `GET /api/content/guides/` → **500** — the routes are reached (not 404); the 500 is a separate pre-existing local condition (content app tables missing; `python manage.py migrate`), documented in the commit and out of scope for a URL fix.

One nuance worth stating (confirmed — the React route is defined in `App.jsx`, distinct from Django's `/admin/login/`): the verification checked Django's `/admin/login/` page (200), whereas the page the user actually hit is the React route `/admin/login` served by Vite. That React page is a static client route; its failure was the `fetch` it issued, which the corrected path now resolves. So the meaningful proof for the reported symptom is the login-fetch path going from 404 to 401/200, which the evidence supplies.

</details>

<details>
<summary>File map</summary>

- `frontend/src/pages/admin/AdminLogin.jsx` — dev fallback gains `/api`; login fetch path `/api/auth/login/` → `/auth/login/` (the reported symptom).
- `frontend/src/pages/admin/ResourcesAdmin.jsx` — dev fallback gains `/api`; `API` base `/api/content/admin/resources` → `/content/admin/resources`.
- `frontend/src/pages/admin/GuidesAdmin.jsx` — same change for the guides admin `API` base.
- `frontend/src/pages/ResourcesPage.jsx` — dev fallback gains `/api`; fetch path `/api/content/resources/` → `/content/resources/`.
- `frontend/src/pages/GuidesPage.jsx` — same change for the public guides fetch.

Full diff: `git -C 'c:\Users\HomePC\Desktop\projects\ecoveritas-advisory\backend' show HEAD`

</details>
