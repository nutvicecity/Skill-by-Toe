---
name: frost-glass
description: Frost Glass UI theme — soft frosted-glass (glassmorphism / "liquid glass") controls on a light grey page: thick rounded translucent rims with white highlights, soft shadows, low contrast, pill shapes and one soft-blue accent. Use whenever the user asks for a glass / frosted / glassmorphism / iOS-like translucent look, says "ธีมกระจก", "ธีมกระจกใส", "ธีม Frost Glass", "ปุ่มกระจกฟ้าขาว", or wants a web app, mobile app, settings screen, landing page or component kit in this style. Provides design tokens, ready-to-copy CSS components (button, search, segmented control, switch, tab bar, card), a demo template, dark mode, and accessibility fallbacks.
---

# Frost Glass theme

Calm, premium, Apple-like glass: everything is a pill or a big rounded slab of frosted glass sitting on a pale
grey page. Depth comes from a bright top rim, a faint inner lower edge and a soft drop shadow — not from colour.
**One** accent: soft blue, used for the primary button, the selected segment and an "on" switch.

## When to use
- User asks for glass / frosted / glassmorphism / translucent / iOS-style UI, or names the theme.
- Settings screens, mobile apps, small dashboards, landing pages, login cards, component kits.
- Do NOT use when another brand/design system is named, or for dense data tables (glass hurts scanning — use a solid `.fg-card.inner` with `--fg-glass-solid` there).

## Files
- `assets/tokens.css` — tokens + components. Copy it; class prefix `fg-`, put `class="fg"` on `<body>`.
  Components: `.fg-btn(.primary/.ghost/.sm)` `.fg-search` `.fg-input` `.fg-seg` `.fg-switch` `.fg-tabbar` `.fg-card(.inner)` `.fg-glass` (bare material).
- `assets/template.html` — demo of every part, laid out like the reference kit (2 buttons, search, segmented + switch, tab bar + switch, card, card on a colour backdrop). Works with dark mode.
- `references/components.md` — markup for each component, sizes, states, framework ports (Tailwind / React), do & don't.

## Core rules
1. **Page:** `#E8E9EC` with a soft white radial at the top. Glass needs something behind it; on plain grey the look comes from rims + shadow, so never drop `--fg-shadow`. A blurred colour field behind a hero card is optional.
2. **Material:** fill `rgba(255,255,255,.38)` (clear) or `.62` (frosted, secondary button / segment off), `backdrop-filter: blur(18px) saturate(160%)`, 1px hairline `rgba(160,168,180,.35)`, shadow stack = top inset highlight + inner lower edge + 1.5px inner rim + soft drop.
3. **Shape:** every control is a full pill (`999px`); cards 30px; inner blocks 18px. Heights: 56px buttons/segmented, 64px search, ≥ 44px anything tappable.
4. **Accent:** soft blue only — primary button glass gradient `rgba(160,190,238,.78)→rgba(116,154,218,.70)`, selected segment `rgba(124,160,222,.42)`, switch knob `#6E93D6`. One primary per view. Blue *text* uses `#2F5BA8`.
5. **Text:** near-black `#121418` on glass, secondary `#4F5662`, placeholder/icons `#6B7280`. Buttons/labels 600 weight, 16–20px; card title 26px/600; body 18px/1.5. System SF stack (`-apple-system`, `SF Pro Text`, `Inter`) + `IBM Plex Sans Thai` / `Noto Sans Thai` for Thai.
6. **States:** hover lifts 1px; press = `translateY(1px)` + inset shadow; selected = blue tint, never a colour change of the text alone; disabled 45% opacity.
7. **Switch:** glass track 84×48, white knob off → blue knob slid right on. Always has a visible text label (e.g. "Notifications").
8. **Tab bar:** one glass pill, items split by thin 1px dividers; active = darker 600 text + short blue bar under it (`aria-current="page"`).
9. **Low contrast is the style, not the text:** keep text contrast ≥ 4.5:1 against the *lightest* thing that can sit behind the glass. If a colourful/photo background is busy, raise the fill to `.62`+ or use the solid fallback.
10. **Dark mode:** included. Follows the OS automatically; force with `<html data-theme="dark">`, opt out with `data-theme="light"`. Dark page `#15171B`, glass `rgba(255,255,255,.06)`, rim `rgba(255,255,255,.16)`, accent `#8AB0F0`.

## Accessibility (built into tokens.css)
- Focus ring: white 3px gap + 3px blue (`--fg-focus`) on every button, search, segment, tab and switch (`:focus-visible`).
- `prefers-reduced-transparency: reduce` and browsers without `backdrop-filter` → solid `#F5F6F8` surfaces.
- `forced-colors: active` → real borders. `prefers-reduced-motion` → no transitions.
- Use real controls: `<button>`, `<input type="search">`, `<input type="checkbox" role="switch">` inside the label, `role="tablist"`/`aria-selected` for segments, `<nav>` + `aria-current` for the tab bar.

## Workflow
1. Copy `assets/tokens.css` (or port the variables — see `references/components.md` → Framework ports).
2. Start from `assets/template.html`; swap labels and content, keep sizes and spacing (gaps 28–34px, generous padding).
3. Restyling an existing app: load tokens.css last and map its buttons/inputs/cards/nav to the `fg-` classes (or copy the rules onto its selectors).
4. Check: only one blue thing that shouts per view · every control a pill · text readable over the busiest background · focus rings visible · test at 390px and 1280px · test dark mode.
