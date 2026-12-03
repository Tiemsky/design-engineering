---
name: motion-engineering
description: Specify purposeful, accessible feedback and transitions and audit reduced-motion behavior.
metadata:
  version: "0.2.0"
---

# Motion Engineering

## Activation and responsibility

Specify purposeful, accessible feedback and transitions and audit reduced-motion behavior. Read the project's DESIGN.md and existing implementation first. Use this specialist only for the affected scope; route cross-disciplinary changes through the master.

## Decision rules

Apply project evidence and the product contract before defaults. Separate mandatory requirements, contextual heuristics and subjective recommendations. Preserve business logic, API/authorization contracts and backend behavior. Document consequential deviations; do not invent approval, research or validation.

## Workflow


For each animation, name the state change, user benefit and trigger. Remove or simplify effects that compete with reading or task execution without a contextual reason. Motion may express brand when it remains unobtrusive and accessible.

Define a small duration/easing vocabulary linked to distance and task. Treat example durations as hypotheses, not requirements. Prefer opacity/transform where appropriate; verify actual layout and frame cost on representative devices.

Specify interruption, reversal, repeated input and completion. UI state must not depend on an animation finishing; controls should remain responsive. Avoid flashing hazards and provide required pause/stop controls for applicable moving content.

Respect reduced-motion preferences with reduced movement or immediate state changes while preserving feedback. Test both preferences and initial/hydrated rendering; avoid infinite background motion by default.

Deliver a motion inventory with purpose, token, trigger, reduced alternative and test evidence. See [states](../../references/component-states.md) and [accessibility checklist](../../references/wcag-checklist.md).

## Output contract and validation

Return the task-specific deliverables described above with affected components/states, rationale, source evidence and unresolved assumptions. For findings use the [audit contract](../../templates/DESIGN-AUDIT.md): rule, location, evidence, impact, severity, confidence and remediation.

Validate against the project's DESIGN.md and declared acceptance checks. Record executed methods and artifacts, applicable exclusions and not_run checks. Do not claim independent approval for self-review or use a score to hide a blocker. Use [the validation protocol](../../references/validation-scorecard.md) for release decisions.
