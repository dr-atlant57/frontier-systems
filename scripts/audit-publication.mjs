// Read-only publication inventory and regression gate. Node 22; no dependencies.
import {readFileSync,readdirSync,existsSync} from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {Script} from "node:vm";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const host="https://rootfrontier.systems";
const langs="en ru ar zh ja ko de fr es pt tr hi".split(" ");
const files=[];
function walk(dir){for(const e of readdirSync(dir,{withFileTypes:true})){if(e.name.startsWith(".")||e.name==="node_modules")continue;const f=path.join(dir,e.name);if(e.isDirectory())walk(f);else if(e.isFile())files.push(path.relative(root,f).split(path.sep).join("/"));}}
walk(root);
const html=files.filter(p=>p.endsWith(".html"));
const errors=[],warnings=[];
const read=p=>readFileSync(path.join(root,p),"utf8");
const attrs=t=>Object.fromEntries([...t.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map(m=>[m[1].toLowerCase(),m[2]??m[3]]));
const decode=s=>s.replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">");
const norm=u=>{try{const v=new URL(u,host);if(v.origin!==host)return null;let p=decodeURIComponent(v.pathname).replace(/^\//,"");return !p||p.endsWith("/")?p+"index.html":p}catch{return null}};
const xml=read("sitemap.xml");
const urls=[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>decode(m[1].trim()));
const sitemap=new Set(urls);const listed=new Set();
if(sitemap.size!==urls.length)errors.push("Duplicate sitemap URLs");
for(const u of sitemap){const p=norm(u);if(!p||!files.includes(p))errors.push("Unresolved sitemap URL: "+u);else listed.add(p);}
const metadata=new Map();const titleMap=new Map();
for(const p of html){
 const s=read(p);const head=s.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1]??"";
 const tags=[...head.matchAll(/<(?:link|meta)\b[^>]*>/gi)].map(m=>attrs(m[0]));
 const canon=tags.filter(t=>t.rel==="canonical").map(t=>decode(t.href??""));
 const alternate=tags.filter(t=>t.rel==="alternate"&&t.hreflang).map(t=>[t.hreflang,decode(t.href??"")]);
 const title=decode(head.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim()??"");
 const description=decode(tags.find(t=>t.name==="description")?.content??"");
 const robots=tags.find(t=>t.name==="robots")?.content??"";
 metadata.set(p,{canon,alternate,title,description,robots});
 if(listed.has(p)){
  const rawDescriptions=[...head.matchAll(/<meta\s+name\s*=\s*["']description["']/gi)].length;
  const rawOgDescriptions=[...head.matchAll(/<meta\s+property\s*=\s*["']og:description["']/gi)].length;
  if(rawDescriptions>1||rawOgDescriptions>1)errors.push("Duplicated or nested description markup: "+p);
  if(description.includes("<meta")||description.includes("<link"))errors.push("Malformed description content: "+p);
  if(!title)errors.push("Missing title: "+p);else{const key=title.toLowerCase().replace(/\s+/g," ");titleMap.set(key,[...(titleMap.get(key)??[]),p]);}
  if(!description)warnings.push("Missing description: "+p);
  if(title.length>60)warnings.push("Long title ("+title.length+"): "+p);
  // Length is an editorial heuristic, not a ranking or indexing requirement.
  // CJK copy conveys comparable information in fewer characters. Review semantics, not artificial padding.
  const lang=(s.match(/<html\b[^>]*\blang=["']([^"']+)/i)?.[1]??"en").split("-")[0].toLowerCase();
  const minDescription={zh:25,ja:35,ko:40}[lang]??70;
  if(description&&(description.length<minDescription||description.length>160))warnings.push("Description length ("+description.length+", "+lang+"): "+p);
  if(canon.length!==1||norm(canon[0])!==p)warnings.push("Review canonical: "+p);
  if(/\bnoindex\b/i.test(robots))errors.push("Noindex URL listed in sitemap: "+p);
 }
 const body=s.replace(/<!--[\s\S]*?-->|<script\b[^>]*>[\s\S]*?<\/script>|<style\b[^>]*>[\s\S]*?<\/style>/gi,"");
 let level=0;
 for(const h of body.matchAll(/<h([1-6])\b/gi)){let n=Number(h[1]);if(level&&n>level+1)warnings.push("Heading skip H"+level+" to H"+n+": "+p);level=n;}
}
for(const [title,pages] of titleMap)if(pages.length>1)warnings.push("Duplicate title: "+title+" | "+pages.join(", "));
const gateway="problems/index.html";
const topics=html.filter(p=>/^problems\/en\/[^/]+\/index\.html$/.test(p)).map(p=>p.split("/")[2]);
if(topics.length!==20)errors.push("Expected 20 Atlas dossiers; found "+topics.length);
function checkAtlas(p,expected){const m=metadata.get(p);if(!m){errors.push("Missing Atlas page "+p);return;}
 if(!listed.has(p))errors.push("Atlas absent from sitemap: "+p);
 if(m.canon.length!==1||m.canon[0]!==host+expected)errors.push("Atlas canonical mismatch: "+p);
 if(!m.title||!m.description)errors.push("Atlas metadata missing: "+p);
 const map=new Map(m.alternate);
 if(map.size!==m.alternate.length)errors.push("Duplicate hreflang: "+p);
 for(const [l,u] of map){if(!norm(u)||!metadata.has(norm(u)))errors.push("Hreflang missing target "+l+": "+p);}
 const slug=p===gateway?"":p.split("/").length===4?p.split("/")[2]+"/":"";
 for(const l of langs){const u=host+"/problems/"+l+"/"+slug;if(map.get(l)!==u)errors.push("Missing or incorrect hreflang "+l+": "+p);}
 const def=host+"/problems/"+(slug?"en/"+slug:"");if(map.get("x-default")!==def)errors.push("Incorrect x-default: "+p);
}
checkAtlas(gateway,"/problems/");
for(const l of langs){checkAtlas("problems/"+l+"/index.html","/problems/"+l+"/");for(const slug of topics)checkAtlas("problems/"+l+"/"+slug+"/index.html","/problems/"+l+"/"+slug+"/");}
if(metadata.get(gateway)?.title===metadata.get("problems/en/index.html")?.title)errors.push("Duplicate Atlas gateway/index title");
for(const p of files.filter(p=>p.endsWith(".js"))){try{new Script(read(p),{filename:p})}catch(e){warnings.push("JS parse review: "+p+": "+e.message)}}
const unlisted=html.filter(p=>!listed.has(p));
console.log(JSON.stringify({html:html.length,sitemapUrls:urls.length,atlasLanguages:langs.length,atlasDossiers:topics.length,unlistedHtml:unlisted,errors,warnings},null,2));
if(errors.length)process.exitCode=1;
