import { mkdir, copyFile, readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
const require = createRequire(import.meta.url);
execFileSync('npm',['install','--no-save','--package-lock=false','javascript-obfuscator@4.1.1'],{stdio:'inherit'});
const obfuscator = require('javascript-obfuscator');
const html = await readFile('../index.html','utf8');
let count=0;
const output=html.replace(/<script>([\s\S]*?)<\/script>/g,(_,source)=>{
  count++;
  const result=obfuscator.obfuscate(source,{compact:true,target:'browser-no-eval',identifierNamesGenerator:'hexadecimal',renameGlobals:false,renameProperties:false,stringArray:true,stringArrayEncoding:['base64'],stringArrayThreshold:0.65,controlFlowFlattening:false,deadCodeInjection:false,selfDefending:false,debugProtection:false,sourceMap:false});
  const code=result.getObfuscatedCode().replace(/<\/script/gi,'<\\/script');
  new Function(code);
  return '<script>'+code+'</script>';
});
if(!count)throw new Error('No application script found');
await mkdir('www',{recursive:true});
await writeFile('www/index.html',output);
await copyFile('../manifest.webmanifest','www/manifest.webmanifest');
