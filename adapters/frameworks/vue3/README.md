# vue3 adapter

Target: Vue 3 SFCs. Inspect the product manifest and DESIGN.md before choosing APIs. Source checked 2026-12-03: [official guidance](https://vuejs.org/api/sfc-css-features.html).

Import semantic CSS variables once at the application root; use them inside scoped SFC styles. Preserve props, emits and composables.

Export the toolkit token example using `node tools/export-tokens.mjs templates/DESIGN-TOKENS.json --format css` (web) or `--format json` (platform mapping). This is an integration recipe, not a new component library. Only copy generated assets after reviewing the product's current source of truth.

Validation: Verify scoped selector behavior, focus after conditional rendering, form labels and component state transitions. Configure source-audit paths and browser-plan routes for the actual app; preserve business, API and authorization contracts. Existing test harnesses remain authoritative. No full application in this framework has been executed by the toolkit's fixture tests.
