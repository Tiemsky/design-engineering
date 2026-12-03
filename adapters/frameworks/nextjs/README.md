# nextjs adapter

Target: Next.js App or Pages Router; inspect which. Inspect the product manifest and DESIGN.md before choosing APIs. Source checked 2026-12-03: [official guidance](https://nextjs.org/docs/app/getting-started/css).

Load global token CSS through the appropriate root entry; keep component-local styles local. Do not add client boundaries just for static styling.

Export the toolkit token example using `node tools/export-tokens.mjs templates/DESIGN-TOKENS.json --format css` (web) or `--format json` (platform mapping). This is an integration recipe, not a new component library. Only copy generated assets after reviewing the product's current source of truth.

Validation: Check hydration, server/client state, route transitions and applicable loading/error boundaries. Configure source-audit paths and browser-plan routes for the actual app; preserve business, API and authorization contracts. Existing test harnesses remain authoritative. No full application in this framework has been executed by the toolkit's fixture tests.
