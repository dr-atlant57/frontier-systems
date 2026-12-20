// RFS public form intake: write-only, project publishable key, exact browser origin, private database RPC.
const ORIGINS = new Set(["https://rootfrontier.systems"]);
const LANGS = new Set("en ru ar zh ja ko de fr es pt tr hi".split(" "));
const CONSENT = "rfs-intake-2026-12-21-v1";
const MAX_BYTES = 32768;
function reply(origin: string, status: number, body: unknown) {
  return new Response(status===204?null:JSON.stringify(body), {status,headers:{
    "Content-Type":"application/json","Cache-Control":"no-store","Vary":"Origin",
    ...(ORIGINS.has(origin)?{"Access-Control-Allow-Origin":origin,"Access-Control-Allow-Methods":"POST, OPTIONS",
      "Access-Control-Allow-Headers":"content-type, apikey","Access-Control-Max-Age":"600"}:{})
  }});
}
function validContact(v:string, allowMessenger:boolean) {
  if(/^[^\s@<>]+@[^\s@<>.]+(?:\.[^\s@<>.]+)+$/u.test(v)) return true;
  if(/^\+?[\d\s().-]+$/.test(v)){const d=v.replace(/\D/g,"");return d.length>=7&&d.length<=15&&new Set(d).size>1;}
  return allowMessenger&&(/^@[A-Za-z0-9_][A-Za-z0-9_.-]{2,63}$/.test(v)||/^(?:telegram|signal|wechat|whatsapp|skype|line|viber)\s*:\s*@?[A-Za-z0-9_+.()-][A-Za-z0-9_+.() -]{2,79}$/i.test(v));
}
async function readLimited(req:Request){
  if(Number(req.headers.get("content-length")||0)>MAX_BYTES) throw Error("size");
  const reader=req.body?.getReader();if(!reader)throw Error("body");
  const decoder=new TextDecoder("utf-8",{fatal:true});let size=0;let text="";
  try{
    while(true){const chunk=await reader.read();if(chunk.done)break;size+=chunk.value.byteLength;
      if(size>MAX_BYTES){await reader.cancel();throw Error("size");}text+=decoder.decode(chunk.value,{stream:true});}
    text+=decoder.decode();return JSON.parse(text);
  }finally{reader.releaseLock();}
}
function publishableKeys():string[]{
  try{return Object.values(JSON.parse(Deno.env.get("SUPABASE_PUBLISHABLE_KEYS")||"{}")).filter((v):v is string=>typeof v==="string"&&v.startsWith("sb_publishable_"));}catch{return [];}
}
Deno.serve(async(req:Request)=>{
  const origin=req.headers.get("origin")||"";
  if(!ORIGINS.has(origin))return reply(origin,403,{code:"origin"});
  if(req.method==="OPTIONS")return reply(origin,204,null);
  if(req.method!=="POST")return reply(origin,405,{code:"method"});
  // The publishable client key is intentionally public, not a secret or identity proof.
  const key=req.headers.get("apikey")||"";
  if(!key||!publishableKeys().includes(key))return reply(origin,401,{code:"client_key"});
  if(!req.headers.get("content-type")?.toLowerCase().startsWith("application/json"))return reply(origin,415,{code:"content_type"});
  let data:any;try{data=await readLimited(req);}catch{return reply(origin,400,{code:"body"});}
  if(!data||typeof data!=="object"||Array.isArray(data))return reply(origin,400,{code:"body"});
  if(data.consent_version!==CONSENT||data.registry_consent!==true||data.hp!==""||typeof data.request_id!=="string"||
     !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(data.request_id))return reply(origin,400,{code:"validation"});
  const take=(k:string,max:number,required=false)=>{
    const v=data[k]??"";if(typeof v!=="string"||v.length>max||/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/u.test(v))throw Error(k);
    const t=v.trim();if(required&&!t)throw Error(k);return t;
  };
  let payload:Record<string,string>;
  try{
    const page=new URL(take("source_page",220,true));
    const path=page.pathname.match(/^\/(contact|enterprise-ai|ideas)(?:\/(?:en|ru|ar|zh|ja|ko|de|fr|es|pt|tr|hi))?(?:\/(?:index\.html)?)?$/);
    if(page.origin!==origin||page.search||page.hash||page.username||page.password||!path)throw Error("source");
    const lang=take("language",15,true).toLowerCase().split("-")[0];if(!LANGS.has(lang))throw Error("lang");
    const contact=take("reply_contact",160,true);if(!validContact(contact,path[1]==="ideas"))throw Error("reply");
    payload={source_section:path[1],source_page:page.origin+page.pathname,language:lang,person:take("person",120,true),
      reply_contact:contact,company:take("company",160),message:take(path[1]==="enterprise-ai"?"problem":"message",10000,true),consent_version:CONSENT};
    for(const k of ["product","inquiry_origin","need","field","requested_result","package"]){const v=take(k,350);if(v)payload[k]=v;}
  }catch{return reply(origin,400,{code:"validation"});}
  const url=Deno.env.get("SUPABASE_URL");
  let secret="";try{secret=JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS")||"{}").default||"";}catch{}
  const legacy=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")||"";
  const dbKey=secret||legacy;
  if(!url||!dbKey)return reply(origin,503,{code:"unavailable"});
  try{
    const db=await fetch(url+"/rest/v1/rpc/rfs_register_inquiry",{method:"POST",headers:{"Content-Type":"application/json","apikey":dbKey,...(!secret?{"Authorization":"Bearer "+dbKey}:{})},body:JSON.stringify({p_id:data.request_id,p_payload:payload}),signal:AbortSignal.timeout(12000)});
    if(!db.ok)return reply(origin,503,{code:"unavailable"});
    const state=await db.json();
    if(state==="registered")return reply(origin,200,{registered:true,request_id:data.request_id});
    if(state==="conflict")return reply(origin,409,{code:"conflict"});
    if(state==="rate_limited")return reply(origin,429,{code:"rate_limited"});
    if(state==="invalid")return reply(origin,400,{code:"validation"});
    return reply(origin,503,{code:"unavailable"});
  }catch{return reply(origin,503,{code:"unavailable"});}
});
