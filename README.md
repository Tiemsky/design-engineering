# Design Engineering Toolkit

A reusable engineering system for intentional product design: UX architecture, art direction, design systems, accessible frontend implementation and evidence-based review. Framework-agnostic core; no aesthetic blacklist and no AI-authorship detector.

Every application owns its [DESIGN.md product design contract](templates/DESIGN.md), alongside its technical AGENTS.md. The contract governs identity, density, colors, type, layout, components, accessibility, trust, exceptions and change authorization. Default validation requires a score of 85, zero blockers and review of major findings. Existing business logic, API contracts, authorization and backend behavior remain unchanged during design-only tasks.

## Start

Read [the master skill](skills/design-engineering/SKILL.md), then load only relevant specialists and the product's DESIGN.md. Use a scoped request:

```text
Use the Design Engineering Toolkit to audit our checkout flow.
Read the repository instructions and DESIGN.md first. Preserve the existing
brand and business behavior. Do not edit code. Inspect rendered states,
report evidence and gaps, and evaluate the declared project quality gates.
```

For project installation:

```sh
npm ci
npx playwright install chromium
python3 tools/install.py /absolute/product --host codex
python3 tools/install.py /absolute/product --host codex --apply
```

The first installer invocation is a dry-run. No global settings are modified. Existing divergent files are refused; existing DESIGN.md/design-quality.json are preserved. Keep the bundle intact because resources are shared. See [installation and updates](docs/INSTALLATION.md).

## Architecture

- **5 role contracts:** orchestrator, architect, implementer, auditor and independent reviewer. [Agent governance](agents/README.md).
- **12 specialists plus master:** foundations, color, typography, layout, UX architecture, design systems, anti-pattern review, accessibility, motion, data visualization, writing and validation. [Skill routing](skills/design-engineering/SKILL.md).
- **10 profiles:** fintech, enterprise SaaS, government, healthcare, education, ecommerce, marketplace, editorial, consumer mobile and developer tools. Each includes density, semantics, typography, components, trust and risks. [Profiles](profiles/README.md).
- **Rules and contracts:** [mandatory](rules/mandatory.yaml), [heuristics](rules/heuristics.yaml), [exceptions](rules/exceptions.yaml), [quality policy](rules/quality.yaml), JSON Schemas, design brief/audit/decision templates and three-layer light/dark tokens.
- **Adapters:** [framework recipes](adapters/frameworks/README.md), native Codex/Claude/OpenCode role definitions, Cursor/Antigravity rule entry points and portable host prompts. [Host integration](adapters/README.md).

Native role definitions do not automatically establish separate sandboxes. Actual permissions and available tools belong to the host. Auditor/reviewer execution is separated from product modifications; where a read-only role cannot run tests, a bounded harness supplies evidence.

## Executable validation

| Capability | Command / artifact |
| --- | --- |
| Token integrity and theme contrast | `node tools/audit-tokens/cli.mjs templates/DESIGN-TOKENS.json` |
| Opaque color-pair contrast | `node tools/contrast-checker/cli.mjs '#17202A' '#FFFFFF'` |
| Literal colors and type/spacing drift | `node tools/source-audit/audit.mjs /product --config /product/source-audit.json` |
| Rendered routes, states, interactions and screenshots | `node tools/browser-audit/run.mjs /product/browser-plan.json --out artifacts/run-001` |
| Single-page axe scan | `node tools/accessibility-audit/audit.mjs http://localhost:3000 --out artifacts/page` |
| PNG regression comparison | `node tools/visual-regression/compare.mjs baseline.png candidate.png --out artifacts/diff` |
| Nine-dimension quality gate | `node tools/quality-score/score.mjs /product/audit.json --policy /product/design-quality.json` |
| Resolved CSS / JSON tokens | `node tools/export-tokens.mjs templates/DESIGN-TOKENS.json --format css` |

Read [tool limits and exit codes](tools/README.md). Static findings are configurable style signals, not aesthetic proof. Browser assertions verify declared outcomes, not every possible interaction. Missing browsers and unresolved axe checks remain unverified. Scores cannot bypass blockers or missing required evidence.

The [score specification](references/validation-scorecard.md) covers usability, accessibility, hierarchy, design-system consistency, identity, interaction maturity, responsive design, authenticity and performance. Evidence must be reviewed; JSON references alone do not prove a claim.

## Development and tests

Node >=22 and Python >=3.11. Development dependencies are pinned in package-lock.json. Chromium/system libraries are needed for browser tests.

```sh
npm run test:all
npm audit
```

The suite includes unit/contract tests, installer conflict and path tests, good/poor design fixtures, nine deterministic signal evaluations, state/viewport browser tests and visual regressions. [Executed results and limitations](tests/benchmarks/README.md) distinguish actual runs from planned evaluations. [Implementation plan](docs/IMPLEMENTATION-PLAN.md) records the staged architecture and file contracts.

## Use in products

Follow [example workflows](examples/WORKFLOWS.md), [framework instructions](adapters/frameworks/README.md) and [compatibility evidence](docs/COMPATIBILITY.md). Existing project components and tokens take priority over new alternatives. Gradients, bento, rounded corners and popular fonts are valid when justified; fabricated claims and broken controls are not excused by visual polish.

Actual application integrations, native devices, screen readers, user research and field performance require project-specific validation. The toolkit does not fabricate these results or claim universal WCAG conformance. Official accessibility sources are linked in the [verification map](references/wcag-checklist.md).
