# Evidence and reconstruction status — 2026-12-14

Production audit [run 49249166194](https://github.com/amediateam/web_design_01/actions/runs/49249166194): 21 files (2 HTML, 15 JS, 3 CSS, 1 font), 63 edges, 21 failed probes, zero recovered sourcesContent. The Vite manifest probes and adjacent map probes returned 404. No map recovered; does not prove absence of every map.

Static AST audit [run 49249357215](https://github.com/amediateam/web_design_01/actions/runs/49249357215): 15 JS files parsed without error, 294 factory declarations (not necessarily unique IDs; includes framework/vendor code). Raw files remain uncommitted. The production paths establish Next.js App Router + Webpack. Original versions, lockfile, server-only modules and deployment configuration remain unknown.

| Evidence | Proposed new source | Confidence |
| --- | --- | --- |
| app/layout-ae97acd09637e361.js | src/app/layout.jsx | Route convention observed; implementation inferred |
| app/(portfolio)/layout-5c4d440d9880eb21.js | src/app/(portfolio)/layout.jsx | Group convention observed; implementation inferred |
| module 9810: /about, /blueprintlab, /changelog, /status, /work | src/config/routes.mjs, corresponding pages | Literals observed; only / and /blueprintlab fetched in first run |
| module 85166: canvas, img, click/open/play events; lazy chunks | features/work | Possible media interactions; exact purpose unverified |
| module 32649: /work, onCloseProject, pointer/keyboard events, lazy 1225 | features/work/ProjectGallery.jsx, ProjectDialog.jsx, hooks/useProjectDialog.js | Inferred minimal dialog interaction |
| module 91322: /changelog, onFilterChange, lazy 5126/6546 | features/changelog/ChangelogFilter.jsx, utils/filter.mjs | Inferred minimal filter |
| module 14108: /api/analytics/track | services/analytics.mjs | Endpoint literal observed; disabled until contract recovered |
| 170-2109279ccda588be.js: animation-related events | No copied runtime | Vendor/library identification pending |
| 3 CSS files | styles/globals.css | Independent placeholder, no parity claim |

This is an independent, runnable development scaffold, NOT the recovered original site. There is no claim of pixel or behavioral parity. Exact asset, original case-study text, animations, state transitions, API schemas, analytics data, env keys and server business logic are not recovered. No live API calls or impersonation. Project names are public labels, no copied long descriptions. Original content must be restored only with appropriate rights. The original app is not modified.

Next.js dependencies use latest tags initially because original package versions are unverified; record resolved versions and commit a reviewed lockfile before production. No deployment.
