import fs from 'node:fs/promises';
import path from 'node:path';

export const thresholds = Object.freeze({'normal-text': 4.5, 'large-text': 3, 'non-text': 3});
export function rgb(value) {
  if (typeof value !== 'string' || !/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(value)) {
    throw new Error(`Expected opaque sRGB #RGB or #RRGGBB, got ${JSON.stringify(value)}`);
  }
  let hex = value.slice(1);
  if (hex.length === 3) hex = [...hex].map(c => c + c).join('');
  return [0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
}
export function luminance(value) {
  const channels = rgb(value).map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}
export function contrast(foreground, background, category = 'normal-text') {
  if (!Object.hasOwn(thresholds, category)) throw new Error(`Unknown contrast category: ${category}`);
  const a = luminance(foreground), b = luminance(background);
  const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  return {foreground, background, category, ratio, minimum: thresholds[category], status: ratio >= thresholds[category] ? 'pass' : 'fail'};
}
export function object(value, label) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error(`${label} must be an object`);
  return value;
}
// Parse JSON without silently accepting duplicate property names.
export function parseJSON(text) {
  JSON.parse(text); // Syntax validation before inspecting key scopes.
  const scopes = [];
  const lexemes = text.match(/"(?:\\.|[^"\\])*"|[{}\[\]:,]|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?|true|false|null/g) ?? [];
  for (let i = 0; i < lexemes.length; i++) {
    const t = lexemes[i];
    if (t === '{') scopes.push(new Set());
    else if (t === '[') scopes.push(null);
    else if (t === '}' || t === ']') scopes.pop();
    else if (t.startsWith('"') && lexemes[i + 1] === ':') {
      const key = JSON.parse(t), keys = scopes.at(-1);
      if (keys.has(key)) throw new Error(`Duplicate JSON key: ${key}`);
      keys.add(key);
    }
  }
  return JSON.parse(text);
}
export async function readJSON(file) { return parseJSON(await fs.readFile(file, 'utf8')); }
export async function writeJSON(file, value) {
  await fs.mkdir(path.dirname(file), {recursive: true});
  await fs.writeFile(file, JSON.stringify(value, null, 2) + '\n');
}
function validValue(type, value) {
  switch (type) {
    case 'color': rgb(value); return;
    case 'dimension': if (typeof value === 'string' && /^(?:\d+(?:\.\d+)?|\.\d+)(?:px|rem|em)$/.test(value)) return; break;
    case 'duration': if (typeof value === 'string' && /^(?:\d+(?:\.\d+)?|\.\d+)(?:ms|s)$/.test(value)) return; break;
    case 'number': if (typeof value === 'number' && Number.isFinite(value)) return; break;
    case 'fontFamily': case 'shadow': case 'string': if (typeof value === 'string' && value.trim()) return; break;
    default: throw new Error(`Unsupported token type: ${type}`);
  }
  throw new Error(`Invalid ${type} value: ${JSON.stringify(value)}`);
}
export function auditTokens(doc) {
  object(doc, 'document');
  if (doc.version !== 1) throw new Error('Expected token format version 1');
  const tokens = object(doc.tokens, 'tokens');
  if (!Object.keys(tokens).length) throw new Error('tokens must not be empty');
  for (const [name, token] of Object.entries(tokens)) {
    if (!/^[a-zA-Z][a-zA-Z0-9_.-]*$/.test(name)) throw new Error(`Invalid token name: ${name}`);
    object(token, name);
    if (token.layer !== undefined && !['primitive','semantic','component'].includes(token.layer)) throw new Error(`Invalid token layer: ${name}`);
    if (typeof token.type !== 'string' || !Object.hasOwn(token, 'value')) throw new Error(`Missing type/value: ${name}`);
  }
  const themes = doc.themes === undefined ? {default: {}} : object(doc.themes, 'themes');
  if (!Object.keys(themes).length) throw new Error('themes must not be empty');
  const pairs = doc.contrastPairs ?? [];
  if (!Array.isArray(pairs)) throw new Error('contrastPairs must be an array');
  const results = [];
  for (const [theme, overrides] of Object.entries(themes)) {
    object(overrides, `theme ${theme}`);
    for (const name of Object.keys(overrides)) if (!Object.hasOwn(tokens, name)) throw new Error(`Unknown token override: ${name}`);
    const resolved = new Map();
    function resolve(name, stack = []) {
      if (!Object.hasOwn(tokens, name)) throw new Error(`Missing token: ${name}`);
      if (stack.includes(name)) throw new Error(`Alias cycle: ${[...stack, name].join(' -> ')}`);
      if (resolved.has(name)) return resolved.get(name);
      const token = tokens[name];
      let value = Object.hasOwn(overrides, name) ? overrides[name] : token.value;
      const alias = typeof value === 'string' && value.match(/^\{([^{}]+)\}$/);
      if (alias) {
        const target = tokens[alias[1]];
        if (!Object.hasOwn(tokens, alias[1])) throw new Error(`Missing token: ${alias[1]}`);
        if (target.type !== token.type) throw new Error(`Alias type mismatch: ${name}`);
        value = resolve(alias[1], [...stack, name]);
      }
      validValue(token.type, value);
      resolved.set(name, value);
      return value;
    }
    for (const name of Object.keys(tokens)) resolve(name);
    for (const pair of pairs) {
      object(pair, 'contrast pair');
      for (const key of ['foreground', 'background']) {
        if (!Object.hasOwn(tokens, pair[key]) || tokens[pair[key]].type !== 'color') throw new Error(`Contrast pair requires a color token: ${pair[key]}`);
      }
      if (!Object.hasOwn(thresholds, pair.category)) throw new Error(`Invalid pair category: ${pair.category}`);
      results.push({theme, foregroundToken: pair.foreground, backgroundToken: pair.background,
        ...contrast(resolve(pair.foreground), resolve(pair.background), pair.category)});
    }
  }
  return {tool: 'audit-tokens', integrity: 'pass', contrastStatus: !results.length ? 'not_run' : results.some(r => r.status === 'fail') ? 'fail' : 'pass',
    tokenCount: Object.keys(tokens).length, themes: Object.keys(themes), pairs: results,
    limitations: ['Declared pairs only; pair completeness and rendered contrast require separate review.']};
}
export function options(argv, {positional = 0, flags = []} = {}) {
  const args = [], values = {};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith('--')) {
      const key = argv[i].slice(2);
      if (!flags.includes(key) || Object.hasOwn(values, key)) throw new Error(`Unknown or duplicate option: --${key}`);
      if (!argv[i + 1] || argv[i + 1].startsWith('--')) throw new Error(`Missing value for --${key}`);
      values[key] = argv[++i];
    } else args.push(argv[i]);
  }
  if (args.length !== positional) throw new Error(`Expected ${positional} positional arguments, got ${args.length}`);
  return {args, values};
}
export function number(value, fallback, min, max, integer = false) {
  const n = value === undefined ? fallback : Number(value);
  if (!Number.isFinite(n) || n < min || n > max || (integer && !Number.isInteger(n))) throw new Error(`Invalid numeric option: ${value}`);
  return n;
}
export function fail(error) {
  console.error(JSON.stringify({status: 'error', message: error.message}));
  process.exitCode = 2;
}
