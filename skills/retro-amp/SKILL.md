---
name: retro-amp
description: Retro Amp UI theme — a worn 1969 hi-fi receiver faceplate as a dashboard: brushed-aluminium (silver) or black-anodised plate, amber-backlit VU needle meters, a black-glass tuning-dial gauge with a red pointer, round knurled knob, bat toggle, push buttons, piano-key tabs, Dymo label tape, indicator lamps, scattered subtle rust, worn keys, one light from the upper left. Use whenever the user asks for a retro / vintage / 60s / 70s hi-fi / stereo receiver / analog VU-meter look, says "ธีม Retro Amp", "ธีมเครื่องเสียงยุค 69", "เข็ม VU", or wants a monitoring dashboard, server or credit monitor, Android WebView app or status page in this style. Provides the production CSS, drawing helpers (VU, dial, trace, rust), a demo template, previews, component docs, Android edge-to-edge notes and a full real example (DO Monitor).
---

# Retro Amp theme

A late-1960s stereo receiver used for fifty years: brushed aluminium faceplate with screws, engraved caps lettering,
a black-glass window with an amber-lit tuning dial, needle VU meters behind glass with a mesh hood, a knurled knob,
piano keys, and the owner's Dymo labels. Age shows as rust at the corners and edges, a few small spots, hairline
scratches and keys rubbed shiny by fingers, never over the data. Proven on **DO Monitor** (DigitalOcean + DeepSeek
credit monitor, Android WebView app, 1.0.5).

## When to use
- User asks for a vintage hi-fi / stereo receiver / amplifier / VU-meter / analog-gauge look, or names the theme.
- Monitoring dashboards: servers, budgets, credits, sensors, anything with 0..100 levels or a value against a limit.
- Do NOT use when another brand/design system is named, or for long forms and text-heavy pages (put those on a `.sheet` under the faceplate).

## Files
- `assets/retro-amp.css` — the whole theme (tokens, plate, controls, meters, sheets, aging, black finish, phone fit). Load last.
- `assets/retro-amp.js` — `RA.vu()` `RA.swing()` `RA.dial()` `RA.spark()` `RA.age()` `RA.knob()` `RA.finish()` `RA.tables()` + scales `RA.PCT` `RA.FUEL` `RA.log10()`. No dependencies.
- `assets/template.html` — every part on one page with sample values; `?finish=black`, `?tab=sheet` for checks.
- `assets/preview-silver.png`, `assets/preview-black.png` — template on a 360dp phone. `assets/do-monitor-silver.png`, `assets/do-monitor-black.png` — the real app.
- `previews/` + `README.md` — gallery: template (phone silver/black full page, desktop, list tab), DO Monitor (silver, black, billing), close-ups of the VU meter and knob. All sample data.
- `references/components.md` — markup and rules per component.
- `references/android-webview.md` — transparent system bars, insets into CSS, JS bridge, status-bar icon colour.
- `references/do-monitor-example.html` — the complete DO Monitor page (sample data built in, no keys). Copy patterns, not the DigitalOcean code.

## Core rules
1. **Dashboard first, not a web page.** Slim header, dial window with 3-4 lamps, control strip, piano-key tabs, then data. No hero, no long intro text. Everything important visible without scrolling on a phone.
2. **Materials:** silver plate `--al1 #d8d9d6 / --al2 #bfc0bc / --al3 #a9aaa6` with vertical brushing; black finish via `<html data-finish="black">` (engraving turns `#d9d8d2`, wear shows bare aluminium). Data always sits on **black glass** (`.glass`, `.vu`, `.sheet`, `.alertbar`) with an inset shadow and a bezel.
3. **Light:** one light from the upper left. Raised parts cast shadow down-right, inset parts are dark at the top. Glass has a diagonal highlight on its top half only.
4. **Colour:** amber `#ffb84d` for backlight and readouts, green `#7dff9a` ok, `#ffd04d` warn, `#ff6a4a` / red pointer `#ff3b1f` bad. Status is never colour only: lamps and chips carry text (OK, 2/2, OFF).
5. **Type:** Michroma for engraved caps (`.eng`, badge, keys), Barlow Condensed for numbers, Kanit / IBM Plex Sans Thai for Thai lines. Key labels 3-6 caps with a small Thai line under them.
6. **Meters:** one VU per value (CPU, RAM, DISK, NET…), red zone from 80 %, `RA.FUEL` (red below 20 %) for "how much is left", log scale for traffic. Readout under the hood: value left, unit or peak right. Any panel next to a VU uses the same 200×140 box (`.dsread` with an invisible spacer svg) so it never changes size.
7. **Dial:** tuning-dial scale for "where are we against the limit": top scale value, bottom scale day/time, green mark = plan, amber mark = now, red pointer = estimate (draw the pointer as a rect, a zero-width line with a filter disappears).
8. **Controls:** round knob steps a hidden `<select>` (4 detents at −120/−45/45/120°), bat toggle for on/off (`.ctl.on`), push buttons for actions, piano keys for tabs (`aria-selected`). Real `<button>`s, ≥ 44px targets.
9. **Age, subtle:** rust heavy only at the 4 corners and bottom edge, 10-12 small scattered spots, pitting, run marks, 40 hairline scratches; rub marks and faded legends on the most-used keys. Rust and scratches stay on the metal (`z-index` below data panels), never over glass, numbers, keys or lamps. Rust never moves: the age layers have a fixed height (`--age-h`) pinned to the top of the plate, so switching tabs (pages of different length) keeps every spot in place. Never size them to the content height.
10. **Phone:** fits 360dp with `clamp()` sizes; no cabinet/wood, the plate fills the screen edge to edge; system bars transparent and padded with `--inset-top` / `--inset-bottom` (see android-webview.md). Test 360×800 and 1280.
11. **Accessibility:** `:focus-visible` amber ring, `prefers-reduced-motion` stops needle swing and spin, every meter is `role="img"` with an `aria-label` that says the value.
12. **Secrets:** API keys/tokens are typed by the user into a password field in the app and stay on the device; never in the page source, a URL, a skill file or a screenshot.

## Workflow
1. Copy `assets/` next to the page; keep the SVG `<defs>` block from the template once per page.
2. Start from `template.html`: rename badge (`<b>NAME</b><small>SUBTITLE · MODEL 69</small>`), lamps, keys; fill units with `RA.vu()` and call `RA.swing(root)` after each render.
3. Call `RA.age('ageR','ageS')` once, `RA.knob(...)` once, `RA.finish()` on load (reads the saved finish).
4. For an Android app, wrap the page in a WebView as in `references/android-webview.md`; network calls go through a GET-only bridge that sends each key only to its own host.
5. Screenshot phone (360×800 @3x) and desktop, both finishes (Playwright; fonts come from Google Fonts, so allow that host or vendor them). Look for: meters same size, nothing wrapped in the header, rust not on data, lamps readable on black.
