# Ecoveritas Advisory — Namecheap Deployment Guide

## Overview
- **Frontend:** React (Vite) → build to `dist/` → upload to Namecheap public_html
- **Backend:** Django → run via cPanel Python App or VPS
- **Database:** PostgreSQL on Namecheap or external (ElephantSQL free tier)

---

## Step 1 — Build the Frontend

```bash
cd ecoveritas-advisory/frontend
npm install
npm run build
# This creates a dist/ folder ready for upload
```

---

## Step 2 — Upload Frontend to Namecheap

1. Login to Namecheap cPanel
2. Open **File Manager**
3. Navigate to `public_html/` (or a subdomain folder)
4. Upload ALL contents of `frontend/dist/` to `public_html/`
5. Create a `.htaccess` file in `public_html/` with this content:

```apache
Options -MultiViews
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^ index.html [QR,L]
```

> This is critical — it ensures React Router works correctly (all routes serve index.html)

---

## Step 3 — Deploy Django Backend

### Option A: Namecheap VPS (recommended)
```bash
# SSH into your VPS
ssh user@your-vps-ip

# Clone or upload your backend
cd /var/www/ecoveritas-backend/

# Install dependencies
pip install -r requirements.txt
pip install gunicorn

# Set environment variables
cp .env.example .env
nano .env  # add your real DB credentials, SECRET_KEY

# Collect static files
python manage.py collectstatic --noinput

# Run migrations
python manage.py migrate

# Start with Gunicorn
gunicorn core.wsgi:application --bind 0.0.0.0:8000 --workers 3 --daemon
```

### Option B: Namecheap Shared Hosting (cPanel Python App)
1. cPanel → **Setup Python App**
2. Python version: 3.10+
3. Application root: `/home/username/ecoveritas-backend`
4. Application URL: `api.yourdomain.com`
5. Application startup file: `passenger_wsgi.py`
6. Create `passenger_wsgi.py`:
```python
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
os.environ['DJANGO_SETTINGS_MODULE'] = 'core.settings'
from django.core.wsgi import get_wsgi_application
application = get_wsgi_application()
```

---

## Step 4 — Configure Domain & API URL

In your frontend `.env.production`:
```
VITE_API_BASE_URL=https://api.ecoveritasadvisory.com
```

Update `vite.config.js` proxy for production — in production, the frontend calls
the API directly via the domain (no proxy needed since they are on different origins).

Update CORS in Django `settings.py`:
```python
CORS_ALLOWED_ORIGINS = [
    "https://ecoveritasadvisory.com",
    "https://www.ecoveritasadvisory.com",
]
```

---

## Step 5 — SSL Certificate
1. cPanel → **SSL/TLS** → **Let's Encrypt SSL**
2. Install free SSL for your domain
3. Force HTTPS redirect in `.htaccess`:
```apache
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

---

## Step 6 — PostgreSQL Setup on Namecheap
1. cPanel → **PostgreSQL Databases**
2. Create database: `ecoveritas_db`
3. Create user and set password
4. Assign user to database with ALL PRIVILEGES
5. Update `.env` with these credentials

---

## Environment Variables Checklist
```
SECRET_KEY=<50-char random string>
DEBUG=False
DB_NAME=ecoveritas_db
DB_USER=<postgres user>
DB_PASSWORD=<postgres password>
DB_HOST=localhost
DB_PORT=5432
CORS_ORIGINS=https://ecoveritasadvisory.com
ALLOWED_HOSTS=ecoveritasadvisory.com,www.ecoveritasadvisory.com,api.ecoveritasadvisory.com
```

---

## Post-Deployment Checklist
- [ ] Frontend loads at https://ecoveritasadvisory.com
- [ ] All routes work (test /tools, /login, /dashboard)
- [ ] API responds at https://api.ecoveritasadvisory.com/api/auth/login/
- [ ] SSL certificate is active (padlock in browser)
- [ ] Register a new user and complete the ESG Readiness tool
- [ ] PDF export works
- [ ] Mobile view looks correct
- [ ] robots.txt accessible at /robots.txt
