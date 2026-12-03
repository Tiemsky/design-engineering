import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {readJSON} from '../tools/lib/core.mjs';
import {scoreAudit} from '../tools/quality-score/score.mjs';
import {inspectCSS,auditSource} from '../tools/source-audit/audit.mjs';
import {validate} from '../tools/lib/schema.mjs';
const policy=await readJSON('rules/quality.yaml');
const config={version:1,include:['.'],tokenFiles:['tokens.css'],allowedColors:['transparent','currentColor'],fontFamilies:['Inter, sans-serif'],fontSizes:['1rem','2rem'],spacing:['0','8px','16px'],enforce:false};
function complete(){return {version:1,revision:'test',scope:'fixture',substantial:true,implementer:'implementer',review:{reviewer:'reviewer',revision:'test',decision:'approved',evidence:['review:fixture']},checks:policy.checks.map(c=>({id:c.id,status:'pass',evidence:[`test:${c.id}`]})),findings:[]};}
function finding(severity='blocker'){return {id:'finding',rule:'fixture',component:'button',location:'/fixture',evidence:['fixture observation'],impact:'Task cannot complete',confidence:'high',severity,classification:'defect',remediation:'Implement expected task outcome'};}
test('quality weights produce 100 and approval only with evidence',async()=>{const r=await scoreAudit(complete(),policy);assert.equal(r.score,100);assert.equal(r.coverage,100);assert.equal(r.decision,'approved');});
test('blocker and major override perfect scores',async()=>{for(const s of ['blocker','major']){const a=complete();a.findings=[finding(s)];const r=await scoreAudit(a,policy);assert.equal(r.score,100);assert.equal(r.decision,'changes_requested');}});
test('missing required checks cannot inflate score or grant approval',async()=>{const a=complete();a.checks=a.checks.slice(0,3);const r=await scoreAudit(a,policy);assert.equal(r.decision,'insufficient_evidence');assert.ok(r.score<85);assert.ok(r.coverage<34);});
test('all unexecuted means no score and no approval',async()=>{const a=complete();a.checks=[];const r=await scoreAudit(a,policy);assert.equal(r.score,null);assert.equal(r.coverage,0);assert.equal(r.decision,'insufficient_evidence');});
test('invalid policies, duplicate checks and fabricated empty evidence reject',async()=>{
 const a=complete();a.checks[0].evidence=[];await assert.rejects(scoreAudit(a,policy),/lacks evidence/);
 const b=complete();b.checks.push(b.checks[0]);await assert.rejects(scoreAudit(b,policy),/Duplicate/);
 await assert.rejects(scoreAudit(complete(),{...policy,weights:{...policy.weights,usability:1}}),/total 100/);
});
test('self review and stale revision cannot approve substantial work',async()=>{for(const field of ['reviewer','revision']){const a=complete();a.review[field]=field==='reviewer'?a.implementer:'old';assert.equal((await scoreAudit(a,policy)).decision,'insufficient_evidence');}});
test('resolved finding needs retest evidence and exclusions need rationale',async()=>{
 const a=complete();a.findings=[{...finding(),resolved:true}];await assert.rejects(scoreAudit(a,policy),/Resolution/);
 a.findings[0].resolutionEvidence=['retest:fixture'];assert.equal((await scoreAudit(a,policy)).decision,'approved');
 a.checks[0].status='not_applicable';await assert.rejects(scoreAudit(a,policy),/exclusion/);
 a.checks[0].reason='Not present in scoped task';a.checks[0].exclusionApprovedBy='reviewer';assert.equal((await scoreAudit(a,policy)).decision,'approved');
});
test('source parser ignores comments, URLs and token references',()=>{
 const result=inspectCSS('/* color:red */ .x{background:url("red.png");color:var(--ink);border-color:currentColor;padding:var(--space);}', 'x.css',config);
 assert.deepEqual(result,[]);
});
test('hardcoded colors and configured typography/spacing drift have evidence',async()=>{
 const results=inspectCSS('.x{color:#fff;background:rgb(0 0 0);font-family:serif;font-size:19px;padding:13px}', 'x.css',config);
 assert.equal(results.length,5);for(const f of results)await validate('finding',f);
 assert.ok(results.every(f=>f.severity==='observation'));
});
test('justified gradients, bento, rounded corners and Inter are not banned',()=>{
 const css='.bento{display:grid;grid-template-columns:2fr 1fr;background:linear-gradient(var(--start),var(--end));border-radius:24px;font-family:Inter, sans-serif;gap:16px}';
 assert.deepEqual(inspectCSS(css,'good.css',config),[]);
 assert.deepEqual(inspectCSS(':root{--brand:#7254d0}', 'tokens.css',config),[]);
});
test('source report discloses runtime styles and rejects path escape',async()=>{
 const dir=await fs.mkdtemp(path.join(os.tmpdir(),'design-source-'));
 try{await fs.writeFile(path.join(dir,'x.tsx'),'const style={color:"red"}');await fs.writeFile(path.join(dir,'x.css'),'.x { color: red }');
 const r=await auditSource(dir,config);assert.equal(r.status,'needs_review');assert.equal(r.unverified.length,1);assert.equal(r.findings.length,1);
 await assert.rejects(auditSource(dir,{...config,include:['../']}),/escapes/);
 }finally{await fs.rm(dir,{recursive:true,force:true});}
});
test('source auditor rejects an include traversing a symlink ancestor',async()=>{
 const dir=await fs.mkdtemp(path.join(os.tmpdir(),'design-root-')),outside=await fs.mkdtemp(path.join(os.tmpdir(),'design-outside-'));
 try{await fs.writeFile(path.join(outside,'private.css'),'.secret{color:red}');await fs.symlink(outside,path.join(dir,'link'),'dir');await assert.rejects(auditSource(dir,{...config,include:['link/private.css']}),/Symlink ancestor/);}
 finally{await fs.rm(dir,{recursive:true,force:true});await fs.rm(outside,{recursive:true,force:true});}
});
test('token export resolves themes and emits usable CSS',async()=>{
 const {spawnSync}=await import('node:child_process');
 const json=spawnSync(process.execPath,['tools/export-tokens.mjs','templates/DESIGN-TOKENS.json','--format','json'],{encoding:'utf8'});
 assert.equal(json.status,0,json.stderr);const doc=JSON.parse(json.stdout);assert.equal(doc.themes.light['button.background'],'#1D4ED8');assert.equal(doc.themes.dark['button.background'],'#93C5FD');
 const css=spawnSync(process.execPath,['tools/export-tokens.mjs','templates/DESIGN-TOKENS.json','--format','css'],{encoding:'utf8'});assert.equal(css.status,0,css.stderr);assert.ok(css.stdout.includes('[data-theme="dark"]'));assert.ok(css.stdout.includes('--button-background: #93C5FD'));
});
