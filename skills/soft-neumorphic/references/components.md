# Soft Neumorphic — component reference

## Tokens at a glance
| Group | Tokens |
|---|---|
| Surface | `--nm-bg #ece5d9` · `--nm-bg-hi #f3eee5` · `--nm-bg-lo #e1d8c9` |
| Text | `--nm-ink #1f1b16` · `--nm-muted #6b645a` · `--nm-disabled #d9d1c4` / `--nm-disabled-ink #8d857a` |
| Accent | `--nm-teal #0b5058` · `-hi #1a6a72` · `-lo #073c43` · `--nm-teal-soft #5a8d91` · `--nm-teal-tint #7ba1a4` |
| Status | `--nm-ok #2f7d57` · `--nm-warn #b8832f` · `--nm-bad #b3382c` · `--nm-tooltip #403b35` |
| Elevation | `--nm-e1`…`--nm-e5`, `--nm-inset`, `--nm-pressed`, `--nm-teal-raised`, `--nm-teal-pressed` |
| Radius | `--nm-r4/8/12/16/24`, `--nm-pill` |
| Border | `--nm-b1` 1px thin · `--nm-b2` 2px regular · `--nm-b4` 4px thick |
| Spacing | `--nm-s1…s6` = 4·8·12·16·24 (controls 16 / navigation 24 / data 24 / feedback 8) |
| Icon | `.nm-icon` (20) · `.sm` (16) · `.lg` (24), stroke 2 |

## Mapping
| UI element | Class / recipe |
|---|---|
| Page | `body.nm` |
| Layers | `.nm-base .nm-raised .nm-inset .nm-pressed`; elevation helpers `.nm-e2 .nm-e4 .nm-e5` |
| Primary button | `.nm-btn` (busy: add `.is-pressed` + `<i class="nm-spin">`; disabled: `disabled`) |
| Secondary button | `.nm-btn.secondary` |
| Text field | `.nm-field > .nm-label + .nm-input + .nm-help/.nm-error`; error: `aria-invalid="true"` |
| Checkbox / radio | `<label class="nm-check"><input type="checkbox">…` / `.nm-radio` |
| Switch | `<label class="nm-switch"><input type="checkbox" role="switch"><span>ON</span></label>` |
| Slider | `<input class="nm-slider" type="range" style="--v:75%">`; update `--v` on `input` |
| Tabs | `.nm-tabs > button[aria-selected]` (inset track, raised active tab) |
| Breadcrumbs | `nav.nm-crumbs` with `a`, `<i>/</i>`, `[aria-current="page"]` |
| Pagination | `.nm-pager > button` (`aria-current="page"` = teal) |
| Stepper | `ol.nm-steps > li.done / li.current` |
| Card | `.nm-card` |
| List | `ul.nm-list > li[aria-selected]` (selected = inset) |
| Badge | `.nm-badge` (`.solid .ok .warn .bad`) |
| Avatar | `.nm-avatar` (`.ring` = active/online) |
| Tooltip | `.nm-tooltip` |
| Table | `.nm-table` (header = raised strip) |
| Modal | `.nm-backdrop > .nm-modal[role=dialog]`; confirm = secondary + primary buttons |
| Toast | `.nm-toast` (`.info`, `.error`), `role="status"` |
| Alert banner | `.nm-alert[role=alert]` |
| Progress | `.nm-progress > i` · spinner `.nm-spin` · loading `.nm-skeleton` |
| Empty state | `.nm-empty` (dashed 2px border + icon + one clear action) |

## Notes
- Destructive confirm: keep the teal primary on the *safe* outcome when possible; if the destructive button is primary (as in the kit) label it with the verb ("Delete") and use a warn-coloured icon in the modal.
- Large dark/solid areas are rare: only primary buttons, current page, alert banner, tooltip.
- Print: drop shadows, use 1px `--nm-line` borders.
