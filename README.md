# Anas Al-Barnawi · Portfolio

My personal site: who I am, my experience, education, skills, courses and projects, in Arabic and English.
Every section is edited from the page itself after signing in, so updating it never needs a code change.

**Live:** [anas-albarnawi-portfolio.onrender.com](https://anas-albarnawi-portfolio.onrender.com) · mirror on [GitHub Pages](https://anas1-tech.github.io/portfolio/)

![The portfolio's home page in English](docs/screenshot.png)

## What's inside

- **Bilingual:** Arabic (right to left) by default, English with one click or `?lang=en`. Both are indexed by search engines.
- **On-page admin:** add, edit and delete experience, skills, courses and projects, upload project images, and edit the site settings.
- **Contact form** with spam protection. Messages land in the Django admin.
- **Always up:** the page shows built-in content instantly and swaps in the live data when the API answers, so a sleeping server never shows a blank page.
- **Design:** dark green surfaces, a mint accent and monospace labels, with a light theme too. Fonts are self-hosted, and the page follows reduced-motion settings.

## Built with

| | |
|---|---|
| **Frontend** | TypeScript, React, Vite, Tailwind CSS, Axios, i18next, ESLint, Vitest (Ant Design in the admin UI only) |
| **Backend** | Django, Django REST Framework, drf-spectacular, pytest |
| **Ops** | Docker Compose (Postgres + gunicorn + nginx), Render Blueprint (`render.yaml`), GitHub Actions |

```
portfolio/
├── backend/            Django REST API           -> docs/backend.md
├── frontend/           React + TypeScript app    -> docs/frontend.md
├── docs/               architecture, API, testing, deployment
├── docker-compose.yml  db + backend + frontend (+ adminer with --profile tools)
└── .github/workflows/  CI
```

## Quick start (Docker)

```bash
cp .env.example .env                 # set the secrets and admin password
docker compose up -d --build
```

Open http://localhost:8080. Sign in with the **Sign in** link in the footer (credentials from `.env`). Once signed in you get edit/add/delete controls, a **Settings** editor, and a **Links** panel with the service URLs and database details.

- Django admin (also where contact messages land): http://localhost:8080/admin/
- API docs (sign in at `/admin/` first): http://localhost:8080/api/docs/
- Database UI: `docker compose --profile tools up -d`, then http://localhost:8081 (this machine only)

## Develop without Docker

```bash
# backend (terminal 1)
cd backend && python -m venv .venv && .venv\Scripts\activate
pip install -r requirements-dev.txt
copy .env.example .env
python manage.py migrate && python manage.py createsuperuser && python manage.py runserver

# frontend (terminal 2)
cd frontend && npm install && npm run dev      # http://localhost:5173, proxies /api to Django
```

## Quality checks

```bash
cd backend  && pytest --cov=portfolio
cd frontend && npm run lint && npm run typecheck && npm test && npm run build
```

## Editing the content

Sign in from the footer of the live site and use the controls on each section. To change the content a
fresh install starts with, edit `backend/seed/content.json` and copy it to `frontend/src/content/fallback.json`
(a test checks that the two match).

## Bring over data from the old PHP site

Save the JSON from the old `api.php?action=getAllData`, then:
`python manage.py import_legacy old.json` (in Docker: copy the file into the container first).

## Publish to Docker Hub (private repo)

See [docs/deployment.md](docs/deployment.md#publishing-images-to-docker-hub-private). Create the repo as **Private** first, because pushing to a missing name creates a public one.
