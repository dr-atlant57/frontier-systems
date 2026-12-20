// Browser regression test of the release candidate, served locally. Synthetic, intercepted inquiries only.
import { chromium } from "playwright";
const base="http://127.0.0.1:8765";
const languages="en ru ar zh ja ko de fr es pt tr hi".split(" ");
const sizes=[{name:"desktop",width:1440,height:900},{name:"mobile",width:390,height:844}];
const browser=await chromium.launch({headless:true});
const failures=[],observations=[];
let visits=0;
const assert=(ok,message)=>{if(!ok)throw new Error(message);};
async function verify(page,path,language){
  const response=await page.goto(base+path,{waitUntil:"domcontentloaded",timeout:30000});
  assert(response?.ok(),"HTTP "+response?.status()+" "+path);
  await page.locator("h1").first().waitFor({state:"visible",timeout:10000});
  if(language)await page.waitForFunction(l=>document.documentElement.lang.toLowerCase().split('-')[0]===l,language,{timeout:10000});
  const metrics=await page.evaluate(()=>{const width=document.documentElement.clientWidth;return {lang:document.documentElement.lang,dir:document.documentElement.dir,width,scroll:Math.max(document.documentElement.scrollWidth,document.body.scrollWidth),offenders:[...document.querySelectorAll("body *")].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&(r.right>width+8||r.left< -8)}).slice(0,8).map(e=>({tag:e.tagName,id:e.id,cls:String(e.className).slice(0,80),width:Math.round(e.getBoundingClientRect().width)}))}});
  visits++;
  if(metrics.scroll>metrics.width+8)observations.push({path,issue:"horizontal overflow",...metrics});
  return metrics;
}
try{
 for(const size of sizes){
  const context=await browser.newContext({viewport:{width:size.width,height:size.height},locale:"en-US",isMobile:size.name==="mobile",hasTouch:size.name==="mobile",serviceWorkers:"block"});
  await context.route("**/*",route=>route.request().url().startsWith(base+"/")?route.continue():route.abort());
  const page=await context.newPage();
  let current="";
  page.on("pageerror",e=>failures.push({device:size.name,path:current,issue:"uncaught browser exception",detail:e.message}));
  page.on("response",response=>{if(response.url().startsWith(base+"/")&&response.status()>=400&&!response.url().endsWith("/favicon.ico"))failures.push({device:size.name,path:current,issue:"local HTTP "+response.status(),detail:response.url()});});
  for(const l of languages){
   current="/problems/?lang="+l;
   try{
    const metrics=await verify(page,current,l);
    if(l==="ar")assert(metrics.dir==="rtl","Arabic gateway is not RTL");
    assert(await page.locator("#atlasGuideHeading").isVisible(),"Guide heading not visible");
    assert((await page.locator("#atlasGuideText").textContent()??"").trim().length>20,"Guide text missing");
    const link=page.locator('a[href="/problems/'+l+'/"]').first();
    assert(await link.isVisible(),"Language link missing");
    await Promise.all([page.waitForURL(base+"/problems/"+l+"/"),link.click()]);
    current="/problems/"+l+"/";
    await verify(page,current,l);
    const dossier=page.locator('main a[href^="/problems/'+l+'/"]').filter({hasText:/./});
    const routes=await dossier.evaluateAll(els=>els.map(a=>a.getAttribute("href")).filter(h=>h&&/^\/problems\/[^/]+\/[^/]+\/$/.test(h)));
    assert(routes.length>=20,"Fewer than 20 linked dossiers: "+routes.length);
    for(const route of (size.name==="desktop"?[...new Set(routes)]:routes.slice(0,1))){current=route;await verify(page,current,l);}
   }catch(e){failures.push({device:size.name,path:current,issue:e.message});}
  }
  for(const l of languages){
   current="/project-lab/?lang="+l;
   try{
    const m=await verify(page,current,l);
    assert(m.scroll<=m.width+8,"Store overflow: "+m.scroll+" > "+m.width+" "+JSON.stringify(m.offenders));
    assert(await page.locator('[data-store-lang="'+l+'"] .rfs-store').isVisible(),"Localized catalog missing");
    const root=page.locator('[data-store-lang="'+l+'"] .rfs-store');
    assert(await root.locator(".rfs-good").count()===26,"Expected 26 products");
    const search=root.locator(".rfs-search");
    await search.fill("RFS-QA-NO-MATCH-837241");
    assert(await root.locator(".rfs-good:visible").count()===0,"Search did not filter");
    await search.fill("");
    assert(await root.locator(".rfs-good:visible").count()===26,"Search reset lost products");
    await root.locator('[data-vector="0"]').click();
    const filtered=await root.locator(".rfs-good:visible").count();
    assert(filtered>0&&filtered<26,"Sector filter did not narrow products");
    await root.locator('[data-vector="all"]').click();
    const first=root.locator(".rfs-good").first();
    await first.locator("summary").click();
    await first.locator("[data-select]").click();
    assert(await first.locator("[data-select]").getAttribute("aria-pressed")==="true","Product selection failed");
    const inquiry=root.locator(".rfs-selection-link");
    assert(await inquiry.isVisible(),"Inquiry link did not appear");
    assert((await inquiry.getAttribute("href")).startsWith("https://wa.me/996998066098?text="),"Wrong inquiry route");
    await first.locator("[data-select]").click();
    assert(!(await inquiry.isVisible()),"Product deselection failed");
    const atlas=page.locator("#rfsStoreAtlas");
    assert(await atlas.getAttribute("href")==="/problems/"+l+"/","Wrong Atlas language route");
   }catch(e){failures.push({device:size.name,path:current,issue:e.message});}
  }
  for(const path of ["/","/solutions/","/cases/","/albert-stoll/","/contact/"]){
   current=path;
   try{
    await verify(page,path);
    if(path==="/contact/"){
     assert(await page.locator("#rfsContactForm").count()===1,"Contact form missing");
     assert(await page.locator("#rfsSend").count()===1,"Contact submit control missing");
     // Synthetic, intercept-only submission. All external networking remains blocked.
     const requests=[];
     let accept=true;
     const endpoint="https://formsubmit.co/ajax/rootfrontier.office@gmail.com";
     const cors={"access-control-allow-origin":"*","access-control-allow-methods":"POST, OPTIONS","access-control-allow-headers":"content-type, accept"};
     await page.route(endpoint,async route=>{
      if(route.request().method()==="OPTIONS"){await route.fulfill({status:204,headers:cors});return;}
      requests.push(route.request().postDataJSON());
      await route.fulfill({status:accept?200:503,headers:cors,contentType:"application/json",body:JSON.stringify({success:accept})});
     });
     await page.locator("#rfsPerson").fill("RFS QA Synthetic");
     await page.locator("#rfsReply").fill("invalid");
     await page.locator("#rfsTask").fill("Synthetic QA test. Never deliver.");
     await page.locator("#rfsConsent").check();
     await page.locator("#rfsSend").click();
     assert(await page.locator("#rfsReply").evaluate(e=>!e.validity.valid),"Invalid reply contact accepted");
     assert(requests.length===0,"Invalid data reached transport");
     await page.locator("#rfsReply").fill("qa@example.invalid");
     await page.locator("#rfsSend").click();
     await page.waitForFunction(()=>document.getElementById("rfsStatus").textContent.includes("Ref:"));
     assert(requests.length===1&&requests[0].reply_contact==="qa@example.invalid"&&requests[0].request_id,"Mock payload incorrect");
     const accepted=await page.locator("#rfsStatus").textContent();
     assert(accepted===await page.evaluate(id=>RFSInquiry.message(document.documentElement.lang,"accepted",id),requests[0].request_id),"Wrong accepted status");
     await page.locator("#rfsSend").click();
     await page.waitForFunction(a=>document.getElementById("rfsStatus").textContent!==a,accepted);
     assert(requests.length===1,"Duplicate request reached transport");
     assert(await page.locator("#rfsStatus").textContent()===await page.evaluate(id=>RFSInquiry.message(document.documentElement.lang,"duplicate",id),requests[0].request_id),"Wrong duplicate status");
     accept=false;
     await page.locator("#rfsTask").fill("Synthetic QA test. Mock failure.");
     await page.locator("#rfsSend").click();
     await page.waitForFunction(id=>{const s=document.getElementById("rfsStatus").textContent;return s.includes("Ref:")&&!s.includes(id)},requests[0].request_id);
     assert(requests.length===2,"Failure path not exercised");
     assert(await page.locator("#rfsStatus").textContent()===await page.evaluate(id=>RFSInquiry.message(document.documentElement.lang,"uncertain",id),requests[1].request_id),"Wrong uncertain status");
     assert(await page.locator("#rfsTask").inputValue()==="Synthetic QA test. Mock failure.","Form lost draft after failure");
     await page.unroute(endpoint);
    }
   }catch(e){failures.push({device:size.name,path,issue:e.message});}
  }
  await context.close();
 }
}finally{await browser.close();}
console.log(JSON.stringify({visits,devices:sizes.map(x=>x.name),languages,failures,observations},null,2));
if(failures.length)process.exitCode=1;
