---
name: accessibility-engineering
description: Audit and implement accessible web or mobile interactions with WCAG 2.2 AA checks and explicit manual validation gaps.
metadata:
  version: "0.2.0"
---

# Accessibility Engineering

## Activation and responsibility

Audit and implement accessible web or mobile interactions with WCAG 2.2 AA checks and explicit manual validation gaps. Read the project's DESIGN.md and existing implementation first. Use this specialist only for the affected scope; route cross-disciplinary changes through the master.

## Decision rules

Apply project evidence and the product contract before defaults. Separate mandatory requirements, contextual heuristics and subjective recommendations. Preserve business logic, API/authorization contracts and backend behavior. Document consequential deviations; do not invent approval, research or validation.

## Workflow


Use [WCAG checklist](../../references/wcag-checklist.md) as a starting checklist, then map all applicable criteria for the actual scope. Do not equate a clean scanner result with conformance.

Inspect semantics and accessible names before adding ARIA. Use native controls where suitable; for custom widgets verify role, name, value, keyboard model and focus behavior against the relevant official APG pattern. Check forms, errors, asynchronous announcements and permission changes.

Test keyboard-only paths, visible and unobscured focus, modal containment/return, reading order, text resizing/reflow and representative screen-reader interactions. Document actual browser, assistive technology, version, device and outcome. Never claim a screen-reader pass from a DOM snapshot.

For mobile, verify platform accessibility names/roles, focus order, dynamic text, touch targets, orientation, safe areas and TalkBack/VoiceOver on supported devices. Web audit tooling cannot certify native applications. Consult current platform guidance for native units and interaction requirements.

Run [accessibility audit](../../tools/accessibility-audit/README.md) on authorized test routes and states. Review incomplete scanner results manually. Include all supported themes and reduced-motion behavior. Report each issue with criterion, impact, affected state and reproduction; avoid treating all scanner severities as product severity automatically.

Deliver criterion evidence and remediation priorities. A partial scope must remain a partial assessment.

## Output contract and validation

Return the task-specific deliverables described above with affected components/states, rationale, source evidence and unresolved assumptions. For findings use the [audit contract](../../templates/DESIGN-AUDIT.md): rule, location, evidence, impact, severity, confidence and remediation.

Validate against the project's DESIGN.md and declared acceptance checks. Record executed methods and artifacts, applicable exclusions and not_run checks. Do not claim independent approval for self-review or use a score to hide a blocker. Use [the validation protocol](../../references/validation-scorecard.md) for release decisions.
