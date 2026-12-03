---
name: design-validation
description: Validate interface changes through functional, visual, accessibility and independent-review evidence with measurable quality gates.
metadata:
  version: "0.2.0"
---

# Design Validation

## Activation and responsibility

Validate interface changes through functional, visual, accessibility and independent-review evidence with measurable quality gates. Read the project's DESIGN.md and existing implementation first. Use this specialist only for the affected scope; route cross-disciplinary changes through the master.

## Decision rules

Apply project evidence and the product contract before defaults. Separate mandatory requirements, contextual heuristics and subjective recommendations. Preserve business logic, API/authorization contracts and backend behavior. Document consequential deviations; do not invent approval, research or validation.

## Workflow


Select checks according to affected behavior, risk and authorized scope. Reuse existing evidence only when its revision, environment and assumptions remain valid. A small spacing fix needs targeted verification, not a full product audit. Establish the relevant routes, journeys, roles, states, devices, widths, themes and locales before testing. Capture the baseline before implementation when possible. Attach revision and environment to every artifact.

Run available functional tests and verify primary flows, network failures and applicable component states. Render supported extremes plus an intermediate width; include zoom/reflow and real-content stress cases. Use [tools](../../tools/README.md) selectively. A screenshot proves only the captured state; a pixel difference detects change, not design quality.

Run automatic accessibility checks plus manual keyboard and representative assistive-technology checks. Unavailable checks are **not_run**, never pass. Review scan incompletes and missing route coverage. Native application checks need native tooling; web tooling is insufficient.

Record findings through [DESIGN-AUDIT](../../templates/DESIGN-AUDIT.md). Classify blocker (critical task/safety failure), major (material usability/accessibility/trust failure), minor (localized low-impact defect), observation (question or preference). Give impact and evidence, not style-based certainty.

Apply [mandatory rules](../../rules/mandatory.yaml). Approval requires no unresolved blockers/majors, all required checks evidenced, and independent review for substantial work. For substantial changes, self-review is provisional. A small change may be completed with proportionate self-review, explicitly labeled; never describe it as independent approval. Use [scorecard](../../references/validation-scorecard.md); score cannot override a gate or replace research.

For toolkit changes, run the structural validator, unit tests, browser integration checks when applicable and [behavioral evaluations](../../tests/evaluations/README.md). Record evaluator identity and actual outputs. Do not claim that writing expected outcomes means an evaluation was executed.

Deliver evidence, findings, score/coverage, gate status and residual risk. Keep baseline updates separate from fixing a visual regression; never auto-accept changed screenshots.

## Output contract and validation

Return the task-specific deliverables described above with affected components/states, rationale, source evidence and unresolved assumptions. For findings use the [audit contract](../../templates/DESIGN-AUDIT.md): rule, location, evidence, impact, severity, confidence and remediation.

Validate against the project's DESIGN.md and declared acceptance checks. Record executed methods and artifacts, applicable exclusions and not_run checks. Do not claim independent approval for self-review or use a score to hide a blocker. Use [the validation protocol](../../references/validation-scorecard.md) for release decisions.

Use [the browser matrix](../../tools/browser-audit/README.md) for declared state/viewport evidence and [quality scoring](../../tools/quality-score/README.md) for executable gates. The project DESIGN.md and design-quality.json must agree.
