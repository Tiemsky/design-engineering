# bootstrap adapter

Target: Bootstrap 5.3; inspect installed version. Inspect the product manifest and DESIGN.md before choosing APIs. Source checked 2026-12-03: [official guidance](https://getbootstrap.com/docs/5.3/customize/css-variables/).

Map selected semantic roles to Bootstrap variables and retain existing component conventions. Some styling still depends on Sass; inspect actual compiled output.

Export the toolkit token example using `node tools/export-tokens.mjs templates/DESIGN-TOKENS.json --format css` (web) or `--format json` (platform mapping). This is an integration recipe, not a new component library. Only copy generated assets after reviewing the product's current source of truth.

Validation: Verify component-specific variable overrides, state contrast, dark-theme behavior and interactive component semantics. Configure source-audit paths and browser-plan routes for the actual app; preserve business, API and authorization contracts. Existing test harnesses remain authoritative. No full application in this framework has been executed by the toolkit's fixture tests.
