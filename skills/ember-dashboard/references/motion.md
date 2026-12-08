# Ember — Motion

Easing: `--ease-out` `cubic-bezier(.22,1,.36,1)` for arrivals, `--ease-io`
`cubic-bezier(.65,0,.35,1)` for stretches. Respect `prefers-reduced-motion`
(template disables all transitions).

## 1. Sliding nav pill — "leading edge first, trailing edge catches up"
The active highlight is one absolutely positioned pill behind the nav links.
When the selection changes it moves in two phases:
1. **Stretch** (~0.22s, ease-io): the edge in the direction of travel jumps to the
   new item while the other edge stays — the pill becomes tall and covers both.
2. **Catch up** (~0.3s, ease-out, starts at 200ms): the trailing edge follows, pill
   ends exactly over the new item.

Vanilla implementation: `moveNav()` in `assets/template.html` (animates `top`/`height`).

GSAP version (as in the original reel, using clip-path on a full-height pill):
```ts
// the leading edge goes first, the trailing edge catches up
const vertical = Math.abs(to.t - prev.t) > Math.abs(to.l - prev.l);
const fwd = vertical ? to.t > prev.t : to.l > prev.l;
const [lead, trail] = vertical ? (fwd ? ['b','t'] : ['t','b']) : (fwd ? ['r','l'] : ['l','r']);
const st = { ...prev };
const paint = () => gsap.set(pill, { clipPath: clip(st) }); // inset(t r b l round 12px)
gsap.to(st, { [lead]: to[lead],  duration: 0.36, ease: 'power3.out',   onUpdate: paint });
gsap.to(st, { [trail]: to[trail], duration: 0.45, ease: 'power3.inOut', onUpdate: paint, delay: 0.08 });
```
Same idea works for the segmented control (horizontal).

## 2. Number count-up
All big numbers count from 0 in ~1.1s with ease-out-quart; keep decimals/prefix.
`countUp(node, value, {d, prefix, suffix})` in the template.

## 3. Chart entrance
- Lollipops: stems grow from baseline + heads rise, 0.9s, 35ms stagger left→right.
- Sparklines: stroke-dashoffset draw, 1.2s.
- Gauge ticks: fade in one by one, 14ms stagger.
- Progress bars/rings: width/dashoffset transition 1.2s.

## 4. Hover / press
- Cards & ghost buttons: background steps up one surface level (0.2s).
- Primary buttons: glow grows on hover, `translateY(1px)` on press.
- No scale-up bounces, no color shifts on hover except text muted → primary.
