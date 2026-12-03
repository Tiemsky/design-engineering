#!/usr/bin/env node
import {auditTokens,readJSON,options,fail} from './lib/core.mjs';
try{
 const {args,values}=options(process.argv.slice(2),{positional:1,flags:['format']});
 const doc=await readJSON(args[0]);auditTokens(doc);const themes={};
 for(const [theme,overrides] of Object.entries(doc.themes??{default:{}})){
  const resolved={};function resolve(name){if(Object.hasOwn(resolved,name))return resolved[name];const v=Object.hasOwn(overrides,name)?overrides[name]:doc.tokens[name].value;const m=typeof v==='string'&&v.match(/^\{([^{}]+)\}$/);return resolved[name]=m?resolve(m[1]):v;}
  for(const name of Object.keys(doc.tokens))resolve(name);themes[theme]=resolved;
 }
 if(values.format==='json')console.log(JSON.stringify({version:1,themes},null,2));
 else if(values.format==='css'){
  const lines=[];const names=new Set();for(const name of Object.keys(doc.tokens)){const css=name.replaceAll('.','-');if(names.has(css))throw new Error(`CSS token name collision: ${css}`);names.add(css);}
  for(const [theme,tokens] of Object.entries(themes)){
   if(!/^[a-zA-Z0-9_-]+$/.test(theme))throw new Error('Unsafe CSS theme identifier');
   lines.push(`${theme==='light'||theme==='default'?':root':`[data-theme="${theme}"]`} {`);
   for(const [key,value] of Object.entries(tokens)){
    if(/[;{}\n\r<>]/.test(String(value)))throw new Error(`Unsafe CSS token value: ${key}`);
    lines.push(`  --${key.replaceAll('.','-')}: ${value};`);
   }lines.push('}');
  }
  console.log(lines.join('\n'));
 }else throw new Error('--format must be css or json');
}catch(error){fail(error);}
