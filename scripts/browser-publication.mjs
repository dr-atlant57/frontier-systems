// Browser smoke test of the release candidate, served locally. No real inquiries.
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
  if(language)await page.waitForFunction(l=>document.documentElement.lang===l,language,{timeout:10000});
  const metrics=await page.evaluate(()=>({lang:document.documentElement.lang,dir:document.documentElement.dir,width:document.documentElement.clientWidth,scroll:Math.max(document.documentElement.scrollWidth,document.body.scrollWidth)}));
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
    current=routes[0];
    await verify(page,current,l);
   }catch(e){failures.push({device:size.name,path:current,issue:e.message});}
  }
  for(const path of ["/","/solutions/","/project-lab/","/cases/","/albert-stoll/","/contact/"]){
   current=path;
   try{
    await verify(page,path);
    if(path==="/contact/"){
     assert(await page.locator("#rfsContactForm").count()===1,"Contact form missing");
     assert(await page.locator("#rfsSend").count()===1,"Contact submit control missing");
     // Do not fill or submit the form, send email, or open WhatsApp.
    }
   }catch(e){failures.push({device:size.name,path,issue:e.message});}
  }
  await context.close();
 }
}finally{await browser.close();}
console.log(JSON.stringify({visits,devices:sizes.map(x=>x.name),languages,failures,observations},null,2));
if(failures.length)process.exitCode=1;
