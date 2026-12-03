# Evidence tools

Run from the toolkit root. Node >=22; Python >=3.11 for structural validation. `npm ci` installs development tools; `npx playwright install chromium` installs the browser. No tools modify product source or update visual baselines.

| Tool | Purpose | Limits |
| --- | --- | --- |
| [contrast-checker](contrast-checker/README.md) | Opaque sRGB pair ratios | Does not resolve CSS, alpha, imagery or rendered typography |
| [audit-tokens](audit-tokens/README.md) | Token integrity and declared theme pairs | Does not inspect product code or prove complete coverage |
| [visual-regression](visual-regression/README.md) | Compare existing PNGs | Change signal, not aesthetic approval |
| [accessibility-audit](accessibility-audit/README.md) | axe on an authorized web page state | No full-flow, manual or native conformance claim |

Run `python3 tools/validate-toolkit.py` for toolkit structure, frontmatter, links and JSON-format configuration. The validator deliberately supports this repository's JSON-compatible YAML subset, not arbitrary YAML. Run `npm test` and `npm run test:browser` for tool behavior.

CLI exit codes: **0** tool checks pass, **1** detected failure, **2** invalid input/runtime failure. Accessibility adds **3** for incomplete checks needing review. Exit 0 never grants product release approval. Token integrity without contrast pairs reports contrast `not_run` even with exit 0.

Keep artifacts tied to revision, environment and state. Use a distinct output directory per run; output names may be overwritten. Reports/screenshots can contain product data, so choose authorized test data and follow project retention/access rules. Never perform real transactions just to obtain audit evidence.

## Production workflow extensions

- [Source audit](source-audit/README.md): hardcoded colors and configured type/spacing consistency.
- [Browser matrix](browser-audit/README.md): declared interactions/states across representative viewports/themes.
- [Quality engine](quality-score/README.md): nine dimensions and release gates.
- `export-tokens.mjs`: resolved CSS/JSON without modifying product files.
- `install.py`: project-only, non-overwriting installation; see [instructions](../docs/INSTALLATION.md).

JSON contracts are enforced at runtime for the new tools. No automated aesthetic classifier is claimed.
