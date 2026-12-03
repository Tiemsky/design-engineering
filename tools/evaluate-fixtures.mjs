#!/usr/bin/env node
import {inspectCSS} from './source-audit/audit.mjs';
import {readJSON,writeJSON,fail} from './lib/core.mjs';
try{
 const cases=await readJSON(new URL('../tests/evaluations/source-cases.json',import.meta.url));
 const config={tokenFiles:[],allowedColors:['transparent','currentColor'],fontFamilies:['Inter, sans-serif'],fontSizes:['1rem'],spacing:['0','8px','16px'],enforce:false};
 const counts={truePositive:0,trueNegative:0,falsePositive:0,falseNegative:0};
 const results=cases.map(c=>{const findings=inspectCSS(c.css,`${c.id}.css`,config);const predictedSignal=findings.length>0;
 counts[c.expectedSignal?(predictedSignal?'truePositive':'falseNegative'):(predictedSignal?'falsePositive':'trueNegative')]++;
 return {id:c.id,expectedSignal:c.expectedSignal,predictedSignal,rules:findings.map(f=>f.rule)};});
 const rerun=cases.map(c=>inspectCSS(c.css,`${c.id}.css`,config).map(f=>f.rule));
 const reproducible=JSON.stringify(rerun)===JSON.stringify(results.map(r=>r.rules));
 const report={scope:'Deterministic configured-style signal fixture corpus; not design quality or AI authorship detection',cases:cases.length,counts,falsePositiveRate:counts.falsePositive/(counts.falsePositive+counts.trueNegative),falseNegativeRate:counts.falseNegative/(counts.falseNegative+counts.truePositive),reproducible,results};
 await writeJSON('artifacts/evaluations/source-signals.json',report);console.log(JSON.stringify(report,null,2));process.exitCode=counts.falsePositive||counts.falseNegative||!reproducible?1:0;
}catch(error){fail(error);}
