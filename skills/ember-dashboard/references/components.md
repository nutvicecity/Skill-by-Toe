# Ember — Component specs

All values reference tokens in `assets/tokens.css`. The working version of
every component is in `assets/template.html`; copy from there.

## Layout
```
┌──────────┬──────────────────────────────────────────────────────────┐
│ Sidebar  │ Topbar: search (≤460px) · · · date · icon btns · user    │
│ 248px    │ Greeting: small hello / H1 36px / summary line · actions │
│          ├───────────────────────────────────────┬──────────────────┤
│ brand    │ KPI row: hero(1.25fr) + 3 × 1fr        │ Wallet card      │
│ + New    ├───────────────────────────────────────┤                  │
│ SELL     │ Big chart card (lollipop)              ├──────────────────┤
│ nav…     │                                        │ Target gauge     │
│ MONEY    │                                        │                  │
│ …        │  (left column = span 9)                │ (span 3)         │
│ Today ◔  │                                        │                  │
└──────────┴───────────────────────────────────────┴──────────────────┘
```
- App padding 12px, gap between sidebar and main 12px; inside main `--gap` 20px.
- Two flex columns inside a 12-col grid (left span 9, right span 3) so the right
  cards don't force KPI cards to stretch. Last card in each column `flex:1`.
- < 1200px: columns stack, KPIs become 2×2. < 900px: sidebar on top, 1 column.

## Sidebar
- Panel: `--surface`, hairline border, radius `--r-card`, sticky full-height.
- Brand: 36px logo tile filled with `--accent-gradient` + `--shadow-accent`, name 17px/600, sub 11px `--text-3`, collapse icon-button at right.
- "+ New" button: `--surface-2`, full width, kbd hint at right.
- Section labels: 10.5px uppercase, letter-spacing .08em, `--text-3`.
- Nav item: 10px 12px padding, 18px line icon, label 500 `--text-2`; hover → `--text`.
- **Active item**: orange gradient pill (absolutely positioned, slides — see motion.md), white text.
- Count badge: pill 20px tall, `--surface-3` bg; on active → white 22% bg.
- Footer widget "Today so far": `--surface-2` block, 44px progress ring (accent on `--surface-3`), value 17px/600.

## Topbar
- Search: `--surface`, radius `--r-ctrl`, placeholder `--text-3`, ⌘K kbd chip.
- Date: 7px accent dot with 4px `--accent-soft` halo + weekday/date text.
- Icon buttons: 38px square, `--surface`, notification dot = accent with surface-colored ring.
- User chip: avatar 30px radius 9px (peach→orange gradient), name 13px/500, role 11px.

## Greeting block
- Hello line 13px `--text-3` → H1 36px/600, letter-spacing −.02em → summary 14px `--text-2` (facts joined by " · ").
- Right side: ghost button + primary button.

## Buttons
| Variant | Style |
|---|---|
| Primary | `--accent-gradient`, white, `--shadow-accent`, hover = bigger glow |
| Ghost | `--surface` + hairline border, hover `--surface-3` |
| Soft | `--accent-soft` bg, `--accent-hi` text (secondary warning/action) |
Radius `--r-ctrl`, padding 11px 16px, 18px icon + 8px gap, `:active` translateY(1px).

## Cards
- `--surface`, 1px `--line` border, radius `--r-card`, padding `--pad`, `--shadow-card`.
- Header: 18px icon + 13px/500 label (`--text-2`) or 16px/600 title.
- Wallet-type feature card: add `radial-gradient(… rgba(244,98,50,.18) …)` glow in the top-right corner.

## KPI card
- Label row → value 30px/600 tabular → footer: delta chip + sparkline (90×28, `--text-2` stroke 1.8).
- **Hero KPI** (only one per row, first position): accent gradient fill, white text, value 36px, white 22% chips, thin white progress bar (5px) for % of goal.
- Delta chip: `▲ 1.8%` green on `--pos-soft`, `▼ 3.4%` red on `--neg-soft`, 11.5px/600, pill.

## Segmented control
- Track `--surface-2`, padding 4px; selected = light pill (#F4F4F5) with dark text that slides between options.

## Legend / filter chips
- `--surface-2`, radius `--r-ctrl`, 8px rounded-square color dot + label. Active chip ("All") = accent gradient.

## Framework ports
**Tailwind** (`tailwind.config.js` → `theme.extend`):
```js
colors: {
  bg: "#0E0F10", surface: { DEFAULT: "#1C1E20", 2: "#26282A", 3: "#303234" },
  ink: { DEFAULT: "#F4F4F5", 2: "#A1A3A7", 3: "#6E7175" },
  ember: { DEFAULT: "#F46232", hi: "#FF7A45", deep: "#C9461A" },
  pos: "#3DD68C", neg: "#F0524F",
},
borderRadius: { card: "20px", inner: "14px", ctrl: "12px" },
fontFamily: { sans: ["Outfit", "Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"] },
boxShadow: { ember: "0 12px 30px -8px rgba(244,98,50,.35)" },
backgroundImage: { ember: "linear-gradient(135deg,#FF7A45 0%,#F46232 45%,#D9481B 100%)" },
```
**shadcn/ui**: set `--background` 210 6% 6%, `--card` 210 6% 12%, `--primary` 15 90% 58%, `--primary-foreground` 0 0% 100%, `--muted` 210 4% 16%, `--muted-foreground` 220 3% 64%, `--border` 0 0% 100% / .06, `--radius` 1.25rem.
**React/Vue**: import `tokens.css` once at app root; components use `var(--…)` only.

## Don't
- No second accent hue for UI chrome (blue/purple buttons etc.).
- No light gray cards on dark bg, no thick borders, no heavy gridlines.
- Don't fill more than one KPI with orange.
- Don't use pure #000 or pure #FFF backgrounds.
