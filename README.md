# Sanjay Purty — Portfolio

A personal portfolio for **Sanjay Purty**, a BCA student and full-stack and Flutter developer based in Jamshedpur, India. The main site is a custom, single-file pixel-adventure experience, with separate About, Skills, Projects, Experience, and Contact pages. A React version is also available at `/react.html`.

## What’s in this repo

- `game/home.template.html` — source template for the main portfolio and generated pages.
- `index.html`, `about.html`, `skills.html`, `projects.html` — generated site pages.
- `experience.html`, `contact.html` — standalone portfolio pages.
- `react.html` and `src/` — alternate React 19 + Vite site, styled with Tailwind CSS 4 and Framer Motion.
- `cinematic/home.template.html` — source for the optional cinematic portfolio page.
- `server/` — Express contact API for local development and Node hosting.
- `netlify/functions/contact.mjs` — Netlify implementation of the contact endpoint.
- `public/` — portrait, resume, experience documents, and assets.

## GitHub project sync

The portfolio fetches Sanjay's repositories from the public GitHub API when a project page loads. Public repositories that do not already have a hand-written project card are added automatically; private repositories are not returned by this public endpoint. Each new repository gets a generated SVG cover based on its name, description, and primary language. No GitHub token or redeploy is needed when a public repository is created. The browser needs access to GitHub's API for the live list to load; existing project cards remain visible if the API is unavailable.

## Requirements

- Node.js 20.19+ or 22.12+ (required by Vite 8)
- npm

## Run locally

Install the frontend dependencies and start Vite:

```bash
npm install
npm run dev
```

The site runs at `http://localhost:5173`. The contact form posts to `/api/contact`; for local contact delivery, start the API in a second terminal:

```bash
npm install --prefix server
Copy-Item server/.env.example server/.env
npm run server
```

Add SMTP settings to `server/.env` to enable email delivery. Twilio SMS can also be configured using the optional variables supported by `server/index.js`. Without either delivery service configured, the API returns an honest configuration error instead of reporting a message as sent. The Vite dev server proxies `/api` to `http://localhost:3001`.

## Build

Build the multi-page site with Vite:

```bash
npm run build
```

The production files are written to `dist/`. To edit the main pixel-adventure experience or its generated About, Skills, and Projects pages, edit `game/home.template.html`, then regenerate those pages:

```bash
node game/build.mjs
```

To regenerate the optional self-contained cinematic page from its template:

```bash
node cinematic/build.mjs
```

## Deploy

### Netlify

The included `netlify.toml` builds with `npm run build`, publishes `dist/`, and routes clean page URLs. The contact function is mapped to `/api/contact`. Set the SMTP environment variables (or the supported Twilio variables) in the Netlify site settings to enable contact delivery.

### Node server

Build the frontend, install server dependencies, then start the Express service:

```bash
npm run build
npm install --prefix server
npm start
```

When `dist/` exists, the Express server serves the built frontend and contact API together. Configure the same SMTP or Twilio environment variables in the hosting service.

## Contact configuration

The server reads `PORT`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_TO`, and optional `CONTACT_FROM`. For SMS delivery it also supports `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_FROM`, and `SMS_TO`. Keep credentials in environment variables; do not commit `.env` files.
