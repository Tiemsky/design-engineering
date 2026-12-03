# Quality score and release gates

The [policy](../rules/quality.yaml) defines nine dimensions with weights totaling 100: usability 15, accessibility 20, visual hierarchy 10, design system 10, brand identity 5, interaction maturity 15, responsive design 10, authenticity 10, performance 5. Projects copy and configure this policy as design-quality.json, synchronized with DESIGN.md. Default minimum score is 85; default coverage is 100%.

Declare check IDs, dimensions, required flags and measurable expectations before evaluating the result. Replace broad starter checks with scoped, independently verifiable checks; do not omit inconvenient requirements after seeing failures. Contract changes require a rationale and the authorization described in DESIGN.md.

Each applicable check earns 1 for pass and 0 for fail or not_run. Within each dimension, score = passes / applicable checks × 100. Overall score is the weighted sum, normalized only when an entire dimension has reviewed not-applicable exclusions. Coverage = executed / applicable checks × 100 (also reported per dimension). If nothing was executed, score is null. This conservative score counts missing evidence as unearned credit; it is not a measure of usability satisfaction.

Excluded checks need evidence, a reason and reviewer identity. Missing declared checks become not_run. Unknown/duplicate checks, invalid weights and executed checks without evidence are input errors. A resolved finding needs retest evidence. The engine checks evidence references, not the truth of the artifacts: independent review is essential.

`changes_requested`: any unresolved blocker/major, failed required check, reviewer rejection, or below-threshold fully evaluated score. `insufficient_evidence`: missing required checks, inadequate coverage, missing/current-revision review, or absent independent reviewer for substantial changes. `approved`: all configured gates pass. A numerical 100 cannot override a blocker. Small changes can finish with explicitly labeled self-review if the project scope permits it.

Run `node tools/quality-score/score.mjs audit.json --policy design-quality.json`. Exit 0 approved, 1 changes requested, 2 invalid input, 3 insufficient evidence. Input follows [the JSON audit template](../templates/DESIGN-AUDIT.json); narrative findings use [the Markdown audit](../templates/DESIGN-AUDIT.md).

Judgment checks (hierarchy, brand, usability) need stated criteria and reviewed evidence such as task observations or annotated screenshots. Static rules cannot conclusively prove them. A timing budget is project/environment-specific; navigation timing is not field performance or Core Web Vitals. Tool-generated findings must be reviewed and mapped into the scorecard; scanner reports do not automatically approve an application.
