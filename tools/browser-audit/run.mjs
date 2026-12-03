#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {performance} from 'node:perf_hooks';
import {chromium} from 'playwright';
import {auditPage} from '../accessibility-audit/audit.mjs';
import {readJSON, writeJSON, options, fail} from '../lib/core.mjs';
import {validate} from '../lib/schema.mjs';

async function assertPage(page,a){
 if(a.kind==='url'){if(!a.value)throw new Error('URL assertion needs value');await page.waitForURL(a.value);return;}
 if(!a.selector)throw new Error('Assertion needs selector');
 const el=page.locator(a.selector);
 if(a.kind==='visible'||a.kind==='hidden'){await el.waitFor({state:a.kind});return;}
 await el.waitFor({state:'attached'});
 // Poll changing async state with a bounded locator-scoped assertion.
 const expected=()=>({disabled:true,enabled:false})[a.kind];
 if(a.kind==='disabled'||a.kind==='enabled'){
   await page.waitForFunction(({selector,disabled})=>{const e=document.querySelector(selector);return e&&e.matches(':disabled')===disabled;},{selector:a.selector,disabled:expected()});return;
 }
 if(a.kind==='focused'){await page.waitForFunction(s=>document.activeElement===document.querySelector(s),a.selector);return;}
 if(a.kind==='text'){
   if(a.value===undefined)throw new Error('Text assertion needs value');
   await page.waitForFunction(({selector,value})=>document.querySelector(selector)?.textContent?.includes(value),{selector:a.selector,value:a.value});return;
 }
 if(a.kind==='attribute'){
   if(!a.name||a.value===undefined)throw new Error('Attribute assertion needs name/value');
   await page.waitForFunction(({selector,name,value})=>document.querySelector(selector)?.getAttribute(name)===value,{selector:a.selector,name:a.name,value:a.value});return;
 }
}
function finding(id,component,location,evidence,impact,rule='BROWSER-ASSERT'){
 return {id,rule,component,location,evidence:[evidence],impact,confidence:'high',severity:'major',classification:'defect',remediation:'Reproduce in the declared state, correct the behavior, and rerun this assertion.'};
}
export async function runPlan(plan,out,{launch=()=>chromium.launch()}={}){
 await validate('browser-plan',plan);
 const base=new URL(plan.baseURL);
 if(!['http:','https:'].includes(base.protocol))throw new Error('baseURL must use HTTP(S)');
 const origins=new Set([base.origin,...(plan.allowedOrigins??[]).map(s=>new URL(s).origin)]);
 for(const list of [plan.cases.map(c=>c.id),plan.viewports.map(v=>v.name),plan.themes])if(new Set(list).size!==list.length)throw new Error('Duplicate case, viewport or theme');
 for(const c of plan.cases){
  if(new URL(c.path,base).origin!==base.origin)throw new Error('Case path escapes authorized origin');
  for(const s of c.steps)if(['fill','press','select'].includes(s.action)&&s.value===undefined)throw new Error(`${s.action} requires value`);
  for(const a of c.assertions){if(a.kind!=='url'&&!a.selector)throw new Error('Assertion selector missing');if(['url','text','attribute'].includes(a.kind)&&a.value===undefined)throw new Error('Assertion value missing');if(a.kind==='attribute'&&!a.name)throw new Error('Attribute name missing');}
 }
 // New evidence directory only: stale artifacts must never masquerade as the current run.
 await fs.mkdir(path.dirname(path.resolve(out)),{recursive:true});await fs.mkdir(out);
 const report={version:1,tool:'browser-audit',revision:plan.revision,status:'unverified',cases:[],manualChecks:'not_run',limitations:['Declared interactions only; a no-op control is detected only when its expected effect is asserted.','Web scans do not establish native or complete WCAG conformance.','Navigation duration is a lab diagnostic, not Core Web Vitals.']};
 let browser;
 try{browser=await launch();report.browser=browser.version();}
 catch(error){report.reason=`Browser unavailable: ${error.message}`;for(const v of plan.viewports)for(const theme of plan.themes)for(const c of plan.cases)report.cases.push({id:`${c.id}-${v.name}-${theme}`,status:'not_run',state:c.state,reason:report.reason});await writeJSON(path.join(out,'report.json'),report);return report;}
 try{
  for(const viewport of plan.viewports)for(const theme of plan.themes)for(const c of plan.cases){
   const id=`${c.id}-${viewport.name}-${theme}`;
   if(c.skipReason){report.cases.push({id,state:c.state,status:'not_run',reason:c.skipReason});continue;}
   const context=await browser.newContext({viewport:{width:viewport.width,height:viewport.height},colorScheme:theme,reducedMotion:'reduce',locale:plan.locale??'en-US',timezoneId:plan.timezone??'UTC',serviceWorkers:'block'});
   const page=await context.newPage(),errors=[],caseFindings=[],expectedResponses=[];
   const expectedResponse=r=>{const u=new URL(r.url());return u.origin===base.origin&&(c.expectedResponses??[]).some(e=>e.path===u.pathname+u.search&&e.status===r.status());};
   let timer;
   await context.route('**/*',route=>{
    const url=new URL(route.request().url());
    if(['http:','https:'].includes(url.protocol)&&!origins.has(url.origin))return route.abort('blockedbyclient');
    return route.continue();
   });
   page.on('pageerror',e=>errors.push(e.message));
   page.on('response',r=>{if(r.status()>=400){if(expectedResponse(r))expectedResponses.push({url:r.url(),status:r.status()});else errors.push(`HTTP ${r.status()} ${r.url()}`);}});
   page.on('requestfailed',r=>errors.push(`Request failed ${r.url()}: ${r.failure()?.errorText}`));
   page.setDefaultTimeout(Math.min(2000,Math.max(100,Math.floor(plan.timeoutMs/4))));page.setDefaultNavigationTimeout(plan.timeoutMs);
   const result={id,state:c.state,viewport,theme,url:new URL(c.path,base).href,status:'pass',assertions:[],findings:caseFindings};
   try{
    await Promise.race([(async()=>{
     const start=performance.now();const response=await page.goto(result.url,{waitUntil:'load'});result.navigationMs=performance.now()-start;
     if(!response||(!response.ok()&&!expectedResponse(response)))throw new Error(`Navigation failed: ${response?.status()}`);
     if(c.ready)await page.locator(c.ready).waitFor({state:'visible'});
     await page.evaluate(()=>document.fonts.ready);
     for(const s of c.steps){const e=page.locator(s.selector);if(s.action==='click')await e.click();else if(s.action==='fill')await e.fill(s.value);else if(s.action==='press')await e.press(s.value);else if(s.action==='focus')await e.focus();else if(s.action==='check')await e.check();else await e.selectOption(s.value);}
     for(const [i,a] of c.assertions.entries()){
      try{await assertPage(page,a);result.assertions.push({index:i,status:'pass'});}
      catch(error){result.assertions.push({index:i,status:'fail',reason:error.message});caseFindings.push(finding(`${id}-assert-${i}`,a.selector??'page',result.url,error.message,'Declared interaction outcome was not observed.'));}
     }
     const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);
     if(overflow)caseFindings.push(finding(`${id}-overflow`,'page',result.url,`Page overflows ${viewport.width}px viewport`,'Content may require unintended horizontal scrolling.','BROWSER-REFLOW'));
     if(c.maxNavigationMs&&result.navigationMs>c.maxNavigationMs)caseFindings.push(finding(`${id}-performance`,'navigation',result.url,`${result.navigationMs}ms > ${c.maxNavigationMs}ms`,'Declared navigation budget exceeded in this lab run.','BROWSER-PERF'));
     if(plan.axe){const axe=await auditPage(page);result.accessibility={violations:axe.violations,incomplete:axe.incomplete,passes:axe.passes.map(p=>p.id)};
      for(const v of axe.violations)caseFindings.push(finding(`${id}-axe-${v.id}`,v.nodes.map(n=>n.target.join(' ')).join(', '),result.url,v.help,'Automated accessibility violation; confirm applicability and user impact.',`AXE-${v.id}`));
      if(axe.incomplete.length)result.status='needs_review';
     }else result.accessibility={status:'not_run'};
     await page.screenshot({path:path.join(out,`${id}.png`),fullPage:true,animations:'disabled'});result.screenshot=`${id}.png`;
    })(),new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error('Case deadline exceeded')),plan.timeoutMs);})]);
   }catch(error){result.status='fail';caseFindings.push(finding(`${id}-execution`,'page',result.url,error.message,'State could not be fully verified.','BROWSER-EXECUTION'));}
   finally{clearTimeout(timer);await context.close();}
   result.expectedResponses=expectedResponses;result.errors=[...errors];for(const [i,e] of errors.entries())caseFindings.push(finding(`${id}-runtime-${i}`,'page',result.url,e,'Runtime or resource failure during this case.','BROWSER-RUNTIME'));
   if(caseFindings.length)result.status='fail';report.cases.push(result);
  }
 }finally{await browser.close();}
 report.status=report.cases.some(c=>c.status==='fail')?'fail':report.cases.some(c=>['not_run','needs_review'].includes(c.status))?'unverified':'pass';
 await writeJSON(path.join(out,'report.json'),report);return report;
}
async function main(){const {args,values}=options(process.argv.slice(2),{positional:1,flags:['out']});if(!values.out)throw new Error('--out must name a new evidence directory');const r=await runPlan(await readJSON(args[0]),values.out);console.log(JSON.stringify({status:r.status,cases:r.cases.length,out:values.out},null,2));process.exitCode=r.status==='pass'?0:r.status==='fail'?1:3;}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href)main().catch(fail);
