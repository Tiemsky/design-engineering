# Working on Design Engineering

Technical instructions and reusable artifacts are written in English; user-facing explanations follow the user's language.

Preserve the distinction between enforceable requirements, contextual heuristics and recorded exceptions. Never infer AI authorship from visual style. Never fabricate user research, business facts, legal claims or validation evidence.

Read `skills/design-engineering/SKILL.md` for design work. Load only the relevant specialty and domain profile. Changes to the toolkit itself require checking affected links, machine-readable configuration, CLI behavior and evaluation scenarios.

Agent files are portable role contracts, not a sandbox. Use runtime permissions to enforce access when available. The implementer cannot grant independent approval to their own work. An independent reviewer may review bounded artifacts in a separate context; if unavailable, explicitly report that limitation.

Run `npm test` after changes to executable tools and `python3 tools/validate-toolkit.py` after changes to toolkit structure. Browser checks use `npm run test:browser` after installing development dependencies and Chromium. Never silently replace missing checks with a pass.
