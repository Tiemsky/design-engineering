# Installation and updates

Requirements: Node >=22, Python >=3.11, and Chromium for browser audits. Keep tool dependencies in the toolkit rather than the product's package.json.

```sh
npm ci
npx playwright install chromium
npm test
npm run validate
npm run test:browser
```

On Linux, Playwright may need system libraries; follow the host's documented installation method. Missing browsers are reported unverified, not silently skipped. This toolkit does not configure real payment/test credentials.

## Project integration

```sh
python3 tools/install.py /absolute/product --host codex
python3 tools/install.py /absolute/product --host codex --apply
```

The first command is a dry-run. Supported hosts: codex, claude-code, cursor, opencode (v2), antigravity. The installer copies the complete reusable bundle into `.design-engineering`, registers the selected native entry files, and creates DESIGN.md plus design-quality.json only if absent. It does not merge/overwrite existing project instructions or change global settings. Existing DESIGN.md must be read and reconciled by the user/agent; absence does not authorize invented identity.

Existing divergent bundle/native files are conflicts (exit 3), checked before writes. Identical files are left alone, so an unchanged second installation is idempotent. Symlink destinations are refused. Install into a separate product, not this source tree. No dependencies are installed implicitly; run `npm ci` inside the copied bundle if executing its tools. Project paths embedded in native templates must be regenerated when relocating the project.

For updates, inspect the changed toolkit and installed project contract first. Back up the installed bundle and native files, compare changes, then replace only the reviewed toolkit-owned files; this release intentionally refuses automatic overwrites rather than offering an unsafe force flag. No automated uninstall or global installer is included. The dry-run lists managed destinations for review/removal. DESIGN.md and design-quality.json remain product-owned.

## Invocation

Ask the host to use design-engineering and name the mode: design, implement, audit or review. Codex/Claude/OpenCode receive five native role definitions; Cursor and Antigravity receive a rule entry point and portable role contracts. Host permission constraints still apply. See [compatibility](COMPATIBILITY.md).

For portable use without installation, read the master skill by absolute path. Keep the full repository intact because skill references are shared. A standalone copied SKILL.md is insufficient.
