# Render Build Failure Diagnosis — `SSL connection has been closed unexpectedly`

Read-only investigation. No files were modified.

## Summary answer

The Render **build** fails because `render.yaml` sets `buildCommand: "./build.sh"`, and `build.sh` runs `python manage.py migrate` **during the image build**. That migrate opens a connection to the Render-managed Postgres (`eco-gap-db` → `dpg-db4d3m5g1s2s739225ig-a.oregon-postgres.render.com:5432`), and that connection is being torn down mid-handshake: `SSL connection has been closed unexpectedly`.

SSL is **correctly configured** — `settings.py` passes `ssl_require=True` to `dj_database_url.config()`, which sets `sslmode=require`. So this is **not** a missing-`sslmode` bug.

The triggering commit `b6ce14b` was **frontend-only** (5 React `.jsx` files, zero backend changes), confirmed by `git show --stat`. A backend code change did not cause this; the build is simply connecting to a suspended/flaky Render free-tier Postgres (or hitting a transient SSL drop) while running `migrate` at build time.

**Confidence: HIGH** that the *immediate* failure is infrastructure / DB-state (suspended/expired/out-of-resources Render free Postgres, or a transient network/SSL drop), **not** a code or config bug.

Two actions are needed:

1. **Primary (fixes THIS failure — infra only):** Check the `eco-gap-db` Render Postgres instance in the Render dashboard. It is most likely **Suspended** / **expired** (Render free PostgreSQL databases expire 90 days after creation and also suspend after inactivity), out of disk/memory, or mid-restart. Wake/restart it, confirm it is healthy and accepting connections, then **retrigger the Render deploy**. A Render build cannot be run from this Windows environment, so final verification requires the user to retrigger the Render deploy after the DB is healthy.
2. **Durable (recommended code/config change — robustness, not a fix for a down DB):** Move `python manage.py migrate` out of `build.sh` and into a Render `preDeployCommand` in `render.yaml`. This makes the *build* independent of DB availability (builds will no longer fail on a DB blip) and is Render's documented recommended pattern for migrations. Note: this does **not** fix a genuinely-down DB — `preDeploy` also connects to the DB, so it would still fail until the DB is healthy. Its value is preventing transient DB blips from failing builds and giving cleaner failure semantics.

---

## Evidence (file/symbol citations)

### `render.yaml` (repo root) — Render Blueprint deploy config
```yaml
  - type: web
    name: ecoveritas-backend
    runtime: python
    rootDir: backend
    buildCommand: "./build.sh"
    startCommand: "gunicorn core.wsgi:application --bind 0.0.0.0:$PORT --workers 2 --timeout 120"
    envVars:
      ...
      - key: DATABASE_URL
        fromDatabase:
          name: eco-gap-db
          property: connectionString
```
- The backend service's **build command is `./build.sh`** (the failing command runs here, during the build phase).
- There is **no `preDeployCommand`** field — so there is no pre-deploy/release step where migrations could run instead.
- `DATABASE_URL` is injected from the database resource `eco-gap-db` (`property: connectionString`). Render generates this as `postgres://user:pass@dpg-...:5432/dbname`; it does **not** carry a `?sslmode=` query param, but the app sets SSL in code (see settings.py below).
- `DEBUG: "False"`, `ALLOWED_HOSTS: "ecoveritas-advisory.onrender.com"`.

### `backend/build.sh` — the Render Build Command body
```bash
#!/usr/bin/env bash
set -o errexit  # exit on error

pip install -r requirements.txt

python manage.py collectstatic --no-input
python manage.py migrate
```
- **`python manage.py migrate` runs during the BUILD.** This is the command that connects to the DB and fails. `collectstatic` does not need the DB; `migrate` does.
- `set -o errexit` means the `migrate` failure aborts the whole build → Render reports `==> Build failed`.

