# Implementation plan — 0.2.0

## Workspace discovery

The existing design-engineering repository contains 13 skills (master plus 12 specialists), 5 portable role contracts, 10 profiles, token/contrast/PNG/axe tools, unit/browser tests and prompt-only host adapters. It uses English technical content, JSON-compatible YAML, Node ES modules and Python structural validation. No product application lives here. A sibling security-engineering repository exists; it is reference context, not an edit target.

The implementation preserves these conventions and extends the toolkit in place. No business application, backend, authorization policy or global host configuration is in scope.

## Phases and acceptance

1. Complete explicit skill contracts, profile fields, governance and machine-readable contracts. Validate structure and existing baseline tests.
2. Add parsed-source styling observations and a nine-dimension weighted score/gate engine. Test malformed input, missing evidence, excluded checks, score boundaries and blocker precedence.
3. Add declarative browser route/state/viewport execution with screenshots, axe, interaction assertions and diagnostic evidence. Test good and intentionally defective fixtures at mobile/tablet/desktop sizes; test missing browser/error paths. Retain independent PNG baselines.
4. Add verified host templates, framework integration recipes, a non-overwriting project installer, examples and evaluation harness. Verify configuration syntax/installation in temporary projects, run all tests and obtain independent review.

## File and output contracts

- `profiles/*.yaml`: version, domain, priorities, density, color semantics, typography, components, trust, risks, research questions; configurable hypotheses.
- `rules/quality.yaml`: nine weights totaling 100, acceptance/coverage thresholds, declared check IDs and dimensions. Unexecuted work never earns score.
- `schemas/*.schema.json`: audit findings, scoring input, source-audit settings and browser plan; enforced by runtime validators.
- Findings: stable ID/rule, component, location, evidence, impact, confidence, severity, classification and remediation. Observation is not a deterministic product defect.
- `tools/source-audit/`: parse CSS and embedded style blocks; report literals and configured scale drift. Explicit unsupported syntax/coverage; no aesthetic verdict from pattern counts.
- `tools/quality-score/`: consume declared checks and findings, return score / coverage / decision / reasons. Blockers and mandatory failures override score.
- `tools/browser-audit/`: consume authorized origin + declared routes, states, viewports and assertions. Isolated browser contexts, bounded run, per-case evidence. No guessed behavior for arbitrary buttons.
- `adapters/frameworks/`: version-aware recipes and executable token exports without product dependencies.
- `adapters/<host>/`: documented native formats, sources, templates and capability limits. Installer copies the full toolkit to preserve references and refuses existing destinations.
- `tests/evaluations/`: fixtures and reproducible classification metrics for explicitly labeled expectations; agent judgment remains separate.

## Dependencies and constraints

Node >=22, Python >=3.10, pinned Playwright/axe/pngjs already exist. Add pinned parsers/schema validation only where they improve correctness. Browser installation and OS libraries are prerequisites; unavailable tooling yields unverified results, never passes. Current tools cover web; native frameworks receive token export and platform test guidance, not fictitious native automation.

Host formats must be inspected from installed tooling or primary documentation before templates are generated. Runtime registration and sandboxing are host-specific. Local binaries are available for Codex, Claude Code and OpenCode; Cursor and Antigravity are not available. Avoid model calls or production side effects during compatibility checks.

## Assumptions and unresolved validation

Profiles are starting hypotheses, not regulations or brand prescriptions. Static source coverage is necessarily bounded. Rendered assertions only establish declared behavior. Real users, screen readers, native devices and actual application stacks require project-specific validation. Record these gaps in the release verification report.
