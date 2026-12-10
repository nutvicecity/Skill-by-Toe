# Industrial 3D — component reference

| UI element | Treatment | Class / recipe |
|---|---|---|
| Page | `#e3e6ea` + soft white radial at top | `body.i3` |
| Card / panel | metal gradient, 22px radius, shadow-2 | `.i3-panel` |
| KPI / amount / meter number | dark display in silver bezel + 2 screws, orange glowing digits | `.i3-bezel > .i3-display` |
| Primary button | orange gradient key, bevel-signal | `.i3-key.signal` |
| Secondary | silver key | `.i3-key` |
| Utility / sync / back | graphite key | `.i3-key.dark` |
| Text input / select | white well, inset shadow, orange focus ring | `.i3-input` |
| Toggle / chip | silver chip; active = graphite with orange text | `.i3-chip(.dark)` |
| Progress / bar | recessed track, orange fill with glow | `.i3-track > i` |
| Gauge | ticked ring + silver hub | `.i3-dial` |
| Status | LED dot + text label | `.i3-led(.warn/.off)` |
| Top bar | graphite key gradient, silver lip under it | `.i3-topbar` |
| Tab switcher | recessed black track, orange active pill | `.i3-seg` |
| Mobile bottom nav | graphite bar, orange active tab | `.i3-tabbar` |
| Table header | metal strip `#f1f2f4→#dfe2e6`, bottom border `#b9bec5` | |
| Modal / dialog | panel with double rim `0 0 0 5px #d5d9de, 0 0 0 6px #fff`, graphite header, backdrop `rgba(20,23,27,.72)` | |
| Map controls (Leaflet) | silver keys, orange on hover | `.leaflet-bar a` |
| Chart | neutral grey series, current period orange, alert red | |

## Mobile app specifics
- Numeric keypad: silver keys (`.i3-key` look), clear/delete graphite, save = orange; entry display = dark display with glowing digits.
- Cards with a "next/selected" state: orange 2px border + 3px tint ring, not fill.

## Print documents
Header: graphite gradient + 1.2mm orange rule; table header `#dfe2e6`; grand total row dark band with orange amount; `print-color-adjust: exact`.
