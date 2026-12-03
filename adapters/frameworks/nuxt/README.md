# nuxt adapter

Target: Nuxt 3/4; inspect installed version. Inspect the product manifest and DESIGN.md before choosing APIs. Source checked 2026-12-03: [official guidance](https://nuxt.com/docs/4.x/getting-started/styling).

Register global token CSS in the existing Nuxt CSS configuration; retain module and SSR conventions.

Export the toolkit token example using `node tools/export-tokens.mjs templates/DESIGN-TOKENS.json --format css` (web) or `--format json` (platform mapping). This is an integration recipe, not a new component library. Only copy generated assets after reviewing the product's current source of truth.

Validation: Check server/client theme agreement, hydration, routing focus, loading and error boundaries. Configure source-audit paths and browser-plan routes for the actual app; preserve business, API and authorization contracts. Existing test harnesses remain authoritative. No full application in this framework has been executed by the toolkit's fixture tests.
