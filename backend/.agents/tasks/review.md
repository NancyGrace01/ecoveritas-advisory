# EcoGap Analyzer deep-link integration

EcoVeritas tools pages now redirect users to EcoGap Analyzer via a signed JWT-style token instead of a plain external link. A new backend helper (`tools/ecogap.py`) constructs the three-part token, a new API view (`GET /api/tools/launch-url/?tool=<slug>`) serves it, and the frontend ToolsPage and ESGPulseLayout components call that endpoint on click and redirect to the resulting URL. All cryptographic work is done server-side; the frontend never sees the secret.

Watch for: `hmac.new` is Python's correct HMAC constructor and the tests pass, but the function name is easily confused with a nonexistent `hmac.HMAC()` call — review the Python stdlib reference if anything in the CI chain changes. The `.env` placeholder ships with an empty secret; production deployments must populate `PARTNER_LAUNCH_SECRET` before the endpoint becomes usable.

**Verdict**: APPROVED

---

## High-level view

The token generation in `ecogap.py` follows the spec exactly: base64url-encoded header and payload with no padding, HMAC-SHA256 signature over `"<header_b64>.<payload_b64>"`, 10-minute expiry computed fresh on every call. The helper raises `ValueError` on empty secret, which the view catches and converts to a 500 JSON response — a safe fail-closed posture.

The API view is registered under `AllowAny` permission and correctly threads authenticated user email and `organisation` through to the token payload, falling back to empty strings for guests. The frontend `EcoGapToolCard` on ToolsPage and the launch button in `ESGPulseLayout` both call the endpoint on click with no static href fallback that could bypass the token.

The one deployment gate is the empty `PARTNER_LAUNCH_SECRET=` in `.env`. Until that variable is populated in the production environment, every launch attempt returns a 500 error. The frontend catches this and falls back to the EcoGap homepage — a reasonable graceful degradation for end users, but the root cause will be silent in logs unless the `ValueError` is also logged.

<details>
<summary>Issues (2)</summary>

1. **Empty secret fails silently in production** — The `ValueError` raised by `generate_ecogap_launch_url` is caught in the view and returns `{"error": "Integration not configured."}` with status 500, but nothing logs the failure. Add a `logger.error(...)` call in the `except ValueError` block so that a missing secret is visible in server logs rather than only in frontend network errors.

2. **No test for authenticated user context** — The test suite covers token structure, signature, freshness, and empty-secret guard, but no test calls `EcoGapLaunchUrlView` with a logged-in user to verify that email and organisation are correctly threaded into the payload. A view-level test using DRF's `APIClient` with a mock user would confirm the end-to-end wiring.

</details>

<details>
<summary>Details</summary>

### Token construction

`hmac.new` is Python's stdlib HMAC constructor — the function name is unusual enough to warrant a note. It is correct here: `hmac.new(key, msg, digestmod)`. The test suite's independent HMAC re-computation (confirmed) validates the signing input encoding.

The `ValueError` guard uses `getattr(settings, 'PARTNER_LAUNCH_SECRET', '') or ''`, which catches both a missing attribute and `None`. Since `settings.py` sets `PARTNER_LAUNCH_SECRET` unconditionally at module level, the `getattr` fallback is redundant but harmless.

### Error handling gap: silent 500 in production

When `PARTNER_LAUNCH_SECRET` is not configured, `generate_ecogap_launch_url` raises `ValueError`. The view catches this and returns `{"error": "Integration not configured."}` with HTTP 500. The frontend catches the error and redirects to `https://eco-gap-analyzer.onrender.com/` as a fallback. From a user-experience standpoint this is acceptable. From an operational standpoint, the failure is invisible: no log entry is written, so a misconfigured deployment would produce silent launch failures with no server-side signal.

### Frontend slug translation

`ECOGAP_SLUG_MAP` in ToolsPage bridges the hyphenated UI keys (`"corporate-governance"`) to the underscore-separated API slugs (`"corporate_governance"`). Both `isLoading` and `onLaunch` resolve through this map, so slug translation is consistent. The `corporate_governance` slug passed by `CorporateGovernance.jsx` matches the key in `TOOL_SLUG_MAP` in views.py — the chain is unbroken.

### Test coverage

The six tests in `tools/tests.py` cover: URL structure, three-part token format, header/payload field presence and expiry window, signature re-computation, freshness across consecutive calls, and empty-secret guard. The tests use `@override_settings(PARTNER_LAUNCH_SECRET=SECRET)` cleanly, so they run without a populated `.env`.

Not tested: the view layer. No test verifies that `EcoGapLaunchUrlView` returns `{"url": "..."}` for a guest, populates `email` and `organisation` for an authenticated user, or returns 500 when the secret is missing. Not tested: slug-to-tool mapping (that `"corporate-governance"` resolves to `"corporate_governance"` in `ECOGAP_SLUG_MAP` and then to `"upload"` in `TOOL_SLUG_MAP`).

</details>

---

<details>
<summary>File map</summary>

| File | What changed |
|------|-------------|
| `backend/tools/ecogap.py` | New: `_b64url` helper and `generate_ecogap_launch_url` function |
| `backend/tools/views.py` | Added `TOOL_SLUG_MAP` and `EcoGapLaunchUrlView` |
| `backend/tools/urls.py` | Registered `launch-url/` route |
| `backend/tools/tests.py` | Added 6 test cases for the ecogap helper |
| `backend/core/settings.py` | Added `PARTNER_LAUNCH_SECRET = os.environ.get(...)` |
| `backend/.env` | Added `PARTNER_LAUNCH_SECRET=` placeholder |
| `frontend/src/pages/ToolsPage.jsx` | Added `EcoGapToolCard`, `ECOGAP_SLUG_MAP`, `loadingKey` state, `handleEcoGapLaunch` |
| `frontend/src/components/ui/ESGPulseLayout.jsx` | Added `toolSlug` prop, `handleLaunch`, launch button in placeholder section |
| `frontend/src/pages/tools/QNV2030Tool.jsx` | Added `toolSlug="qnv2030"` prop |
| `frontend/src/pages/tools/EIATool.jsx` | Added `toolSlug="eia"` prop |
| `frontend/src/pages/tools/CorporateGovernance.jsx` | Added `toolSlug="corporate_governance"` prop |
| `frontend/src/pages/tools/QSEAlignment.jsx` | Added `toolSlug="qse"` prop |
| `frontend/src/pages/tools/ESMSTool.jsx` | Added `toolSlug="esms"` prop |

</details>
