# codex integration

Standalone .codex/agents/*.toml plus .agents/skills/design-engineering/SKILL.md. Parent permissions are inherited; role prose does not create a read-only sandbox.

Verified format source (2026-12-03): [official documentation](https://developers.openai.com/codex/multi-agent/). Local discovery: Codex CLI 0.173.0 inspected locally. See [compatibility evidence](../../docs/COMPATIBILITY.md) for executed checks; inspected syntax does not imply a live agent execution test.

Install into a project with `python3 tools/install.py /absolute/project --host codex --apply` from the toolkit root. Omit `--apply` for a dry-run. Existing divergent files cause a conflict; project DESIGN.md and design-quality.json are preserved. See [installation](../../docs/INSTALLATION.md).

Templates under `native/` use `__TOOLKIT_ROOT__`, replaced with the installed bundle's absolute path. Moving the project requires regenerating those paths after review. The [portable prompt](PROMPT.md) remains available without installation.

No model is selected or permission mode elevated. For auditors/reviewers, enforce read-only execution at the host or filesystem boundary; where testing is restricted, the orchestrator runs a bounded harness and shares evidence. Do not enable arbitrary shell access just to claim an auditor is read-only.
