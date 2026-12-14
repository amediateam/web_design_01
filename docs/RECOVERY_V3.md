# V3 — measured layout and nested route recovery

[Layout audit run 49253587192](https://github.com/amediateam/web_design_01/actions/runs/49253587192): 12 observations, 86 unique hrefs (6 main, 14 project details, 66 changelog details). hrefs are references, not proof of page content. Slug-derived labels, order and placeholders are inferred. No copied articles or images.

Mobile header 96px with 20px horizontal padding; desktop fixed 72px. Home/work main occupies remaining viewport with secondary bottom nav. About/BlueprintLab/Changelog share 747px desktop outer main and 585px inner content width, 24px mobile main padding. Desktop Status uses wider main, not reproduced yet. Breakpoint 700px inferred. V3 adds independent PortfolioShell, GalleryDock and detail templates; exact navigation controls, data, media and motion incomplete.

Media: original images externally hosted and blocked by same-origin browser policy; 0 loaded images in observations. Not evidence of production failure. Rights-cleared originals unavailable.

Acceptance: structural counts, scroll height, viewport pixel delta and no blocked original requests required. Initial engineering thresholds (10% structure, 1% pixel delta) are inferred, not user-approved final acceptance criteria. Final release HOLD; draft PR unchanged.
