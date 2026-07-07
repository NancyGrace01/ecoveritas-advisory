# Ecoveritas Advisory — Central Hub Website

## Overview
Central ESG hub with free tools, strategic canvases, and links to the Eco Ecosystem platforms.

## Tech Stack
- **Frontend:** React + Vite + Tailwind CSS
- **Backend:** Python Django + Django REST Framework
- **Auth:** JWT (djangorestframework-simplejwt)
- **Database:** PostgreSQL
- **Deployment:** Namecheap hosting

## Project Structure
```
ecoveritas-advisory/
├── frontend/          # React + Vite app
│   └── src/
│       ├── components/
│       │   ├── layout/    # Navbar, Footer
│       │   ├── tools/     # ScoreDashboard
│       │   └── ui/        # AuthGate, ResultsGate
│       ├── context/       # AuthContext (JWT auth)
│       ├── pages/
│       │   ├── auth/      # Login, Register
│       │   ├── tools/     # 5 free scoring tools
│       │   └── canvases/  # CanvasPage (all 25)
│       └── utils/         # API axios instance
└── backend/           # Django project
    ├── accounts/      # Custom user model, auth endpoints
    ├── tools/         # Tool scoring, canvas save/load
    └── core/          # Settings, URLs
```

## Setup — Backend
```bash
cd backend
pip install -r requirements.txt
cp .env.example .env   # update DB credentials
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver 8000
```

## Setup — Frontend
```bash
cd frontend
npm install
npm run dev   # runs on http://localhost:5173
```

## Free Tools (No Login Required to Complete)
| Tool | Path |
|------|------|
| ESG Readiness Score | /tools/esg-readiness |
| IFRS S1 & S2 Readiness | /tools/ifrs-readiness |
| QNV2030 Alignment | /tools/qnv2030 |
| Carbon Footprint Calculator | /tools/carbon-footprint |
| Environmental Impact Assessment | /tools/eia |

## Free Canvases (No Login Required to Fill)
Startup Canvas, Lean Canvas, Business Model Canvas, Value Proposition, TOWS Matrix,
Sustainable BMC, Stakeholder IRO Assessment, ESG BMC_1

## Auth-Gated
All other tools and canvases require login. Guest users are shown a gate prompt after completing free tools.

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register/ | Register new user |
| POST | /api/auth/login/ | Login, returns JWT |
| GET/PUT | /api/auth/profile/ | User profile |
| POST | /api/tools/submit/:tool_key/ | Submit tool answers |
| GET | /api/tools/history/ | User tool history |
| GET/POST | /api/tools/canvas/:canvas_key/ | Save/load canvas |
| GET | /api/tools/dashboard/ | User dashboard data |

## Phase 2 (Week 2)
- Remaining 4 gated ESG tools (Corporate Governance, QDB SME, QSE, ESMS)
- Guides and Resources content pages
- All remaining gated canvases

---

## Phase 3 Additions (Week 3)

### Frontend
- `index.html` — full SEO meta tags, OG tags, Twitter card, canonical URL
- `public/favicon.svg` — branded favicon
- `public/robots.txt` — search engine crawl rules
- `public/.htaccess` — Namecheap SPA routing + security headers + caching
- `vite.config.js` — production build with code splitting and minification
- `.env.production` — production API URL config
- `src/hooks/useSEO.js` — dynamic page title and meta tags
- `src/components/ui/ScrollToTop.jsx` — scroll to top on route change
- `src/components/ui/Spinner.jsx` — loading spinner
- `src/context/ToastContext.jsx` — global toast notification system
- `src/pages/NotFoundPage.jsx` — branded 404 page
- `src/index.css` — mobile responsive utilities, animations, scrollbar styling

### Backend
- `core/settings.py` — production security settings (SSL, HSTS, XSS protection)
- `passenger_wsgi.py` — Namecheap cPanel Python App entry point
- `gunicorn.conf.py` — Gunicorn production server config
- `logs/` — log directory for error and access logs

### Deployment
See `DEPLOYMENT.md` for the complete step-by-step Namecheap deployment guide.
