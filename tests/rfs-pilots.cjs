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
await go('/project-lab/?lang=en');
console.log('cards',await p.locator('.rfs-shell').count(),errors);
for(const id of ['water','business','twinmind'])await p.locator('[data-bookmark='+id+']').click();
await p.reload();await go('/project-lab/?lang=ru#collection');
assert.equal(await p.locator('.rfs-shell:visible').count(),3);console.log('saved',await p.locator('.rfs-shell:visible').count(),await p.locator('[data-collection]').innerText());
await p.waitForTimeout(900);await p.locator('[data-compare]').evaluate(b=>b.scrollIntoView({block:'center'}));await p.locator('[data-compare]').click();
assert.equal(await p.locator('details[open]').count(),3);console.log('compare',await p.locator('details[open]').count());
await p.locator('[data-bookmark=business]').click();
assert.equal(await p.locator('.rfs-shell:visible').count(),2);console.log('after removal',await p.locator('.rfs-shell:visible').count());
let total=0,overflow=[];
for(const f of Object.keys(files).filter(x=>x.includes('passport/')||x.match(/^project-lab\/.+\//))){
 await go('/'+f.slice(0,-10));
 if(await p.locator('h1').count()!==1)throw Error(f);
 if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth))overflow.push(f);
 total++;
}
assert.equal(total,36);assert.deepEqual(overflow,[]);console.log('pages',total,'overflow',overflow);
await go('/project-lab/twinmind-ai-company/');
await p.locator('#appearance').click();console.log('theme',await p.locator('body').getAttribute('class'));await p.locator('.buy').first().click();
assert.match(await p.locator('#rfsTask').inputValue(),/TWINMIND AI COMPANY.*Discuss acquisition/);console.log('inquiry',await p.locator('#rfsTask').inputValue());
await go('/');console.log('home',await p.locator('#rf-home-saved').count(),await p.locator('#rf-home-saved').isVisible());
await go('/water-utility/');console.log('water',await p.locator('#water-pass').count(),errors.slice(0,8))
assert.deepEqual(errors,[])
}finally{await browser.close()}
})()