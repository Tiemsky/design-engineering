---
name: typography-engineering
description: Design and verify a readable type system for interface text, long-form content and numeric data.
metadata:
  version: "0.2.0"
---

# Typography Engineering

## Activation and responsibility

Design and verify a readable type system for interface text, long-form content and numeric data. Read the project's DESIGN.md and existing implementation first. Use this specialist only for the affected scope; route cross-disciplinary changes through the master.

## Decision rules

Apply project evidence and the product contract before defaults. Separate mandatory requirements, contextual heuristics and subjective recommendations. Preserve business logic, API/authorization contracts and backend behavior. Document consequential deviations; do not invent approval, research or validation.

## Workflow


Inspect language coverage, reading distance, task density, brand and available fonts before selecting a family. Inter, Geist and system fonts are valid with a reason; replacing them merely for novelty adds no value.

Define display, page title, section heading, subheading, body, support, label, caption and numeric roles; merge unused roles. Record family/fallback, relative size, weight and line height. Choose the smallest useful set of weights; verify real font files and fallback metrics rather than synthesizing unsupported weights.

Test real long titles, identifiers, negative amounts, currency, translated labels, diacritics and RTL when supported. Use tabular numerals for comparisons when the typeface supports them. Separate semantic heading order from visual size.

Verify text scaling, custom spacing and reflow without clipped labels or fixed-height containers. Assess line length in the actual reading context rather than applying a universal character cap. Check font loading layout shift and avoid unnecessary font payloads.

Use [typography rules](../../references/typography-rules.md). Deliver a role table, specimen with realistic content and scale/fallback evidence.

## Output contract and validation

Return the task-specific deliverables described above with affected components/states, rationale, source evidence and unresolved assumptions. For findings use the [audit contract](../../templates/DESIGN-AUDIT.md): rule, location, evidence, impact, severity, confidence and remediation.

Validate against the project's DESIGN.md and declared acceptance checks. Record executed methods and artifacts, applicable exclusions and not_run checks. Do not claim independent approval for self-review or use a score to hide a blocker. Use [the validation protocol](../../references/validation-scorecard.md) for release decisions.
