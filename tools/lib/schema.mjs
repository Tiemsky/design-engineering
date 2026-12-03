import Ajv from 'ajv';
import {readJSON} from './core.mjs';
const ajv = new Ajv({allErrors:true, strict:true});
const validators = new Map();
export async function validate(name, data) {
  if (!validators.has(name)) validators.set(name, ajv.compile(await readJSON(new URL(`../../schemas/${name}.schema.json`, import.meta.url))));
  const check=validators.get(name);
  if (!check(data)) throw new Error(`${name}: ${ajv.errorsText(check.errors)}`);
  return data;
}
