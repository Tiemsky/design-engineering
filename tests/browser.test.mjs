import {test} from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs/promises';
import {once} from 'node:events';
import {spawn} from 'node:child_process';
import {chromium} from 'playwright';
import {auditURL} from '../tools/accessibility-audit/audit.mjs';

async function run(...args) {
  const child=spawn(process.execPath,args,{stdio:['ignore','pipe','pipe']});
  let stdout='',stderr='';
  child.stdout.on('data',c=>stdout+=c); child.stderr.on('data',c=>stderr+=c);
  const [code]=await once(child,'close'); return {code,stdout,stderr};
}
test('browser fixture, scanner evidence and visual regression pipeline', async () => {
  const good=await fs.readFile('tests/fixtures/accessible.html');
  const bad=await fs.readFile('tests/fixtures/inaccessible.html');
  const server=http.createServer((req,res)=>{
    if(!['/good','/bad'].includes(req.url)){res.writeHead(404).end();return;}
    res.setHeader('Content-Type','text/html');res.end(req.url==='/good'?good:bad);
  }).listen(0,'127.0.0.1');
  await once(server,'listening');
  const url=`http://127.0.0.1:${server.address().port}`;
  let browser;
  try {
    const goodReport=await auditURL(`${url}/good`,{out:'artifacts/tests/axe-good',revision:'toolkit-fixture',width:320});
    assert.equal(goodReport.violations.length,0);
    assert.equal(goodReport.manualChecks,'not_run');
    const badReport=await auditURL(`${url}/bad`,{out:'artifacts/tests/axe-bad'});
    assert.equal(badReport.status,'fail');
    assert.ok(badReport.violations.some(v=>v.id==='button-name'));
    assert.ok(badReport.violations.some(v=>v.id==='label'));
    await assert.rejects(auditURL(`${url}/missing`),/404/);
    browser=await chromium.launch();
    const page=await browser.newPage({viewport:{width:320,height:800}});
    await page.goto(`${url}/good`); await page.evaluate(()=>document.fonts.ready);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await page.keyboard.press('Tab'); assert.equal(await page.locator(':focus').getAttribute('id'),'reference');
    await page.keyboard.press('Tab'); assert.equal(await page.locator(':focus').textContent(),'Confirm review');
    await page.keyboard.press('Enter'); assert.equal(await page.locator('#result').textContent(),'Sample invoice reviewed.');
    await fs.mkdir('artifacts/tests/visual',{recursive:true});
    await page.screenshot({path:'artifacts/tests/visual/baseline.png',animations:'disabled'});
    await page.screenshot({path:'artifacts/tests/visual/same.png',animations:'disabled'});
    let r=await run('tools/visual-regression/compare.mjs','artifacts/tests/visual/baseline.png','artifacts/tests/visual/same.png','--out','artifacts/tests/visual/same-report');
    assert.equal(r.code,0,r.stderr+r.stdout);
    await page.locator('h1').evaluate(el=>el.style.color='#b91c1c');
    await page.screenshot({path:'artifacts/tests/visual/changed.png',animations:'disabled'});
    r=await run('tools/visual-regression/compare.mjs','artifacts/tests/visual/baseline.png','artifacts/tests/visual/changed.png','--out','artifacts/tests/visual/changed-report');
    assert.equal(r.code,1,r.stderr+r.stdout);
    r=await run('tools/accessibility-audit/audit.mjs',`${url}/bad`,'--out','artifacts/tests/axe-cli');
    assert.equal(r.code,1,r.stderr+r.stdout);
    r=await run('tools/accessibility-audit/audit.mjs',`${url}/missing`,'--out','artifacts/tests/axe-missing');
    assert.equal(r.code,2,r.stderr+r.stdout);
  } finally {
    if(browser) await browser.close();
    await new Promise(resolve=>server.close(resolve));
  }
});
