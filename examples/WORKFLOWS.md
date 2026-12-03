# Example workflows

## New product

Inspect the product repository and AGENTS.md. Draft DESIGN.md from the product brief, marking unknown business/brand facts. Select a domain profile; define journeys, direction, token layers and component states. Agree consequential choices within user authorization. Configure quality checks before implementation. Implement the primary flow, run source/token/browser tests, inspect screenshots and obtain independent review.

## Existing application audit

Read DESIGN.md, tokens and affected components. Run the source auditor with the project's scales, not arbitrary toolkit defaults. Create a browser plan for real routes, fixture roles and states. Capture mobile/tablet/desktop, themes and failure paths. Treat style signals as observations until their impact is established. Return an audit and score without editing application code.

## Targeted correction

Identify the violated contract and affected component. Reuse the existing token/component; preserve backend/API behavior. Verify the affected state plus likely responsive/focus regressions. Record a brief rationale and actual evidence; small changes do not require a complete redesign study. A contract change outside the authorized scope needs a concrete proposed diff and approval before implementation.

## Visual regression

Capture baseline and candidate using the same browser, viewport, fonts, theme, locale, content and state. Run the PNG comparator. Review both the diff and user task; pixel equality does not prove quality, and a changed image may be a valid improvement. Update a baseline only after review; never use acceptance to hide a broken flow.

## CLI evidence sequence

```sh
node tools/audit-tokens/cli.mjs templates/DESIGN-TOKENS.json
node tools/source-audit/audit.mjs /absolute/product --config /absolute/product/source-audit.json
node tools/browser-audit/run.mjs /absolute/product/browser-plan.json --out artifacts/build-001
node tools/visual-regression/compare.mjs baseline.png candidate.png --out artifacts/diff-001
node tools/quality-score/score.mjs /absolute/product/audit.json --policy /absolute/product/design-quality.json
```

CLI JSON reports are evidence inputs. The reviewer maps and verifies them against declared checks; no tool mechanically turns scanner output into complete product approval. Use synthetic test data and never silently perform real irreversible actions.
