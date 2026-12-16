import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises';
await mkdir('www',{recursive:true});
await copyFile('../index.html','www/bundled.html');
await copyFile('../manifest.webmanifest','www/manifest.webmanifest');
await writeFile('www/index.html', `<!doctype html><html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><title>Hours Tracker</title></head><body style="background:#101116;color:white;font:16px system-ui;padding:24px">Hours Tracker — uruchamianie…<script>
(async function(){
 const key='ht_mobile_cached_html_v1';
 const valid=s=>typeof s==='string'&&s.length<2000000&&s.includes('<title>Hours Tracker</title>')&&s.includes('ht_entries')&&s.trim().endsWith('</html>');
 const clean=s=>s.replace(/if\\('serviceWorker' in navigator && location.protocol.startsWith\\('http'\\)\\)navigator.serviceWorker.register\\('.\\/sw.js'\\).catch\\(\\(\\)=>\\{\\}\\);/g,'');
 let bundled=await fetch('./bundled.html').then(r=>r.text());
 let cached=null;try{cached=localStorage.getItem(key)}catch{}
 let html=valid(cached)?cached:bundled;
 try{
  const c=new AbortController();const timer=setTimeout(()=>c.abort(),2500);
  try{
   const r=await fetch('https://bartoszkukulski1-lgtm.github.io/Hours/index.html',{cache:'no-store',signal:c.signal,credentials:'omit'});
   if(r.ok){const next=await r.text();if(valid(next)){html=next;try{localStorage.setItem(key,next)}catch{}}}
  }finally{clearTimeout(timer)}
 }catch{}
 document.open();document.write(clean(html));document.close();
})().catch(()=>{document.body.textContent='Nie udało się uruchomić aplikacji. Zamknij ją i spróbuj ponownie.'});
<\/script></body></html>`);
