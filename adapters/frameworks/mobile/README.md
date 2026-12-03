# mobile adapter

Target: React Native and Flutter guidance. Inspect the product manifest and DESIGN.md before choosing APIs. Source checked 2026-12-03: [official guidance](https://reactnative.dev/docs/accessibility).

Export resolved tokens as JSON and explicitly translate dimensions, fonts, shadows and colors into platform units/types. CSS px/rem values are not directly valid native tokens.

Export the toolkit token example using `node tools/export-tokens.mjs templates/DESIGN-TOKENS.json --format css` (web) or `--format json` (platform mapping). This is an integration recipe, not a new component library. Only copy generated assets after reviewing the product's current source of truth.

Validation: Use device/emulator tests for dynamic text, keyboard avoidance, safe areas, focus and VoiceOver/TalkBack. Web axe cannot validate native widgets. Configure source-audit paths and browser-plan routes for the actual app; preserve business, API and authorization contracts. Existing test harnesses remain authoritative. No full application in this framework has been executed by the toolkit's fixture tests.

For Flutter, map to ThemeData/ColorScheme and semantic widgets using [official accessibility guidance](https://docs.flutter.dev/ui/accessibility). Native execution remains unverified until tested on the project devices.
