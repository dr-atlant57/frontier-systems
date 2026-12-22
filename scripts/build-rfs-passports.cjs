// Run from repository root after editing catalog or rfs-assets.js.
const fs=require('node:fs');
const catalog=JSON.parse(fs.readFileSync('rfs-catalog.js','utf8').split('const catalog=')[1].split(';\nconst messages')[0]);
const source=fs.readFileSync('rfs-assets.js','utf8');
const labels=JSON.parse(source.split('const labels=')[1].split(', pilots=')[0]);
const pilots=JSON.parse(source.split(', pilots=')[1].split(', ids=')[0]);
const build=(catalog,labels,pilots)=>{
 const detail={"ru":["Активы сети → журнал работ → приоритет ремонта → сценарий затрат. В отличие от задачи гидравлического моделирования OpenFlows, здесь проверяется связь технического решения с бюджетом и памятью службы. Предмет обсуждения — описание архитектуры и согласованный набор моделей. Доступ к демонстратору не означает передачу кода. Для оценки сравните одинаковые периоды и сопоставимые участки, исключив аварии, которые невозможно было предотвратить.","Рабочий случай → решение эксперта → проверка → повторное применение. Copilot Studio поддерживает создание агентов. Предлагается отдельно проверить, сохраняется ли обоснование решения при смене сотрудника. Для обсуждения — схема процесса и спецификация карты решений. Данные компании в предложение не входят. Сравните две группы одинаковой сложности с учётом времени экспертной проверки.","Идея → предпосылки → экономика единицы → решение о запуске. LivePlan поддерживает сценарное прогнозирование. Здесь предмет проверки — переход от выбора возможности к критериям отказа от проекта. Для обсуждения — структура модели и требования к расчётным таблицам. При положительном вкладе единицы разделите постоянные затраты на разницу цены и переменных затрат. Проверьте, достижим ли этот объём при доступной мощности."],"en":["Assets → work orders → repair priority → cost scenario. OpenFlows models water networks. Test whether combining work history with budgets improves maintenance choices. Discuss a design brief and agreed models. Demo access conveys no code rights. Compare similar districts over equal periods and exclude unavoidable failures.","Case → expert decision → review → reuse. Copilot Studio supports agent creation. Test whether a successor can reproduce the reasoning behind a decision. Discuss a process specification and decision map, excluding company data. Match case difficulty and include expert review time.","Opportunity → assumptions → unit economics → launch decision. LivePlan supports scenario forecasts. Test whether initial opportunity selection leads to clear stop criteria. Discuss a model outline and workbook specification. Divide fixed costs by positive unit contribution and check break-even volume against capacity."]};
 const files={},host='https://rootfrontier.systems',langs=Object.keys(labels);
 Object.entries(pilots).forEach(([id,[base,other,ref,path]],i)=>{
 const route=x=>base+(x==='en'?'':x+'/');
 for(const [l,t] of Object.entries(labels)){
 const card=catalog[l].split('data-id="'+id+'"')[1].split('</details>')[0];
 const title=card.match(/<strong[^>]*>(.*?)<\/strong>/)[1];
 const intro=card.match(/<span[^>]*>(.*?)<\/span>/)[1],body=card.split('class="rfs-good-body">')[1].split('<div class="rfs-good-actions">')[0];
 const inquiry=n=>'/contact/'+(l==='en'?'':l+'/')+'?product='+encodeURIComponent(title+' — '+t[n])+'#inquiry';
 const canonical=host+route(l),k=21+3*i;
 files[route(l).slice(1)+'index.html']=`<!doctype html>
<html lang="${l}" dir="${l==='ar'?'rtl':'ltr'}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} · ${intro} | RFS</title>
<meta name="description" content="${intro}"><meta property="og:title" content="${title}">
<meta property="og:type" content="website"><meta property="og:url" content="${canonical}"><meta property="og:description" content="${intro}">
<link rel="canonical" href="${canonical}">
${langs.map(x=>'<link rel="alternate" hreflang="'+x+'" href="'+host+route(x)+'">').join('\n')}
<link rel="alternate" hreflang="x-default" href="${host+base}">
<link rel="stylesheet" href="/rfs-assets.css"><script defer src="/rfs-assets.js"></script>
</head><body class="rf-page">
<nav class="rf-actions"><a href="/?lang=${l}">RFS</a><a href="/project-lab/?lang=${l}#asset-${id}">← Project Lab</a><a data-collection href="/project-lab/?lang=${l}#collection">${t[0]}</a><button id="appearance" aria-label="☀ / ☾">◐</button></nav>
<nav>${langs.map(x=>'<a lang="'+x+'" hreflang="'+x+'" href="'+route(x)+'">'+x.toUpperCase()+'</a>').join(' · ')}</nav>
<main><p>RFS / 0${i+1} · ${t[i?17:16]}</p><h1 dir="ltr">${title}</h1><h2>${intro}</h2>
<div class="rf-actions"><a class="buy" href="${inquiry(4)}">${t[4]}</a><button data-bookmark="${id}">${t[1]}</button><button data-copylink="${id}">${t[6]}</button><button data-sharelink="${id}">${t[7]}</button></div>
<svg aria-hidden="true" viewBox="0 0 320 100"><path d="${path}"/></svg>
<section>${body.replace('<h4>','<h2>').replace('</h4>','</h2>')}</section>
<section><h2>${t[11]}</h2><p>${t[k]}</p><h2>${t[12]}</h2><p>${t[k+1]}</p><small>${t[14]}</small></section>
<section><h2>${t[13]}</h2><p>${t[k+2]}</p>
${detail[l]?`<p>${detail[l][i]}</p>`:""}<p>${t[15]} · <a href="${ref}">${other}</a></p>
${i?'':'<a href="/water-utility/?lang='+l+'">'+t[16]+' · v0.23</a>'}
<div class="rf-actions"><a class="buy" href="${inquiry(4)}">${t[4]}</a><a href="${inquiry(5)}">${t[5]}</a></div></section></main></body></html>`
 }
 });
 return files
};
for(const [file,content] of Object.entries(build(catalog,labels,pilots))){
 fs.mkdirSync(require('node:path').dirname(file),{recursive:true});
 fs.writeFileSync(file,content)
}