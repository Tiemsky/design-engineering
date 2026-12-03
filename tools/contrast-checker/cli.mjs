#!/usr/bin/env node
import {contrast, options, fail} from '../lib/core.mjs';
try {
  const {args, values} = options(process.argv.slice(2), {positional: 2, flags: ['category']});
  const result = contrast(args[0], args[1], values.category ?? 'normal-text');
  console.log(JSON.stringify(result, null, 2));
  process.exitCode = result.status === 'pass' ? 0 : 1;
} catch (error) { fail(error); }
