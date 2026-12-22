// Run from repository root after editing catalog or rfs-assets.js.
const fs=require('node:fs');
const catalog=JSON.parse(fs.readFileSync('rfs-catalog.js','utf8').split('const catalog=')[1].split(';\nconst messages')[0]);
const source=fs.readFileSync('rfs-assets.js','utf8');
const labels=JSON.parse(source.split('const labels=')[1].split(', pilots=')[0]);
const pilots=JSON.parse(source.split(', pilots=')[1].split(', ids=')[0]);
const build=(catalog,labels,pilots,book)=>{
 const {assets,terms,language,exhibits}=book;
 const detail={"ru":["Активы сети → журнал работ → приоритет ремонта → сценарий затрат. В отличие от задачи гидравлического моделирования OpenFlows, здесь проверяется связь технического решения с бюджетом и памятью службы. Предмет обсуждения — описание архитектуры и согласованный набор моделей. Доступ к демонстратору не означает передачу кода. Для оценки сравните одинаковые периоды и сопоставимые участки, исключив аварии, которые невозможно было предотвратить.","Рабочий случай → решение эксперта → проверка → повторное применение. Copilot Studio поддерживает создание агентов. Предлагается отдельно проверить, сохраняется ли обоснование решения при смене сотрудника. Для обсуждения — схема процесса и спецификация карты решений. Данные компании в предложение не входят. Сравните две группы одинаковой сложности с учётом времени экспертной проверки.","Идея → предпосылки → экономика единицы → решение о запуске. LivePlan поддерживает сценарное прогнозирование. Здесь предмет проверки — переход от выбора возможности к критериям отказа от проекта. Для обсуждения — структура модели и требования к расчётным таблицам. При положительном вкладе единицы разделите постоянные затраты на разницу цены и переменных затрат. Проверьте, достижим ли этот объём при доступной мощности."],"en":["Assets → work orders → repair priority → cost scenario. OpenFlows models water networks. Test whether combining work history with budgets improves maintenance choices. Discuss a design brief and agreed models. Demo access conveys no code rights. Compare similar districts over equal periods and exclude unavoidable failures.","Case → expert decision → review → reuse. Copilot Studio supports agent creation. Test whether a successor can reproduce the reasoning behind a decision. Discuss a process specification and decision map, excluding company data. Match case difficulty and include expert review time.","Opportunity → assumptions → unit economics → launch decision. LivePlan supports scenario forecasts. Test whether initial opportunity selection leads to clear stop criteria. Discuss a model outline and workbook specification. Divide fixed costs by positive unit contribution and check break-even volume against capacity."],"de":["Netz → Wartung → Budget. OpenFlows modelliert Netze. Planungsunterlagen besprechen, vergleichbare Bezirke prüfen, unvermeidbare Schäden ausschließen. Kein Code durch Demo-Zugang.","Fall → Entscheidung → Prüfung. Copilot Studio erstellt Agenten. Prozessbeschreibung ohne Firmendaten prüfen. Bei gleicher Schwierigkeit die Prüfzeit einrechnen.","Idee → Marge → Start. LivePlan unterstützt Prognosen. Modellskizze besprechen. Fixkosten durch positiven Stückdeckungsbeitrag teilen und mit Kapazität vergleichen."],"fr":["Réseau → entretien → budget. OpenFlows modélise le réseau. Examiner les plans sur des zones comparables hors pannes inévitables. La démo ne cède aucun code.","Cas → décision → contrôle. Copilot Studio permet de créer des agents. Étudier le processus sans données internes. Inclure le temps de contrôle à difficulté égale.","Idée → marge → lancement. LivePlan propose des prévisions. Examiner le modèle. Diviser les coûts fixes par la marge unitaire positive et vérifier la capacité."],"es":["Red → mantenimiento → presupuesto. OpenFlows modela redes. Estudiar el plan en zonas similares sin fallos inevitables. La demo no cede código.","Caso → decisión → revisión. Copilot Studio permite crear agentes. Evaluar el proceso sin datos internos. Incluir revisión con dificultad equivalente.","Idea → margen → lanzamiento. LivePlan ofrece previsiones. Revisar el modelo. Dividir costes fijos por margen unitario positivo y comprobar capacidad."],"pt":["Rede → manutenção → orçamento. OpenFlows modela redes. Avaliar planos em zonas semelhantes sem avarias inevitáveis. A demonstração não transfere código.","Caso → decisão → revisão. Copilot Studio permite criar agentes. Rever o processo sem dados internos. Incluir revisão com dificuldade equivalente.","Ideia → margem → lançamento. LivePlan permite previsões. Analisar o modelo. Dividir custos fixos pela margem unitária positiva e verificar capacidade."],"tr":["Ağ → bakım → bütçe. OpenFlows ağları modeller. Benzer bölgelerde kaçınılmaz arızaları dışlayarak planı inceleyin. Demo kod hakkı vermez.","Vaka → karar → inceleme. Copilot Studio ile ajan oluşturulabilir. Süreci şirket verileri olmadan değerlendirin. Eşit zorlukta inceleme süresini ekleyin.","Fikir → marj → lansman. LivePlan tahmin sunar. Modeli inceleyin. Sabit giderleri pozitif birim katkıya bölüp kapasiteyi kontrol edin."],"zh":["管网 → 维修 → 预算。OpenFlows 可模拟管网。讨论规划文件，在相似地区排除不可避免的故障后比较。演示不授予代码权利。","案例 → 决策 → 复核。Copilot Studio 支持创建智能体。讨论不含企业数据的流程说明。在相同难度下计入审核时间。","机会 → 单位贡献 → 启动。LivePlan 支持预测。讨论模型框架。固定成本除以正的单位贡献，并对照产能。"],"ja":["管網 → 保守 → 予算。OpenFlows は管網をモデル化。計画書を検討し、類似地区で不可避の故障を除いて比較。デモにコードの権利は含まれません。","事例 → 判断 → 検証。Copilot Studio はエージェント作成に対応。社内データを除いた手順書を検討し、同じ難易度で検証時間も含めます。","機会 → 限界利益 → 開始。LivePlan は予測に対応。モデル案を検討し、固定費を正の単位限界利益で割って能力と比較します。"],"ko":["배관망 → 정비 → 예산. OpenFlows는 배관망을 모델링합니다. 계획안을 유사 지역에서 불가피한 고장을 제외하고 비교합니다. 데모는 코드 권리를 부여하지 않습니다.","사례 → 판단 → 검토. Copilot Studio는 에이전트 제작을 지원합니다. 내부 데이터 없이 절차를 검토하고 같은 난이도에서 검토 시간을 포함합니다.","기회 → 공헌이익 → 출시. LivePlan은 예측을 지원합니다. 모델을 검토하고 고정비를 양의 단위 공헌이익으로 나눠 생산능력과 비교합니다."],"ar":["شبكة ← صيانة ← ميزانية. يدعم OpenFlows نمذجة الشبكات. ناقش الخطط وقارن مناطق متشابهة مع استبعاد الأعطال الحتمية. العرض لا ينقل حقوق الشفرة.","حالة ← قرار ← مراجعة. يدعم Copilot Studio بناء الوكلاء. ناقش وصف العملية دون بيانات المؤسسة واحتسب وقت المراجعة عند تساوي الصعوبة.","فرصة ← هامش ← إطلاق. يدعم LivePlan التنبؤ. ناقش النموذج واقسم التكاليف الثابتة على هامش المساهمة الموجب للوحدة وقارن بالطاقة المتاحة."],"hi":["नेटवर्क → रखरखाव → बजट। OpenFlows नेटवर्क मॉडल बनाता है। योजना की चर्चा करें और समान क्षेत्रों में अपरिहार्य खराबियाँ हटाकर तुलना करें। डेमो कोड अधिकार नहीं देता।","मामला → निर्णय → समीक्षा। Copilot Studio एजेंट बनाने में सहायक है। कंपनी डेटा के बिना प्रक्रिया पर चर्चा करें। समान कठिनाई पर समीक्षा समय जोड़ें।","अवसर → योगदान → शुरुआत। LivePlan पूर्वानुमान देता है। मॉडल पर चर्चा करें। स्थिर लागत को प्रति इकाई धनात्मक योगदान से भाग देकर क्षमता जाँचें।"]};
 const files={},host='https://rootfrontier.systems',langs=Object.keys(labels);
 const expanded={...pilots};
 for(const [key,a] of Object.entries(assets))expanded[key]=[exhibits[key].url,a.source,a.href,exhibits[key].trace];
 Object.entries(expanded).forEach(([id,[base,other,ref,path]],i)=>{
 const route=x=>base+(x==='en'?'':x+'/');
 for(const [l,original] of Object.entries(labels)){
 const t=original.slice(),a=assets[id],dict=language[l];
 const card=catalog[l].split('data-id="'+id+'"')[1].split('</details>')[0];
 const title=card.match(/<strong[^>]*>(.*?)<\/strong>/)[1];
 const intro=card.match(/<span[^>]*>(.*?)<\/span>/)[1],body=card.split('class="rfs-good-body">')[1].split('<div class="rfs-good-actions">')[0];
 let profile='',note='',evidence='',stage=t[i?17:16];
 if(a){
  const factors=[...body.matchAll(/<li>(.*?)<\/li>/g)].map(m=>m[1]);
  const ru=l==='ru',en=l==='en';
  const item=ru?a.item:en?a.en[1]:terms[l][i-3];
  const who=ru?a.who:en?a.en[0]:book.buyers[l][i-3];
  const subject=ru?a.scope:en?a.en[4]:a.source;
  const first=factors[Number(exhibits[id].order[0])-1];
  profile=who+' · '+item;
  t[21+3*i]=(ru?a.loss:en?a.en[2]:item)+' · '+dict[4];
  t[22+3*i]=item+' → '+first;
  t[23+3*i]=ru?a.test:en?a.en[3]:dict[3]+' · '+factors[Number(exhibits[id].order[1])-1]+'. '+dict[4];
  t[15]=dict[6];
  if(['fiohpr','soma','ai-audit'].includes(id)){
   t[4]=dict[id==='ai-audit'?2:1];t[12]=dict[0]
  }
  if(['fiohpr','soma','ai-audit','dam','cranio'].includes(id))t[5]=dict[7];
  note='<p>'+dict[5]+'</p>';
  if(ru||en)note+='<p>'+subject+' · '+(ru?'В RFS предлагается проверить сочетание':'RFS combination to test')+' — '+first+' + '+factors[Number(exhibits[id].order[3])-1]+'.</p>';
  if(id==='nemt'||id==='ai-audit'){
   const target=id==='nemt'?'/nemt-ai-dispatch/':'/audit/';
   evidence='<a data-evidence href="'+target+'">'+(id==='nemt'?t[16]:'AI Architecture Audit')+' ↗</a>';
   if(id==='nemt')stage=t[16]
  }
 }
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
<link rel="stylesheet" href="/rfs-assets.css"><script defer src="/rfs-assets.js"></script>${id==="fiohpr"?'<script defer src="/fiohpr.js"></script>':""}
</head><body class="rf-page">
<nav class="rf-actions"><a href="/?lang=${l}">RFS</a><a href="/project-lab/?lang=${l}#asset-${id}">← Project Lab</a><a data-collection href="/project-lab/?lang=${l}#collection">${t[0]}</a><button id="appearance" aria-label="☀ / ☾">◐</button></nav>
<nav>${langs.map(x=>'<a lang="'+x+'" hreflang="'+x+'" href="'+route(x)+'">'+x.toUpperCase()+'</a>').join(' · ')}</nav>
<main${a?' data-profile="'+profile.replaceAll('"','&quot;')+'"':''}><p>RFS / ${String(i+1).padStart(2,"0")} · ${stage}</p><h1 dir="ltr">${title}</h1><h2>${intro}</h2>
<div class="rf-actions"><a class="buy" href="${inquiry(4)}">${t[4]}</a><button data-bookmark="${id}">${t[1]}</button><button data-copylink="${id}">${t[6]}</button><button data-sharelink="${id}">${t[7]}</button></div>
<svg aria-hidden="true" viewBox="0 0 320 100"><path d="${path}"/></svg>
<section>${body.replace('<h4>','<h2>').replace('</h4>','</h2>')}</section>
<section><h2>${t[11]}</h2><p>${t[k]}</p><h2>${t[12]}</h2><p>${t[k+1]}</p><small>${t[14]}</small></section>
<section><h2>${t[13]}</h2><p>${t[k+2]}</p>
${a?note:detail[l]?`<p>${detail[l][i]}</p>`:""}<p>${t[15]} · <a href="${ref}">${other}</a></p>
${a?evidence:i?'':'<a href="/water-utility/?lang='+l+'">'+t[16]+' · v0.23</a>'}
<div class="rf-actions"><a class="buy" href="${inquiry(4)}">${t[4]}</a><a href="${inquiry(5)}">${t[5]}</a></div></section></main></body></html>`
 }
 });
 return files
};
for(const [file,content] of Object.entries(build(catalog,labels,pilots,JSON.parse(fs.readFileSync('scripts/rfs-exhibits.json','utf8'))))){
 fs.mkdirSync(require('node:path').dirname(file),{recursive:true});
 fs.writeFileSync(file,content)
}