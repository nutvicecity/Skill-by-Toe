# Retro Amp components

All markup is in `assets/template.html`; the drawing helpers are in `assets/retro-amp.js`.
Page order (top to bottom): header → dial window → control strip → piano keys → alert strip → units / sheets.

| Part | Markup | Notes |
|---|---|---|
| Faceplate | `<div class="plate">` + `<i class="wear">`, `<svg class="age" id="ageR">`, `<svg class="age hi" id="ageS">`, 4 × `<i class="screw tl/tr/bl/br">` | One per page. `RA.age('ageR','ageS')` once, fixed seed. Age layers are `--age-h` tall from the top of the plate (default 954px), not 100% of the plate, so rust stays put on every tab. `isolation:isolate` keeps blend modes inside. |
| Engraving | `.eng` (caps, Michroma 9px, letter-spacing 1.6px), `.eng.th` for Thai | Highlight `text-shadow:0 1px 0` light on silver, dark on black. |
| Badge | `.head > .badge > b + small` | Name 17px caps, subtitle "SOMETHING · MODEL 69". Keep on one line at 360dp. |
| Clock window | `.clock > b#upd + small` | Last update time + state word (LIVE, SAMPLE, OFFLINE, NO AUTH). |
| Pilot jewel | `.pilot > .jewel(.off) + .eng` | Red-orange glow when live, `.off` when not. |
| Dial window | `.glass.dial > #dial + .lamps` | `RA.dial({top:{max,step,every,label}, bottom:{count,every,label}, mark, now, pointer, pointerLabel, caption})`. |
| Lamps | `<button class="lamp on ok|warn|bad">TITLE<b>VALUE</b></button>` | 3-4 lamps. Value always text. Can jump to a tab (`data-go`). |
| Round knob | `button.ctl#knob > svg.rknob … g#knobCap` + hidden `select#range` | `RA.knob(btn, cap, select, [-120,-45,45,120])`. Printed scale labels in the svg `.kscale`. |
| Toggle | `button.ctl(.on) > span.toggle > .nut + .bat` | `.on` flips the bat; mirror it in `aria-pressed`. |
| Push button | `button.ctl > span.push > svg` | Stroke icon 24×24. `.ctl.spin` spins the icon while busy. `.ctl.on` = latched. |
| Piano keys | `nav.selector[role=tablist] > button[role=tab][aria-selected] > CAPS + small(Thai)` | 4-6 keys. Pressed key sits lower and darker. Legends fade most on the first (most used) key. |
| Alert strip | `details.alertbar > summary(.dot + text) + ul.alerts > li(.dot.warn|bad|info + strong + .x)` | Open by default when something is bad. |
| Unit (meter bridge) | `.unit > .lbl(.led(.bad) + b.dymo + span) + .meters + spark + .chips` | One unit per server / device / account. |
| Dymo tape | `b.dymo` | Embossed white caps on black label tape, tilted -0.7°, clipped ends. Name of the thing. |
| VU meter | `RA.vu({name, read, read2, ticks, minor, red, redLo, needles:[{p,color}]})` | 200×140, amber backlight, foxing, glass glare, mesh hood with readout. Two needles allowed (in/out; second `#b01e0e`). Call `RA.swing(root)` after insert. |
| Readout window | `.meters.ds > vu + .glass.dsread > svg.spacer(viewBox 0 0 200 140) + .dsgrid > .nx(.big) > small + b(.warn/.zero)` | Same size as the VU beside it at every width. Up to 5 values. |
| Credit unit (API account) | `.unit > .lbl(.led + b.dymo SERVICE + span PLAN · STATUS) + .meters.ds > vu(RA.FUEL, needle = left/limit) + .glass.dsread` | One per paid API (DeepSeek, ElevenLabs…). Readout: big LEFT, then USED, RESET date (local time zone) with days, 7-day use, slots. Errors become one line in a `.nomon` plate that says which key permission is missing. |
| Trace strip | `RA.spark(values0to100, label)` | Amber line + fill under the meters, the history of the first meter. |
| Chips plate | `.chips > span.chip(.warn) > i(label) + value` | Small facts: LOAD, COST, BACKUP ON/OFF, FW, SNAP. |
| Sheet | `section[data-pane] > .sheet > .ttl(CAPS + span Thai) + .grid2 > div > h3(.cnt) + table.stack` | Black glass "spec sheet" for lists. On phones `.stack` rows become cards (`RA.tables()` adds labels). |
| Pills / buttons | `.pill(.warn/.bad)`, `.btn`, `.btn.o` (primary) | Inside sheets only. |
| Finish switch | `.finish > button.btn[data-finish=silver|black][aria-pressed]` | `RA.finish(name)` saves to `localStorage.ra_finish` and sets `<html data-finish>`. |

## Scales
- `RA.PCT` 0-100 with red from 80.
- `RA.FUEL` E ¼ ½ ¾ F with red below 20 % (credit, battery, quota left).
- `RA.log10(max, labels)` → `{p(v), scale}` for traffic (Mbps) and other wide ranges.
- Custom: `{ticks:[[p,'label']], minor:[p], red:p}` with p in 0..1.

## Do
- Put every number on black glass; keep the metal for labels and controls.
- Same box size for neighbours (meter + readout, lamps).
- Draw thin coloured pointers as rects; a 0-width line with an SVG filter vanishes.
- Keep rust, foxing and scratches *under* data (`z-index` of data panels 6).
- Pin rust to a fixed height (`--age-h`); a layer sized to the page moves every spot when a tab changes the page length.

## Don't
- No wood cabinet on phones (1.0.4 dropped it); no extra decoration between the keys and the data.
- No status by colour alone; no animation that loops forever (needles swing once on update).
- No real data or keys in screenshots or committed examples.
