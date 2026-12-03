# PNG visual regression

```sh
node tools/visual-regression/compare.mjs baseline.png current.png --out artifacts/visual
node tools/visual-regression/compare.mjs baseline.png current.png --channel-threshold 8 --max-diff-ratio 0.001 --out artifacts/visual-tolerant
```

Requires `npm ci`. Inputs must be PNGs. The default is exact RGBA comparison. `--channel-threshold` (integer 0–255) ignores channel differences no greater than that value; `--max-diff-ratio` (0–1) permits that fraction of changed pixels. Choose tolerances from observed renderer noise, not to erase defects. Size mismatch always fails. Alpha is compared as data; this is not perceptual compositing.

Writes `report.json` and, for same-size inputs, `diff.png` with changed pixels highlighted. Never writes either input or automatically updates a baseline. Use separate output directories per run. A zero-difference image can still contain serious design defects.

Capture baselines and current images using the same browser/OS, viewport, scale, font availability, locale, theme, state and fixture data. Wait for a meaningful ready condition. Freeze clocks/data and disable animations in test setup when appropriate; do not hide essential changed content. Record revision and capture settings alongside images. Review changes before deliberately accepting a new baseline.

The browser integration fixture demonstrates capture, identical comparison and intentional change detection. For a product, use its existing Playwright or platform test harness to reach authorized states.
