# EcoGap Integration — Verification Record

## Django System Check

Command: `python manage.py check` (from `backend/`)

```
System check identified no issues (0 silenced).
```

Exit code: 0

---

## Test Suite

Command: `python manage.py test tools -v 2` (from `backend/`)

```
Ran 6 tests in 1.020s
OK
```

All 6 tests passed:

| Test | Result |
|------|--------|
| `test_url_structure` — URL starts with EcoGap launch base and has `&source=ecoveritas` | ✅ ok |
| `test_token_three_parts` — token is a 3-part dot-separated string | ✅ ok |
| `test_token_payload_structure` — decoded header has `alg==HS256`, payload has correct fields + `exp` within 600±5s | ✅ ok |
| `test_signature_verification` — re-computed HMAC-SHA256 matches token third segment | ✅ ok |
| `test_token_freshness` — two consecutive calls produce different tokens | ✅ ok |
| `test_empty_secret_raises` — empty `PARTNER_LAUNCH_SECRET` raises `ValueError` | ✅ ok |

---

## Frontend Build

Command: `npm run build` (from `frontend/`)

```
✓ 2023 modules transformed.
✓ built in 8.34s
```

Exit code: 0 — no errors, no warnings.

---

## Files Changed

### Backend (created/modified)
- `backend/tools/ecogap.py` — **created**: `generate_ecogap_launch_url()` helper
- `backend/tools/tests.py` — **modified**: 6 test cases for ecogap helper
- `backend/core/settings.py` — **modified**: added `PARTNER_LAUNCH_SECRET = os.environ.get('PARTNER_LAUNCH_SECRET', '')`
- `backend/.env` — **modified**: appended `PARTNER_LAUNCH_SECRET=` placeholder
- `backend/tools/views.py` — **modified**: added `TOOL_SLUG_MAP` + `EcoGapLaunchUrlView`
- `backend/tools/urls.py` — **modified**: added `path('launch-url/', EcoGapLaunchUrlView.as_view())`

### Frontend (modified)
- `frontend/src/pages/ToolsPage.jsx` — added `EcoGapToolCard`, `ECOGAP_SLUG_MAP`, `loadingKey` state, `handleEcoGapLaunch`, updated EcoGap section
- `frontend/src/components/ui/ESGPulseLayout.jsx` — added `toolSlug` prop, `handleLaunch`, launch button in placeholder section
- `frontend/src/pages/tools/QNV2030Tool.jsx` — added `toolSlug="qnv2030"`
- `frontend/src/pages/tools/EIATool.jsx` — added `toolSlug="eia"`
- `frontend/src/pages/tools/CorporateGovernance.jsx` — added `toolSlug="corporate_governance"`
- `frontend/src/pages/tools/QSEAlignment.jsx` — added `toolSlug="qse"`
- `frontend/src/pages/tools/ESMSTool.jsx` — added `toolSlug="esms"`
