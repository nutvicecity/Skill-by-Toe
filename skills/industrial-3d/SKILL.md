---
name: industrial-3d
description: Industrial 3D UI theme — brushed-metal grey surfaces, graphite + silver, one orange signal colour, raised pill keys with a thick bottom bevel, recessed white input wells, dark readout displays inside silver bezels with screws, LED dots and chip dials. Use whenever the user asks for a 3D / skeuomorphic / metal / industrial look, says "ธีม Industrial 3D", "ธีม 3D ส้มเทา", "แนวเครื่องจักร/ปุ่มนูน", or wants to restyle a web app, dashboard, mobile app, login page or printable document in this style. Provides design tokens, ready-to-copy CSS components, a demo template, layout/accessibility rules and a full real-world example (HydroPulse).
---

# Industrial 3D theme

Physical-control-panel look: metal-grey surfaces, graphite readouts, **one** orange accent. Things look pressable
(raised, thick bottom edge) or typed-into (recessed). Built and proven on HydroPulse (water-utility web app: admin
dashboard + GIS, collection system, staff app, meter-reading app, citizen app, login, admin page, printed bill/receipt).

## When to use
- User asks for a 3D / metal / industrial / skeuomorphic UI, or names the theme.
- Restyling an existing app: add the CSS as a **layer loaded after** the app's own CSS and override by selector — no HTML change is needed (see `references/hydropulse-theme3d.css`).
- Do NOT use when another brand/design system is named. If the user wants a dark-first or flat UI, say this theme is light-first.

## Files
- `assets/tokens.css` — tokens + components (`.i3-panel .i3-bezel .i3-display .i3-key .i3-input .i3-led .i3-chip .i3-track .i3-dial .i3-topbar .i3-seg .i3-tabbar`). Copy it; use class prefix `i3-`.
- `assets/template.html` + `assets/preview.png` — demo page of every part.
- `references/components.md` — per-component rules and mapping from common UI elements.
- `references/hydropulse-theme3d.css` — a complete 400-line real example layered over an existing app (selectors are HydroPulse-specific; copy the *patterns*, not the selectors).

## Core rules
1. **Colour:** page `#e3e6ea`; panels metal gradient `#f8f9fa→#eceef1`; graphite `#1c1f23`; orange `#f26b1d` (glow `#ffb27a`). Orange = primary action, active tab, key numbers, progress. Never decorate with it.
2. **Depth levels:** 0 recessed (inputs, tracks) · 1 sub-card · 2 panel · 3 bezel + screws (KPI, hero amount, meter display). Raised keys get `inset 0 -3px 0` bevel; pressed = `translateY(2px)` + inset shadow.
3. **Readouts:** key figures go in a dark `.i3-display` inside `.i3-bezel`, tabular numerals, orange glow. Trend colours on dark: up `#7be0a3`, down `#ff9a8f`.
4. **Keys:** silver = default, graphite = secondary/utility, orange = the single primary action per view. Destructive = red text on silver (or red gradient inside dialogs).
5. **Forms:** white wells with inset shadow; focus ring 3px solid orange; placeholders ≥ `#6b737c`.
6. **Nav:** top bar graphite with a silver lip; segmented switcher is a recessed black track with an orange active pill; mobile bottom bar graphite with orange active tab.
7. **Status ≠ colour only:** every colour state needs text or an icon (LED + label). Keep green/amber/red semantics for meaning (paid / warning / error) — don't recolour them orange.
8. **Contrast:** body text on light ≥ 4.5:1 (`#1c1f23`, `#4b5259`); orange text on light uses `#b84a07` or darker; white on orange keys only for large/bold text.
9. **Accessibility/motion:** keep visible focus rings, ≥ 44px targets (≥ 56px for elderly-user apps — keep their original sizes, change only colour/surface), honour `prefers-reduced-motion`, no theme change to print layouts unless asked.
10. **Dark mode:** this theme is light-first. When an app already has a dark theme, scope all light rules with `html:not([data-theme="dark"])` and leave dark untouched (then patch dark readability separately).

## Applying to an existing app (workflow)
1. Find the shared top bar / cards / buttons / inputs / modals CSS classes; list per page.
2. Add one `theme3d.css` loaded last; define tokens once; restyle by class (use `!important` only to beat inline styles).
3. Order of work that worked: shared bar + tokens → main work screen → mobile screens → login → printed documents → dialogs.
4. Screenshot every screen (desktop 1440 + phone) with Playwright after each step; look for: unreadable text on new dark areas, inline pastel colours, hard-coded chart colours in JS (recolour: neutral grey bars, current period orange).
5. Printed documents (invoice/receipt/bill): use `-webkit-print-color-adjust: exact`, dark header + orange rule, dark total band; warn the user that dark bands use more ink and offer an ink-saving variant.
6. Bump any service-worker cache version so installed PWAs pick up the new CSS.

## Fonts
Prompt/Kanit (Thai) or Inter + IBM Plex Sans Thai. Vendor fonts locally for offline/PWA use — sandboxes and field devices often block Google Fonts.
