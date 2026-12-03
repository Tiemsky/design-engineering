# Compatibility and verification scope

Formats inspected 2026-12-03. Version inspection and syntax checks are distinct from live model execution.

| Host | Inspected format | Local availability | Verification boundary |
| --- | --- | --- | --- |
| Codex | .codex/agents/*.toml and .agents/skills | CLI 0.173.0 | TOML syntax / installation; inherited permissions, no fabricated sandbox |
| Claude Code | .claude/agents/*.md with tools allowlist | 2.1.335 | Frontmatter / installation; no model-session invocation |
| OpenCode | .opencode/agents/*.md with v2 permissions | v2.1.4 | Frontmatter / installation; v1 unsupported |
| Cursor | .cursor/rules/*.mdc | Unavailable | Official-format inspection and installer checks only |
| Antigravity | .agents/rules/*.md with model_decision trigger | Unavailable | Official-format inspection and installer checks only |

Sources and constraints are recorded in each [host adapter](../adapters/README.md). Native templates are project-scoped. None select a model or elevate global permissions. Codex agents inherit parent permissions; the contract alone cannot prevent writes. Claude/OpenCode read-only adapters limit execution tools, so orchestrator-controlled harnesses supply browser/test evidence. Cursor/Antigravity rules do not register five native subagents.

Framework adapters are version-aware integration recipes and token export support, not scaffolds claiming all applications compile. No real Vue, Nuxt, React, Next.js, Blade, Livewire, Tailwind, Bootstrap, React Native or Flutter application has been executed in this repository. Web fixtures test browser tooling. Native accessibility, platform units and device behavior require project-specific tests.

The current web suite uses Chromium; Firefox, WebKit, real touch devices and screen readers are unverified. Pin/check dependencies with the lockfile and rerun suites after upgrades. Evidence provenance and unresolved gaps are part of release reporting, not hidden exceptions.
