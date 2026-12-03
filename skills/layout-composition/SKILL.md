---
name: layout-composition
description: Compose content-led layouts and verify grouping, density and responsive behavior without prescribing a CSS framework.
metadata:
  version: "0.2.0"
---

# Layout Composition

## Activation and responsibility

Compose content-led layouts and verify grouping, density and responsive behavior without prescribing a CSS framework. Read the project's DESIGN.md and existing implementation first. Use this specialist only for the affected scope; route cross-disciplinary changes through the master.

## Decision rules

Apply project evidence and the product contract before defaults. Separate mandatory requirements, contextual heuristics and subjective recommendations. Preserve business logic, API/authorization contracts and backend behavior. Document consequential deviations; do not invent approval, research or validation.

## Workflow


Inventory information and actions before selecting a grid. Group by task and relationship using proximity and alignment; use cards for independent objects, not every heading and paragraph. Bento and three-card sections need content reasons, not blanket removal.

Define dominant content, reading order, secondary actions and density. Apply a spacing/radius scale; explain departures. Preserve meaningful whitespace without pushing essential data or actions beyond discovery.

Derive breakpoints from content failure. Specify how navigation, tables, filters, primary actions and secondary panels adapt. DOM and focus order must remain coherent when visual ordering changes. Test both supported extremes and an intermediate width, long localized content, zoom and touch interaction.

Document overflow intentionally: a two-dimensional table may scroll locally, while the page and its controls must remain usable. Do not hide columns without an accessible way to retrieve necessary values.

Deliver a layout/state matrix, spacing decisions and rendered evidence. Use [principles](../../references/design-principles.md) and [component states](../../references/component-states.md).

## Output contract and validation

Return the task-specific deliverables described above with affected components/states, rationale, source evidence and unresolved assumptions. For findings use the [audit contract](../../templates/DESIGN-AUDIT.md): rule, location, evidence, impact, severity, confidence and remediation.

Validate against the project's DESIGN.md and declared acceptance checks. Record executed methods and artifacts, applicable exclusions and not_run checks. Do not claim independent approval for self-review or use a score to hide a blocker. Use [the validation protocol](../../references/validation-scorecard.md) for release decisions.
