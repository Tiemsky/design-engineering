#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {PNG} from 'pngjs';
import {options, number, writeJSON, fail} from '../lib/core.mjs';

export function comparePixels(baseline, current, {channelThreshold = 0, maxDiffRatio = 0} = {}) {
  number(channelThreshold, 0, 0, 255, true); number(maxDiffRatio, 0, 0, 1);
  if (baseline.width !== current.width || baseline.height !== current.height) {
    return {status: 'fail', reason: 'dimension_mismatch', baseline: [baseline.width, baseline.height], current: [current.width, current.height]};
  }
  let changed = 0;
  const diff = new PNG({width: baseline.width, height: baseline.height});
  for (let i = 0; i < baseline.data.length; i += 4) {
    const different = [0, 1, 2, 3].some(c => Math.abs(baseline.data[i + c] - current.data[i + c]) > channelThreshold);
    if (different) changed++;
    diff.data.set(different ? [220, 0, 70, 255] : [240, 240, 240, 255], i);
  }
  const total = baseline.width * baseline.height, diffRatio = changed / total;
  return {status: diffRatio <= maxDiffRatio ? 'pass' : 'fail', changedPixels: changed, totalPixels: total, diffRatio, channelThreshold, maxDiffRatio, diff};
}
async function main() {
  const {args, values} = options(process.argv.slice(2), {positional: 2, flags: ['out', 'channel-threshold', 'max-diff-ratio']});
  const out = path.resolve(values.out ?? 'artifacts/visual');
  const reserved = [path.join(out, 'diff.png'), path.join(out, 'report.json')];
  if (args.some(file => reserved.includes(path.resolve(file)))) throw new Error('Output would overwrite an input');
  const [baseline, current] = await Promise.all(args.map(async f => PNG.sync.read(await fs.readFile(f))));
  const {diff, ...result} = comparePixels(baseline, current, {
    channelThreshold: number(values['channel-threshold'], 0, 0, 255, true),
    maxDiffRatio: number(values['max-diff-ratio'], 0, 0, 1)});
  await fs.mkdir(out, {recursive: true});
  if (diff) await fs.writeFile(path.join(out, 'diff.png'), PNG.sync.write(diff));
  else await fs.rm(path.join(out, 'diff.png'), {force: true});
  const report = {tool: 'visual-regression', timestamp: new Date().toISOString(), baseline: args[0], current: args[1], ...result,
    limitation: 'Pixel differences are change evidence, not a design-quality verdict.'};
  await writeJSON(path.join(out, 'report.json'), report);
  console.log(JSON.stringify(report, null, 2));
  process.exitCode = result.status === 'pass' ? 0 : 1;
}
if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) main().catch(fail);
