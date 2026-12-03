# Quality score

```sh
node tools/quality-score/score.mjs templates/DESIGN-AUDIT.json --policy rules/quality.yaml
```

The starter audit intentionally contains no fabricated passes and returns insufficient_evidence. Populate a copy using actual artifacts, current revision and review identity. Use a project policy agreed before implementation, synchronized with DESIGN.md. See [the exact formula and gates](../../references/validation-scorecard.md).

Inputs are validated by JSON Schema plus cross-field checks. Every finding includes evidence, component, location, impact, confidence, severity and remediation. Blockers and majors override score. Evidence strings are references, not cryptographic proof; inspect their contents. No score establishes WCAG conformance or replaces user research.
