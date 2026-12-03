# Accessibility verification map

Target WCAG 2.2 AA. This map is not exhaustive; assess all applicable A/AA criteria and full processes against the [normative standard](https://www.w3.org/TR/WCAG22/). Automated tools alone cannot establish conformance. Sources checked 2026-12-03.

| Area | Evidence to collect |
| --- | --- |
| Semantics and alternatives | Structure, labels, meaningful sequence, image alternatives; media alternatives when applicable |
| Keyboard | Complete critical tasks, no traps, sensible focus order and visible focus |
| Forms | Instructions, identified errors, recovery, prevention for consequential submissions |
| Feedback | Accessible names/roles/values and announcements for relevant status changes |
| Adaptation | Text resizing/spacing, orientation, color-independent meaning |
| Interaction | Drag alternatives, cancellation, redundant-entry handling, consistent help |
| Motion | Flashing limits, pause/stop controls where applicable; reduced motion as a toolkit requirement |

## Specific measurements

- Text: 4.5:1 normally, 3:1 for large text (at least 18pt regular or 14pt bold). Evaluate actual size/weight; exceptions include logos and inactive controls. Do not round up a failing value. [Contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).
- Relevant non-text boundaries/graphics require 3:1 under SC 1.4.11; not every decorative border must contrast.
- Reflow: test vertical content at 320 CSS px, or horizontal-writing flow at 256 CSS px height, without losing content/function or requiring two-axis scrolling, except inherently two-dimensional content. A table exception does not exempt its surrounding controls. [Reflow guidance](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html).
- Pointer targets: 24×24 CSS px under 2.5.8, with spacing, equivalent-control, inline, user-agent and essential exceptions. Record the applicable exception and geometry. 44×44 is an enhanced target, not the universal AA minimum. Native platforms use their own units and guidance. [Target guidance](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html).
- AA focus must not be entirely obscured by author-created content. Aim for full visibility as a usability improvement; do not confuse enhanced criteria with AA. Test sticky headers and overlays. [Focus guidance](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html).
- Authentication: support assistance such as password managers and paste; evaluate permitted alternatives/exceptions instead of assuming password login is prohibited. [Authentication guidance](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html).

For custom widgets, consult the relevant [APG pattern](https://www.w3.org/WAI/ARIA/apg/patterns/) for keyboard and semantic behavior. APG is implementation guidance, not a separate conformance certificate. Record actual browser/AT/device, tested route/state, outcome and unresolved gaps.
