import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {PNG} from 'pngjs';
import {contrast, auditTokens, parseJSON, readJSON} from '../tools/lib/core.mjs';
import {comparePixels} from '../tools/visual-regression/compare.mjs';

const tokenDoc = () => ({version: 1, tokens: {fg: {type: 'color', value: '#000'}, bg: {type: 'color', value: '#fff'}}, contrastPairs: [{foreground: 'fg', background: 'bg', category: 'normal-text'}]});
test('contrast extremes and symmetry', () => {
  assert.equal(contrast('#000', '#fff').ratio, 21);
  assert.equal(contrast('#fff', '#fff').status, 'fail');
  assert.equal(contrast('#123', '#abc').ratio, contrast('#abc', '#123').ratio);
});
test('threshold comparison does not round a failure into a pass', () => {
  assert.equal(contrast('#777777', '#FFFFFF').status, 'fail');
  assert.equal(contrast('#767676', '#FFFFFF').status, 'pass');
  assert.equal(contrast('#777777', '#FFFFFF', 'large-text').status, 'pass');
});
test('unsupported color formats and categories fail explicitly', () => {
  for (const c of ['red', '#ffff', 'rgba(0,0,0,.5)', 'oklch(50% 0 0)', null]) assert.throws(() => contrast(c, '#fff'));
  assert.throws(() => contrast('#000', '#fff', 'decorative'));
});
test('JSON duplicate keys including escaped equivalents are rejected', () => {
  assert.throws(() => parseJSON('{"a":1,"\\u0061":2}'), /Duplicate/);
  assert.deepEqual(parseJSON('{"a":{"x":1},"b":{"x":2}}'), {a:{x:1},b:{x:2}});
});
test('declared pairs run across themes and aliases resolve locally', () => {
  const doc = tokenDoc();
  doc.tokens.ink = {type:'color',value:'{fg}'};
  doc.contrastPairs[0].foreground='ink';
  doc.themes = {light: {}, dark: {fg:'#fff',bg:'#000'}};
  const result = auditTokens(doc);
  assert.equal(result.pairs.length, 2);
  assert.equal(result.pairs[1].foreground, '#fff');
  assert.equal(result.contrastStatus, 'pass');
  doc.themes.dark.bg = '#fff';
  assert.equal(auditTokens(doc).contrastStatus, 'fail');
});
test('broken and circular aliases fail even without a contrast pair', () => {
  const doc = tokenDoc(); doc.contrastPairs=[];
  doc.tokens.fg.value='{missing}'; assert.throws(() => auditTokens(doc), /Missing token/);
  doc.tokens.fg.value='{bg}'; doc.tokens.bg.value='{fg}'; assert.throws(() => auditTokens(doc), /cycle/);
});
test('type mismatch, bad values and invalid theme overrides are rejected', () => {
  const doc=tokenDoc(); doc.tokens.space={type:'dimension',value:'4px'};
  doc.tokens.fg.value='{space}'; assert.throws(() => auditTokens(doc), /type mismatch/);
  doc.tokens.fg.value='#000'; doc.tokens.space.value='-4px'; assert.throws(() => auditTokens(doc), /Invalid dimension/);
  doc.tokens.space.value='4px'; doc.themes={light:{unknown:'#fff'}}; assert.throws(() => auditTokens(doc), /Unknown token/);
});
test('empty inventory, invalid categories, missing values and empty themes fail', () => {
  assert.throws(() => auditTokens({version:1,tokens:{}}));
  const doc=tokenDoc(); doc.themes={}; assert.throws(() => auditTokens(doc), /themes/);
  delete doc.themes; doc.contrastPairs[0].category='AAA'; assert.throws(() => auditTokens(doc), /category/);
  delete doc.tokens.fg.value; assert.throws(() => auditTokens(doc), /Missing type/);
});
test('no declared pairs is not a contrast pass', () => {
  const doc=tokenDoc(); delete doc.contrastPairs;
  assert.equal(auditTokens(doc).contrastStatus,'not_run');
});
test('starter tokens satisfy declared pairs in both themes', async () => {
  assert.equal(auditTokens(await readJSON('templates/DESIGN-TOKENS.json')).contrastStatus,'pass');
});
function png(color, width=2, height=2) {
  const p=new PNG({width,height});
  for(let i=0;i<p.data.length;i+=4) p.data.set(color,i);
  return p;
}
test('pixel comparison reports equality, exact changed area and size mismatch', () => {
  const a=png([0,0,0,255]), b=png([0,0,0,255]);
  assert.equal(comparePixels(a,b).status,'pass');
  b.data[0]=255;
  assert.equal(comparePixels(a,b).diffRatio,.25);
  assert.equal(comparePixels(a,b).status,'fail');
  assert.equal(comparePixels(a,b,{maxDiffRatio:.25}).status,'pass');
  assert.equal(comparePixels(a,png([0,0,0,255],3)).reason,'dimension_mismatch');
});
test('pixel channel tolerance and alpha are explicit, invalid tolerances fail', () => {
  const a=png([0,0,0,255]), b=png([1,0,0,255]);
  assert.equal(comparePixels(a,b,{channelThreshold:1}).status,'pass');
  b.data[3]=0; assert.equal(comparePixels(a,b,{channelThreshold:1}).status,'fail');
  assert.throws(() => comparePixels(a,b,{maxDiffRatio:NaN}));
});
test('contrast CLI differentiates pass, fail and malformed input', () => {
  const run=(...args)=>spawnSync(process.execPath,['tools/contrast-checker/cli.mjs',...args],{encoding:'utf8'});
  assert.equal(run('#000','#fff').status,0);
  assert.equal(run('#777','#fff').status,1);
  assert.equal(run('red','#fff').status,2);
  assert.equal(run('#000','#fff','--unknown','1').status,2);
  assert.equal(run('#000','#fff','--category').status,2);
});
