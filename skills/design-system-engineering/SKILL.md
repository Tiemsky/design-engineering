---
name: design-system-engineering
description: Create or evolve semantic tokens, component contracts and design-system governance within an existing product.
metadata:
  version: "0.2.0"
---

# Design System Engineering

## Activation and responsibility

Create or evolve semantic tokens, component contracts and design-system governance within an existing product. Read the project's DESIGN.md and existing implementation first. Use this specialist only for the affected scope; route cross-disciplinary changes through the master.

## Decision rules

Apply project evidence and the product contract before defaults. Separate mandatory requirements, contextual heuristics and subjective recommendations. Preserve business logic, API/authorization contracts and backend behavior. Document consequential deviations; do not invent approval, research or validation.

## Workflow


Inspect existing primitives, semantic aliases, themes, component APIs and consumers. Reuse before adding variants. Keep styling independent from business behavior; do not replace working components just to standardize their appearance.

Model primitive → semantic → component tokens where that indirection earns its cost. Define color, typography, spacing, radius, borders, elevation, motion and icons. Keep one source of truth and record transformations into CSS, platform themes or framework bindings.

Use [token format](../../references/token-format.md) for the supplied starter. It is a toolkit format, not a claim of external schema conformance. Existing formats should be mapped, not forcibly migrated. Validate references, cycles, types and supported contrast pairs with [audit-tokens](../../tools/audit-tokens/README.md).

For components, specify purpose, variants, inputs/events, semantics, keyboard behavior, responsive behavior and applicable states. Make loading, error and permission behavior explicit. Identify owner and consumers; document migrations/deprecations for changed APIs.

Record exceptions with scope, rationale, evidence, owner and review date. Check duplication and variants before adding dependencies. Deliver tokens, component contracts and migration notes; preserve API contracts and user workflows.

See [component states](../../references/component-states.md) and [framework integration](../../references/framework-integration.md).

## Output contract and validation

Return the task-specific deliverables described above with affected components/states, rationale, source evidence and unresolved assumptions. For findings use the [audit contract](../../templates/DESIGN-AUDIT.md): rule, location, evidence, impact, severity, confidence and remediation.

Validate against the project's DESIGN.md and declared acceptance checks. Record executed methods and artifacts, applicable exclusions and not_run checks. Do not claim independent approval for self-review or use a score to hide a blocker. Use [the validation protocol](../../references/validation-scorecard.md) for release decisions.

Use [source auditing](../../tools/source-audit/README.md) for configured literal/scale drift and the [framework adapters](../../adapters/frameworks/README.md) for token integration.
