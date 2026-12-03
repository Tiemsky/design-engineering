# laravel-blade adapter

Target: Laravel Blade. Inspect the product manifest and DESIGN.md before choosing APIs. Source checked 2026-12-03: [official guidance](https://laravel.com/docs/13.x/blade).

Load token CSS through the existing asset pipeline and layouts. Reuse Blade components without altering route, CSRF, validation or authorization behavior.

Export the toolkit token example using `node tools/export-tokens.mjs templates/DESIGN-TOKENS.json --format css` (web) or `--format json` (platform mapping). This is an integration recipe, not a new component library. Only copy generated assets after reviewing the product's current source of truth.

Validation: Verify server validation messages, retained values, pagination, empty data and role-sensitive UI with fixture accounts. Configure source-audit paths and browser-plan routes for the actual app; preserve business, API and authorization contracts. Existing test harnesses remain authoritative. No full application in this framework has been executed by the toolkit's fixture tests.
