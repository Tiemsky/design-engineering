#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import postcss from 'postcss';
import valueParser from 'postcss-value-parser';
import colorNames from 'color-name';
import {readJSON, options, fail} from '../lib/core.mjs';
import {validate} from '../lib/schema.mjs';
const ignored=new Set(['node_modules','vendor','.git','.next','.nuxt','dist','build','artifacts']);
export function inspectCSS(css,file,config,offset=0){
 const root=postcss.parse(css,{from:file,map:false}),findings=[];
 const tokens=config.tokenFiles.includes(file);
 root.walkDecls(d=>{
  const prop=d.prop.toLowerCase(),v=d.value.trim();
  const line=(d.source?.start.line??1)+offset;
  const location=`${file}:${line}`;
  const push=(rule,impact,remediation)=>findings.push({id:`${rule}:${file}:${line}:${d.source?.start.column??1}`,rule,component:d.parent.selector??d.parent.name??'style declaration',location,evidence:[`${prop}: ${v}`],impact,remediation,confidence:'high',severity:config.enforce?'minor':'observation',classification:config.enforce?'defect':'heuristic'});
  if(tokens)return;
  const colorProperty=/color|background|border|shadow|outline|fill|stroke|^--/.test(prop);
  if(colorProperty){
   let literal=false;
   valueParser(v).walk(n=>{
    if(n.type==='function'){
     if(['url','var','env'].includes(n.value.toLowerCase()))return false;
     if(['rgb','rgba','hsl','hsla','hwb','lab','lch','oklab','oklch','color'].includes(n.value.toLowerCase())){literal=true;return false;}
    }
    if(n.type==='word'&&(/^#[0-9a-f]{3,8}$/i.test(n.value)||Object.hasOwn(colorNames,n.value.toLowerCase()))&&!config.allowedColors.map(x=>x.toLowerCase()).includes(n.value.toLowerCase()))literal=true;
   });
   if(literal&&!config.allowedColors.includes(v))push('SRC-COLOR','Literal color bypasses the configured token source; contextual review required.','Map to an existing semantic token or document an approved literal.');
  }
  if(prop==='font-family'&&!config.fontFamilies.includes(v)&&!/^var\(/.test(v))push('SRC-TYPE-FAMILY','Family is outside the configured project families.','Use the product typography contract or record a supported exception.');
  if(prop==='font-size'&&!config.fontSizes.includes(v)&&!/^var\(/.test(v))push('SRC-TYPE-SIZE','Size is outside the configured project scale.','Check semantic type role and use its existing token.');
  if(/^(margin|padding)(-|$)|^(row-gap|column-gap|gap)$/.test(prop)){
   let drift=false,dynamic=false;
   valueParser(v).walk(n=>{if(n.type==='function'){dynamic=true;return false;}if(n.type==='word'&&!config.spacing.includes(n.value))drift=true;});
   if(drift&&!dynamic)push('SRC-SPACE','Spacing differs from the configured scale.','Reuse a spacing token or document a content-driven exception.');
  }
 });return findings;
}
export async function auditSource(rootPath,config){
 await validate('source-config',config);
 const root=await fs.realpath(rootPath),files=[],unverified=[],findings=[];
 async function visit(rel){
  const full=path.resolve(root,rel);if(!full.startsWith(root+path.sep)&&full!==root)throw new Error('Include path escapes source root');
  const parts=path.relative(root,full).split(path.sep).filter(Boolean);
  let ancestor=root;
  for(const part of parts.slice(0,-1)){ancestor=path.join(ancestor,part);if((await fs.lstat(ancestor)).isSymbolicLink())throw new Error('Symlink ancestor not allowed');}
  const stat=await fs.lstat(full);
  if(stat.isSymbolicLink()){unverified.push({file:rel,reason:'Symlink not followed'});return;}
  if(stat.isDirectory()){for(const e of (await fs.readdir(full)).sort())if(!ignored.has(e))await visit(path.join(rel,e));return;}
  if(stat.isFile())files.push(full);
 }
 for(const include of config.include)await visit(include);
 const scanned=[];
 for(const file of [...new Set(files)].sort()){
  const rel=path.relative(root,file).split(path.sep).join('/');
  if(!/\.(css|vue|html|php|scss|sass|less|jsx|tsx|js|ts)$/.test(file))continue;
  if(/\.(scss|sass|less|jsx|tsx|js|ts)$/.test(file)){unverified.push({file:rel,reason:'Preprocessor or runtime styles require compiled CSS/browser inspection'});continue;}
  const content=await fs.readFile(file,'utf8');
  try{
   if(file.endsWith('.css'))findings.push(...inspectCSS(content,rel,config));
   else{
    // Only literal style blocks: dynamic attributes, scripts and template expressions are not executed.
    let count=0;
    for(const match of content.matchAll(/<style\b([^>]*)>([\s\S]*?)<\/style\s*>/gi)){
     if(/lang\s*=\s*["'](?:scss|sass|less)/i.test(match[1])||/{{|<\?|@php/.test(match[2])){unverified.push({file:rel,reason:'Dynamic/preprocessor style block'});continue;}
     const start=match.index+match[0].indexOf('>')+1;
     findings.push(...inspectCSS(match[2],rel,config,content.slice(0,start).split('\n').length-1));count++;
    }
    unverified.push({file:rel,reason:`Only ${count} literal style blocks parsed; inline/class/runtime styles not covered`});
   }
   scanned.push(rel);
  }catch(error){unverified.push({file:rel,reason:`Parse error: ${error.reason??error.message}`});}
 }
 return {version:1,tool:'source-audit',status:config.enforce&&findings.length?'fail':unverified.length||!scanned.length?'needs_review':'pass',scanned,unverified,findings,limitations:['No aesthetic verdict: gradients, bento, radii and fonts are not inherently defects.','Dynamic styles, utility classes, CSS-in-JS and preprocessors need compiled/rendered validation.','Presence of source checks does not establish rendered correctness.']};
}
async function main(){const {args,values}=options(process.argv.slice(2),{positional:1,flags:['config']});if(!values.config)throw new Error('--config is required');const r=await auditSource(args[0],await readJSON(values.config));console.log(JSON.stringify(r,null,2));process.exitCode=r.status==='fail'?1:r.status==='needs_review'?3:0;}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href)main().catch(fail);
