#!/usr/bin/env node
import {auditTokens, readJSON, options, fail} from '../lib/core.mjs';
try {
  const {args} = options(process.argv.slice(2), {positional: 1});
  const result = auditTokens(await readJSON(args[0]));
  console.log(JSON.stringify(result, null, 2));
  process.exitCode = result.contrastStatus === 'fail' ? 1 : 0;
} catch (error) { fail(error); }
