# Component and view state coverage

Applicability must be recorded; not every state makes sense for every component.

| Family | Required specification when applicable |
| --- | --- |
| Button / link | default, hover for pointer, focus-visible, active, disabled reason, loading, success/failure; correct semantics |
| Input / form | label, help, required, empty, filled, validation, server errors, submitting, retained values, autocomplete and password-manager behavior |
| Selection | selected/unselected, indeterminate when relevant, focus and keyboard movement |
| Modal / drawer | initial focus, containment if modal, close/cancel, background inertness, focus return, scrolling and mobile keyboard |
| Table / list / chart | initial loading, empty, no results, partial, stale, restricted, network/server error, successful data, sort/filter state |
| Destructive action | consequences, appropriate confirmation or undo, pending/retry and no accidental duplicate execution |
| Async workflow | pending, progress if known, cancellation where supported, success only after confirmation, recoverable failure |

For each applicable state record trigger, visible content, available actions, accessible announcement, focus behavior, data retention and recovery. Distinguish permission restrictions from an empty dataset, and stale cached data from current results. Preserve business contracts. Tests must use authorized fixture accounts and avoid real payments, messages or destructive production actions.
