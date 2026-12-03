# Browser accessibility audit

```sh
node tools/accessibility-audit/audit.mjs http://localhost:3000 --width 390 --height 844 --theme dark --motion reduce --ready main --revision commit-or-build --out artifacts/mobile-dark
```

Install with `npm ci` and `npx playwright install chromium`. Use only an authorized HTTP(S) test URL. The CLI visits one page without logging in, clicking controls or submitting forms. It checks WCAG-tagged A/AA axe rules including available 2.2 rules, writes `report.json` and a full-page `page.png`, and preserves violations plus incomplete results.

Options: `--width`, `--height`, `--theme light|dark`, `--motion reduce|no-preference`, `--ready` (visible locator), `--timeout` (navigation/locator milliseconds, default 30000), `--revision`, `--out`. The timeout is not a global deadline for font readiness, axe or screenshot capture. Apply a process-level deadline in CI if required. Theme/motion options emulate media preferences; apps with custom toggles need their own setup.

Exit 0 = no violations/incomplete automated checks; 1 = violations; 2 = invalid input, navigation failure or runtime error; 3 = incomplete checks need human review. A valid result still reports `manualChecks: not_run`. Output files can be overwritten; use a new directory per run and trust only artifacts from a successful execution of that run.

For authenticated, dialog or error states, import `auditPage(page)` in the product's existing Playwright harness after reaching the state using authorized fixture accounts. The CLI does not guarantee hydration or correct application state; pass a meaningful ready locator and inspect the screenshot. Test supported themes and states separately.

Manual keyboard, screen-reader, reflow, content and full-process checks remain necessary. Native mobile apps require native tooling. Do not treat axe severity as product impact without review. See the [accessibility skill](../../skills/accessibility-engineering/SKILL.md).
