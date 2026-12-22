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
// Coordinates describe four published value factors, not performance measurements.
const story={
 "ru": [
  "Активы,Ремонт,Опыт,Бюджет",
  "Знания,Процесс,Решения,Масштаб",
  "Сценарии,Ошибки,Маржа,Капитал",
  "Запросить состав материалов и условия",
  "Схема сети и планирования работ",
  "Карта решений и описание процесса",
  "Структура модели и сценарии"
 ],
 "en": [
  "Assets,Repairs,History,Budget",
  "Knowledge,Workflow,Decisions,Scale",
  "Scenarios,Errors,Margin,Capital",
  "Request materials list and terms",
  "Network and maintenance plan",
  "Decision map and process specification",
  "Model outline and scenarios"
 ],
 "de": [
  "Anlagen,Wartung,Wissen,Budget",
  "Wissen,Ablauf,Entscheide,Ausbau",
  "Szenarien,Fehler,Marge,Kapital",
  "Unterlagenliste und Konditionen anfragen",
  "Netz- und Wartungsplan",
  "Entscheidungskarte und Prozess",
  "Modellstruktur und Szenarien"
 ],
 "es": [
  "Activos,Obras,Memoria,Coste",
  "Saber,Proceso,Decisión,Escala",
  "Escenarios,Errores,Margen,Capital",
  "Consultar lista de materiales y condiciones",
  "Plan de red y mantenimiento",
  "Mapa de decisiones y proceso",
  "Estructura del modelo y escenarios"
 ],
 "fr": [
  "Actifs,Travaux,Mémoire,Budget",
  "Savoir,Processus,Décisions,Échelle",
  "Scénarios,Erreurs,Marge,Capital",
  "Demander la liste des supports et conditions",
  "Plan du réseau et de maintenance",
  "Carte des décisions et processus",
  "Structure du modèle et scénarios"
 ],
 "pt": [
  "Ativos,Obras,Memória,Custos",
  "Saber,Processo,Decisões,Escala",
  "Cenários,Erros,Margem,Capital",
  "Solicitar lista de materiais e condições",
  "Plano de rede e manutenção",
  "Mapa de decisões e processo",
  "Estrutura do modelo e cenários"
 ],
 "tr": [
  "Varlık,Bakım,Bilgi,Bütçe",
  "Bilgi,Süreç,Karar,Ölçek",
  "Senaryo,Hata,Marj,Sermaye",
  "Malzeme listesini ve koşulları sor",
  "Ağ ve bakım planı",
  "Karar haritası ve süreç",
  "Model yapısı ve senaryolar"
 ],
 "ar": [
  "أصول,صيانة,خبرة,ميزانية",
  "معرفة,عملية,قرار,توسع",
  "سيناريو,أخطاء,هامش,رأس المال",
  "طلب قائمة المواد والشروط",
  "خطة الشبكة والصيانة",
  "خريطة القرارات ووصف العملية",
  "هيكل النموذج والسيناريوهات"
 ],
 "zh": [
  "资产,维修,经验,预算",
  "知识,流程,决策,扩展",
  "情景,错误,利润,资本",
  "询问材料清单与条件",
  "管网与维修规划",
  "决策图谱和流程说明",
  "模型框架与情景"
 ],
 "ja": [
  "資産,保守,経験,予算",
  "知識,工程,判断,拡張",
  "想定,誤り,利益,資本",
  "資料一覧と条件を問い合わせる",
  "管網と保守計画",
  "意思決定マップと手順",
  "モデル構成とシナリオ"
 ],
 "ko": [
  "자산,정비,경험,예산",
  "지식,과정,결정,확장",
  "시나리오,오류,마진,자본",
  "자료 목록과 조건 문의",
  "배관망 및 정비 계획",
  "결정 지도와 절차 설명",
  "모델 구조와 시나리오"
 ],
 "hi": [
  "संपत्ति,मरम्मत,अनुभव,बजट",
  "ज्ञान,प्रक्रिया,निर्णय,विस्तार",
  "परिदृश्य,त्रुटि,मार्जिन,पूँजी",
  "सामग्री सूची और शर्तें पूछें",
  "नेटवर्क और रखरखाव योजना",
  "निर्णय मानचित्र और प्रक्रिया",
  "मॉडल संरचना और परिदृश्य"
 ]
};
const layouts={
 twinmind:'48 81 142 34 142 128 266 81|0113232031',
 superagent:'160 82 58 37 262 37 160 136|010203122331',
 archi:'65 102 128 68 191 102 254 68|01122302',
 matrix:'64 41 64 121 256 41 256 121|01132302',
 decision:'48 42 110 120 210 42 272 120|0112230213',
 cide:'52 81 128 81 192 81 268 81|011223',
 tourism:'44 112 117 38 203 111 276 46|011223',
 energy:'48 125 117 71 203 91 272 32|01122303',
 role:'55 40 55 122 265 40 265 122|02131203',
 aris:'160 82 59 82 225 32 225 132|01020323',
 cranio:'88 82 160 38 232 82 160 126|0112233013',
 fiohpr:'50 81 160 32 270 81 160 130|01122330',
 water:'45 51 135 51 135 119 264 119|011223',
 dam:'70 126 130 92 190 58 250 28|011223',
 kleos:'53 123 127 84 195 84 267 38|011223',
 vita:'51 81 155 81 262 36 262 126|011213',
 nemt:'52 122 52 41 268 41 268 122|011223',
 executive:'53 82 143 82 241 33 241 131|01121323',
 discovery:'58 37 160 126 262 37 160 73|011220031323',
 'ai-audit':'51 39 51 122 159 81 270 81|021223',
 passport:'61 81 259 31 259 81 259 131|010203',
 soma:'76 41 244 41 244 121 76 121|01122330',
 business:'51 119 123 85 203 85 271 34|011223',
 trainmind:'49 121 119 121 201 41 271 41|011223',
 circular:'85 48 235 48 235 116 85 116|01122330',
 duplication:'54 82 160 82 253 43 253 121|011213'
};
function mapFor(id,host,items,title){
 const [coords,edges]=layouts[id].split('|'),v=coords.split(' ').map(Number);
 const points=items.map((_,i)=>v.slice(i*2,i*2+2));
 const accent=id==='water'?'#66dbff':id==='business'?'#ffd18a':id==='twinmind'?'#64f3cc':['#b7a5ff','#7ad6fc','#ffbb91','#8cf0cb'][Object.keys(layouts).indexOf(id)%4];
 const figure=doc.createElement('div');
 figure.className='rf-map';figure.style.setProperty('--signal',accent);
 const lines=edges.match(/../g).map(pair=>{
  const [a,b]=[...pair].map(n=>points[n]);
  return '<path data-edge="'+pair+'" d="M'+a+'L'+b+'"/>'
 }).join('');
 const landscape={
  water:'M0 139 Q40 115 80 139 T160 139 T240 139 T320 139 M0 150 Q40 126 80 150 T160 150 T240 150 T320 150 M22 51H45V98H0 M264 119V51H320 M264 74H298V0',
  twinmind:'M0 81H48 Q142 -40 266 81 H320 M48 81 Q142 202 266 81 M0 58H26L48 81L26 104H0 M320 58H290L266 81L290 104H320',
  business:'M26 16V140H302 M123 85L292 16 M123 85L292 85 M123 85L292 130 M203 85V140 M271 34V140'
 }[id]||'M22 38V18H42 M278 18H298V38 M22 124V144H42 M278 144H298V124';
 figure.innerHTML='<svg viewBox="0 0 320 162" aria-hidden="true"><path class="rf-trace" d="'+landscape+'"/>'+lines+points.map(([x,y],i)=>'<g transform="translate('+x+' '+y+')"><circle r="16"/><text y="4" text-anchor="middle">0'+(i+1)+'</text></g>').join('')+'</svg><div class="rf-steps"></div><div class="rf-caption" aria-live="polite"></div>';
 const bar=figure.querySelector('.rf-steps'),caption=figure.lastElementChild;
 function choose(i){
  bar.querySelectorAll('button').forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
  figure.querySelectorAll('g').forEach((g,n)=>g.classList.toggle('lit',n===i));
  figure.querySelectorAll('[data-edge]').forEach(p=>p.classList.toggle('lit',p.dataset.edge.includes(i)));
  caption.textContent=items[i];
 }
 items.forEach((item,i)=>{
  const b=doc.createElement('button');b.type='button';b.textContent='0'+(i+1);
  if(ids.includes(id))b.textContent+=' '+story[lang()][ids.indexOf(id)].split(',')[i];
  b.setAttribute('aria-label',b.textContent+' · '+title+' '+(i+1)+' · '+item);
  b.onclick=()=>choose(i);bar.append(b)
 });
 choose(0);host.append(figure);
}
function explorePage(){
 const main=doc.querySelector('.rf-page main');if(!main)return;
 const id=main.querySelector('[data-bookmark]').dataset.bookmark;
 const labels=[...main.querySelectorAll('li')].map(el=>el.textContent);
 const hero=main.querySelector('svg'),host=doc.createElement('div');hero.replaceWith(host);
 const h=[...main.querySelectorAll('section h2')],nav=doc.createElement('nav');nav.className='rf-jump';
 h.forEach((el,i)=>{
  el.id=['value','cost','ownership','next'][i];el.tabIndex=-1;
  const a=doc.createElement('a');a.href='#'+el.id;a.textContent=el.textContent;nav.append(a);
 });
 const words=story[lang()], actions=main.querySelector('.rf-actions'), brief=doc.createElement('aside');
 brief.className='rf-brief';
 const name=main.querySelector('h1').textContent;
 const request=actions.querySelector('a').cloneNode(true);
 request.className='';request.textContent=words[3];
 const dest=new URL(request.href);dest.searchParams.set('product',name+' — '+words[3]);request.href=dest.href;
 brief.innerHTML='<strong>'+words[4+ids.indexOf(id)]+'</strong><p>'+h[2].nextElementSibling.textContent+'</p>';
 brief.append(main.querySelector('section small').cloneNode(true));
 actions.before(brief);actions.append(request);
 if(id==='water')actions.prepend(main.querySelector('a[href^="/water-utility/"]').cloneNode(true));
 actions.after(nav);
 mapFor(id,host,labels,h[0].textContent);
 addModel(id,h[1]);
 if(h.some(el=>'#'+el.id===location.hash))doc.getElementById(location.hash.slice(1)).scrollIntoView()
}
function addModel(id,heading){
 const copy={
 ru:'Ваш сценарий|Аварийные ремонты|Переплата за ремонт|Дополнительные затраты|Повторные поиски|Минут на поиск|Затрачено часов|Постоянные затраты|Вклад единицы|Безубыточность, шт.',
 en:'Your scenario|Emergency repairs|Extra cost per repair|Excess cost|Repeated searches|Minutes per search|Hours spent|Fixed costs|Unit contribution|Break-even units',
 de:'Ihr Szenario|Notreparaturen|Mehrkosten je Fall|Mehrkosten|Wiederholte Suchen|Minuten je Suche|Stunden|Fixkosten|Stückdeckungsbeitrag|Gewinnschwelle in Stück',
 fr:'Votre scénario|Réparations urgentes|Surcoût unitaire|Surcoût total|Recherches répétées|Minutes par recherche|Heures passées|Coûts fixes|Marge unitaire|Seuil en unités',
 es:'Tu escenario|Reparaciones urgentes|Sobrecoste por reparación|Sobrecoste total|Búsquedas repetidas|Minutos por búsqueda|Horas empleadas|Costes fijos|Margen unitario|Unidades de equilibrio',
 pt:'Seu cenário|Reparos urgentes|Custo adicional unitário|Custo adicional total|Pesquisas repetidas|Minutos por pesquisa|Horas gastas|Custos fixos|Margem unitária|Unidades de equilíbrio',
 ar:'سيناريو خاص بك|إصلاحات طارئة|زيادة لكل إصلاح|تكلفة إضافية|عمليات بحث متكررة|دقائق لكل بحث|الساعات المستغرقة|تكاليف ثابتة|هامش مساهمة الوحدة|وحدات التعادل',
 tr:'Senaryonuz|Acil onarımlar|Onarım başına ek maliyet|Ek maliyet|Tekrarlanan aramalar|Arama başına dakika|Harcanan saat|Sabit gider|Birim katkı|Başabaş adedi',
 hi:'आपका परिदृश्य|आपात मरम्मत|प्रति मरम्मत अतिरिक्त लागत|अतिरिक्त लागत|बार-बार खोज|प्रति खोज मिनट|कुल घंटे|स्थिर लागत|प्रति इकाई योगदान|लागत समता इकाइयाँ',
 zh:'您的情景|紧急维修次数|每次额外费用|额外成本|重复搜索次数|每次搜索分钟数|总小时数|固定成本|单位贡献|盈亏平衡数量',
 ja:'シナリオ入力|緊急修理件数|追加費用／件|追加費用合計|再検索回数|検索ごとの分数|合計時間|固定費|単位限界利益|損益分岐数量',
 ko:'시나리오 입력|긴급 수리 횟수|건당 추가 비용|추가 비용 합계|반복 검색 횟수|회당 검색 시간(분)|총 시간|고정비|단위 공헌이익|손익분기 수량'
 }[lang()].split('|');
 const k=ids.indexOf(id)*3+1,box=doc.createElement('fieldset'),business=id==='business';
 box.className='rf-model';box.innerHTML='<legend>'+copy[0]+'</legend><label>'+copy[k]+'<input type="number" min="0" step="'+(business?'any':'1')+'"></label><label>'+copy[k+1]+'<input type="number" min="0" step="any"></label><output></output>';
 const [a,b]=box.querySelectorAll('input'),out=box.querySelector('output');
 function calculate(){
  const x=a.valueAsNumber,y=b.valueAsNumber;
  const n=business?Math.ceil(Number((x/y).toPrecision(14))):id==='water'?x*y:x*y/60;
  out.textContent=copy[k+2]+' · '+(a.validity.valid&&b.validity.valid&&(!business||y>0)&&Number.isFinite(n)&&n<=Number.MAX_SAFE_INTEGER?new Intl.NumberFormat(lang(),{maximumFractionDigits:3}).format(n):'—')
 }
 box.oninput=calculate;calculate();
 if(business)heading.parentElement.nextElementSibling.querySelector('p').after(box);
 else heading.nextElementSibling.after(box)
}
explorePage();
function mount(){
 const l=lang(), t=labels[l],root=doc.querySelector('.rfs-store');
 if(!root){sync();return}
 if(!root.querySelector('.rfs-shell')){
  root.querySelectorAll('.rfs-good').forEach(card=>{
   const id=card.dataset.id, shell=doc.createElement('article'),i=ids.indexOf(id);
   shell.className='rfs-shell';shell.id='asset-'+id;shell.dataset.item=id;
   card.before(shell);shell.append(card);
   const value=card.querySelector('h4').textContent;
   const field=card.querySelectorAll('p')[1].textContent.split(/[:：]/).pop().split('·')[0];
   const badge=doc.createElement('small');badge.textContent=field;shell.prepend(badge);
   mapFor(id,shell,[...card.querySelectorAll('li')].map(el=>el.textContent),value);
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