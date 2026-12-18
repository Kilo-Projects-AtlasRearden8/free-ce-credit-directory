# STATUS

## What was built

A single-page, local-free directory of continuing-education (CE) courses for nurses and allied health staff:

- `index.html` — one searchable page, no signup wall, no account required, no build step
- `data.js` — 40 free CE courses across 12 states plus nationwide courses, each with provider, state, license types (RN / LPN / CNA / Allied Health), hours, cost (Free), direct enrollment link, and category
- `app.js` — filtering by state, license type, cost (preset to Free), and search; rendering of course cards with direct "Enroll (free)" links
- `style.css` — clean, warm, responsive layout
- `test/data.test.js` and `test/filter.test.js` — 17 automated tests run offline with `node --test`
- `README.md` — warm, step-by-step usage instructions with copy-paste commands; credits Asdale Dynamics, LLC
- `LICENSE` — MIT, Copyright (c) 2026 Asdale Dynamics, LLC
- `idea.md` — idea validation with VERDICT: BUILD
- `STATUS.md` — this file

## How to run it

Open the page directly:

```bash
open index.html
```

Or serve it locally (any static file server works; no build step required):

```bash
python3 -m http.server 8000
# visit http://localhost:8000
```

## Verification results

- `node --test`: 17 tests, 17 pass, 0 fail (course data fields, free cost, valid http/https links, valid license types, state/license/cost/search filtering, no list mutation)
- Local serve check: `http://localhost:8078/index.html` returned HTTP 200

## Known gaps

- Enrollment links point to provider homepages or CE landing pages. In a few cases the link is to the state board or agency page rather than a specific free course page, because a verifiable direct link to a specific free course could not be confirmed. Users should look for the free CE course on the provider's page and verify it is still free and accepted by their state board before relying on it.
- Course data is a hand-curated snapshot; availability and pricing can change.
- No persistent filter state (filters reset on reload).
- No course "favorite" or export feature.
- Directory is education only, not medical advice.
