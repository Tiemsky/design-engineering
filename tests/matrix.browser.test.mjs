import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import {once} from 'node:events';
import {runPlan} from '../tools/browser-audit/run.mjs';
const viewports=[{name:'mobile',width:390,height:844},{name:'tablet',width:768,height:1024},{name:'desktop',width:1440,height:900}];
const template={version:1,authorized:true,baseURL:'http://127.0.0.1',revision:'fixture-v2',viewports,themes:['light'],timeoutMs:10000,axe:true,cases:[]};
test('browser state matrix and negative interaction controls',async()=>{
 const good=await fs.readFile('tests/fixtures/designs/professional.html'),bad=await fs.readFile('tests/fixtures/designs/generic-poor.html');
 const server=http.createServer((req,res)=>{res.setHeader('Content-Type','text/html');res.end(req.url.startsWith('/bad')?bad:good);}).listen(0,'127.0.0.1');await once(server,'listening');
 const baseURL=`http://127.0.0.1:${server.address().port}`;
 const root=`artifacts/matrix-${Date.now()}`;
 try{
  const states=['default','loading','empty','error','success','permission','disabled','focus','selected'];
  const messages={loading:'Loading invoices',empty:'No invoices yet',error:'Invoices could not load',success:'Sample invoice reviewed',permission:'cannot mark reviews',disabled:'Review is unavailable'};
  const cases=states.map(state=>({id:state,state,path:`/?state=${state}`,steps:state==='focus'?[{action:'focus',selector:'#confirm'}]:[],assertions:[{kind:'visible',selector:'h1'},...(messages[state]?[{kind:'text',selector:'#feedback',value:messages[state]}]:[]),...(state==='focus'?[{kind:'focused',selector:'#confirm'}]:[]),...(['permission','disabled','loading'].includes(state)?[{kind:'disabled',selector:'#confirm'}]:[]),...(state==='selected'?[{kind:'attribute',selector:'#filter',name:'aria-pressed',value:'true'}]:[])]}));
  cases.push({id:'review',state:'success',path:'/',steps:[{action:'click',selector:'#confirm'}],assertions:[{kind:'text',selector:'#feedback',value:'Sample invoice reviewed.'}]});
  const goodReport=await runPlan({...template,baseURL,cases},`${root}/good`);
  assert.equal(goodReport.status,'unverified');
  assert.ok(goodReport.cases.every(c=>c.findings.length===0));
  assert.ok(goodReport.cases.every(c=>c.accessibility.incomplete.every(r=>r.id==='color-contrast')));
  assert.equal(goodReport.cases.length,30);assert.ok(goodReport.cases.every(c=>c.screenshot));
  const dark=await runPlan({...template,baseURL,themes:['dark'],cases:[cases[0]]},`${root}/dark`);assert.equal(dark.status,'unverified');assert.ok(dark.cases.every(c=>c.findings.length===0));
  const badReport=await runPlan({...template,baseURL,timeoutMs:1800,cases:[{id:'broken',state:'success',path:'/bad',steps:[{action:'click',selector:'#confirm'}],assertions:[{kind:'text',selector:'#feedback',value:'Payment completed'}]}]},`${root}/bad`);
  assert.equal(badReport.status,'fail');assert.ok(badReport.cases.every(c=>c.findings.length));
  const badStatic=await runPlan({...template,baseURL,cases:[{id:'bad-layout',state:'default',path:'/bad',steps:[],assertions:[{kind:'visible',selector:'h1'}]}]},`${root}/bad-layout`);
  assert.ok(badStatic.cases[0].findings.some(f=>f.rule==='BROWSER-REFLOW'));
  assert.ok(badStatic.cases[0].findings.some(f=>f.rule==='AXE-button-name'));
  await fs.mkdir('artifacts',{recursive:true});await fs.writeFile('artifacts/latest-matrix.json',JSON.stringify({root,good:goodReport.status,bad:badReport.status,dark:dark.status,cases:goodReport.cases.length+dark.cases.length+badReport.cases.length+badStatic.cases.length},null,2));
 }finally{await new Promise(resolve=>server.close(resolve));}
});
test('unavailable browser reports unverified and never approval',async()=>{
 const out=`artifacts/no-browser-${Date.now()}`;
 const r=await runPlan({...template,cases:[{id:'home',path:'/',state:'default',steps:[],assertions:[{kind:'visible',selector:'main'}]}]},out,{launch:async()=>{throw new Error('fixture missing browser');}});
 assert.equal(r.status,'unverified');assert.ok(r.cases.every(c=>c.status==='not_run'));
 await assert.rejects(runPlan({...template,cases:[]},out),/browser-plan/);
});
test('declared error response permits tested recovery but does not hide unexpected errors',async()=>{
 const html='<!doctype html><html lang="en"><head><title>Permission fixture</title></head><body><main><h1>Access denied</h1><p id="message">Request access from the owner.</p></main></body></html>';
 const server=http.createServer((req,res)=>{res.writeHead(403,{'Content-Type':'text/html'});res.end(html);}).listen(0,'127.0.0.1');await once(server,'listening');
 try{
  const baseURL=`http://127.0.0.1:${server.address().port}`;
  const c={id:'permission',state:'permission',path:'/',steps:[],assertions:[{kind:'text',selector:'#message',value:'Request access'}],expectedResponses:[{path:'/',status:403}]};
  const plan={...template,baseURL,axe:false,viewports:[viewports[0]],cases:[c]};
  const allowed=await runPlan(plan,`artifacts/expected-response-${Date.now()}`);assert.equal(allowed.status,'pass');assert.equal(allowed.cases[0].expectedResponses.length,1);
  const unexpected=await runPlan({...plan,cases:[{...c,expectedResponses:[{path:'/other',status:403}]}]},`artifacts/unexpected-response-${Date.now()}`);assert.equal(unexpected.status,'fail');
 }finally{await new Promise(resolve=>server.close(resolve));}
});
