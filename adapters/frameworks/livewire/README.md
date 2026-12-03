# livewire adapter

Target: Livewire; inspect v3/v4 compatibility. Inspect the product manifest and DESIGN.md before choosing APIs. Source checked 2026-12-03: [official guidance](https://livewire.laravel.com/docs/4.x/wire-loading).

Retain existing component identity and server actions. Style actual loading/disabled state rather than decorative busy indicators.

Export the toolkit token example using `node tools/export-tokens.mjs templates/DESIGN-TOKENS.json --format css` (web) or `--format json` (platform mapping). This is an integration recipe, not a new component library. Only copy generated assets after reviewing the product's current source of truth.

Validation: Exercise request loading, validation, repeated actions, focus and DOM morph behavior; do not change server authorization. Configure source-audit paths and browser-plan routes for the actual app; preserve business, API and authorization contracts. Existing test harnesses remain authoritative. No full application in this framework has been executed by the toolkit's fixture tests.
