# Token audit

```sh
node tools/audit-tokens/cli.mjs templates/DESIGN-TOKENS.json
```

Validate the [local token format](../../references/token-format.md): duplicate keys, missing aliases, type mismatches, cycles, unknown overrides and malformed values. Resolve every token and each declared contrast pair in every declared theme.

Output distinguishes integrity from contrast. No pairs yields `contrastStatus: not_run`, not proof of contrast compliance. Exit 1 means a pair failed; exit 2 means invalid input or execution failure. This tool does not scan source code, discover real combinations or verify component states.
