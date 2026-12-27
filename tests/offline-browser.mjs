import {createRequire} from 'node:module';import assert from 'node:assert/strict';import {fileURLToPath,pathToFileURL} from 'node:url';import {readFile} from 'node:fs/promises';
const require=createRequire(import.meta.url);let chromium;try{({chromium}=require('playwright'))}catch{({chromium}=require(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES+'/playwright'))}
const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE,args:['--no-sandbox','--disable-dev-shm-usage']}:{} )});
const secret='a private offline passphrase 982';
async function create(p){await p.getByLabel('Passphrase',{exact:true}).fill(secret);await p.getByLabel('Confirm passphrase',{exact:true}).fill(secret);await p.getByRole('button',{name:'Create encrypted vault'}).click();await p.getByRole('button',{name:'Add record'}).waitFor()}
async function unlock(p){await p.getByLabel('Passphrase',{exact:true}).fill(secret);await p.getByRole('button',{name:'Unlock vault'}).click();await p.getByRole('button',{name:'Add record'}).waitFor()}
async function add(p,title){await p.getByRole('button',{name:'Add record'}).click();await p.locator('dialog [name=title]').fill(title);await p.getByRole('button',{name:'Save record'}).click();await p.getByRole('heading',{name:title,exact:true}).waitFor()}
try{
 const c=await browser.newContext({acceptDownloads:true});const p=await c.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto('http://localhost:8765/?app=verdant');await p.getByText('Offline ready',{exact:true}).waitFor();await p.evaluate(()=>navigator.serviceWorker.ready);await create(p);await add(p,'online-created');
 await c.setOffline(true);await p.reload();await unlock(p);await p.getByRole('heading',{name:'online-created',exact:true}).waitFor();await add(p,'offline-created');
 const download=p.waitForEvent('download');await p.getByRole('button',{name:'Export backup'}).click();const backup=await download;const raw=await readFile(await backup.path(),'utf8');assert.ok(!raw.includes('offline-created'));
 await p.goto('http://localhost:8765/?app=stock');await create(p);await add(p,'offline-stock');
 await p.goto('http://localhost:8765/security.html');await p.getByRole('heading',{name:'Online and offline use'}).waitFor();
 await p.goto('http://localhost:8765/?app=verdant');await unlock(p);await p.getByRole('heading',{name:'offline-created',exact:true}).waitFor();
 const freshPage=await c.newPage();await freshPage.goto('http://localhost:8765/?app=verdant');await unlock(freshPage);await freshPage.getByRole('heading',{name:'offline-created',exact:true}).waitFor();await freshPage.close();
 await c.setOffline(false);await p.reload();await unlock(p);await p.getByRole('heading',{name:'offline-created',exact:true}).waitFor();
 // Plaintext must never be in the installed static cache.
 const cacheInfo=await p.evaluate(async()=>{const names=await caches.keys();let text='';let urls=[];for(const name of names){const cache=await caches.open(name);for(const req of await cache.keys()){urls.push(req.url);text+=await (await cache.match(req)).text()}}return {names,urls,text}});
 assert.equal(cacheInfo.names.filter(n=>n.startsWith('connexus-shell-')).length,1);assert.ok(!cacheInfo.text.includes('offline-created'));assert.equal(cacheInfo.urls.length,7);
 // Corrupt one cached resource: worker must reject it, not execute it or fetch arbitrary fallback code.
 await p.evaluate(async()=>{const name=(await caches.keys()).find(n=>n.startsWith('connexus-shell-'));await (await caches.open(name)).put(new URL('style.css',location.href),new Response('body{display:none}'))});
 await p.goto('http://localhost:8765/style.css');assert.ok((await p.textContent('body')).includes('integrity check failed'));
 assert.equal(errors.length,0,errors.join('\n'));console.log('PASS offline reload/new tab, online return, cross-app use, encrypted export, asset-only cache and tamper rejection');
 const portable=pathToFileURL(fileURLToPath(new URL('../portable/Connexus-Offline.html',import.meta.url))).href;
 const pc=await browser.newContext({acceptDownloads:true,offline:true});const pp=await pc.newPage();let external=0;const pe=[];pp.on('request',r=>{if(/^https?:/.test(r.url()))external++});pp.on('pageerror',e=>pe.push(e.message));
 await pp.goto(portable);assert.equal(await pp.locator('.card').count(),12);await pp.getByRole('link').filter({has:pp.getByRole('heading',{name:'Verdant',exact:true})}).click();await create(pp);await add(pp,'portable-record');await pp.reload();await unlock(pp);await pp.getByRole('heading',{name:'portable-record',exact:true}).waitFor();
 await pp.getByRole('button',{name:'Security & backup guide'}).click();await pp.getByRole('heading',{name:'Online and offline use'}).waitFor();await pp.getByRole('button',{name:'Close',exact:true}).click();
 await pp.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,value:true});document.dispatchEvent(new Event('visibilitychange'))});await pp.getByRole('button',{name:'Unlock vault'}).waitFor();assert.equal(await pp.locator('.record').count(),0);
 assert.equal(external,0);assert.equal(pe.length,0,pe.join('\n'));console.log('PASS portable file offline create/reload/unlock, bundled guide, immediate hidden lock, zero HTTP requests');
}finally{await browser.close()}
