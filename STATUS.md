# STATUS

## What was built

A single-page, local-free directory of continuing-education (CE) courses for nurses and allied health staff:

- `index.html` — one searchable page, no signup wall, no build step
- `data.js` — 36 free CE courses across 12 states plus nationwide courses, each with provider, state, license types (RN / LPN / CNA / Allied Health), hours, cost (Free), direct enrollment link, and category
- `app.js` — filtering by state, license type, and search; rendering of course cards with direct "Enroll (free)" links
- `style.css` — clean, warm, responsive layout
- `test/data.test.js` and `test/filter.test.js` — 15 automated tests run offline with `node --test`
- `README.md` — usage instructions with copy-paste commands, credits Asdale Dynamics, LLC
- `LICENSE` — MIT, Copyright (c) 2026 Asdale Dynamics, LLC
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

- `node --test`: 15 tests, 15 pass, 0 fail (course data fields, free cost, valid http/https links, valid license types, state/license/search filtering, no list mutation)
- Local serve check: `http://localhost:8077/index.html` returned HTTP 200

## Known gaps

- Course data is a hand-curated snapshot; enrollment links point to provider homepages or CE landing pages where a specific free course page could not be confirmed. Users should verify each course still offers free CE and is accepted by their state board before relying on it for license renewal.
- No persistent filter state (filters reset on reload).
- No course "favorite" or export feature.
- Directory is education only, not medical advice.
