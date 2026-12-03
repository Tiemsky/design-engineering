# Contrast checker

```sh
node tools/contrast-checker/cli.mjs '#777777' '#FFFFFF'
node tools/contrast-checker/cli.mjs '#777777' '#FFFFFF' --category large-text
```

Categories: `normal-text` (4.5), `large-text` (3), `non-text` (3). The caller must establish applicability. The first example fails normal text; the second passes only if the actual text qualifies as large. Threshold comparison uses the unrounded ratio.

Input accepts #RGB and #RRGGBB only. Unsupported CSS colors/alpha produce exit 2 rather than a guessed result. Resolve layers and actual rendering separately. JSON output includes raw ratio, minimum and pass/fail. Formula and category context: [W3C contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).
