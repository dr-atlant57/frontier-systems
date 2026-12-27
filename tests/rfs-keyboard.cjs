// From repository root: node tests/rfs-keyboard.cjs (Playwright + Chromium)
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
const p=await browser.newPage({hasTouch:true,viewport:{width:390,height:844}});
p.setDefaultTimeout(120000);
const errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.route('**/*',r=>{
 const u=new URL(r.request().url()),f=u.pathname.slice(1)+(u.pathname.endsWith('/')?'index.html':'');
 if(r.request().method()!=='GET'||u.host!=='test.local'||!files[f])return r.abort();
 return r.fulfill({body:files[f],contentType:(f.endsWith('.js')?'application/javascript':f.endsWith('.css')?'text/css':'text/html')+'; charset=utf-8'})
});
const go=async path=>{await p.goto('https://test.local'+path,{waitUntil:'domcontentloaded'});await p.waitForTimeout(30)};
files['contact/ru/index.html']=fs.readFileSync('contact/ru/index.html');
await p.emulateMedia({reducedMotion:'reduce'});
const rows=[],issues=[];let n=0;
for(const lang of 'zh es tr hi ko fr ar de pt ja ru en'.split(' ')){
 await go('/project-lab/?lang='+lang);
 const links=await p.locator('.rfs-shell>.rf-actions a').evaluateAll(els=>els.filter(a=>['asset-fiohpr','asset-cide','asset-archi','asset-duplication'].includes(a.closest('.rfs-shell').id)).map(a=>a.pathname));
 assert.equal(links.length,4);
 for(const path of links){
 await go(path);
 if(path.includes("human-potential")){
  const selected=p.locator('#tree .fruit[tabindex="0"]');
  await selected.press('End'); await selected.press('Enter');
  assert(await p.evaluate(()=>document.activeElement===document.querySelectorAll('.fi-editor select')[1]));
  await p.locator('#control input').first().press('Home');
  await p.locator('#practice summary').first().press('Enter');
  assert(await p.evaluate(l=>document.querySelector('.fi').lang===l&&document.querySelector('.fi').dir===(l==='ar'?'rtl':'ltr')&&document.querySelectorAll('.fi-row').length===19&&document.querySelectorAll('#practice details').length===13&&document.querySelectorAll('#join details').length===7&&document.querySelector('#practice details').open&&Array.from(document.querySelectorAll('#join a')).every(a=>new URL(a.href).searchParams.get('product')?.includes(a.innerText)),lang));
 }else{
  const ex=p.locator('.rf-exercise'),out=ex.locator('output');
  const before=await out.textContent();
  const controls=await ex.locator('button,input').all();
  for(const input of controls.reverse()){
   await input.press(await input.getAttribute('type')==='range'?'End':'Space');
   assert.notEqual(before,await out.textContent())
  }
  if(path.includes('duplication')){await controls[0].press('Space');assert.match(await out.textContent(),/1 \/ 2/)}
  if(path.includes('cide')){for(let k=0;k<3;k++)await controls[0].press('Space');assert.equal(before,await out.textContent())}
 }
 const ok=await p.evaluate(l=>{
 const all=s=>[...document.querySelectorAll(s)],one=s=>document.querySelector(s);
 const checks=[!one('[data-bookmark=fiohpr]')||all('.fruit').length===86,all('.rf-index button').every((b,i)=>{b.click();return b.getAttribute('aria-pressed')==='true'&&one('.rf-caption').textContent===b.textContent.slice(4)}),document.documentElement.lang===l,new URL(one('[rel=canonical]').href).pathname===location.pathname,all('link[hreflang]').length===13,document.documentElement.scrollWidth<=innerWidth,all('.rfs-flow li').length===3,all('.rf-index button').length===4,all('.rf-jump a').length===4,all('.buy').length>0&&all('.buy').every(a=>new URL(a.href).searchParams.get('product').includes(one('h1').textContent)),!document.body.innerText.includes('undefined')];
 if(one('[data-bookmark=fiohpr]')){
 const buttons=all('#reflection div button');
 const last=buttons.at(-1).textContent;one('#reflection>button').click();
 checks.push(buttons.length===6&&one('#reflection div button').textContent===last);
}
 return checks.indexOf(false)
 },lang);rows.push([lang,path,ok]);if(ok!==-1)issues.push([path,ok]);n++
 }
 fs.writeFileSync('checked48.json',JSON.stringify({rows,errors,issues}));console.log(lang,n,issues.length)
}
console.log('result',n,issues.slice(0,8),errors.slice(0,4));if(n!==48||issues.length||errors.length)throw Error('check');



const logs=[];
for(let l of 'ru ar fr de es pt ja zh hi tr ko en'.split(' ')){
 let suffix=l==='en'?'':l+'/';files['contact/'+suffix+'index.html']=fs.readFileSync('contact/'+suffix+'index.html');
 await go('/project-lab/human-potential/'+suffix);
 const link=p.locator('main .buy').first(),target=new URL(await link.evaluate(a=>a.href));
 const product=target.searchParams.get('product');
 await link.press("Enter");await p.waitForURL(target.href);
 const result=[l,target.pathname,await p.locator('#rfsTask').inputValue()===product,await p.locator('#rfsReply').count()===1,await p.evaluate(()=>document.documentElement.lang)];
 logs.push(result);console.log(result);fs.writeFileSync('aris-contact.json',JSON.stringify({logs,errors}));
}
assert.equal(logs.length,12);assert(logs.every(([l,path,same,reply,actual])=>same&&reply&&l===actual));assert.deepEqual(errors,[]);
}finally{await browser.close()}
})()
