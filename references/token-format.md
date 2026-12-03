# Toolkit token format v1

This is a small local exchange format, not the Design Tokens Community Group schema. Adapt existing systems without mandatory migration.

A JSON document has `version: 1`, a nonempty flat `tokens` object, optional `themes` and `contrastPairs`. Token keys are unique dotted identifiers. Each token has `type` and `value`. Supported types: `color` (opaque #RGB/#RRGGBB), `dimension` (nonnegative px/rem/em), `duration` (nonnegative ms/s), `number` (finite), and nonempty strings for `fontFamily`, `shadow`, `string`. Shadow and string content is not semantically parsed.

A value of `{token.name}` aliases a same-type token. Missing references and cycles are errors. A theme maps existing token names to replacement values; resolution is theme-local and still type checked. An absent themes object implies a `default` theme; an explicitly empty theme map is invalid.

Each contrast pair names `foreground`, `background` and `category` (`normal-text`, `large-text`, `non-text`). Both tokens must be colors. The author is responsible for category applicability; declaring large-text does not verify the rendered font size. Every declared pair is checked in every theme. No pairs produces a `not_run` contrast status, not a contrast pass.

The auditor checks token integrity and declared pairs only. It cannot detect unused tokens, hardcoded values in source, rendered contrast, adequate pair coverage or correct semantics without separate inspection. Duplicate JSON keys are rejected to avoid silently replacing a definition.

Tokens may declare an informational `layer` of primitive, semantic or component. The example now includes all three layers. `tools/export-tokens.mjs` resolves aliases/themes into CSS or JSON; CSS output uses explicit data-theme for non-default themes. Native dimension/shadow mapping is not automatic.
