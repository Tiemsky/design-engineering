---
name: design-foundations
description: Establish product intent, research questions and art direction before substantial interface design or redesign.
metadata:
  version: "0.2.0"
---

# Design Foundations

## Activation and responsibility

Establish product intent, research questions and art direction before substantial interface design or redesign. Read the project's DESIGN.md and existing implementation first. Use this specialist only for the affected scope; route cross-disciplinary changes through the master.

## Decision rules

Apply project evidence and the product contract before defaults. Separate mandatory requirements, contextual heuristics and subjective recommendations. Preserve business logic, API/authorization contracts and backend behavior. Document consequential deviations; do not invent approval, research or validation.

## Workflow


1. Identify the user task, frequency, environment, stakes and business outcome. Separate interviews, analytics and support evidence from assumptions. Seek underserved users and assistive-technology needs; never infer ability from demographics.
2. Frame the riskiest research question. Choose interviews for motivations, observation for actual workflows, usability tasks for comprehension, and analytics for observed behavior. State recruitment limits, consent and privacy handling. Use synthetic personas only as explicitly labeled hypotheses.
3. If direction is open, compare a small set of content-led directions using the same real task and content. Explain density, typography, imagery and brand choices. Do not manufacture three options when a mature system already answers the need.
4. Define success as observable task outcomes: completion, critical errors, time or comprehension against a baseline. Set targets with the product team; a five-person study is not statistical proof.
5. Record a chosen direction and tradeoffs. A senior product designer owns outcomes; the art director owns expressive coherence; the researcher owns evidence quality. Resolve disagreement against user impact.

Use [design principles](../../references/design-principles.md), [brief](../../templates/DESIGN-BRIEF.md) and [decisions](../../templates/DESIGN-DECISIONS.md). Deliver intent, evidence gaps, research plan when needed, and a reasoned direction. Avoid compulsory research ceremonies for small reversible fixes.

## Output contract and validation

Return the task-specific deliverables described above with affected components/states, rationale, source evidence and unresolved assumptions. For findings use the [audit contract](../../templates/DESIGN-AUDIT.md): rule, location, evidence, impact, severity, confidence and remediation.

Validate against the project's DESIGN.md and declared acceptance checks. Record executed methods and artifacts, applicable exclusions and not_run checks. Do not claim independent approval for self-review or use a score to hide a blocker. Use [the validation protocol](../../references/validation-scorecard.md) for release decisions.
