# Rendered state and interaction audit

```sh
node tools/browser-audit/run.mjs examples/browser-plan.json --out artifacts/run-001
```

Edit the [plan](../../examples/browser-plan.json) for an authorized test application and revision. Use a NEW output directory each run. The runner refuses to reuse one, preserving evidence identity. It captures every declared case × viewport × theme in isolated Chromium contexts, with screenshots, assertion outcomes, axe results, JS/network errors, overflow and optional navigation budget checks.

`authorized: true` declares the plan is approved for this test target and its interactions. Use fixture accounts/data. Do not copy a production payment/delete action into a test plan. Requests are restricted to baseURL's origin plus explicit allowedOrigins; service workers are blocked. Choose a visible `ready` selector for a meaningful application state. Themes emulate media preferences; custom toggles require plan steps.

Cases specify a unique ID, root-relative path, state, steps and expected assertions. Steps: click, fill, press, focus, check, select. Assertions: visible, hidden, text, disabled, enabled, focused, attribute, URL. Use CSS selectors for consistent assertion behavior. A click without an asserted outcome cannot establish working functionality. This declarative runner does not execute arbitrary scripts from the plan; complex state setup belongs in the application's existing Playwright harness.

Declare loading, empty, error, success, permission, disabled, focus and selected cases when applicable. Fixture query parameters are test-only state setup, not a recommendation for production apps. `skipReason` marks a case not_run. An absent browser returns an unverified report with all cases not_run. An axe incomplete (including some gradient contrast checks) remains needs_review. Manual screen-reader and native-platform checks remain not_run.

`timeoutMs` is a per-case deadline, including navigation, readiness, assertions, axe and screenshot. Results from timed-out cases fail rather than approve. `maxNavigationMs`, when specified, checks elapsed navigation in this lab environment only. It is not a Web Vitals measurement.

Exit 0 pass for the declared automated scope, 1 detected failure, 2 input/runtime failure, 3 unverified/incomplete. Pass does not establish design approval. Inspect generated screenshots, map findings into the project audit, and obtain independent review. [Schema](../../schemas/browser-plan.schema.json).

For deliberate failure/permission tests, `expectedResponses` may list exact same-origin `path` (including query) and status pairs, such as `{"path":"/api/invoices","status":403}`. Only those declared responses are accepted; unexpected HTTP failures still fail. UI/recovery assertions remain mandatory.
