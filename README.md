# Cafe Lunelle

Website for Cafe Lunelle — React + Vite, in the same clean, animated style as FIKO Square.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build   # output in dist/
```

Every push to `main` deploys to GitHub Pages through `.github/workflows/deploy.yml`.

## Where to change content

- `src/data/contact.js` — address, opening hours, phone, email, Instagram (empty = "coming soon")
- `src/data/services.js` — why-choose points, featured menu, gallery photos, guest reviews
- `src/data/events.js` — sample events and the admin photo library
- `src/assets/images/` — all photos and the logo

## Events admin (Sanity)

Events are managed in Sanity Studio (`studio/`). The project ID, dataset and Studio address live in
`studio/sanity.project.js` — the website reads the same file.

- While the project ID is still `REPLACE_WITH_PROJECT_ID`, the site runs the browser-only demo at `#events-admin`.
- With a real project ID, the site loads published events from Sanity's CDN, and `#events-admin` links to the Studio.
- Upcoming events allow one photo; events that have happened allow up to 12 (enforced in the Studio).
- `.github/workflows/deploy-studio.yml` deploys the Studio on every change in `studio/` (needs the `SANITY_AUTH_TOKEN` secret).
- In sanity.io/manage → API → CORS origins, allow `https://nazil-collab.github.io`.
