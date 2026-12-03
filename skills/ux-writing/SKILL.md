---
name: ux-writing
description: Write domain-specific interface language, errors, action labels and trustworthy product copy.
metadata:
  version: "0.2.0"
---

# Ux Writing

## Activation and responsibility

Write domain-specific interface language, errors, action labels and trustworthy product copy. Read the project's DESIGN.md and existing implementation first. Use this specialist only for the affected scope; route cross-disciplinary changes through the master.

## Decision rules

Apply project evidence and the product contract before defaults. Separate mandatory requirements, contextual heuristics and subjective recommendations. Preserve business logic, API/authorization contracts and backend behavior. Document consequential deviations; do not invent approval, research or validation.

## Workflow


Use the user's vocabulary and task context. Prefer explicit verb/object actions such as Download invoice, Confirm payment or Submit application. Avoid generic promises when they conceal the actual product benefit; familiar phrases are not mechanically banned.

Write errors with what happened, what the user can do and whether their work is preserved. Do not blame users, disclose sensitive internals or promise outcomes the system cannot guarantee. Distinguish save, submit, publish and pay where consequences differ.

For empty, loading, permission and success states, explain relevant next actions and real system status. Do not imply completion before server confirmation or turn a permission denial into a generic empty result.

Maintain a terminology glossary and tone appropriate to stakes. Support plurals, dates, currency, name/address variation, RTL and text expansion; avoid concatenated translated fragments.

Verify claims, pricing, testimonials, logos, certifications and statistics against approved sources. Flag missing support, privacy, refunds, deletion or legal content when applicable; do not invent legal wording or determine jurisdictional compliance from a template. Consent choices must be understandable and free of deceptive asymmetry.

Deliver copy with state, source and localization notes. Use [component states](../../references/component-states.md) and [audit](../../templates/DESIGN-AUDIT.md).

## Output contract and validation

Return the task-specific deliverables described above with affected components/states, rationale, source evidence and unresolved assumptions. For findings use the [audit contract](../../templates/DESIGN-AUDIT.md): rule, location, evidence, impact, severity, confidence and remediation.

Validate against the project's DESIGN.md and declared acceptance checks. Record executed methods and artifacts, applicable exclusions and not_run checks. Do not claim independent approval for self-review or use a score to hide a blocker. Use [the validation protocol](../../references/validation-scorecard.md) for release decisions.
