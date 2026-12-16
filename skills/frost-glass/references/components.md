# Frost Glass — component reference

| UI element | Treatment | Class |
|---|---|---|
| Page | `#E8E9EC` + white radial at top | `body.fg` |
| Any glass surface | clear glass + rim + soft shadow | `.fg-glass` |
| Primary button | soft-blue glass gradient + blue glow | `.fg-btn.primary` |
| Secondary button | frosted white glass | `.fg-btn` |
| Tertiary button | clear glass | `.fg-btn.ghost` |
| Search | clear glass pill, 64px, magnifier icon left | `.fg-search` |
| Text input | clear glass pill, 56px | `.fg-input` |
| Segmented control | frosted pill; selected half tinted blue | `.fg-seg` |
| Switch | glass track; white knob off, blue knob on | `.fg-switch` |
| Tab bar / pill nav | clear glass pill, thin dividers, blue bar under active | `.fg-tabbar` |
| Card | big clear glass slab, 30px radius | `.fg-card` |
| Inner tile / list row | smaller radius, lighter shadow | `.fg-card.inner` |
| Modal | `.fg-card` over backdrop `rgba(232,233,236,.55)` + `backdrop-filter: blur(8px)` | |
| Toast | `.fg-glass` pill, 44px, bottom centre | |

## Markup

```html
<button class="fg-btn primary">Continue</button>
<button class="fg-btn">Cancel</button>

<label class="fg-search">
  <svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
    <circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg>
  <input type="search" placeholder="Search" aria-label="Search">
</label>

<div class="fg-seg" role="tablist" aria-label="Range">
  <button role="tab" aria-selected="true">Today</button>
  <button role="tab" aria-selected="false">Week</button>
</div>

<label class="fg-switch">
  <input type="checkbox" role="switch" checked><span class="fg-switch-track"></span>Notifications
</label>
<!-- add class="row" to the label for label-beside-switch -->

<nav class="fg-tabbar" aria-label="Main">
  <a href="/" aria-current="page">Home</a><a href="/library">Library</a><a href="/profile">Profile</a>
</nav>

<article class="fg-card">
  <h2>Recommendations</h2>
  <p>Latest updates picked for you.</p>
</article>
```

## Sizes
| Part | Height | Padding | Font |
|---|---|---|---|
| Button | 56 (sm 44) | 0 34px | 19px / 600 |
| Search | 64 | 0 24px | 20px / 400 |
| Segmented | 56 | 0 26px per segment, min 110px | 19px / 500 (selected 600) |
| Switch track / knob | 48×84 / 38 | 5px inset | label 15px / 500 |
| Tab bar | 56 | items 0 22px | 18px / 500 (active 600) |
| Card | auto | 30px 34px | title 26/600, body 18/1.5 |

## Framework ports

**Tailwind** (`tailwind.config.js` → `theme.extend`):
```js
colors: { page: '#E8E9EC', ink: '#121418', 'ink-2': '#4F5662', 'ink-3': '#6B7280',
          accent: '#6E93D6', 'accent-ink': '#2F5BA8' },
borderRadius: { glass: '30px' },
backdropBlur: { glass: '18px' },
boxShadow: { glass: 'inset 0 1.5px 0 rgba(255,255,255,.95), inset 0 -2px 3px rgba(40,50,70,.06), inset 0 0 0 1.5px rgba(255,255,255,.55), 0 1px 2px rgba(30,40,60,.06), 0 10px 28px -6px rgba(30,40,60,.16)' }
```
Glass surface: `bg-white/40 backdrop-blur-glass backdrop-saturate-150 border border-slate-400/30 shadow-glass rounded-full`.
Primary: add `bg-gradient-to-b from-[rgba(160,190,238,.78)] to-[rgba(116,154,218,.70)]`.

**React / Vue:** import `tokens.css` once at the app root and use the `fg-` class names; for CSS-in-JS read the `--fg-*` variables instead of copying hex values.

**SwiftUI / native iOS:** use `.ultraThinMaterial` / `.regularMaterial` with `Capsule()` shapes, a white 1pt top stroke and the same blue `#6E93D6`.

## Do / don't
- ✅ Leave space around glass (28–34px gaps) so the rims and shadows read.
- ✅ Put glass over something soft (grey, gentle gradient, blurred photo).
- ❌ Glass on glass on glass — max two layers (card + controls inside it).
- ❌ Pure white text on clear glass in light mode; saturated accents other than the one blue.
- ❌ Hard 1px dark borders — the edge is light, not dark.
- ❌ Small grey text on glass over a photo without raising the fill.