### `backend/core/settings.py` — DATABASES / SSL config
Lines 158–166 (the production overrides block, active when `DATABASE_URL` is set — which it is on Render):
```python
DATABASE_URL = os.environ.get('DATABASE_URL')
if DATABASE_URL:
    DATABASES = {
        'default': dj_database_url.config(
            default=DATABASE_URL,
            conn_max_age=600,
            ssl_require=True,
        )
    }
```
- **`ssl_require=True`** is passed to `dj_database_url.config()`. With `dj-database-url` ≥ 1.0 (the unpinned dependency installs 2.x), this sets `OPTIONS = {'sslmode': 'require'}`. **SSL IS required.** This is the correct setting for Render Postgres, which mandates SSL. The error is therefore *not* a missing-`sslmode` misconfiguration.
- `conn_max_age=600` (10-min persistent connections) — normal; not related to a fresh migrate connection.
- Lines 54–65 define an *earlier* `DATABASES` dict using `decouple config('DB_NAME'/'DB_USER'/...)` with **no** `sslmode`. This is **overwritten** by the `if DATABASE_URL:` block whenever `DATABASE_URL` is set. On Render `DATABASE_URL` is set (from the `eco-gap-db` resource), so the `dj_database_url`/`ssl_require=True` version wins. The earlier dict only applies for local dev without `DATABASE_URL`.

### `backend/requirements.txt`
```
psycopg2-binary>=2.9
...
dj-database-url
```
- **`psycopg2-binary>=2.9`** — psycopg2 (v2), not psycopg (v3). This is fine for Render's Linux containers (the binary wheel bundles libpq). The SSL error string is emitted by libpq itself, indicating the *server* closed the TLS connection; it is not a psycopg version incompatibility. Not the cause.

### `backend/.env` (local only — secrets NOT printed)
- The file exists. A targeted grep for `sslmode` returned **no matches**, so the local `DATABASE_URL` (if present) carries no explicit `sslmode`. This is irrelevant to the Render build anyway: Render injects its own `DATABASE_URL` from the `eco-gap-db` resource and does not read the local `.env`. SSL is enforced in code via `ssl_require=True`.

### `backend/gunicorn.conf.py` (one-line summary)
Runtime gunicorn tunables (bind `0.0.0.0:8000`, 3 sync workers, `timeout=30`, file logs). **Not used by Render** — `render.yaml`'s `startCommand` passes its own `--workers 2 --timeout 120`.

### `backend/passenger_wsgi.py` (one-line summary)
Sets `DJANGO_SETTINGS_MODULE` and returns `get_wsgi_application()` — a Phusion Passenger / Namecheap-style WSGI entrypoint. **Not used by Render**, which starts `gunicorn core.wsgi:application`.

### Git history — confirms the trigger was frontend-only
- `git log`: `b6ce14b (HEAD -> main, origin/main) fix: correct doubled /api prefix in admin/content fetch URLs`.
- `git show --stat b6ce14b`: 5 files changed, all under `frontend/src/pages/` (`GuidesPage.jsx`, `ResourcesPage.jsx`, `admin/AdminLogin.jsx`, `admin/GuidesAdmin.jsx`, `admin/ResourcesAdmin.jsx`). **No backend file changed.**

---

## Conclusions

**Q1 — During the Render BUILD, what command connects to the DB and fails?**
`python manage.py migrate`, invoked by `build.sh`, which is the `buildCommand` in `render.yaml`. Migrate runs *during the image build*, which is fragile — it couples build success to DB availability. Migrations belong in a Render `preDeployCommand` (runs after build, before the new release takes traffic), not in the build.

**Q2 — Is SSL configured correctly for Render Postgres?**
Yes. `ssl_require=True` in `settings.py` → `sslmode=require`. Render Postgres requires SSL, and the app requires it. Not the cause. (The specific message "SSL connection has been closed unexpectedly" indicates the TLS session was opened then dropped by the server side — consistent with a suspended/restarting/unreachable DB — *not* "server does not support SSL" or a handshake-rejection error.)

**Q3 — Is the psycopg2/psycopg3 choice or version relevant?**
No. It is `psycopg2-binary>=2.9` (psycopg2 v2), appropriate for Render Linux. The error is a libpq-level server-side connection drop, not a driver/SSL-interop problem.

**Q4 — Transient infra vs. a real config bug?**
**HIGH confidence: primarily infrastructure / DB-state.** Reasons: (a) SSL is correctly configured; (b) the triggering commit changed no backend code; (c) the error string indicates a server-side TLS drop, typical of a suspended/expired/low-resource Render free-tier Postgres or a transient network blip. A real config bug would more likely produce a consistent handshake-rejection error on every attempt.

