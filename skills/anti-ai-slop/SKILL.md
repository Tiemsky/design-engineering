---
name: anti-ai-slop
description: Audit generic styling, visual redundancy, weak identity, unsupported claims and missing interaction states without inferring AI authorship.
metadata:
  version: "0.2.0"
---

# Anti Ai Slop

## Activation and responsibility

Audit generic styling, visual redundancy, weak identity, unsupported claims and missing interaction states without inferring AI authorship. Read the project's DESIGN.md and existing implementation first. Use this specialist only for the affected scope; route cross-disciplinary changes through the master.

## Decision rules

Apply project evidence and the product contract before defaults. Separate mandatory requirements, contextual heuristics and subjective recommendations. Preserve business logic, API/authorization contracts and backend behavior. Document consequential deviations; do not invent approval, research or validation.

## Workflow


Evaluate low-intent decisions and user impact, not the presumed author. Read [anti-patterns](../../references/anti-patterns.md) only for this audit.

Inspect five dimensions:
- Visual genericness: repeated compositions, gradients, halos, glass, radii, shadows, generic icons and decorative badges.
- Hierarchy: competing actions, accent saturation, heading structure, weak grouping and noise.
- Authenticity: claims, testimonials, logos, metrics, pricing, actual demonstrations and working controls.
- Interaction maturity: loading, empty, error, stale and permission states, keyboard use, responsive forms and destructive actions.
- System integrity: scattered values, arbitrary variants, icon/font fragmentation and unnecessary dependencies.

A familiar pattern alone is not a finding. Identify excessive, inconsistent, harmful or unsupported use in this context. Missing rationale is first a question or observation; it becomes a defect when evidence shows impact or a violated requirement. Preserve justified gradients, bento, rounded corners and chosen fonts.

Every finding needs a rule ID, page, component/state, reproducible evidence, impact, severity, confidence, recommended correction and principle. Label verified defects separately from hypotheses and subjective recommendations. Lack of a source for a testimonial warrants verification, not an assertion that it is fake.

Prioritize functioning flows and accessibility, hierarchy and authenticity, system consistency, then decorative simplification. Audit authorization does not permit a full redesign. Preserve working behavior and brand. Capture before/after only when changes are authorized and browser access exists.

Deliver [DESIGN-AUDIT](../../templates/DESIGN-AUDIT.md), including scope and untested states. Never produce an AI-likelihood score.

## Output contract and validation

Return the task-specific deliverables described above with affected components/states, rationale, source evidence and unresolved assumptions. For findings use the [audit contract](../../templates/DESIGN-AUDIT.md): rule, location, evidence, impact, severity, confidence and remediation.

Validate against the project's DESIGN.md and declared acceptance checks. Record executed methods and artifacts, applicable exclusions and not_run checks. Do not claim independent approval for self-review or use a score to hide a blocker. Use [the validation protocol](../../references/validation-scorecard.md) for release decisions.

Use [controlled positive/negative contexts](../../tests/fixtures/designs/CONTEXT.md) to evaluate false-positive risks. A source signal is not a product-quality verdict.
