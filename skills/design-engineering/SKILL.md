---
name: design-engineering
description: Design, implement, audit or review web and mobile interfaces through product intent, UX architecture, art direction, design systems and evidence-based validation. Use as the toolkit entry point for cross-disciplinary interface work.
---

# Design Engineering

Deliver intentional, accessible, domain-specific, trustworthy and maintainable products. Decoration, novelty and apparent human authorship are not quality objectives. Minimalism must not remove essential functionality.

## Project contract

Locate the nearest applicable DESIGN.md alongside repository instructions before interface work. Treat it as the product design contract, not optional inspiration. Preserve established identity, type, components and navigation. If missing, create a scoped draft only when design/governance work is authorized; an audit reports the gap. Use [the contract template](../../templates/DESIGN.md). Record approved changes and synchronize machine-readable quality policy; do not infer approval from silence. Never alter business logic, authorization policies or backend behavior during design-only work.

## Decide the scope

Inspect the actual repository, product purpose, audience, primary journeys, brand, tokens, frontend architecture, devices, browsers, locales, accessibility needs, trust requirements and performance budget. Reuse existing conventions unless evidence supports a change. Mark knowledge **confirmed / inferred / unknown**, with sources. Ask only when an unknown materially changes the product; otherwise record a reversible assumption.

Choose **design / implement / audit / review**. An audit does not authorize a redesign. Scale documentation to the task: a button correction needs a short rationale and evidence, not every template. For substantial work, use [DESIGN-BRIEF](../../templates/DESIGN-BRIEF.md) and [DESIGN](../../templates/DESIGN.md).

Resolve conflicts in order: safety and accessibility; functional and business requirements; task completion; information architecture; domain conventions; brand; system consistency; aesthetics; decorative experimentation. Explain real conflicts rather than mechanically enforcing preferences.

## Route selectively

Load one relevant [domain profile](../../profiles/README.md); combine a domain with mobile context if needed. A profile is a starting hypothesis, never a substitute for research. Unsupported domains use evidence from the product, not generic SaaS styling.

| Need | Skill |
| --- | --- |
| Intent, research, art direction | [design-foundations](../design-foundations/SKILL.md) |
| Palette, themes, contrast | [color-engineering](../color-engineering/SKILL.md) |
| Reading and numeric hierarchy | [typography-engineering](../typography-engineering/SKILL.md) |
| Density, grouping, reflow | [layout-composition](../layout-composition/SKILL.md) |
| Journeys, navigation, recovery | [ux-architecture](../ux-architecture/SKILL.md) |
| Tokens, components, governance | [design-system-engineering](../design-system-engineering/SKILL.md) |
| Low-intent patterns and authenticity | [anti-ai-slop](../anti-ai-slop/SKILL.md) |
| Inclusive interaction | [accessibility-engineering](../accessibility-engineering/SKILL.md) |
| Feedback and transitions | [motion-engineering](../motion-engineering/SKILL.md) |
| Tables and charts | [data-visualization](../data-visualization/SKILL.md) |
| Product language and trust | [ux-writing](../ux-writing/SKILL.md) |
| Tests, audit and release evidence | [design-validation](../design-validation/SKILL.md) |

## Establish intent before implementation

State the primary user and business outcomes, dominant hierarchy, intended perception, density, interaction model, brand expression, accessibility strategy and measurable success criteria. Explain major choices with functional, contextual or brand reasons in [DESIGN-DECISIONS](../../templates/DESIGN-DECISIONS.md). Compare plausible alternatives when a direction is genuinely undecided. Do not invent a user interview or treat a heuristic as research evidence.

Inspect affected components, tokens and contracts; capture a baseline when rendering is available. Preserve behavior and APIs. Avoid unrelated refactoring and unnecessary libraries. Document a concrete need before introducing a component library; obtain approval only if the user's scope or environment requires it. CSS framework and frontend framework do not dictate visual direction; use [implementation guidance](../../references/framework-integration.md).

Implement applicable [component and view states](../../references/component-states.md). Do not ship pretend controls or fabricated claims. Check applicable privacy, terms, support, refunds, deletion and tracking requirements with the product owner; never invent compliance or add a cookie banner without relevant tracking/jurisdiction evidence.

## Coordinate roles

Use the contracts in [agents](../../agents/README.md) when delegation is available and useful. Provide bounded tasks, evidence and explicit allowed paths. Keep implementation separate from independent validation. With a single agent, conduct a separate review pass but label it **self-review**, not independent approval. Contracts do not confer tool permissions.

## Validate and report

Apply [mandatory rules](../../rules/mandatory.yaml), [heuristics](../../rules/heuristics.yaml) and the [exception policy](../../rules/exceptions.yaml). Use [validation](../design-validation/SKILL.md) and [DESIGN-AUDIT](../../templates/DESIGN-AUDIT.md). Tests must be executed before being reported as passed. Missing rendering, native-device access or screen-reader testing stays **not_run**.

Report, as applicable: context and assumptions; intent; UX architecture; visual direction; token and component decisions; changes; validation evidence; score with coverage; remaining risks. Do not approve broken flows, inaccessible critical controls, misleading data, clipped essential content or unresolved major defects. Subjective recommendations require rationale and must remain separate from verified defects.

For reusable installation see [installation](../../docs/INSTALLATION.md); for concrete task sequences see [workflows](../../examples/WORKFLOWS.md).
