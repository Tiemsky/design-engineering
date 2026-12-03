---
name: data-visualization
description: Design trustworthy tables, dashboards and charts for analytical tasks with accessible representations.
metadata:
  version: "0.2.0"
---

# Data Visualization

## Activation and responsibility

Design trustworthy tables, dashboards and charts for analytical tasks with accessible representations. Read the project's DESIGN.md and existing implementation first. Use this specialist only for the affected scope; route cross-disciplinary changes through the master.

## Decision rules

Apply project evidence and the product contract before defaults. Separate mandatory requirements, contextual heuristics and subjective recommendations. Preserve business logic, API/authorization contracts and backend behavior. Document consequential deviations; do not invent approval, research or validation.

## Workflow


Identify the decision the reader must make and the provenance, units, time zone, time period, aggregation and freshness of data. Label sample data prominently; never invent financial performance or customer usage as fact.

Choose by task: comparison → bars; trends → lines; distribution → histogram or suitable plot; relationships → scatter; exact values → table. A chart is unnecessary if a clear number or sentence answers the question. Avoid decorative charts that imply unsupported trends.

Use consistent scales for comparisons. Bars normally need a zero baseline because length encodes value; a nonzero line axis may be valid when clearly labeled and justified. Identify missing values, uncertainty, outliers and truncated data without silently converting them to zero.

Use semantic status carefully: red/green meanings vary by domain and market. Provide labels, patterns or shape cues, meaningful summaries and accessible values. Tooltips cannot be the only access to essential information; support keyboard/touch or an equivalent table.

Test long labels, negative values, zero, empty data, very large values, localization and stale/partial results. Sorting/filtering must preserve units and comparable totals.

Deliver chart rationale, data contract, accessible alternative and edge-state evidence. See [color semantics](../../references/color-semantics.md) and [states](../../references/component-states.md).

## Output contract and validation

Return the task-specific deliverables described above with affected components/states, rationale, source evidence and unresolved assumptions. For findings use the [audit contract](../../templates/DESIGN-AUDIT.md): rule, location, evidence, impact, severity, confidence and remediation.

Validate against the project's DESIGN.md and declared acceptance checks. Record executed methods and artifacts, applicable exclusions and not_run checks. Do not claim independent approval for self-review or use a score to hide a blocker. Use [the validation protocol](../../references/validation-scorecard.md) for release decisions.