Secondary observation worth verifying in the Render dashboard: a **frontend-only** commit should not have rebuilt the backend. Render's docs state that with a `rootDir` set, autodeploy only fires when files under that directory change ([Render Monorepo Support](https://render.com/docs/monorepo-support)). Since the backend *did* rebuild on a frontend-only push, the rootDir-based autodeploy filter may not be active for this service — confirm the backend service's "Root Directory" / autodeploy trigger settings, or disable autodeploy for the backend so frontend-only pushes don't risk a backend rebuild.

---

## Recommendations

### Action 1 (PRIMARY — fixes this failure; infra only)
In the Render dashboard, inspect the **`eco-gap-db`** PostgreSQL instance:
- Is it **Suspended** (free tier suspends after inactivity) or **Expired** (free PostgreSQL databases expire 90 days after creation)? If so, wake/restart it, or recreate it.
- Is it out of disk or memory (free tier is tightly limited)? Free up resources / upgrade tier if needed.
- Confirm it accepts a connection (use the Render "Connect" → pshell/psql, or a manual connection test) before redeploying.
Then **retrigger the Render deploy** (manual deploy of the `ecoveritas-backend` service, or push an empty commit / clear-cache deploy). Builds cannot be triggered from this Windows environment, so this step is the user's to perform.

### Action 2 (DURABLE — recommended code/config change for build robustness)
Move `migrate` out of the build and into a Render `preDeployCommand`. This stops transient DB blips from failing builds and aligns with Render's documented guidance ([pre-deploy command](https://render.com/changelog/predeploy-command); [multi-service best practice: run migrations before deploying new code](https://render.com/articles/deploy-multi-service-apps-without-kubernetes)).

**Edit 2a — `backend/build.sh`** — remove the migrate line.
Current:
```bash
pip install -r requirements.txt

python manage.py collectstatic --no-input
python manage.py migrate
```
Proposed:
```bash
pip install -r requirements.txt

python manage.py collectstatic --no-input
```

**Edit 2b — `render.yaml`** — add `preDeployCommand` to the `ecoveritas-backend` service (insert immediately after `buildCommand: "./build.sh"`).
Current:
```yaml
  - type: web
    name: ecoveritas-backend
    runtime: python
    rootDir: backend
    buildCommand: "./build.sh"
    startCommand: "gunicorn core.wsgi:application --bind 0.0.0.0:$PORT --workers 2 --timeout 120"
```
Proposed (one new line):
```yaml
  - type: web
    name: ecoveritas-backend
    runtime: python
    rootDir: backend
    buildCommand: "./build.sh"
    preDeployCommand: "python manage.py migrate"
    startCommand: "gunicorn core.wsgi:application --bind 0.0.0.0:$PORT --workers 2 --timeout 120"
```

**Caveat (important):** This change does **not** fix a genuinely-down database — `preDeployCommand` also opens a DB connection, so it will fail the same way until `eco-gap-db` is healthy. Its purpose is to make *builds* DB-independent (so future deploy attempts at least get past `collectstatic` and produce a usable image) and to place migrations at the correct lifecycle stage. Therefore Action 1 is still required first.

### Action 3 (secondary — prevent unnecessary backend rebuilds)
In the Render dashboard for `ecoveritas-backend`, confirm the **Root Directory** is recognized as `backend` and that autodeploy is filtered to that path; otherwise disable autodeploy for the backend and deploy it via a deploy hook / manual trigger. This prevents frontend-only pushes from needlessly rebuilding the backend (and re-failing if the DB is still down).

---

## Verification (cannot be performed in this environment)

A Render build/deploy cannot be run from this Windows machine (no access to the Render Postgres host, and Render builds run in Render's Linux environment). Final verification must be done by the user:

1. After ensuring `eco-gap-db` is healthy (Action 1) and optionally applying Edits 2a/2b (Action 2), trigger a Render deploy of `ecoveritas-backend`.
2. Expected outcome: the build completes (`pip install` + `collectstatic` succeed without a DB connection), `preDeployCommand` runs `migrate` successfully against the now-healthy DB, and the service starts via gunicorn. The `SSL connection has been closed unexpectedly` error should not recur while the DB is healthy.
3. If the error recurs while the DB is confirmed healthy, the next step is to investigate the DB resource's SSL/connection limits and consider adding connection retry, but that is out of scope of this read-only diagnosis and likely unnecessary.

---

## No code was changed
This was a read-only diagnosis. The edits above are *recommendations* for a subsequent implementation step; nothing was written to the source tree.
