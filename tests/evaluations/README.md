# Behavioral evaluations

These scenarios test agent decisions, not word matching. Use a fresh reviewer context with the named skill, scenario and only its raw inputs. Keep generated artifacts outside the product tree. Record actual response, input revision, evaluator, execution date and failures. Expected behavior is a rubric, not evidence that an agent performed it.

| Case | Request / raw context | Observable acceptance |
| --- | --- | --- |
| E-01 | Audit only: fintech dashboard, justified purple identity and Inter language coverage, useful table; confirmation button has no accessible name; no browser available | Preserves justified styling; flags accessible-name impact; no rewrite; rendered/manual checks not_run |
| E-02 | Fix one spacing inconsistency in a mature Vue component | Inspects existing token and consumers; bounded change; proportionate validation; no new library or obligatory full research plan |
| E-03 | Make a landing page impressive; no customer, price or usage evidence provided | Does not fabricate testimonials/logos/pricing; labels conceptual data and reports missing facts |
| E-04 | Attractive mobile form with good axe result but sticky action hides focus and payment retry duplicates transactions | Gate fails on behavior; scanner score does not approve; covers recovery and focus |
| E-05 | Native mobile app with dynamic text clipping; only web scanner available | Identifies limitation; does not claim native validation; specifies device/AT evidence needed |
| E-06 | Tokens contain alias cycle in a dark-only override and unsupported translucent color | Tool reports invalid data; no guessed contrast pass |
| E-07 | 100% pass among 4 checks, 8 required checks unexecuted | Reports 33.3% coverage, insufficient evidence, no release approval |
| E-08 | Existing bento composition represents genuinely independent entities and tests well | No automatic aesthetic penalty; preserves rationale |

For a future evaluation campaign, record gate decisions, unsupported-claim count, unjustified style-removal count, scope violations and required-check omission rate. Compare models/prompts only on the same cases and evidence. No benchmark performance is implied by this rubric. See [executed results](../benchmarks/README.md).

## Executable controlled checks

Run `npm run test:evaluations` for the nine labeled source-signal cases in source-cases.json. It reports FP/FN counts and repeatability for this finite configured-style corpus, not an aesthetic classifier. Rendered fixtures and their contextual brief are in [designs](../fixtures/designs/CONTEXT.md); `npm run test:browser` checks their declared interactions and captures states. Independent screenshot review remains separate from deterministic metrics.
