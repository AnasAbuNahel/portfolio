# Anas Abu Nahel · Portfolio

Personal portfolio of **Anas Abu Nahel**, full-stack developer (React · Django · Flask · AI integration).

**Live site:** https://anasabunahel.github.io/portfolio/

![Portfolio hero](docs/hero.png)

## Highlights

- **Project picker**: visitors choose what they need (online store, AI assistant, booking system) and see the real project I built for it.
- **Editable from the browser** at [`/edit/`](https://anasabunahel.github.io/portfolio/edit/): photo, colours, text, experience, services, skills and project order, with a live preview.
- **Every public repository**, searchable and refreshed from GitHub daily.
- **Arabic and English**, with a full right-to-left layout, set in Baloo Bhaijaan 2 and Rubik. Fonts are served from the site itself.
- **Four colour schemes**, each with a light and a dark version that follows the device setting.
- **Contact form that writes your WhatsApp message.** There's no backend, so nothing is stored.
- **Strict Content-Security-Policy** on both pages.

## How editing works

All editable content is in `src/profile.json`. The editor page publishes changes as a single commit through the GitHub API, using a fine-grained token that the owner pastes in. The token needs *Contents: Read and write* on this repository only. The page never stores it, and without it nobody can publish. Publishing stops if the site changed since the edits began, and the build checks the content again before it goes live.

![Arabic version](docs/hero-ar.png)

## Live demos

Every featured project opens at `/portfolio/demo/<id>/` with sample data and no sign-up. Nothing is hosted: the project's real React build is served as static files, and its real Django or Flask backend runs in the visitor's browser through [Pyodide](https://pyodide.org). A service worker passes `/api` requests to it, and changes are kept in that browser only, until "Start over". AI answers and card payments use each project's demo mode.

`scripts/demo/build.py` builds them from the commits pinned in `scripts/demo/projects.json`, and the deploy workflow repeats that once a day so the sample dates stay fresh. To show a newer version of a project, update its commit there.

```bash
npm run build
python3 scripts/demo/build.py   # Python 3.13, writes .demo/out
cp -r .demo/out dist/demo
npm run preview
```

## Projects featured

| Project | What it is | Stack |
|---|---|---|
| [ShopCraft](https://github.com/AnasAbuNahel/shopcraft-ecommerce) | E-commerce platform | React, Django REST, PostgreSQL, Redis, Stripe |
| [DocMind AI](https://github.com/AnasAbuNahel/docmind-ai) | AI document assistant (RAG) | React, Flask, Claude API |
| [TeamFlow](https://github.com/AnasAbuNahel/teamflow-saas) | Real-time project management | React, Django Channels, WebSockets |
| [Bookly](https://github.com/AnasAbuNahel/bookly-appointments) | Appointment booking | React, Flask, PostgreSQL |
| [InsightBoard](https://github.com/AnasAbuNahel/insightboard) | Sales analytics dashboard | React, Django, pandas |

The site also features [Fatoora](https://github.com/AnasAbuNahel/Fatoora), [Aqari](https://github.com/AnasAbuNahel/Aqari) and [Wajba](https://github.com/AnasAbuNahel/Wajba), built for the Gulf market.

## Run locally

```bash
npm install
npm run dev     # http://localhost:5178/portfolio/
npm test
npm run build
```

Deployment is automatic: every push to `main` runs lint, tests and the build, then publishes to GitHub Pages.

## Contact

- WhatsApp: [+972 56 683 8121](https://wa.me/972566838121)
- Email: [anasabunahel8@gmail.com](mailto:anasabunahel8@gmail.com)
- LinkedIn: [anas-abu-nahel](https://www.linkedin.com/in/anas-abu-nahel-000188216)
