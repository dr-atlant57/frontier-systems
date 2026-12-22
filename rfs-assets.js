(()=>{
const labels={
 "en": [
  "My collection",
  "Save",
  "Remove",
  "Explore architecture",
  "Discuss acquisition",
  "Discuss a pilot",
  "Copy link",
  "Share",
  "Copied",
  "Session only",
  "Compare",
  "Cost of absence",
  "Ownership",
  "Next step",
  "Scope, rights and exclusivity require verification and agreement. No deployment or return is implied.",
  "Alternative",
  "Demonstrator",
  "Concept",
  "Portfolio",
  "Operator",
  "Reset",
  "Utility · emergency repairs × excess cost",
  "Network planning model → adapt by district",
  "Engineer + work orders → compare priorities on one district",
  "Operations · repeated searches × hours × hourly cost",
  "Decision map → transfer know-how across teams",
  "Expert + anonymised cases → compare accuracy and time",
  "Venture studio · rework hours × rate",
  "Scenario workbook → evaluate portfolio ideas",
  "Analyst + costs → compare break-even in three demand scenarios"
 ],
 "ru": [
  "Моя коллекция",
  "Сохранить",
  "Удалить",
  "Изучить архитектуру",
  "Обсудить приобретение архитектуры",
  "Обсудить пилот",
  "Скопировать ссылку",
  "Поделиться",
  "Скопировано",
  "Только на время сеанса",
  "Сравнить",
  "Цена отсутствия",
  "Ценность владения",
  "Следующий этап",
  "Состав, права и исключительность требуют проверки и согласования. Внедрение и доходность не гарантированы.",
  "Аналог",
  "Демонстратор",
  "Концепция",
  "Портфель",
  "Оператор",
  "Сбросить",
  "Водоканал · число аварийных ремонтов × переплата против планового ремонта",
  "Модель планирования сети → адаптация по районам и сохранение опыта службы",
  "Инженер и журнал работ → сверить приоритеты ремонта на одном участке с фактическими отказами",
  "Операционный директор · повторные поиски × часы × стоимость часа",
  "Карта решений → передача опыта между командами и обучение преемников",
  "Эксперт и обезличенные случаи → сравнить точность и время с текущим процессом",
  "Венчурная студия · часы переработки модели × ставка",
  "Сценарная модель → единый подход к отбору проектов портфеля",
  "Аналитик и структура затрат → сопоставить точку безубыточности при трёх сценариях спроса"
 ],
 "de": [
  "Meine Sammlung",
  "Speichern",
  "Entfernen",
  "Architektur ansehen",
  "Erwerb besprechen",
  "Pilot besprechen",
  "Link kopieren",
  "Teilen",
  "Kopiert",
  "Nur diese Sitzung",
  "Vergleichen",
  "Kosten ohne Lösung",
  "Eigentum",
  "Nächster Schritt",
  "Umfang, Rechte und Exklusivität sind zu prüfen und zu vereinbaren. Keine Einsatz- oder Renditegarantie.",
  "Alternative",
  "Demo",
  "Konzept",
  "Portfolio",
  "Betreiber",
  "Zurücksetzen",
  "Wasserwerk · Notfälle × Mehrkosten",
  "Netzplanung → je Bezirk anpassen",
  "Ingenieur + Aufträge → Prioritäten im Bezirk prüfen",
  "Betrieb · Suchstunden × Satz",
  "Entscheidungskarte → Wissen übertragen",
  "Experte + anonyme Fälle → Zeit und Genauigkeit prüfen",
  "Venture Studio · Nacharbeit × Stundensatz",
  "Szenarien → Portfolio bewerten",
  "Analyst + Kosten → Gewinnschwelle bei drei Nachfrageniveaus"
 ],
 "fr": [
  "Ma collection",
  "Enregistrer",
  "Retirer",
  "Explorer l’architecture",
  "Discuter de l’acquisition",
  "Discuter du pilote",
  "Copier le lien",
  "Partager",
  "Copié",
  "Session uniquement",
  "Comparer",
  "Coût de l’absence",
  "Valeur de détention",
  "Étape suivante",
  "Périmètre, droits et exclusivité à vérifier et convenir. Aucun déploiement ni rendement garanti.",
  "Alternative",
  "Démo",
  "Concept",
  "Portefeuille",
  "Opérateur",
  "Réinitialiser",
  "Régie des eaux · urgences × surcoût",
  "Plan réseau → adaptation par zone",
  "Ingénieur + interventions → comparer les priorités locales",
  "Exploitation · heures de recherche × tarif",
  "Carte des décisions → transmettre le savoir",
  "Expert + cas anonymes → comparer temps et précision",
  "Venture studio · heures de reprise × tarif",
  "Scénarios → évaluer le portefeuille",
  "Analyste + coûts → seuil de rentabilité pour trois niveaux de demande"
 ],
 "es": [
  "Mi colección",
  "Guardar",
  "Quitar",
  "Explorar arquitectura",
  "Consultar adquisición",
  "Consultar piloto",
  "Copiar enlace",
  "Compartir",
  "Copiado",
  "Solo sesión",
  "Comparar",
  "Coste de la ausencia",
  "Valor de propiedad",
  "Siguiente paso",
  "Alcance, derechos y exclusividad sujetos a verificación y acuerdo. Sin garantía de implantación ni retorno.",
  "Alternativa",
  "Demo",
  "Concepto",
  "Cartera",
  "Operador",
  "Restablecer",
  "Agua · urgencias × sobrecoste",
  "Plan de red → adaptar por zona",
  "Ingeniero + órdenes → contrastar prioridades locales",
  "Operaciones · horas de búsqueda × tarifa",
  "Mapa de decisiones → transferir conocimiento",
  "Experto + casos anónimos → comparar tiempo y precisión",
  "Venture studio · horas de revisión × tarifa",
  "Escenarios → evaluar cartera",
  "Analista + costes → umbral de rentabilidad con tres niveles de demanda"
 ],
 "pt": [
  "Minha coleção",
  "Guardar",
  "Remover",
  "Explorar arquitetura",
  "Discutir aquisição",
  "Discutir piloto",
  "Copiar link",
  "Partilhar",
  "Copiado",
  "Só nesta sessão",
  "Comparar",
  "Custo da ausência",
  "Valor da propriedade",
  "Próxima etapa",
  "Escopo, direitos e exclusividade dependem de verificação e acordo. Sem garantia de implementação ou retorno.",
  "Alternativa",
  "Demonstração",
  "Conceito",
  "Portfólio",
  "Operador",
  "Repor",
  "Água · emergências × custo adicional",
  "Plano de rede → adaptar por zona",
  "Engenheiro + ordens → comparar prioridades locais",
  "Operações · horas de pesquisa × tarifa",
  "Mapa de decisões → transferir conhecimento",
  "Especialista + casos anónimos → comparar tempo e precisão",
  "Venture studio · horas de revisão × tarifa",
  "Cenários → avaliar portfólio",
  "Analista + custos → ponto de equilíbrio em três níveis de procura"
 ],
 "tr": [
  "Koleksiyonum",
  "Kaydet",
  "Kaldır",
  "Mimariyi incele",
  "Satın almayı görüş",
  "Pilotu görüş",
  "Bağlantıyı kopyala",
  "Paylaş",
  "Kopyalandı",
  "Yalnızca oturum",
  "Karşılaştır",
  "Yokluğun maliyeti",
  "Sahiplik",
  "Sonraki adım",
  "Kapsam, haklar ve münhasırlık doğrulama ve anlaşma gerektirir. Uygulama veya getiri garantisi yoktur.",
  "Alternatif",
  "Demo",
  "Kavram",
  "Portföy",
  "İşletmeci",
  "Sıfırla",
  "Su idaresi · acil onarım × ek maliyet",
  "Ağ planı → bölgeye uyarla",
  "Mühendis + kayıtlar → yerel öncelikleri karşılaştır",
  "Operasyon · arama saati × ücret",
  "Karar haritası → bilgi aktarımı",
  "Uzman + anonim vakalar → süre ve doğruluk kıyası",
  "Girişim stüdyosu · düzeltme saati × ücret",
  "Senaryolar → portföy değerlendirmesi",
  "Analist + maliyet → üç talep düzeyinde başabaş noktası"
 ],
 "zh": [
  "我的收藏",
  "收藏",
  "移除",
  "了解架构",
  "洽谈收购架构",
  "洽谈试点",
  "复制链接",
  "分享",
  "已复制",
  "仅限本次会话",
  "比较",
  "缺失成本",
  "持有价值",
  "下一步",
  "范围、权利和独占性须核实并协商。不保证部署或收益。",
  "同类方案",
  "演示",
  "概念",
  "资产组合",
  "运营方",
  "重置",
  "水务 · 抢修次数 × 额外费用",
  "管网规划 → 分区调整",
  "工程师与工单 → 比较区域维修优先级",
  "运营 · 重复查找工时 × 时薪",
  "决策图谱 → 团队知识传承",
  "专家与匿名案例 → 比较准确率与时间",
  "创业工作室 · 返工工时 × 时薪",
  "情景模型 → 评估项目组合",
  "分析师与成本 → 比较三种需求下的盈亏平衡点"
 ],
 "ja": [
  "マイコレクション",
  "保存",
  "削除",
  "設計を見る",
  "取得を相談",
  "実証を相談",
  "リンクをコピー",
  "共有",
  "コピーしました",
  "セッションのみ",
  "比較",
  "未導入のコスト",
  "保有価値",
  "次の段階",
  "範囲、権利、独占性は確認と合意が必要です。導入や収益は保証されません。",
  "比較対象",
  "デモ",
  "構想",
  "ポートフォリオ",
  "運営者",
  "リセット",
  "水道事業 · 緊急修理件数 × 追加費用",
  "管網計画 → 地区別に調整",
  "技師と作業記録 → 地区の優先順位を比較",
  "業務部門 · 検索時間 × 時給",
  "意思決定マップ → 知識継承",
  "専門家と匿名事例 → 精度と時間を比較",
  "起業支援 · 手戻り時間 × 時給",
  "シナリオ → 案件評価",
  "分析者と費用 → 需要3段階の損益分岐点"
 ],
 "ko": [
  "내 컬렉션",
  "저장",
  "삭제",
  "설계 보기",
  "인수 문의",
  "시범 사업 문의",
  "링크 복사",
  "공유",
  "복사됨",
  "세션 한정",
  "비교",
  "부재 비용",
  "보유 가치",
  "다음 단계",
  "범위, 권리 및 독점성은 검증과 합의가 필요합니다. 도입이나 수익은 보장되지 않습니다.",
  "비교 대상",
  "데모",
  "개념",
  "포트폴리오",
  "운영자",
  "초기화",
  "수도 사업자 · 긴급 수리 건수 × 추가 비용",
  "배관망 계획 → 지역별 적용",
  "기술자와 기록 → 지역 우선순위 비교",
  "운영팀 · 검색 시간 × 시급",
  "결정 지도 → 지식 전수",
  "전문가와 익명 사례 → 정확도 및 시간 비교",
  "벤처 스튜디오 · 재작업 시간 × 시급",
  "시나리오 → 포트폴리오 평가",
  "분석가와 비용 → 세 수요 수준의 손익분기점"
 ],
 "ar": [
  "مجموعتي",
  "حفظ",
  "إزالة",
  "استكشف المعمارية",
  "ناقش الاستحواذ",
  "ناقش التجربة",
  "نسخ الرابط",
  "مشاركة",
  "تم النسخ",
  "لهذه الجلسة فقط",
  "مقارنة",
  "تكلفة الغياب",
  "قيمة الملكية",
  "الخطوة التالية",
  "النطاق والحقوق والحصرية تخضع للتحقق والاتفاق. لا ضمان للتطبيق أو العائد.",
  "بديل",
  "عرض توضيحي",
  "تصور",
  "محفظة",
  "مشغل",
  "إعادة ضبط",
  "المياه · إصلاحات طارئة × تكلفة إضافية",
  "خطة الشبكة ← تكييف حسب المنطقة",
  "مهندس وسجلات ← مقارنة الأولويات المحلية",
  "العمليات · ساعات البحث × الأجر",
  "خريطة القرارات ← نقل المعرفة",
  "خبير وحالات مجهولة ← مقارنة الوقت والدقة",
  "استوديو مشاريع · ساعات التعديل × الأجر",
  "سيناريوهات ← تقييم المحفظة",
  "محلل وتكاليف ← نقطة التعادل عند ثلاثة مستويات للطلب"
 ],
 "hi": [
  "मेरा संग्रह",
  "सहेजें",
  "हटाएँ",
  "आर्किटेक्चर देखें",
  "अधिग्रहण पर चर्चा",
  "पायलट पर चर्चा",
  "लिंक कॉपी करें",
  "साझा करें",
  "कॉपी हुआ",
  "केवल इस सत्र में",
  "तुलना",
  "अभाव की लागत",
  "स्वामित्व",
  "अगला चरण",
  "दायरा, अधिकार और विशिष्टता सत्यापन और सहमति पर निर्भर हैं। कार्यान्वयन या लाभ की गारंटी नहीं है।",
  "विकल्प",
  "डेमो",
  "अवधारणा",
  "पोर्टफोलियो",
  "संचालक",
  "रीसेट",
  "जल सेवा · आपात मरम्मत × अतिरिक्त खर्च",
  "नेटवर्क योजना → क्षेत्रीय अनुकूलन",
  "इंजीनियर और रिकॉर्ड → स्थानीय प्राथमिकताओं की तुलना",
  "संचालन · खोज के घंटे × दर",
  "निर्णय मानचित्र → ज्ञान हस्तांतरण",
  "विशेषज्ञ और अनाम मामले → समय और सटीकता की तुलना",
  "वेंचर स्टूडियो · संशोधन के घंटे × दर",
  "परिदृश्य → पोर्टफोलियो मूल्यांकन",
  "विश्लेषक और लागत → तीन मांग स्तरों पर लाभ-अलाभ बिंदु"
 ]
}, pilots={
 "water": [
  "/water-utility/passport/",
  "Bentley OpenFlows",
  "https://www.bentley.com/en/products/openflows-water/",
  "M0 55 Q40 10 80 55 T160 55 T240 55 T320 55 M0 70 Q40 25 80 70 T160 70 T240 70 T320 70"
 ],
 "twinmind": [
  "/project-lab/twinmind-ai-company/",
  "Microsoft Copilot Studio",
  "https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio",
  "M20 50L100 10L220 90L300 50L220 10L100 90Z M100 10V90M220 10V90"
 ],
 "business": [
  "/project-lab/business-builder/",
  "LivePlan",
  "https://www.liveplan.com/blog/forecasting/what-is-financial-forecasting",
  "M10 90L90 68L145 70L290 10M145 70L290 50M145 70L290 87"
 ]
}, ids=Object.keys(pilots);
const intents={ru:['Все форматы','Приобретение','Пилот'],en:['All formats','Acquisition','Pilot'],de:['Alle Formate','Erwerb','Pilot'],es:['Todos los formatos','Adquisición','Piloto'],fr:['Tous les formats','Acquisition','Pilote'],pt:['Todos os formatos','Aquisição','Piloto'],ar:['كل الصيغ','استحواذ','تجربة'],zh:['全部形式','收购','试点'],tr:['Tüm biçimler','Satın alma','Pilot'],hi:['सभी प्रारूप','अधिग्रहण','पायलट'],ko:['전체 유형','인수','시범 사업'],ja:['すべての形式','取得','実証']};
const appearance=document.getElementById('appearance');
if(appearance){
 let mode='auto';try{mode=localStorage.getItem('frontier-theme')||mode}catch{}
 document.body.classList.toggle('light',mode==='light'||mode==='auto'&&matchMedia('(prefers-color-scheme: light)').matches);
 appearance.onclick=()=>{const light=document.body.classList.toggle('light');try{localStorage.setItem('frontier-theme',light?'light':'dark')}catch{}}
}
const key='rfs.collection.v1', doc=document, html=doc.documentElement;
const lang=()=>Object.hasOwn(labels,html.lang)?html.lang:'en';
const url=(id,l)=>pilots[id]?pilots[id][0]+(l==='en'?'':l+'/'):'/project-lab/?lang='+l+'#asset-'+id;
let saved=new Set(),volatile=false;
if(appearance){
 const themeNames={en:'Light theme',ru:'Светлая тема',ar:'الوضع الفاتح',de:'Helles Design',fr:'Thème clair',es:'Tema claro',pt:'Tema claro',tr:'Açık tema',zh:'浅色主题',ko:'밝은 테마',ja:'ライトテーマ',hi:'हल्की थीम'};
 appearance.setAttribute('aria-label',themeNames[lang()]);
 const update=()=>appearance.setAttribute('aria-pressed',String(doc.body.classList.contains('light')));
 appearance.addEventListener('click',update);update();
 doc.querySelector('nav+nav a[hreflang="'+lang()+'"]')?.setAttribute('aria-current','page')
}
function read(){
 try{const v=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(v))saved=new Set(v)}
 catch{volatile=true}
}
read();
function sync(){
 const t=labels[lang()];
 doc.querySelectorAll('[data-bookmark]').forEach(b=>{
  const on=saved.has(b.dataset.bookmark);
  b.textContent=(on?'♥ '+t[2]:'♡ '+t[1])+(volatile?' · '+t[9]:'');
  b.setAttribute('aria-pressed',String(on))
 });
 doc.querySelectorAll('[data-collection]').forEach(a=>a.textContent='♡ '+t[0]+' ('+saved.size+')');
 const audience=doc.querySelector('#rf-audience')?.value,interest=doc.querySelector('#rf-interest')?.value;
 const shells=[...doc.querySelectorAll('.rfs-shell')];
 for(const s of shells){
  const id=s.dataset.item;
  s.hidden=(location.hash==='#collection'&&!saved.has(id))||
   Boolean((audience||interest)&&!pilots[id])||
   (audience==='operator'&&id==='business')||(audience==='portfolio'&&id==='water')
 }
 const count=doc.querySelector('.rfs-count');
 if(count&&lang()==='ru')count.textContent='Архитектур: '+shells.filter(s=>!s.hidden&&!s.querySelector('details').hidden).length;
 else if(count)count.textContent=count.textContent.replace(/^\d+/,String(shells.filter(s=>!s.hidden&&!s.querySelector('details').hidden).length))
}
function controls(id,l){
 const t=labels[l];
 return '<div class="rf-actions">'+(pilots[id]?'<a href="'+url(id,l)+'">'+t[3]+'</a>':'')+'<button data-bookmark="'+id+'"></button><button data-copylink="'+id+'">'+t[6]+'</button><button data-sharelink="'+id+'">'+t[7]+'</button></div>'
}
function mount(){
 const l=lang(), t=labels[l],root=doc.querySelector('.rfs-store');
 if(!root){sync();return}
 if(!root.querySelector('.rfs-shell')){
  root.querySelectorAll('.rfs-good').forEach(card=>{
   const id=card.dataset.id, shell=doc.createElement('article'),i=ids.indexOf(id);
   shell.className='rfs-shell';shell.id='asset-'+id;shell.dataset.item=id;
   card.before(shell);shell.append(card);
   if(i>=0){
    shell.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 320 100"><path d="'+pilots[id][3]+'"/></svg>');
    shell.insertAdjacentHTML('beforeend','<p>'+t[21+i*3]+'</p><small>'+card.querySelectorAll('p')[1].innerHTML+'</small><ul>'+card.querySelector('ul').innerHTML+'</ul>')
   }
   shell.insertAdjacentHTML('beforeend',controls(id,l))
  });
  root.insertAdjacentHTML('afterbegin','<div class="rf-actions" id="collection"><a href="#collection" data-collection></a><a href="#catalog-all">'+t[20]+'</a><button data-compare>'+t[10]+'</button></div><div class="rf-actions"><select id="rf-audience" aria-label="'+t[18]+' / '+t[19]+'"><option value="">'+t[18]+' / '+t[19]+'</option><option value="portfolio">'+t[18]+'</option><option value="operator">'+t[19]+'</option></select><select id="rf-interest" aria-label="'+t[4]+' / '+t[5]+'"><option value="">'+t[4]+' / '+t[5]+'</option><option value="4">'+t[4]+'</option><option value="5">'+t[5]+'</option></select></div>')
  Array.from(root.querySelector('#rf-interest').options).forEach((o,i)=>o.textContent=intents[l][i]);
  root.addEventListener('change',sync);
  root.addEventListener('input',sync);
  root.addEventListener('click',sync);
  root.querySelector('[href="#catalog-all"]').onclick=()=>{
   root.querySelectorAll('select').forEach(el=>el.value='');
   root.querySelector('.rfs-search').value='';
   root.querySelector('.rfs-search').dispatchEvent(new Event('input'));
   root.querySelector('[data-vector="all"]').click()
  }
 }
 sync()
}
function route(){
 mount();
 const root=doc.querySelector('.rfs-store');if(!root)return;
 const target=doc.getElementById(location.hash.slice(1));
 if(!target||!root.contains(target))return;
 root.querySelectorAll('select').forEach(el=>el.value='');
 const q=root.querySelector('.rfs-search');q.value='';q.dispatchEvent(new Event('input'));
 root.querySelector('[data-vector="all"]').click();
 if(target.dataset.item)target.querySelector('details').open=true;
 target.scrollIntoView({block:'center'})
}
doc.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset,l=lang(),t=labels[l],id=d.bookmark;
 if(id){
  saved.has(id)?saved.delete(id):saved.add(id);
  try{localStorage.setItem(key,JSON.stringify([...saved]))}catch{volatile=true}
  sync()
 }
 if('compare' in d){
  location.hash='collection';route();
  doc.querySelectorAll('.rfs-shell:not([hidden]) details').forEach(c=>c.open=true)
 }
 if(d.copylink||d.sharelink){
  const href=new URL(url(d.copylink||d.sharelink,l),location.origin).href;
  if(d.sharelink&&navigator.share)try{await navigator.share({url:href});return}catch(err){if(err.name==='AbortError')return}
  try{await navigator.clipboard.writeText(href);b.textContent=t[8];setTimeout(()=>b.textContent=t[d.sharelink?7:6],1700)}
  catch{prompt(t[6],href)}
 }
});
addEventListener('storage',()=>{read();sync()});
addEventListener('pageshow',()=>{if(!volatile)read();sync()});
addEventListener('hashchange',route);
doc.addEventListener('frontier:language',()=>queueMicrotask(mount));
doc.addEventListener('DOMContentLoaded',route);
mount()
})();