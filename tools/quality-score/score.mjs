#!/usr/bin/env node
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {readJSON, options, fail} from '../lib/core.mjs';
import {validate} from '../lib/schema.mjs';

export async function scoreAudit(input, policy) {
  await validate('quality-policy',policy); await validate('quality-input',input);
  const dims=Object.keys(policy.weights);
  if(Math.abs(Object.values(policy.weights).reduce((a,b)=>a+b,0)-100)>1e-8) throw new Error('Weights must total 100');
  const definitions=new Map();
  for(const c of policy.checks){if(definitions.has(c.id))throw new Error(`Duplicate policy check: ${c.id}`); definitions.set(c.id,c);}
  for(const dim of dims) if(!policy.checks.some(c=>c.dimension===dim))throw new Error(`No declared checks for ${dim}`);
  const checks=new Map();
  for(const c of input.checks){
    if(checks.has(c.id)||!definitions.has(c.id))throw new Error(`Duplicate or undeclared check: ${c.id}`);
    if(['pass','fail'].includes(c.status)&&!c.evidence.some(s=>s.trim()))throw new Error(`Executed check lacks evidence: ${c.id}`);
    if(c.status==='not_applicable'&&(!c.reason?.trim()||!c.exclusionApprovedBy?.trim()||!c.evidence.some(s=>s.trim())))throw new Error(`Unreviewed exclusion: ${c.id}`);
    checks.set(c.id,c);
  }
  const findingIds=new Set();
  for(const f of input.findings){
    if(findingIds.has(f.id))throw new Error(`Duplicate finding: ${f.id}`); findingIds.add(f.id);
    if(f.resolved&&!f.resolutionEvidence?.some(s=>s.trim()))throw new Error(`Resolution needs evidence: ${f.id}`);
  }
  const failures=[],gaps=[],dimensions={}; let earned=0,activeWeight=0,executed=0,applicable=0;
  for(const dim of dims){
    const counts={pass:0,fail:0,not_run:0,not_applicable:0};
    for(const def of policy.checks.filter(c=>c.dimension===dim)){
      const check=checks.get(def.id)??{status:'not_run'};counts[check.status]++;
      if(def.required&&check.status==='fail')failures.push(`Required check failed: ${def.id}`);
      if(def.required&&check.status==='not_run')gaps.push(`Required evidence missing: ${def.id}`);
    }
    const n=counts.pass+counts.fail+counts.not_run,done=counts.pass+counts.fail;
    dimensions[dim]={...counts,score:n?100*counts.pass/n:null,coverage:n?100*done/n:null,weight:policy.weights[dim]};
    if(n){earned+=policy.weights[dim]*counts.pass/n;activeWeight+=policy.weights[dim];}
    applicable+=n;executed+=done;
  }
  const score=executed&&activeWeight?100*earned/activeWeight:null;
  const coverage=applicable?100*executed/applicable:0;
  for(const f of input.findings) if(!f.resolved&&['blocker','major'].includes(f.severity))failures.push(`${f.severity}: ${f.id}`);
  if(input.review.decision==='changes_requested') failures.push('Reviewer requested changes');
  const independent=input.review.reviewer!==input.implementer;
  if(input.review.decision!=='approved'||input.review.revision!==input.revision||!input.review.evidence.some(s=>s.trim()))gaps.push('Current revision needs evidenced review');
  if(input.substantial&&policy.independentReviewForSubstantial&&!independent)gaps.push('Independent review required');
  if(coverage<policy.minimumCoverage)gaps.push(`Coverage below ${policy.minimumCoverage}%`);
  if(!applicable)gaps.push('No applicable checks');
  // Missing checks lower the score but should request evidence, not imply an observed defect.
  if(score!==null&&score<policy.minimumScore&&coverage===100)failures.push(`Score below ${policy.minimumScore}`);
  if(score!==null&&score<policy.minimumScore&&coverage<100)gaps.push(`Score below ${policy.minimumScore}; incomplete evidence`);
  return {version:1,revision:input.revision,score,coverage,dimensions,decision:failures.length?'changes_requested':gaps.length?'insufficient_evidence':'approved',reviewType:independent?'independent':'self-review',reasons:[...failures,...gaps],limitations:['Evidence references are checked for presence, not truth. A reviewer must inspect the artifacts.','This score is an engineering rubric, not a validated usability or conformance metric.']};
}
async function main(){const {args,values}=options(process.argv.slice(2),{positional:1,flags:['policy']});const r=await scoreAudit(await readJSON(args[0]),await readJSON(values.policy??new URL('../../rules/quality.yaml',import.meta.url)));console.log(JSON.stringify(r,null,2));process.exitCode=r.decision==='approved'?0:r.decision==='changes_requested'?1:3;}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href)main().catch(fail);
