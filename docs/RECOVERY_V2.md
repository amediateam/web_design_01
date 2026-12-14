# Full recovery V2 — evidence and acceptance ledger

## Evidence through commit e449690
- [Deep inventory and browser run](https://github.com/amediateam/web_design_01/actions/runs/49251850365): 52 assets, 6,526,441 bytes, 753 edges, 36 JS, 5 CSS, 5 fonts, 6 HTML, zero original sources, 41 unsuccessful map probes, 367 unique module IDs / 376 factory declarations. Zero JS parse failures. Three bounded passes converged at the same count. No claim of exhaustive deployment coverage.
- 7635 and 9149 are resolved by miniCssF to CSS paths a559b9d1ad97003b.css and f15d301a16d82636.css. Earlier summary considered only JS resolutions, a false classification of missing IDs; corrected in summarizer. Both CSS files downloaded. Some AST evaluation branches remain unsupported.
- CSS: 111 @media, 90 @keyframes, 7 @font-face declarations. Counts include duplicates/vendor code.
- Browser on Ubuntu 24.04: 12 viewport pairs (390/1440 x 6 routes), both original and scaffold returned HTTP 200 with matching final paths. Original has 68–118 images, 76–117 headings; scaffold 0 images and 1–2 headings. Comparison blocked API writes and cross-origin requests: original requests failed or were blocked, so results are restricted viewport evidence, not visual acceptance. All 3 local interaction tests passed. Pixel delta range 1.79–13.81% (RGB threshold 20), NOT an equivalence score.
- Measured body background oklch(1 0 0), color oklch(.145 0 0), GeistSans, 16px, first h1 size 24px mobile/26.6667px desktop, weight 600. New CSS tokens independently implemented from measured values; exact original stylesheet not restored.
- Module 12580 has onNext/onPrevious; 32649 has usePathname/useState/useMemo and pointer/keyboard/dialog events; 91322 has useSearchParams/useState and filter event. Independent gallery navigation, search, native dialog and reduced-motion styling are inferred, not source recovery.

| Stage | Status | Evidence / remaining gap |
|---|---|---|
| 01 Source maps | OPEN | Header/directive/adjacent probes, no sourcesContent |
| 02 Assets | PARTIAL | 52 files; network graph bounded, media rights HOLD |
| 03 Runtime | PARTIAL | JS and CSS chunk IDs resolved, no complete coverage guarantee |
| 04 Modules | PARTIAL | AST inventory, not original source or full semantics |
| 05 Dependencies | PARTIAL | New Next/React pinned; original versions unknown |
| 06 Routes | PASS_SCOPE | Six URLs verified in browser; all other routes unknown |
| 07 Components | PARTIAL | Independent React implementation, no parity |
| 08 Design | PARTIAL | Measured tokens; full layout/component system missing |
| 09 CSS | PARTIAL | Five CSS inventories; independent styles |
| 10 Media | HOLD | No authorized original media; OFL Geist substitute |
| 11 Motion | PARTIAL | Independent reduced-motion transitions; original motion unrecovered |
| 12 State | PARTIAL | Local gallery interaction; original semantics unverified |
| 13 API | HOLD | Endpoint literals only; no live calls, backend absent |
| 14 QA | PARTIAL | Actual browser comparison demonstrates structural mismatch |
| 15 Release | HOLD | Draft PR only; no deployment or merge |

The code added in this branch is not the original production source. No original binary or source text is redistributed. Next.js App Router was selected because actual production paths establish it. No final recovery sign-off.

## Verification of implementation commit 6ca463ab724284e06aaa37f077b4855f67c7edfb

- [Build run 49252426586](https://github.com/amediateam/web_design_01/actions/runs/49252426586): npm install, 7/7 unit tests, production build, six HTTP routes, and 404 smoke test passed. Geist 1.9.2 installed.
- [Deep run 49252426656](https://github.com/amediateam/web_design_01/actions/runs/49252426656): both jobs succeeded; inventory confirms 24/24 observed lazy IDs available after correcting CSS classification, 25 runtime IDs available overall; 52 assets, 367 unique module IDs, 0 original sources. All 26 observed initial browser resource paths were found in the inventory (comparison against previous browser artifact). No exhaustive coverage guarantee.
- 12/12 viewport pairs HTTP 200, no local JS page errors or horizontal overflow; 6/6 local interactions passed (lazy dialog, next/previous key, Escape, search, client navigation). Local font confirmed GeistSans. Pixel delta 1.86–18.33%, mean 9.01%, worse than earlier 6.64%; visual parity explicitly FAIL. Placeholder media and incomplete content remain. Original external resources were blocked by test policy, so this is restricted viewport comparison only.
- No merge, production deployment, server logic reconstruction or claim of original-source parity. Source map, original media, complete behavior, API contract and final release gates remain open/HOLD.
