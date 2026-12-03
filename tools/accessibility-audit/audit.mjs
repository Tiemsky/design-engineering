#!/usr/bin/env node
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {chromium} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import {options, number, writeJSON, fail} from '../lib/core.mjs';

export async function auditPage(page) {
  return new AxeBuilder({page}).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
}
export async function auditURL(url, settings = {}) {
  const parsed = new URL(url);
  if (!['http:', 'https:'].includes(parsed.protocol)) throw new Error('Use an authorized HTTP(S) test URL');
  const width = number(settings.width, 1280, 240, 7680, true);
  const height = number(settings.height, 900, 240, 4320, true);
  const timeout = number(settings.timeout, 30000, 1, 120000, true);
  const theme = settings.theme ?? 'light';
  if (!['light', 'dark'].includes(theme)) throw new Error('theme must be light or dark');
  const motion = settings.motion ?? 'reduce';
  if (!['reduce', 'no-preference'].includes(motion)) throw new Error('motion must be reduce or no-preference');
  const browser = await chromium.launch();
  try {
    const context = await browser.newContext({viewport: {width, height}, colorScheme: theme, reducedMotion: motion});
    const page = await context.newPage();
    page.setDefaultTimeout(timeout);
    const response = await page.goto(url, {waitUntil: 'load', timeout});
    if (!response || !response.ok()) throw new Error(`Page request failed: ${response?.status() ?? 'no response'}`);
    if (settings.ready) await page.locator(settings.ready).waitFor({state: 'visible'});
    await page.evaluate(() => document.fonts.ready);
    const result = await auditPage(page);
    const status = result.violations.length ? 'fail' : result.incomplete.length ? 'needs_review' : 'pass';
    const report = {tool: 'accessibility-audit', timestamp: new Date().toISOString(), url, finalURL: page.url(),
      revision: settings.revision ?? 'unspecified', browser: browser.version(), viewport: {width, height}, theme, motion,
      status, scope: 'Automated rules on one loaded page state only; not a conformance claim.',
      manualChecks: 'not_run', violations: result.violations, incomplete: result.incomplete,
      passes: result.passes.map(r => r.id), inapplicable: result.inapplicable.map(r => r.id), engine: result.testEngine};
    if (settings.out) {
      await writeJSON(path.join(settings.out, 'report.json'), report);
      await page.screenshot({path: path.join(settings.out, 'page.png'), fullPage: true, animations: 'disabled'});
    }
    return report;
  } finally { await browser.close(); }
}
async function main() {
  const {args, values} = options(process.argv.slice(2), {positional: 1,
    flags: ['out', 'width', 'height', 'theme', 'motion', 'ready', 'timeout', 'revision']});
  const result = await auditURL(args[0], {...values, out: values.out ?? 'artifacts/accessibility'});
  console.log(JSON.stringify({status: result.status, violations: result.violations.length, incomplete: result.incomplete.length,
    artifacts: values.out ?? 'artifacts/accessibility', manualChecks: 'not_run'}, null, 2));
  process.exitCode = result.status === 'fail' ? 1 : result.status === 'needs_review' ? 3 : 0;
}
if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) main().catch(fail);
