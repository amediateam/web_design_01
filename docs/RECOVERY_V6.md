# V6 — runtime behavior, measured design and touch/video validation

## Inherited baseline
V5 commit 3c87c33bdb1b4f57c8d1e11165e185e855a9c37b; 86 observed URL profiles, 367 factory IDs, 376 declarations, 959 detected per-ID import edges, 24 observed lazy IDs, 18 unit checks and 25 browser checks. Original source/media/content/server and parity gates remained open.

## Runtime and variant evidence
[Run 49258192494](https://github.com/amediateam/web_design_01/actions/runs/49258192494), both jobs completed SUCCESS: 20 original runtime observations across eight routes, including 390/768/1024/1440 widths on Work/About. Same-origin GET/HEAD only, API and external media blocked, no copied original screenshots. All 20 returned HTTP 200. Geometry is snapshot evidence, not exact CSS source. Some first header/h1 queries hit hidden nodes (zero rect); do not interpret them as visible geometry. Readable results are preserved in evidence/runtime-v6.json.

Observed: /work → click ReadAloud → /work/readaloud → ArrowRight → /work/sparknest → Escape → /work. No visible semantic dialog in these snapshots. Subsequent browser back led to about:blank (one session, not general history semantics). Original touch, full media playback and original canvas algorithms not observed. Original Status h1 animation duration 380 ms, effect not identified. Changelog detail h1 32px mobile, 35.5556px desktop; regular h1 computed 24px mobile and 26.6667px desktop. Project details have full-width main and media preceding title; internal stage dimensions still unknown. Work list cards have non-grid/staggered geometry, not yet reproduced. Restricted observation means unloaded original external media; do not assume complete layout parity.

Nine repeated factory IDs: 13772, 14108, 62212, 70191, 80237, 91794, 92774, 96439, 99840. Two different SHA-256 variants per ID; all nine pairs have equal extracted import/lazy/signal/JSX/event/route signatures. For 13772, lengths also differ; eight pairs have same lengths. This is not proof of semantic equivalence. Preserve both variants and chunk provenance (evidence/variants-v6.json), no merge or canonical choice. Full AST graph remains in Actions metadata; original factory bodies not committed.

## V6 implementation
- [494c9fc](https://github.com/amediateam/web_design_01/commit/494c9fc32baba8703b4c4d05c23e047ff81e483e): CI-generated 4s 320x180 silent WebM via FFmpeg testsrc2; diagnostic video enabled only by RECOVERY_TEST_VIDEO=1 at build. No original video or external media copied. Native player decode/play/seek/pause/cleanup tested.
- [04932d85](https://github.com/amediateam/web_design_01/commit/04932d85fc47262dab51e77f44e87c25bc36ac91): independent route links, route-key handler, wide project-detail shell with media ahead of title, responsive h1 values, independently authored 380ms status transition. Preview modal retained as additional local UI. Project order outside observed sequence, history replacement semantics, stage dimensions and exact animation effect inferred.
- [First V6 QA](https://github.com/amediateam/web_design_01/actions/runs/49258336878): 5 touch emulation checks (including actual active capture cancel and subsequent recovery), 5 video checks, inherited 25 local checks. All passed on commit 494c9fc. Visibility change simulated; no physical touch hardware. Video playback uses muted browser play(), not a human-operated native control test. Restricted comparison unchanged mean 6.5433%, strict 0/12.
- [Latest normal build](https://github.com/amediateam/web_design_01/actions/runs/49258634314): 18/18 unit checks, production build, 86/86 observed local routes, 2 unknown nested 404 checks passed on 04932d85.
- [Latest V6 browser QA](https://github.com/amediateam/web_design_01/actions/runs/49258634318): result pending verification at this report revision.

## Remaining acceptance gates
Original Source Maps OPEN; nine semantic equivalence gates OPEN; original motion/Canvas and full interaction parity HOLD; original text/media rights and API/server implementation HOLD; visual strict gate not accepted; release HOLD. No main merge or deployment. All new implementation is independent, not original source.

## Final V6 verification
[Run 49259139860](https://github.com/amediateam/web_design_01/actions/runs/49259139860): SUCCESS on 73797690415a5d94e59d3cf1607f31de8ebad549. 39 local browser checks passed (8 V4 + 11 V5 + 14 V6 + 6 baseline); route opening, ArrowRight and Escape after listener readiness passed. Restricted viewport mean difference 6.5225%; strict gate 0/12. No parity approval.
