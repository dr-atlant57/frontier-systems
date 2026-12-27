// From repository root: node tests/rfs-26.cjs (Playwright + Chromium)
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
p.setDefaultTimeout(120000);
const errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.route('**/*',r=>{
 const u=new URL(r.request().url()),f=u.pathname.slice(1)+(u.pathname.endsWith('/')?'index.html':'');
 if(r.request().method()!=='GET'||u.host!=='test.local'||!files[f])return r.abort();
 return r.fulfill({body:files[f],contentType:(f.endsWith('.js')?'application/javascript':f.endsWith('.css')?'text/css':'text/html')+'; charset=utf-8'})
});
const go=async path=>{await p.goto('https://test.local'+path,{waitUntil:'domcontentloaded'});await p.waitForTimeout(30)};
files['contact/ru/index.html']=fs.readFileSync('contact/ru/index.html');
await p.setViewportSize({width:1366,height:900});
fs.mkdirSync('aris-mobile',{recursive:true});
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
await p.setViewportSize({width:390,height:844});
await p.emulateMedia({reducedMotion:'reduce'});
for(const l of 'ru en ar zh pt ja de fr es ko tr hi'.split(' ')){
await go('/project-lab/human-potential/'+(l==='en'?'':l+'/'));
const result=await p.evaluate(()=>{
 const sel=document.querySelectorAll('.fi-editor select'), counts=[];
 for(let i=0;i<10;i++){sel[0].value=String(i);sel[0].dispatchEvent(new Event('change'));counts.push(sel[1].length)}
 const rev=document.querySelector('#reflection>button'),b=document.querySelectorAll('#reflection div button');rev.click();
 return [counts.join(),document.querySelectorAll('.fruit').length,sel[2].length,sel[3].length,document.documentElement.scrollWidth<=innerWidth,b[5]===document.querySelector('#reflection div button'),document.querySelector('#tree').offsetHeight>0]
});
console.log(l,result.join(' '),errors.slice(0,1));assert.deepEqual(result,['8,9,9,11,8,8,9,9,7,8',86,7,5,true,true,true])
}
const rows=[],issues=[];let n=0;
for(const lang of 'ru en ar de pt ja zh es tr hi ko fr'.split(' ')){
 await go('/project-lab/?lang='+lang);
 const links=await p.locator('.rfs-shell>.rf-actions a').evaluateAll(els=>els.map(e=>e.pathname));
 if(new Set(links).size!==26||await p.locator('.rf-steps button').count()!==104)issues.push(lang);
 if(!await p.evaluate(()=>[...document.querySelectorAll('.rfs-shell')].every(s=>[...s.querySelectorAll('.rf-steps button')].every(b=>{b.click();return b.getAttribute('aria-label').endsWith(s.querySelector('.rf-caption').textContent)&&(s.querySelector('.rf-feature')?s.querySelector('.rf-art').getAnimations({subtree:true}).length===0:getComputedStyle(s.querySelector('path.lit')).animationName==='none')}))))issues.push(lang+' factors');
 for(const path of links){
 await go(path);
 if(lang==='ru'){
  const id=await p.locator('main').getAttribute('data-exemplar');
  await p.screenshot({path:'aris-mobile/'+id+'.jpg',quality:84,animations:'disabled'});
  await p.setViewportSize({width:1366,height:900});
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await p.setViewportSize({width:390,height:844});
 }
 const factor=p.locator('.rf-steps button').nth(1);
 await factor.press('Enter');
 assert.equal(await factor.getAttribute('aria-pressed'),'true');
 assert(await p.evaluate(()=>document.activeElement===document.querySelectorAll('.rf-steps button')[1]&&document.querySelector('.rf-art').getAnimations({subtree:true}).length===0));
 const ok=await p.evaluate(l=>{
 const all=s=>[...document.querySelectorAll(s)],one=s=>document.querySelector(s);
 const theme=one('#appearance'),old=document.body.classList.contains('light');
 const fit=()=>document.documentElement.scrollWidth<=innerWidth;
 const first=fit();theme.click();
 const second=fit()&&old!==document.body.classList.contains('light')&&theme.getAttribute('aria-pressed')===String(!old);
 const checks=[first,second,(!one('.rf-title>.rfs-flow')||one('.rf-art').getBoundingClientRect().top<one('.rfs-flow').getBoundingClientRect().top),all('.rf-jump a').every(a=>document.getElementById(a.hash.slice(1))),
 all('button').every(b=>(b.textContent.trim()||b.getAttribute('aria-label')||b.title)),!one('[data-bookmark=fiohpr]')||all('.fruit').length===86,all('.rf-index button').every((b,i)=>{b.click();return b.getAttribute('aria-pressed')==='true'&&one('.rf-caption').textContent===b.textContent.slice(4)}),document.documentElement.lang===l,new URL(one('[rel=canonical]').href).pathname===location.pathname,all('link[hreflang]').length===13,document.documentElement.scrollWidth<=innerWidth,all('.rfs-flow li').length===3,all('.rf-index button').length===4,all('.rf-jump a').length===4,all('.buy').length>0&&all('.buy').every(a=>new URL(a.href).searchParams.get('product').includes(one('h1').textContent)),!document.body.innerText.includes('undefined')];
 if(one('[data-bookmark=fiohpr]')){
 const buttons=all('#reflection div button');
 const last=buttons.at(-1).textContent;one('#reflection>button').click();
 checks.push(buttons.length===6&&one('#reflection div button').textContent===last);
}
 return checks.indexOf(false)
 },lang);rows.push([lang,path,ok]);if(ok!==-1)issues.push([path,ok]);n++
 }
 fs.writeFileSync('final312.json',JSON.stringify({rows,errors,issues}));console.log(lang,n,issues.length)
}
console.log('result',n,issues.slice(0,8),errors.slice(0,4));if(n!==312||issues.length||errors.length)throw Error('check');



}finally{await browser.close()}
})()
