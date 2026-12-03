# Parsed source audit

```sh
node tools/source-audit/audit.mjs /absolute/product --config examples/source-config.json
```

Configure exact root-relative file/directory entries in `include` (not globs), token source files and allowed literal scales from DESIGN.md. All listed paths must exist. Symlinks are not followed. Dependencies/build outputs are skipped. CSS is parsed with PostCSS; literal style blocks in HTML, Vue and PHP/Blade are extracted and parsed. Comments and URL contents are not treated as colors. Source-map loading is disabled.

Reports detect literal colors, font families/sizes and spacing outside configured values. `enforce: false` produces observations for review; `true` makes configured violations fail this static check. Neither mode decides aesthetic quality. Tokens/approved literals and justified scales are configurable; gradients, bento layouts, radius values and font popularity are not blacklisted.

Coverage limits are explicit: runtime/inline styles, CSS-in-JS, utility classes, dynamic templates and preprocessors require compiled CSS or rendered inspection. Functions such as clamp/calc cannot be conclusively checked against a literal scale. `var()` references are allowed here; token existence is checked separately. This tool is not a CSS semantic validator or an exhaustive source linter.

Exit 0 means the parsed checks completed without enforced violations or coverage gaps, 1 means enforced violations, 2 invalid configuration/input, 3 incomplete coverage. JSON findings use [the shared schema](../../schemas/finding.schema.json). A clean source report cannot prove rendered consistency.
