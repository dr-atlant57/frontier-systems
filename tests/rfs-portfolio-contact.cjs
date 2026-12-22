// From repository root: node tests/rfs-discovery.cjs (Playwright + Chromium)
const fs=require('node:fs'),assert=require('node:assert/strict');
const files={};
for(const file of ['index.html','rfs-catalog.js','rfs-assets.js','rfs-assets.css','frontier-runtime.js','project-lab/index.html','water-utility/index.html','contact/index.html','rfs-inquiry.js'])files[file]=fs.readFileSync(file);
const exhibits=JSON.parse(fs.readFileSync('scripts/rfs-exhibits.json','utf8')).exhibits;
for(const base of ['water-utility/passport/','project-lab/twinmind-ai-company/','project-lab/business-builder/',...Object.values(exhibits).map(v=>v.url.slice(1))]){
 for(const lang of ['','ru/','fr/','de/','es/','pt/','ar/','zh/','ko/','tr/','ja/','hi/']){
 const f=base+lang+'index.html';files[f]=fs.readFileSync(f)
 }}
const {chromium}=require('playwright');
(async()=>{
const browser=await chromium.launch();
try{
const p=await browser.newPage({hasTouch:true,viewport:{width:360,height:800}});
p.setDefaultTimeout(8000);
const errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.route('**/*',r=>{
 const u=new URL(r.request().url()),f=u.pathname.slice(1)+(u.pathname.endsWith('/')?'index.html':'');
 if(r.request().method()!=='GET'||u.host!=='test.local'||!files[f])return r.abort();
 return r.fulfill({body:files[f],contentType:(f.endsWith('.js')?'application/javascript':f.endsWith('.css')?'text/css':'text/html')+'; charset=utf-8'})
});
const go=async path=>{await p.goto('https://test.local'+path);await p.waitForTimeout(5)};
await go('/project-lab/?lang=en');
const paths=await p.locator('.rfs-shell>.rf-actions a').evaluateAll(els=>els.map(a=>a.pathname));
await p.locator('#asset-decision .rf-steps button').nth(2).tap();
await p.evaluate(()=>document.querySelectorAll('.rfs-shell [data-bookmark]').forEach(b=>b.click()));
await p.reload();await go('/project-lab/?lang=ru#collection');
console.log('saved',await p.locator('.rfs-shell:visible').count());
await p.locator('[data-compare]').focus();await p.keyboard.press('Enter');console.log('compare',await p.locator('details[open]').count());
await p.locator('[data-bookmark=decision]').focus();await p.keyboard.press('Space');console.log('remaining',await p.locator('.rfs-shell:visible').count());
let passed=0;
for(const path of paths){
const href=files[path.slice(1)+'index.html'].toString().match(/class="buy" href="([^"]+)"/)[1];
await go(href);
if(await p.locator('#rfsTask').inputValue()===new URL(href,'https://test.local').searchParams.get('product'))passed++;
}
assert.equal(passed,26);assert.deepEqual(errors,[]);console.log('contact',passed,errors)
}finally{await browser.close()}
})()