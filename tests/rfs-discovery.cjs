// From repository root: node tests/rfs-discovery.cjs (Playwright + Chromium)
const fs=require('node:fs'),assert=require('node:assert/strict');
const files={'fiohpr.js':fs.readFileSync('fiohpr.js')};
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
const p=await browser.newPage({viewport:{width:360,height:800}});
p.setDefaultTimeout(8000);
const errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.route('**/*',r=>{
 const u=new URL(r.request().url()),f=u.pathname.slice(1)+(u.pathname.endsWith('/')?'index.html':'');
 if(r.request().method()!=='GET'||u.host!=='test.local'||!files[f])return r.abort();
 return r.fulfill({body:files[f],contentType:(f.endsWith('.js')?'application/javascript':f.endsWith('.css')?'text/css':'text/html')+'; charset=utf-8'})
});
const go=async path=>{await p.goto('https://test.local'+path);await p.waitForTimeout(5)};
await p.emulateMedia({reducedMotion:'reduce'});
const issues=[];let n=0;
for(const lang of 'ru en ar de pt ja zh es tr hi ko fr'.split(' ')){
 await go('/project-lab/?lang='+lang);
 const links=await p.locator('.rfs-shell>.rf-actions a').evaluateAll(els=>els.map(e=>e.pathname));
 if(new Set(links).size!==26||await p.locator('.rf-steps button').count()!==104)issues.push(lang);
 if(!await p.evaluate(()=>[...document.querySelectorAll('.rfs-shell')].every(s=>[...s.querySelectorAll('.rf-steps button')].every(b=>{b.click();return b.getAttribute('aria-label').endsWith(s.querySelector('.rf-caption').textContent)&&(s.querySelector('.rf-feature')?s.querySelector('.rf-art').getAnimations({subtree:true}).length===0:getComputedStyle(s.querySelector('path.lit')).animationName==='none')}))))issues.push(lang+' factors');
 for(const path of links){
 await go(path);
 const ok=await p.evaluate(l=>{
 const all=s=>[...document.querySelectorAll(s)],one=s=>document.querySelector(s);
 const checks=[!one('[data-bookmark=fiohpr]')||all('.fruit').length===86,all('.rf-index button').every((b,i)=>{b.click();return b.getAttribute('aria-pressed')==='true'&&one('.rf-caption').textContent===b.textContent.slice(4)}),document.documentElement.lang===l,new URL(one('[rel=canonical]').href).pathname===location.pathname,all('link[hreflang]').length===13,document.documentElement.scrollWidth<=innerWidth,all('.rfs-flow li').length===3,all('.rf-index button').length===4,all('.rf-jump a').length===4,all('.buy').every(a=>new URL(a.href).searchParams.get('product').includes(one('h1').textContent)),!document.body.innerText.includes('undefined')];
 return checks.indexOf(false)
 },lang);if(ok!==-1)issues.push([path,ok]);n++
 }
 console.log(lang,n,issues.length)
}
console.log('result',n,issues.slice(0,8),errors.slice(0,4));if(n!==312||issues.length||errors.length)throw Error('check');
}finally{await browser.close()}
})()