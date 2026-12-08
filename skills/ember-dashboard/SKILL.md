---
name: ember-dashboard
description: Dark charcoal + ember-orange dashboard theme ("Ember"). Use whenever the user asks for a dashboard, admin panel, analytics/sales/KPI page, back-office UI, or says "ใช้ธีม Ember", "ธีม dashboard ส้มดำ", "ธีมเดิม", or wants a UI in this style. Provides design tokens, layout rules, component specs, chart styling and a ready-to-copy HTML template.
---

# Ember Dashboard Theme

A dark, warm, premium dashboard look: near-black charcoal surfaces, one bold
ember-orange accent used sparingly, soft rounded cards, and lollipop/gauge
charts. Inspired by a "small business sales dashboard" reel the user liked.

## When to use
- Any dashboard / admin / analytics / sales / finance / inventory UI.
- When the user references this theme by name (Ember, ธีมส้มดำ, ธีมเดิม).
- Do NOT use when the user names a different brand or design system.

## Files in this skill
| File | Use it for |
|---|---|
| `assets/tokens.css` | All CSS variables (colors, radius, spacing, type, shadows). Copy first. |
| `assets/template.html` | Complete working single-file dashboard (sidebar, header, KPI row, lollipop chart, wallet, gauge). Start from this and replace the data. |
| `references/components.md` | Spec of every component: sizes, states, do/don't. |
| `references/charts.md` | How to draw the charts in this style (SVG, Chart.js, Recharts). |
| `assets/preview.png` | Screenshot of the template — show the user what the theme looks like. |
| `references/motion.md` | Micro-interactions: sliding pill nav, count-up numbers, chart draw-in. |

## Workflow
1. Read `assets/tokens.css` and `references/components.md`.
2. Copy `assets/template.html` as the starting point (single file, no dependencies).
   For React/Vue/Tailwind, port the tokens — see "Framework ports" in `components.md`.
3. Replace brand name, nav items, KPIs and data with the user's domain. Keep the layout grid.
4. Apply the rules below; check the "Quality checklist" before delivering.

## Core rules (the look in 10 lines)
1. **Background layers**: app `--bg` (#0E0F10) → panels `--surface` (#1C1E20) → inner `--surface-2` (#26282A) → hover `--surface-3` (#303234). Never pure black cards, never light mode unless asked.
2. **One accent**: ember orange `--accent` (#F46232). Use it for: the active nav item, the hero KPI card (gradient), primary buttons, highlighted chart series, small badges. Everything else is neutral gray. Accent covers ≤ 10% of the screen.
3. **Hero card**: the first KPI is filled with `--accent-gradient` and white text; others are `--surface` cards with a sparkline.
4. **Radius**: cards 20px, inner blocks 14px, buttons/inputs 12px, chips/pills full round.
5. **Borders** are hairlines `rgba(255,255,255,.06)`; depth comes from surface steps plus a soft shadow, not outlines.
6. **Type**: rounded geometric sans (`Outfit`, fallback `Plus Jakarta Sans`, `Inter`, system). Big numbers 28–40px weight 600 with tabular numerals; labels 12–13px muted.
7. **Status colors** only in tiny badges: up `--pos` green, down `--neg` red, both on 15% tinted backgrounds.
8. **Charts**: lollipop bars (thin stem + round head) in accent for "hit target", gray for "missed"; dashed accent target line with an orange value tag on the y-axis; radial tick gauge for progress.
9. **Layout**: 248px sidebar + main area; main = header row, greeting block, then 12-col grid: 4 KPI cards (span 9) + wallet card (span 3), big chart (span 9) + target gauge (span 3).
10. **Density**: 16–24px gaps, 20–24px card padding, generous whitespace; no gridline clutter (≤ 5 faint gridlines).

## Quality checklist
- [ ] Only one saturated hue (orange) besides tiny green/red badges and chart series dots.
- [ ] Text contrast ≥ 4.5:1 (muted text `--text-2` on `--surface` passes).
- [ ] Numbers use `font-variant-numeric: tabular-nums`.
- [ ] Active nav = orange filled pill; others = muted icon + label, count badges right-aligned.
- [ ] Hover states lift surfaces one step (`--surface-3`), not color change.
- [ ] Works at ≥ 1280px; collapses to single column under 900px (template already handles it).
