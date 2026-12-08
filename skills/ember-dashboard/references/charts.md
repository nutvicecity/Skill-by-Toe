# Ember — Chart styling

General rules
- Background = card surface; no chart frame. ≤ 5 gridlines, color `--grid` (white 5%).
- Axis labels 10.5px `--text-3`, compact money format (`£2.5k`). No axis lines.
- Highlight what matters in `--accent`; everything else `--series-miss` (#5A5D61) or `--text-2`.
- The latest / current point is a white dot.
- Animate in once (draw/grow ~0.9s `cubic-bezier(.22,1,.36,1)`, 35ms stagger).

## 1. Lollipop "against target" (signature chart)
- Each period = thin vertical stem (3–4px, round cap) + round head (r 6, r 4 when > 20 bars).
- Stem uses a vertical gradient from solid color at the head to 12% opacity at the baseline
  (`gradientUnits="userSpaceOnUse"` — objectBoundingBox fails on zero-width lines).
- Value ≥ target → accent, with a 4px `rgba(244,98,50,.35)` halo ring on the head. Below → gray.
- Target: dashed accent line (`4 5`, 70% opacity) + a filled accent tag on the y-axis with the value in white 10.5px/600. Hide the y-tick label that collides with it.
- Above the chart: a stats strip (big total 32px + 3 small stat pairs) and legend/filter chips.
- Code: `drawLolli()` in `assets/template.html`.

## 2. Sparkline (KPI cards)
- 90×28, smooth cubic path, stroke 1.8 `--text-2` (white on hero card). No fill, no dots.

## 3. Area spark (wallet / balance)
- White line + white→transparent (18%→0) vertical fill, white end dot r 3.5.

## 4. Radial tick gauge (progress to goal)
- 60 short radial ticks (inner r 78, outer r 94 in a 200 box), 270° sweep starting at −225°.
- Filled ticks = accent, rest = `--surface-3`. Center: % at 34px/600 + 11px caption.
- Side list of 3 stats; the positive forecast value in `--pos`.

## 5. Progress ring (small)
- 44px, 4px stroke, accent on `--surface-3`, round cap, starts at 12 o'clock.

## Library recipes
**Chart.js** (bar as lollipop):
```js
Chart.defaults.color = "#6E7175"; Chart.defaults.font.family = "Outfit";
Chart.defaults.borderColor = "rgba(255,255,255,.05)";
// dataset: type 'bar', barThickness 4, borderRadius 4,
// backgroundColor: ctx => ctx.raw >= target ? "#F46232" : "#5A5D61"
// + a 'scatter' dataset on the same values, pointRadius 6, same colors (the heads)
// target line: chartjs-plugin-annotation, borderDash [4,5], borderColor "#F46232"
```
**Recharts**:
```jsx
<BarChart data={d}><CartesianGrid vertical={false} stroke="rgba(255,255,255,.05)"/>
  <YAxis axisLine={false} tickLine={false} tick={{fill:"#6E7175",fontSize:10.5}}/>
  <ReferenceLine y={target} stroke="#F46232" strokeDasharray="4 5"/>
  <Bar dataKey="v" barSize={4} shape={<Lollipop target={target}/>}/>
</BarChart>
```
(`Lollipop` = custom shape rendering a `<line>` + `<circle>` colored by `v >= target`.)

**Multi-series** (channels): use `--series-1..4` in that order; keep accent for the main series.
