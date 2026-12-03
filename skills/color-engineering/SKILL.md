---
name: color-engineering
description: Build semantic palettes and theme-specific contrast evidence when choosing or auditing interface colors.
metadata:
  version: "0.2.0"
---

# Color Engineering

## Activation and responsibility

Build semantic palettes and theme-specific contrast evidence when choosing or auditing interface colors. Read the project's DESIGN.md and existing implementation first. Use this specialist only for the affected scope; route cross-disciplinary changes through the master.

## Decision rules

Apply project evidence and the product contract before defaults. Separate mandatory requirements, contextual heuristics and subjective recommendations. Preserve business logic, API/authorization contracts and backend behavior. Document consequential deviations; do not invent approval, research or validation.

## Workflow


1. Inspect identity and existing tokens. Assign canvas, surface, elevated surface, text primary/secondary/muted, border, accent, focus, success, warning, error, information and disabled roles. Maintain text-on-color pairs, not isolated swatches.
2. Use 60-30-10 as an optional composition heuristic. Status and data colors, high-contrast needs and brand contexts can justify different proportions. Never score pixel percentages as correctness.
3. Check actual foreground/background pairs for each state and theme. Resolve opacity, overlays, images and gradients against the rendered background; sample worst-case areas. The bundled checker only accepts opaque sRGB hex and cannot prove rendered compliance.
4. Keep status distinguishable through text, shape or icon labels. Account for color-vision differences and forced-colors modes. A disabled look must not conceal explanatory text.
5. Report measured ratios, applicable category, theme, state and evidence. Never round a failing ratio up to a pass.

See [semantics](../../references/color-semantics.md), [accessibility checklist](../../references/wcag-checklist.md), [token template](../../templates/DESIGN-TOKENS.json) and [contrast tool](../../tools/contrast-checker/README.md). Deliver token mapping and a contrast-pair matrix, with rendered verification gaps.

## Output contract and validation

Return the task-specific deliverables described above with affected components/states, rationale, source evidence and unresolved assumptions. For findings use the [audit contract](../../templates/DESIGN-AUDIT.md): rule, location, evidence, impact, severity, confidence and remediation.

Validate against the project's DESIGN.md and declared acceptance checks. Record executed methods and artifacts, applicable exclusions and not_run checks. Do not claim independent approval for self-review or use a score to hide a blocker. Use [the validation protocol](../../references/validation-scorecard.md) for release decisions.
