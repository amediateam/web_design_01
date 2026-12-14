# Web design recovery workspace

This branch is an evidence-based independent reconstruction scaffold, not original source. The audited production site uses Next.js App Router + Webpack, not Vite. Source maps were not recovered. See [evidence and limitations](docs/RECOVERY.md).

## Development
Node.js 22 recommended.
```bash
npm install
npm run dev
npm test
npm run build
npm start
```
Routes: /, /work, /about, /blueprintlab, /changelog, /status. Reconstructed UI is intentionally minimal and clearly labeled; original visual design, assets, data, exact interaction and server modules are unresolved. No analytics traffic or live production backend calls.

## Production audit
```bash
python3 tools/recover.py --url https://www.nabilbakour.com/ --entry /blueprintlab
```
Or use `--local /path/to/dist`. The CI workflow uses static Acorn parsing for a module map; no production JS executed. Raw evidence and source content are ignored by Git; review before publishing. The initial run did not resolve Webpack runtime lazy chunk filenames, so coverage is partial. Latest dependencies are new implementation choices, not original versions.
