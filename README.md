# Free CE Credit Directory

A free, searchable directory of continuing-education (CE) courses for nurses and allied health staff, sorted by state and license type, with direct enrollment links and cost filters set to free. No signup wall, no account required.

Published by **Asdale Dynamics, LLC** — beginner-friendly, practical tools that work offline.

## Who this is for

Licensed nurses (RN, LPN/LVN), certified nursing assistants (CNA), and allied health staff who need CE hours to keep their licenses. If you've ever paid $20-$100 for a CE course or spent your evening clicking through scattered state board websites, this directory is for you.

## Usage

Open the page directly in your browser:

```bash
open index.html
```

Or run a local server so you can use it offline:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

### How to use the directory

1. Pick a state from the "State" dropdown (leave it on "All states" for nationwide courses).
2. Pick your license type: RN, LPN, CNA, or Allied Health.
3. The cost filter is already set to "Free" — every course shown costs $0.
4. Type in the search box to filter by course title, provider, category, or state name.
5. Click **Enroll (free)** on any course to open the provider's enrollment page directly.
6. Click **Reset filters** to start over.

No account is required to browse or enroll.

## Run the tests

The project includes automated tests that run offline with Node (no network required):

```bash
node --test
```

All tests validate the course data (required fields, free cost, valid links, valid license types) and the filtering logic (state, license type, cost, search).

## What this is

A single-page, local-first directory of free CE courses. Courses include state-required topics (infection control, implicit bias, domestic violence, HIV/AIDS, human trafficking, suicide prevention, medical errors, child abuse recognition, substance abuse) and general clinical topics, each with a direct enrollment link.

Courses are organized by state and license type so you can quickly find CE credits that count toward your license renewal.

## Disclaimer

This directory is for education only and is not medical advice. Always confirm CE acceptance with your state board of nursing or licensing agency before relying on a course for license renewal. Course availability and pricing can change, so double-check each provider's page before enrolling.

## License

MIT License

Copyright (c) 2026 Asdale Dynamics, LLC

Published and maintained by Asdale Dynamics, LLC (Dylan Asdale, founder). Learn more at dylanasdale.github.io.
