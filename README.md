# Anas Abu Nahel · Portfolio

Personal portfolio of **Anas Abu Nahel**, full-stack developer (React · Django · Flask · AI integration).

**Live site:** https://anasabunahel.github.io/portfolio/

![Portfolio hero](docs/hero.png)

## Highlights

- **Interactive "request console"**: visitors pick what they need (online store, AI assistant, booking system…) and get a response pointing to the real project I built for it.
- **Bilingual, English and Arabic**, with a full right-to-left layout and Arabic typography set in Readex Pro (larger size, generous leading, no letter-spacing).
- **Light and dark mode**: follows the device setting, remembers the visitor's choice, and applies before the first paint (no flash).
- **Contact form that writes your WhatsApp message**: a short project brief (need, budget, details) opens WhatsApp ready to send. There's no backend, so nothing is stored.
- Accessible (keyboard focus, ARIA radios, reduced-motion support), responsive down to 320px, and SEO-ready (meta tags, Open Graph, `Person` structured data).
- Hardened for a static host: a strict Content-Security-Policy (the one inline script is allowed by its SHA-256 hash), a Referrer-Policy, and `form-action 'none'`.
- Lightweight: React + Tailwind, WebP screenshots (≈ 40 KB each), ~60 KB of gzipped JavaScript.

![Arabic version, dark mode](docs/hero-ar.png)

## Projects featured

| Project | What it is | Stack |
|---|---|---|
| [ShopCraft](https://github.com/AnasAbuNahel/shopcraft-ecommerce) | E-commerce platform | React, Django REST, PostgreSQL, Redis, Stripe |
| [DocMind AI](https://github.com/AnasAbuNahel/docmind-ai) | AI document assistant (RAG) | React, Flask, Claude API |
| [TeamFlow](https://github.com/AnasAbuNahel/teamflow-saas) | Real-time project management | React, Django Channels, WebSockets |
| [Bookly](https://github.com/AnasAbuNahel/bookly-appointments) | Appointment booking | React, Flask, PostgreSQL |
| [InsightBoard](https://github.com/AnasAbuNahel/insightboard) | Sales analytics dashboard | React, Django, pandas |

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
