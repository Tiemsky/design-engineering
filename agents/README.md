# Role contracts

These five Markdown files define responsibilities and handoffs. They are not auto-registered agents and cannot enforce permissions. Configure runtime tools separately; never claim a read-only sandbox exists merely because a contract says so.

For substantial work: orchestrator scopes → architect specifies → implementer changes → auditor collects evidence → reviewer decides. The auditor and reviewer can be separate contexts; the reviewer must not be the implementer. For small changes, reduce ceremony and label self-review honestly.

Every handoff includes task scope, input revision, allowed paths/actions, evidence locations, known assumptions, open findings and acceptance criteria. Stop and return a precise blocker when required context/tools are unavailable. Do not silently widen scope or grant external publication authority.
