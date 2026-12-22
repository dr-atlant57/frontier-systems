// From repository root: node tests/rfs-pilots.cjs (Playwright + Chromium)
const fs=require('node:fs'),assert=require('node:assert/strict');
const files={};
for(const file of ['index.html','rfs-catalog.js','rfs-assets.js','rfs-assets.css','frontier-runtime.js','project-lab/index.html','water-utility/index.html','contact/index.html','rfs-inquiry.js'])files[file]=fs.readFileSync(file);
for(const base of ['water-utility/passport','project-lab/twinmind-ai-company','project-lab/business-builder']){
 for(const lang of ['','ru/','fr/','de/','es/','pt/','ar/','zh/','ko/','tr/','ja/','hi/']){
 const f=base+'/'+lang+'index.html';files[f]=fs.readFileSync(f)
 }}
const {chromium}=require('playwright');
(async()=>{
const browser=await chromium.launch();
try{
const p=await browser.newPage({viewport:{width:360,height:800}});
p.setDefaultTimeout(8000);
const errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.route('**/*',r=>{
 const u=new URL(r.request().url()),f=u.pathname.slice(1)+(u.pathname.endsWith('/')?'index.html':'');
 if(r.request().method()!=='GET'||u.host!=='test.local'||!files[f])return r.abort();
 return r.fulfill({body:files[f],contentType:(f.endsWith('.js')?'application/javascript':f.endsWith('.css')?'text/css':'text/html')+'; charset=utf-8'})
});
const go=async path=>{await p.goto('https://test.local'+path);await p.waitForTimeout(80)};
await p.emulateMedia({reducedMotion:'reduce'});const issues=[];let n=0;
for(const lang of 'en ru zh ar ja ko pt hi es tr fr de'.split(' ')){
await go('/project-lab/?lang='+lang);
if(await p.locator('html').getAttribute('lang')!==lang||await p.locator('.rfs-shell').count()!==26)issues.push(lang);
const links=await p.locator('.rfs-shell>.rf-actions a').evaluateAll(els=>els.map(e=>e.pathname));
const states=await p.evaluate(()=>[...document.querySelectorAll('.rfs-shell')].every(s=>{
 const clicks=[...s.querySelectorAll('.rf-steps button')];
 return clicks.length===4&&clicks.every((b,i)=>{b.click();return s.querySelector('.rf-caption').textContent===s.querySelectorAll('li')[i].textContent&&getComputedStyle(s.querySelector('path.lit')).animationName==='none'})
}));if(!states)issues.push(lang+' map');
if(links.length!==3)issues.push([lang,links]);
for(const path of links){
 await go(path);
 let ok=await p.evaluate(l=>document.documentElement.lang===l&&new URL(document.querySelector('[rel=canonical]').href).pathname===location.pathname&&document.querySelectorAll('link[hreflang]').length===13&&document.documentElement.scrollWidth<=innerWidth&&document.querySelector('a[aria-current]').lang===l,lang);
 const passed=await p.evaluate(()=>{
 const [a,b]=document.querySelectorAll('.rf-model input');
 a.value=12;b.value=3;b.dispatchEvent(new Event('input',{bubbles:true}));
 const id=document.querySelector('[data-bookmark]').dataset.bookmark;
 return [document.querySelector('output').textContent,new Intl.NumberFormat(document.documentElement.lang).format(({business:4,water:36,twinmind:.6})[id]),document.querySelectorAll('.rf-jump a').length]
});if(!passed[0].endsWith(passed[1])||passed[2]!==4)issues.push([path,passed]);
if(!ok)issues.push(path);n++
}}
assert.equal(n,36);assert.deepEqual(issues,[]);console.log(n,issues,errors);
assert.deepEqual(errors,[])
}finally{await browser.close()}
})()