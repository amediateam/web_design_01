# V5 — semantic module audit and independent interaction reconstruction

## Inherited evidence
V4: 86 public URLs and SSR structural profiles; 367 module IDs, 376 declarations, 24 observed lazy IDs available; 15 unit tests, 14 local browser checks, strict visual gate 0/12. Source maps, original media rights, original content, exact interaction behavior and server logic not recovered.

## Semantic evidence
[Run 49257199948](https://github.com/amediateam/web_design_01/actions/runs/49257199948), commit be0da789f16d539c80fb42b9f125f484494d46e0: 36 JS assets; 367 unique factory IDs, 376 declarations, no parse errors. 959 distinct per-ID import edges detected, zero missing target IDs within the collected graph (not a guarantee of complete module dependencies). 7 route literal candidates, 88 interaction candidates, 272 unclassified. Family signatures overlap: navigation 84, motion 21, media 16, keyboard 15, gesture 14, canvas 9. These signatures include possible vendor and framework code; not source-level classification.

Differing factory hashes under the same ID: 13772, 14108, 62212, 70191, 80237, 91794, 92774, 96439, 99840. Keep all declaration variants and provenance; do not silently choose a canonical one. The detailed graph is an Actions artifact; durable summary and nine logged module records in evidence/semantic-v5-summary.json. No original factory bodies committed.

| ID | Observed signatures | Independent implementation / gap |
|---|---|---|
| 32649 | /work, pointer events, getContext/drawImage, project close, navigation | GestureSurface, ProjectDialog; original gallery layout, canvas algorithm and state flow HOLD |
| 85166 | /blueprintlab, video, fullscreen, touch/pointer, play/pause/seek callbacks | LocalVideo and MediaSequence primitives; original BlueprintLab player and fullscreen state HOLD |
| 12580 | onNext, onPrevious, buttons | Bounded sequence and project navigation |
| 91322 | /changelog, onFilterChange, useSearchParams, scroll | V4 local text search retained; original category/query contract HOLD |
| 90170 | onDrag, onPan, direction lock, layout animation | Likely motion-library signature, vendor identity/version unverified; independent CSS motion and gesture state |
| 73595 | canvas, media, touch, /api/visitor | CanvasDiagnostic only; no visitor API calls |
| 9810 | route literals | Existing route registry |

## Implementation
[e96ff49](https://github.com/amediateam/web_design_01/commit/e96ff49d75bf411a51547055f47002f2abbbaa61): independently authored pointer state, horizontal drag threshold 56px and axis ratio 1.4, bounded previous/next, cancel/lost capture cleanup, no keyboard interception on native form/media controls, video pause on hidden/unmount, no autoplay. Values, algorithm and motion remain inferred, not recovered. CanvasDiagnostic is a new diagnostic path /recovery-diagnostics (not one of the 86 observed URLs); static geometric test pattern, DPR cap and ResizeObserver, no original artwork or frame animation. Approved media manifest still empty; native video path has not yet been exercised with an actual video fixture.

## Build and QA
[Build CI 49257402937](https://github.com/amediateam/web_design_01/actions/runs/49257402937): completed success, 15/15 JS tests and 3/3 Python tests, production build, 6/6 main + 80/80 nested routes, two unknown nested 404 checks. V5 browser run [49257403115](https://github.com/amediateam/web_design_01/actions/runs/49257403115) initiated; final outcome separately recorded when confirmed. Mouse drag tests are not proof of real touch-device equivalence. The cancellation smoke check on an inactive surface is not full active-capture cancellation verification.

## Open gates
Original source recovery OPEN, exact vendor classification PARTIAL, nine module variants unresolved, original gestures/motion/canvas/playback HOLD, media rights HOLD, backend and API contracts HOLD, original content HOLD, visual parity not accepted, final release HOLD. Main unchanged, PR #1 remains draft. No authorization inferred from public accessibility.

## Verified browser result

[Run 49257403115](https://github.com/amediateam/web_design_01/actions/runs/49257403115), job 151542470008, completed SUCCESS for implementation commit e96ff49d75bf411a51547055f47002f2abbbaa61. 8 V4 checks + 11 V5 checks + 6 previous interaction checks = 25 successful local checks (includes overlapping scenarios, not 25 independent production behaviors). New checks: media next/previous drag, short/vertical drag ignored, no wrap, cancellation smoke, project next/previous drag, Escape close, Canvas drawing and resize. Mouse-driven pointer gestures tested; physical touch, active cancellation and actual media playback remain unverified. Canvas diagnostic is not the original algorithm. 12/12 viewport comparisons returned local HTTP 200, zero local page errors and horizontal overflow; mean pixel delta 6.5433%, unchanged from V4 under restricted capture. Strict gate 0/12 PASS, FAIL_OR_UNVERIFIED. No visual equivalence claim. No release approval. Main unchanged.
