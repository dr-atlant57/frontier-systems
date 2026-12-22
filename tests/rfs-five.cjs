// From repository root: node tests/rfs-five.cjs (Playwright + Chromium)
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
const p=await browser.newPage({hasTouch:true,viewport:{width:1366,height:900}});
p.setDefaultTimeout(45000);
const errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.route('**/*',r=>{
 const u=new URL(r.request().url()),f=u.pathname.slice(1)+(u.pathname.endsWith('/')?'index.html':'');
 if(r.request().method()!=='GET'||u.host!=='test.local'||!files[f])return r.abort();
 return r.fulfill({body:files[f],contentType:(f.endsWith('.js')?'application/javascript':f.endsWith('.css')?'text/css':'text/html')+'; charset=utf-8'})
});
const go=async path=>{await p.goto('https://test.local'+path,{waitUntil:'domcontentloaded'});await p.waitForTimeout(30)};
files['contact/ru/index.html']=fs.readFileSync('contact/ru/index.html');
const focusPath='/project-lab/human-potential/ru/';
await go(focusPath);
const fruit=p.locator('.fruit');assert.equal(await fruit.count(),86);
assert.equal(await p.locator('.fi-row').count(),19);
const roles=p.locator('.fi-editor select');
const counts=[];
for(let g=0;g<10;g++){await roles.nth(0).selectOption(String(g));counts.push(await roles.nth(1).locator('option').count())}
assert.deepEqual(counts,[8,9,9,11,8,8,9,9,7,8]);
await fruit.nth(30).tap({timeout:30000});
await roles.nth(3).selectOption('3');await p.locator('.fi-editor form input').fill('Программист');await p.locator('.fi-editor form button').click();assert.equal(await roles.nth(1).locator('option:checked').textContent(),'Программист');
await fruit.nth(30).click();assert.equal(await roles.nth(3).inputValue(),'3');
for(const input of await p.locator('#control input').all()){await input.focus();await p.keyboard.press("Home")}
assert.match(await p.locator('#control [aria-live]').innerText(),/Веер/);
await p.locator('main [data-bookmark]').first().click();
await p.reload();assert.equal(await p.locator('main [data-bookmark]').first().getAttribute('aria-pressed'),'true');
await p.locator('main .buy').first().click();assert.match(await p.locator('#rfsTask').inputValue(),/Обсудить создание института/);
console.log('controls, roles, save, contact OK');
await go('/project-lab/business-builder/');
await p.evaluate(()=>document.querySelectorAll('.rf-pair input').forEach((b,i)=>{b.value=[100,4,120,3][i];b.dispatchEvent(new Event('input',{bubbles:true}))}));
assert.deepEqual(await p.locator('.rf-pair output').evaluateAll(xs=>xs.map(x=>x.innerText.split(' · ').pop())),['25','40']);
console.log('A/B OK');
await p.emulateMedia({reducedMotion:'reduce'});
const issues=[];let n=0;
for(const lang of 'ru en ar de pt ja zh es tr hi ko fr'.split(' ')){
 await go('/project-lab/?lang='+lang);
 const links=await p.locator('.rfs-shell>.rf-actions a').evaluateAll(els=>els.map(e=>e.pathname));
 if(new Set(links).size!==26||await p.locator('.rf-steps button').count()!==104)issues.push(lang);
 if(!await p.evaluate(()=>[...document.querySelectorAll('.rfs-shell')].every(s=>[...s.querySelectorAll('.rf-steps button')].every(b=>{b.click();return b.getAttribute('aria-label').endsWith(s.querySelector('.rf-caption').textContent)&&(s.querySelector('.rf-feature')?s.querySelector('.rf-art').getAnimations({subtree:true}).length===0:getComputedStyle(s.querySelector('path.lit')).animationName==='none')}))))issues.push(lang+' factors');
 for(const path of links.filter(p=>/human-potential|water-utility|superagent|business-builder|soma-paradiso/.test(p))){
 await go(path);
 const ok=await p.evaluate(l=>{
 const all=s=>[...document.querySelectorAll(s)],one=s=>document.querySelector(s);
 const checks=[!one('[data-bookmark=fiohpr]')||all('.fruit').length===86,all('.rf-index button').every((b,i)=>{b.click();return b.getAttribute('aria-pressed')==='true'&&one('.rf-caption').textContent===b.textContent.slice(4)}),document.documentElement.lang===l,new URL(one('[rel=canonical]').href).pathname===location.pathname,all('link[hreflang]').length===13,document.documentElement.scrollWidth<=innerWidth,all('.rfs-flow li').length===3,all('.rf-index button').length===4,all('.rf-jump a').length===4,all('.buy').every(a=>new URL(a.href).searchParams.get('product').includes(one('h1').textContent)),!document.body.innerText.includes('undefined')];
 return checks.indexOf(false)
 },lang);if(ok!==-1)issues.push([path,ok]);n++
 }
 console.log(lang,n,issues.length)
}
console.log('result',n,issues.slice(0,8),errors.slice(0,4));if(n!==60||issues.length||errors.length)throw Error('check');

}finally{await browser.close()}
})()
