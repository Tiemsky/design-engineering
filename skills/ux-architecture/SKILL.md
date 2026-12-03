---
name: ux-architecture
description: Specify task flows, navigation, taxonomy and recovery for product interfaces, including research-informed usability checks.
metadata:
  version: "0.2.0"
---

# Ux Architecture

## Activation and responsibility

Specify task flows, navigation, taxonomy and recovery for product interfaces, including research-informed usability checks. Read the project's DESIGN.md and existing implementation first. Use this specialist only for the affected scope; route cross-disciplinary changes through the master.

## Decision rules

Apply project evidence and the product contract before defaults. Separate mandatory requirements, contextual heuristics and subjective recommendations. Preserve business logic, API/authorization contracts and backend behavior. Document consequential deviations; do not invent approval, research or validation.

## Workflow


Map the primary and secondary journeys from entry through completion, including cancellation, permissions and failure. Identify entities and use domain language; validate ambiguous labels through research rather than intuition alone.

Specify navigation hierarchy, current-location cues, deep links, back behavior and state persistence. Keep essential actions discoverable. Progressive disclosure should reduce distraction without concealing prerequisites or consequences.

For each critical flow, define preconditions, actions, system feedback, success evidence and recovery. Prevent duplicate submissions and clarify destructive or irreversible effects; choose confirmation or undo according to actual risk. Do not add dialogs to every action.

Inspect recognition versus recall, choice complexity, reachable targets and familiar conventions. These heuristics guide inquiry, not universal limits on menu items or click counts. Check expert efficiency alongside novice comprehension.

Write usability tasks without revealing the intended path. Record observed completion/errors separately from researcher interpretation and participant quotes. Do not present heuristic review as a user test.

Deliver a flow map, navigation model and open research questions in [DESIGN](../../templates/DESIGN.md). Use [states](../../references/component-states.md) and [principles](../../references/design-principles.md).

## Output contract and validation

Return the task-specific deliverables described above with affected components/states, rationale, source evidence and unresolved assumptions. For findings use the [audit contract](../../templates/DESIGN-AUDIT.md): rule, location, evidence, impact, severity, confidence and remediation.

Validate against the project's DESIGN.md and declared acceptance checks. Record executed methods and artifacts, applicable exclusions and not_run checks. Do not claim independent approval for self-review or use a score to hide a blocker. Use [the validation protocol](../../references/validation-scorecard.md) for release decisions.
