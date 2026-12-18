# Free CE Credit Directory

A free, searchable directory of continuing-education (CE) courses for nurses and allied health staff, sorted by state and license type, with direct enrollment links and cost filters set to free. No signup wall.

Published by **Asdale Dynamics, LLC** — beginner-friendly, practical tools that work offline.

## Usage

Open the directory in your browser:

```bash
# Option 1: open the page directly
open index.html

# Option 2: serve locally (recommended)
python3 -m http.server 8000
# then visit http://localhost:8000 in your browser
```

Or with Node:

```bash
npx serve .
# then visit http://localhost:3000
```

### How to use the directory

1. Pick a state from the dropdown (or leave "All states" for nationwide courses).
2. Select a license type: RN, LPN, CNA, or Allied Health.
3. Type in the search box to filter by course title, provider, category, or state name.
4. Click **Enroll (free)** on any course to open the provider's enrollment page directly.
5. Click **Reset filters** to start over.

Every listed course costs **$0**. Links go straight to the provider — no account is required to browse.

## Run the tests

The project includes automated tests that run offline with Node (no network required):

```bash
node --test
```

All tests validate the course data (required fields, free cost, valid links, valid license types) and the filtering logic (state, license type, search).

## What this is

A single-page, local-first directory of free CE courses for licensed nurses (RN, LPN/LVN), certified nursing assistants (CNA), and allied health staff who must complete state-mandated continuing-education hours. Courses include state-required topics (infection control, implicit bias, domestic violence, HIV/AIDS, human trafficking, suicide prevention, medical errors, child abuse recognition, substance abuse) and general clinical topics, each with direct enrollment links.

## Disclaimer

This directory is for education only and is not medical advice. Always confirm CE acceptance with your state board of nursing or licensing agency before relying on a course for license renewal.

## License

MIT License

Copyright (c) 2026 Asdale Dynamics, LLC

Published and maintained by Asdale Dynamics, LLC (Dylan Asdale, founder). Learn more at dylanasdale.github.io.
