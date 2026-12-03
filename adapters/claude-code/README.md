# claude-code integration

Project .claude/agents/*.md with name, description and tool allowlists. Read-only roles exclude Bash/Write/Edit; testing is handed to a scoped harness.

Verified format source (2026-12-03): [official documentation](https://code.claude.com/docs/en/sub-agents). Local discovery: Claude Code 2.1.335 inspected locally. See [compatibility evidence](../../docs/COMPATIBILITY.md) for executed checks; inspected syntax does not imply a live agent execution test.

Install into a project with `python3 tools/install.py /absolute/project --host claude-code --apply` from the toolkit root. Omit `--apply` for a dry-run. Existing divergent files cause a conflict; project DESIGN.md and design-quality.json are preserved. See [installation](../../docs/INSTALLATION.md).

Templates under `native/` use `__TOOLKIT_ROOT__`, replaced with the installed bundle's absolute path. Moving the project requires regenerating those paths after review. The [portable prompt](PROMPT.md) remains available without installation.

No model is selected or permission mode elevated. For auditors/reviewers, enforce read-only execution at the host or filesystem boundary; where testing is restricted, the orchestrator runs a bounded harness and shares evidence. Do not enable arbitrary shell access just to claim an auditor is read-only.
