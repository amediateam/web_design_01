# V4 — deep content structure and independent component recovery

[Audit 49254997548](https://github.com/amediateam/web_design_01/actions/runs/49254997548): 86/86 public HTML responses parsed, main found, 86 distinct document SHA-256 hashes. Static SSR main counts only, not complete rendered content. 292 media-host references: imagedelivery.net 114, reel.nabilbakour.com 164, www.nabilbakour.com 14. Counts may repeat across routes; neither media file uniqueness nor rights proven.

Work: 13/14 main subtrees have article and h1, six include figures and figcaptions (1–4), one has no article. Shared gallery image/video elements may be included; individual file attribution unresolved. Home/work main each has 14 list entries, 14 img, 7 video, zero h1 in SSR. Changelog detail: 66/66 article, h1, h2, time and five li. No image/video within the static main on these 66 pages. Changelog list has 66 articles and 66 time elements; original dates/text not stored.

Changes: evidence profiles per URL, three independently implemented project templates, one changelog detail template, native media boundary with local-only approved paths and rights record, independently implemented sequence navigation, shared gallery shell, changelog list semantic articles, split CSS tokens/base/layout/components/motion. Original content, art, dates, related-entry ranking, playback semantics and animation timings are not recovered. Gallery labels and aspect ratio are inferred. Motion uses independent transitions and reduced-motion support; original 90 CSS keyframe declarations still not restored. No original media copied or hotlinked. Empty manifest intentionally enforces HOLD. The manifest validator is not legal authorization or content verification; owner must review each asset and evidence.

Acceptance: previous V3 corrected browser run 6/6 interactions, 0/12 strict parity. V4 tests pending until CI evidence. Original source maps, exact visual and interaction parity, API contracts and release stay HOLD. Main untouched.

## Verified V4 results (implementation commit 894954f39da1c9c460e574104e5c576486bfaae5)

- [Build and route tests](https://github.com/amediateam/web_design_01/actions/runs/49255707724): completed SUCCESS; 12/12 JS tests, 3/3 Python tests, production build, 6 main routes, 80 nested routes and two unknown-route 404 checks passed.
- [Browser QA](https://github.com/amediateam/web_design_01/actions/runs/49255707883): eight new component checks and six previous interaction checks passed. 12 viewport comparisons ran with HTTP 200, no local page errors or horizontal overflow. Mean pixel delta 6.5433% vs V3 9.275% approximately; restricted read-only capture with external media blocked. Not a completeness score. Strict gate remains 0/12 PASS, FAIL_OR_UNVERIFIED.
- Independent thumbnail separated from interactive media playback to avoid nested interactive controls. Original media manifest remains empty; no original media assets restored or copied. The eight checks test local components, not parity with the original.
- Original motion, page prose, media rights and source maps remain unresolved. Visual acceptance and final release HOLD. No merge to main.
