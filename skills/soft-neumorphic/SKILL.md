---
name: soft-neumorphic
description: Soft Neumorphic UI theme — warm cream surface (#ece5d9), shapes that are pushed out (raised) or pressed in (inset) using paired light/dark shadows, ONE deep-teal accent (#0b5058), pill buttons, inset text fields, soft toasts and modals. Use whenever the user asks for a neumorphic / soft-UI / clay / cream-and-teal look, says "ธีม Soft Neumorphic", "ธีมครีมเขียวหม่น", "นีโอมอร์ฟิก", "ปุ่มนูนจมสีครีม", or wants a design system / UI kit (foundations, controls, navigation, data display, feedback) restyled in this style. Provides design tokens, ready-to-copy CSS components, a demo template + preview, and usage/accessibility rules.
---

# Soft Neumorphic theme

Derived from a UI-kit sheet (Foundations · Controls · Navigation · Data display · Feedback). Everything is cut from one cream
material: elements either **rise** from it (light shadow top-left, dark shadow bottom-right) or are **pressed into** it.
The only colour is deep teal.

## Files
- `assets/tokens.css` — tokens + components, class prefix `nm-` (`body.nm` for the page). Copy it as-is.
- `assets/template.html` + `assets/preview.png` — every part on one page.
- `references/components.md` — token table, per-component recipes, mapping from common UI elements.

## Core rules
1. **Palette:** surface `#ece5d9` (hi `#f3eee5`, lo `#e1d8c9`) · ink `#1f1b16` · muted `#6b645a` · teal `#0b5058` (hi `#1a6a72`, lo `#073c43`) · soft teal `#5a8d91` (info) · tint `#7ba1a4` (badge). Shadow pair: light `rgba(255,255,255,.88)`, dark `rgba(140,115,80,.30)` — dark is warm brown, never grey/black.
2. **Four layers:** base (flat) · raised (clickable/cards) · inset (inputs, tracks, tab bar, selected list row) · pressed (active state of a raised thing: darker fill `#e1d8c9` + deep inset).
3. **Elevation 1–5:** flat · hover · raised · modal · popover. Higher = bigger blur + offset. Always keep the light/dark pair symmetrical; light source is **top-left** everywhere.
4. **Teal = the one thing to act on:** primary button, checked controls, current page/step, progress fill, alert banner. Do not use it for decoration. Info toast uses soft teal `#5a8d91`; success/warn/error keep their own meaning colours.
5. **Radius scale** 4·8·12·16·24 + pill. Buttons/badges/switch/slider = pill; inputs/tabs/toasts = 12; cards/lists = 16; modals = 24. **Borders** 1 (hairline) · 2 (focus/error/stepper) · 4 (toast accent). **Spacing** 4px grid; controls 16, navigation/data 24, feedback 8.
6. **Icons:** 16 / 20 / 24 px, outline, stroke 2, round caps, `currentColor` (teal on cream).
7. **States:** primary → hover brightness + 1px lift → pressed `--nm-teal-pressed` (spinner + "Sending…" while busy) → disabled flat taupe `#d9d1c4` with `#8d857a` text. Inputs: inset well → focus 2px teal border + soft ring → error 2px red + message text.
8. **Accessibility:** neumorphism has weak edge contrast, so (a) never rely on shadow alone for state — checked/selected also changes colour (teal) or shows an icon; (b) text ≥ 4.5:1 (`#1f1b16`/`#6b645a` on cream pass; `#8d857a` is for disabled only); (c) every control keeps a visible focus ring `--nm-focus` (2px bg gap + 2px teal); (d) targets ≥ 44px (inputs/primary) — small 36px buttons only inside dense cards; (e) status = icon/text + colour; (f) honour `prefers-reduced-motion`.
9. **Light-first.** For dark mode swap `--nm-bg*` to a dark warm grey (`#2a2622`), light edge `rgba(255,255,255,.06)`, dark edge `rgba(0,0,0,.5)` and keep teal lighter (`#3a9aa4`); verify contrast again.
10. **Don't:** stack more than two nested raised levels, put raised cards on inset wells, use pure white/black, mix in a second accent colour.

## Applying to an existing app
1. Load `tokens.css` last; set `class="nm"` on `<body>`; map existing classes to `.nm-*` (see `references/components.md`) or restyle by selector with the tokens.
2. Replace hard-coded greys/blues with tokens; charts: neutral taupe series, current/primary series teal.
3. Screenshot desktop + phone; check the faint-edge elements (cards on cream) still read, and text contrast on raised surfaces.

## Fonts
Prompt (Thai) or Inter + IBM Plex Sans Thai, weight 400/600/700. Vendor locally for offline use.
