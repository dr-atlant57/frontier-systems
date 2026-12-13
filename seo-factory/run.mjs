import {readFile,mkdir,writeFile,access} from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {build} from "./build.mjs";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
// Legacy generator emits only EN/RU and replaces the sitemap. Never run it
// against the expanded multilingual publication tree.
const exists=async p=>{try{await access(path.join(root,p));return true}catch(e){if(e.code==="ENOENT")return false;throw e}};
for(const lang of ["ar","zh","ja","ko","de","fr","es","pt","tr","hi"]){
  if(await exists("problems/"+lang+"/index.html"))throw new Error("Legacy EN/RU generator blocked: multilingual Atlas exists. Preserve all localized routes and the current sitemap.");
}
const data=JSON.parse(await readFile(path.join(root,"seo-factory/seed.json"),"utf8"));
const output=build(data);
for(const [name,content] of Object.entries(output)){
  const target=path.join(root,name);
  await mkdir(path.dirname(target),{recursive:true});
  await writeFile(target,content,"utf8");
}
console.log("Generated",Object.keys(output).length,"files for",data.issues.length,"issues");

// Update the Audit whitelist with the same editorial seed to avoid stale links.
await import("./sync-audit-map.mjs");
