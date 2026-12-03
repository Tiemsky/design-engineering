# Executed verification — 0.2.0

Executed 2026-12-03 on the delivered working tree. This is a reproducible engineering verification record, not a universal design-quality benchmark. [Machine-readable results](0.2.0.json). [Historical 0.1.0 record](0.1.0.md).

## Actual executions

| Check | Result |
| --- | --- |
| `npm test` | 26 tests passed; none failed/skipped |
| `npm run test:install` | 4 tests passed; includes all five hosts, dry-run/idempotence, existing contract preservation, quoted/non-BMP paths, ancestor conflicts and symlink refusal |
| `npm run test:browser` | 4 tests passed; none failed/skipped |
| `npm run validate` | Structure, links, profile fields, JSON-compatible configuration and native TOML passed |
| skill-creator `quick_validate.py` | All 13 skills passed |
| `npm run test:evaluations` | Nine signal fixtures: 4 TP, 5 TN, 0 FP, 0 FN; identical rules on immediate repeat |
| `npm audit` | No known dependency vulnerabilities reported at execution time |

The source-signal counts describe only a finite configured-style corpus. They do not measure aesthetic perception, authorship detection or general false-positive/negative rates. Cases include justified gradients, bento composition, rounded panels and Inter, plus explicit color/type/spacing policy drift. The [case definitions](../evaluations/source-cases.json) are reviewable.

Browser coverage includes 39 rendered case combinations: nine named states plus a successful interaction across mobile/tablet/desktop, three dark-theme cases, and negative interaction/layout cases. Additional controls exercise missing browser behavior, expected versus unexpected 403 responses, legacy single-page scanning and PNG regression comparison. State text, disabled/focused/selected behavior and expected interaction effects are asserted. Same-origin expected HTTP failures require exact declared path/status pairs.

**Passing the test suite does not mean every fixture passes its audit.** The poor fixture correctly fails for no-op interaction, overflow and missing accessible name. The professional fixture has no detected violations in these runs but remains **unverified** because axe cannot determine some gradient contrast automatically. The runner preserves that evidence gap. Screen-reader checks remain not_run. Screenshots at mobile/desktop and poor-layout states were visually inspected; an independent reviewer inspected mobile/tablet/desktop context as well.

Runtime reports and PNGs live in the ignored artifacts directory identified in the machine-readable record; rerun to regenerate. Use a new directory per browser audit. Browser engine: Chromium 145.0.7632.6 via Playwright 1.58.2; Node 24.21.0 and Python 3.12.3. This host uses Playwright's Ubuntu fallback build.

## Independent review and regressions fixed

A separate read-only reviewer reproduced source symlink-ancestor escape, unescaped quoted/Unicode installation paths, incomplete ancestor preflight, expected error-response false failures and missing validation assets in the installed bundle. These were corrected, covered by tests and independently retested. Assertion deadlines were shortened so failed interactions retain useful error text and screenshots before the case deadline.

The independent anti-pattern review accepted the documented reasons for the professional fixture's gradient, unequal panels, rounded corners and font. It reported the poor fixture's evidenced behavior/accessibility defects without inferring AI authorship or treating explicitly labeled test claims as deception of real users. No blocker/major remained in the targeted re-review; this is not exhaustive approval of every future integration.

## Remaining limitations

- No real application in any supported framework was executed; adapters are documented integration recipes and token exports.
- Host-native file formats were inspected and installation/syntax tested. No live model session in each host was run; Cursor/Antigravity are unavailable locally.
- Native apps, real touch devices, Firefox/WebKit, screen readers, field performance and real-user studies are unverified.
- Static coverage excludes runtime styles, utility-class resolution and preprocessors; compiled/rendered verification remains necessary.
- Audit evidence references require human/agent review. The score engine cannot establish the truth of supplied artifacts.

See [compatibility](../../docs/COMPATIBILITY.md), [evaluation protocol](../evaluations/README.md) and [example workflows](../../examples/WORKFLOWS.md).
