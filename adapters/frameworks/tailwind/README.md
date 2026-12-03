# tailwind adapter

Target: Tailwind CSS v4 versus v3. Inspect the product manifest and DESIGN.md before choosing APIs. Source checked 2026-12-03: [official guidance](https://tailwindcss.com/docs/theme).

In v4 map semantic CSS variables into @theme namespaces where utility generation is desired. For v3 extend the existing theme configuration. Do not create a v4 config in a v3 application.

Export the toolkit token example using `node tools/export-tokens.mjs templates/DESIGN-TOKENS.json --format css` (web) or `--format json` (platform mapping). This is an integration recipe, not a new component library. Only copy generated assets after reviewing the product's current source of truth.

Validation: Verify generated utilities and dark variants; scan compiled CSS where source utility classes cannot be resolved by the static auditor. Configure source-audit paths and browser-plan routes for the actual app; preserve business, API and authorization contracts. Existing test harnesses remain authoritative. No full application in this framework has been executed by the toolkit's fixture tests.
