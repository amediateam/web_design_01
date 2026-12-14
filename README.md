# Production source recovery

Status: **BLOCKED on raw production input**. This is recovery tooling, not recovered application source. The production origin is https://www.nabilbakour.com/. Raw HTML and JavaScript downloads failed in the analysis environment; no actual bundle or source map was verified. Public search snapshots show different site revisions and are not an authoritative module inventory.

## Run locally (Python 3.10+)
```bash
python3 tools/recover.py --url https://www.nabilbakour.com/
```
For an authorized local production export (preserve paths, including assets):
```bash
python3 tools/recover.py --url https://www.nabilbakour.com/ --local /path/to/dist
```
Optionally add known entry pages: `--entry /blueprintlab`. The tool follows same-origin asset references, checks source map headers, directives (including inline maps), adjacent .map files and common Vite manifest paths. It does not bypass authentication or scan private paths. It hashes downloaded bytes and records asset edges, probe failures and source-map provenance. Quoted JS paths are heuristic candidates, not proof of module semantics.

Output: `recovery-output/report.json`, `raw/`, `maps/`, `extracted/`. Output is ignored by Git: review license, authorization, personal information and credentials before publishing any recovered material. Source files from sourcesContent are exact decoded text, not proof of complete original project. Missing content is reported; no placeholder is silently substituted.

## Next recovery milestones
1. Freeze one build revision and verify asset graph and hashes.
2. Inventory original source paths, map coverage, external packages and conflicting sources; identify route definitions, lazy imports and application state from real code.
3. Preserve original folder structure where known. Where absent, infer names and mark `// TODO: inferred from build`.
4. Recreate package.json and Vite config using verified dependencies; distinguish guessed versions. Keep API contracts and environment variable names only when established. Do not invent server internals.
5. Rebuild and compare original and recovered runtime: routing, history/deep links, responsive layout, keyboard interactions, state, error handling and network contracts. Only then mark recovery complete.

Proposed target (not yet recovered): src/app, src/pages, src/components, src/hooks, src/services, src/utils, src/config, src/styles, public, tests, vite.config.js, package.json. React Router, lazy-loaded modules and Vite version are unverified until raw evidence is available.

No Next.js migration in initial recovery. No deployment or modification of the original production site.
