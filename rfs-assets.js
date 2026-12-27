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
const exhibits={
 "superagent": {
  "url": "/project-lab/superagent/",
  "bg": "#151d38",
  "ink": "#acbcff",
  "order": "2143",
  "trace": "M22 26L160 82L298 26M22 136L160 82L298 136"
 },
 "archi": {
  "url": "/project-lab/archi-compute/",
  "bg": "#102a33",
  "ink": "#77e4ef",
  "order": "1324",
  "trace": "M18 60L160 8L302 60V103L160 155L18 103ZM18 60L160 112L302 60M160 112V155"
 },
 "matrix": {
  "url": "/project-lab/matrix-gate/",
  "bg": "#20172e",
  "ink": "#eca6fa",
  "order": "1243",
  "trace": "M144 0V162M176 0V162M14 81H145M175 81H306"
 },
 "decision": {
  "url": "/project-lab/decision-dna/",
  "bg": "#fff4db",
  "ink": "#83471a",
  "order": "1423",
  "trace": "M0 80Q80 -16 160 80T320 80M0 80Q80 176 160 80T320 80"
 },
 "cide": {
  "url": "/project-lab/cide/",
  "bg": "#e6f6fc",
  "ink": "#115e74",
  "order": "1234",
  "trace": "M45 41H135V121H45ZM185 41H275V121H185ZM136 63H185M136 100H185"
 },
 "tourism": {
  "url": "/project-lab/tourism-os/",
  "bg": "#fff0da",
  "ink": "#904220",
  "order": "1324",
  "trace": "M0 134Q74 78 160 126T320 126M0 148Q74 92 160 140T320 140M200 44A29 29 0 1 1 258 44"
 },
 "energy": {
  "url": "/project-lab/energy-loss/",
  "bg": "#21261a",
  "ink": "#d6ed64",
  "order": "1234",
  "trace": "M0 115H62L87 32L118 123L141 57L180 115H320M18 139H302"
 },
 "role": {
  "url": "/project-lab/role-navigation/",
  "bg": "#f3edff",
  "ink": "#67449b",
  "order": "1243",
  "trace": "M35 18H109L211 144H285M35 144H109L211 18H285"
 },
 "aris": {
  "url": "/project-lab/aris-home/",
  "bg": "#fff4eb",
  "ink": "#883f38",
  "order": "2134",
  "trace": "M47 138V69L160 12L273 69V138ZM130 138V95H190V138"
 },
 "cranio": {
  "url": "/project-lab/cranio-systems/",
  "bg": "#f9f0ec",
  "ink": "#844b62",
  "order": "1234",
  "trace": "M104 81A56 68 0 1 0 216 81A56 68 0 1 0 104 81M70 81Q160 12 250 81Q160 150 70 81"
 },
 "fiohpr": {
  "url": "/project-lab/human-potential/",
  "bg": "#edf7eb",
  "ink": "#286744",
  "order": "1324",
  "trace": "M20 81Q160 -37 300 81Q160 199 20 81M160 0V162"
 },
 "dam": {
  "url": "/project-lab/dam-risk-priority/",
  "bg": "#112637",
  "ink": "#8ad0ff",
  "order": "1243",
  "trace": "M0 42H113L187 148H320M0 68H98L152 148M0 92H82L124 148M0 116H65L93 148"
 },
 "kleos": {
  "url": "/project-lab/kleos/",
  "bg": "#231e38",
  "ink": "#d5b2ff",
  "order": "2134",
  "trace": "M22 143H91V105H161V65H230V23H298"
 },
 "vita": {
  "url": "/project-lab/vita-wellness/",
  "bg": "#fff3d2",
  "ink": "#775c09",
  "order": "1234",
  "trace": "M38 81Q156 -40 286 81Q156 202 38 81M155 10V152"
 },
 "nemt": {
  "url": "/nemt-ai-dispatch/passport/",
  "bg": "#142338",
  "ink": "#7fe7ba",
  "order": "1243",
  "trace": "M14 18H304V144H14ZM112 18V144M202 18V144M14 81H304"
 },
 "executive": {
  "url": "/project-lab/executive-twin/",
  "bg": "#281e1d",
  "ink": "#ffca8c",
  "order": "1324",
  "trace": "M44 81A62 62 0 1 0 168 81A62 62 0 1 0 44 81M152 81A62 62 0 1 0 276 81A62 62 0 1 0 152 81"
 },
 "discovery": {
  "url": "/project-lab/enterprise-discovery/",
  "bg": "#142e2b",
  "ink": "#81eac6",
  "order": "2134",
  "trace": "M8 81H312M160 8V154M80 0V162M240 0V162M0 40H320M0 122H320"
 },
 "ai-audit": {
  "url": "/audit/passport/",
  "bg": "#edf1fc",
  "ink": "#2646a0",
  "order": "2134",
  "trace": "M20 16H124V146H20ZM124 16L219 81L124 146M219 81H308"
 },
 "passport": {
  "url": "/project-lab/commercial-passport/",
  "bg": "#fcf3de",
  "ink": "#7d501a",
  "order": "1243",
  "trace": "M26 14H140V148H26ZM45 35H117M45 126H117M140 80H201L265 14M201 80L265 148"
 },
 "soma": {
  "url": "/project-lab/soma-paradiso/",
  "bg": "#e6f7f3",
  "ink": "#05695c",
  "order": "1324",
  "trace": "M14 140V75L81 18L148 75V140ZM171 140V75L238 18L305 75V140ZM0 140H320"
 },
 "trainmind": {
  "url": "/project-lab/trainmind/",
  "bg": "#eff2ff",
  "ink": "#464185",
  "order": "1423",
  "trace": "M16 24Q98 8 160 44Q222 8 304 24V138Q222 122 160 158Q98 122 16 138ZM160 44V158"
 },
 "circular": {
  "url": "/project-lab/circular-water/",
  "bg": "#e4faf1",
  "ink": "#106653",
  "order": "1234",
  "trace": "M26 81A134 66 0 1 0 294 81A134 66 0 1 0 26 81M146 6L164 15L146 24M174 138L156 147L174 156"
 },
 "duplication": {
  "url": "/project-lab/duplication-engine/",
  "bg": "#242339",
  "ink": "#efbaff",
  "order": "2134",
  "trace": "M20 47H92V119H20ZM128 47H192V119H128ZM224 14H290V74H224ZM224 88H290V148H224Z"
 }
};
const intents={ru:['Все форматы','Приобретение','Пилот'],en:['All formats','Acquisition','Pilot'],de:['Alle Formate','Erwerb','Pilot'],es:['Todos los formatos','Adquisición','Piloto'],fr:['Tous les formats','Acquisition','Pilote'],pt:['Todos os formatos','Aquisição','Piloto'],ar:['كل الصيغ','استحواذ','تجربة'],zh:['全部形式','收购','试点'],tr:['Tüm biçimler','Satın alma','Pilot'],hi:['सभी प्रारूप','अधिग्रहण','पायलट'],ko:['전체 유형','인수','시범 사업'],ja:['すべての形式','取得','実証']};
const appearance=document.getElementById('appearance');
if(appearance){
 let mode='auto';try{mode=localStorage.getItem('frontier-theme')||mode}catch{}
 document.body.classList.toggle('light',mode==='light'||mode==='auto'&&matchMedia('(prefers-color-scheme: light)').matches);
 appearance.onclick=()=>{const light=document.body.classList.toggle('light');try{localStorage.setItem('frontier-theme',light?'light':'dark')}catch{}}
}
const key='rfs.collection.v1', doc=document, html=doc.documentElement;
const lang=()=>Object.hasOwn(labels,html.lang)?html.lang:'en';
const url=(id,l)=>pilots[id]?pilots[id][0]+(l==='en'?'':l+'/'):exhibits[id].url+(l==='en'?'':l+'/');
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
   (interest==='4'&&['fiohpr','ai-audit','soma'].includes(id))||
   (interest==='5'&&['fiohpr','ai-audit','soma','cranio','dam'].includes(id))||
   (audience==='operator'&&['business','fiohpr','soma','vita','executive'].includes(id))||
   (audience==='portfolio'&&!['business','twinmind','superagent','archi','matrix','decision','tourism','role','aris','kleos','vita','executive','passport','trainmind','circular','duplication'].includes(id))
 }
 const count=doc.querySelector('.rfs-count');
 if(count&&lang()==='ru')count.textContent='Архитектур: '+shells.filter(s=>!s.hidden&&!s.querySelector('details').hidden).length;
 else if(count)count.textContent=count.textContent.replace(/^\d+/,String(shells.filter(s=>!s.hidden&&!s.querySelector('details').hidden).length))
}
function controls(id,l){
 const t=labels[l];
 return '<div class="rf-actions">'+((pilots[id]||exhibits[id])?'<a href="'+url(id,l)+'">'+t[3]+'</a>':'')+'<button data-bookmark="'+id+'"></button><button data-copylink="'+id+'">'+t[6]+'</button><button data-sharelink="'+id+'">'+t[7]+'</button></div>'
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
const five=['fiohpr','water','superagent','business','soma'];
function sceneArt(id){
 const n=(k,fn)=>Array.from({length:k},(_,i)=>fn(i)).join('');
 const d=(p,c='none',s='none',w=1)=>'<path d="'+p+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>';
 const box=(x,y,w,h,c,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" rx="'+r+'"/>';
 const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
 const group=(t,html,cl='')=>'<g transform="'+t+'" class="'+cl+'">'+html+'</g>';
 const part=(i,html)=>group('',html,'part k'+i);
 const line=(p,c,w=3)=>d(p,'none',c,w);
 if(id==='fiohpr'){
  const portrait='M74 340Q173 293 156 256C139 219 88 180 115 104C147 11 275 18 308 99L313 133L340 167Q345 176 321 179L321 196L309 201L317 208L311 220Q313 248 291 248L251 242Q235 288 311 340Z';
  return box(0,0,600,340,'#f6eddb')+dot(175,169,145,'#e9c880')+dot(175,169,128,'#fae8b9')+d(portrait,'#163f3b')+
   n(9,i=>line('M'+(92+i*15)+' 340Q'+(224+i*10)+' 266 173 180T'+(247+i*6)+' '+(70+i*6),'#4b8a7b',1.5))+
   [[535,48],[486,119],[548,212],[472,292]].map(([x,y],i)=>{
    const c=['#b34831','#ab7429','#138376','#275476'][i];
    return part(i,line('M201 164C300 '+[16,72,186,260][i]+' 368 '+y+' '+x+' '+y,c,5)+dot(x,y,24,c)+dot(x,y-7,6,'#fff7dc')+d('M'+(x-12)+' '+(y+12)+'q12 -26 24 0Z','#fff7dc'))}).join('')+dot(201,164,12,'#ffecb1')
 }
const ink='#1a2132';
if(id==='water'){
 const river='M405 -33C230 111 478 153 292 239S207 315 101 390';
 const streets=n(11,i=>n(8,j=>box(i*74-90,j*62-58,65,51,['#1a3d51','#214459','#204054'][(i+j)%3],5)+box(i*74-85,j*62-53,20,21,'#325670',2)+box(i*74-60,j*62-53,28,38,'#2e4b60',2)));
 const pipes=['M0 160H92L153 99H288L383 194H480L532 142H640','M92 160V272H177L234 215H363M153 99V22H259','M383 194V293H507V218H597M480 194V73H588','M288 99V54H403L441 16M234 215V145H199'];
 return box(0,0,600,340,'#122d40')+group('rotate(-17 300 170)',streets)+line(river,'#081f34',66)+line(river,'#115c89',54)+line(river,'#187eac',32)+
 pipes.map((p,i)=>part(i,line(p,'#062839',11)+line(p,i===1?'#ffb153':'#56e5e9',5))).join('')+
 [[92,160],[153,99],[288,99],[383,194],[480,194],[234,215],[507,293],[480,73]].map(([x,y])=>dot(x,y,9,'#051e33')+dot(x,y,5,'#c4f9ff')).join('')+
 part(1,dot(92,272,36,'#ef8f3966')+dot(92,272,20,'#ffb153')+line('M92 260V276M92 279V284',ink,5))+
 d('M28 63L39 30L50 63L39 55Z','#e0faff')+part(3,group('translate(443 234)',box(0,0,128,76,'#071d2e',9)+line('M20 56V20H108V56ZM20 38H108M64 20V56','#3a7391',2)+line('M20 40L39 31L64 44L89 23L108 39','#68efdc',4)))
}
if(id==='superagent'){
 const tone=['#6a54ef','#ed6239','#108573','#182344'],marks=[line('M-17 -13H17V13H-17ZM-8 -23H25V5','white',4),dot(-7,-4,14,'white')+dot(-7,-4,10,tone[1])+line('M3 6L18 21','white',5),line('M-19 0L-4 15L21 -14','white',5),line('M-18 14V-9H18V14ZM-7 -9V-19H7V-9','white',4)];
 const blocks=marks.map((mark,i)=>group('translate('+(360+(i%2)*105)+' '+(112+Math.floor(i/2)*106)+')',group('',box(-50,-44,100,101,'#11173133',18)+box(-50,-50,100,100,tone[i],18)+mark,'piece k'+i))).join('');
 return box(0,0,600,340,'#f3eee6')+n(10,i=>line('M'+(i*64)+' 0V340','#e0dacf',1))+n(4,i=>group('translate('+(i%2?180:80)+' '+(i<2?99:228)+') rotate('+[-16,13,9,-12][i]+')',box(-38,-44,76,88,'#d0c9bd',6)+box(-40,-48,76,88,'#fffefa',6)+box(-28,-33,21,19,tone[i],4)+n(3,k=>box(-28,k*10,49-k*6,4,'#9899a8',2))))+line('M238 165H290M270 145L290 165L270 185',ink,6)+blocks+line('M300 72V49H326M501 49H526V72M300 257V281H326M501 281H526V257',ink,3)
}
if(id==='business'){
 const lane=(i,y,c,name)=>part(i,line('M12 171H132C270 171 244 '+y+' 414 '+y+'H466',c,42)+d('M452 '+(y-41)+'L532 '+y+'L452 '+(y+41)+'Z',c)+'<text x="554" y="'+(y+15)+'" font-size="50" font-weight="700" fill="'+c+'">'+name+'</text>');
 return box(0,0,600,340,'#261a27')+n(8,i=>line('M'+(i*80+20)+' 22V318','#4a3743',1))+lane(0,70,'#ffcc67','A')+lane(1,269,'#ed8772','B')+part(2,box(39,117,108,108,'#fff3ce',12)+line('M67 159H119M67 180H119','#362134',10))+part(3,line('M295 25V314','#fff8d9',2)+dot(295,171,12,'#fff8d9'))
}
const block=(x,y,w,h,floor,color)=>group('translate('+x+' '+y+')',d('M0 0l'+w+' '+w/2+' 72 -36 -'+w+' -'+w/2+'Z',color)+d('M0 0l'+w+' '+w/2+'v'+h+'l-'+w+' -'+w/2+'Z','#ffeed0')+d('M'+w+' '+w/2+'l72 -36v'+h+'l-72 36Z','#cc8159')+
group('matrix(1 .5 0 1 0 0)',n(floor,i=>box(5,6+i*17,w-10,10,'#1a4953')+n(Math.floor(w/16),j=>box(7+j*16,6+i*17,2,10,'#dfbf98'))))+
group('matrix(1 -.5 0 1 '+w+' '+w/2+')',n(floor,i=>box(6,6+i*17,60,10,'#163643'))));
const tree=(x,y)=>group('translate('+x+' '+y+')',line('M0 0v-27','#5a4e38',4)+d('M-12 -9L0 -44L12 -9Z','#17584a')+d('M0 -9V-44L12 -9Z','#27816a'));
return box(0,0,600,340,'#bde3dd')+dot(462,72,51,'#fff4c5')+d('M0 102L112 36L170 73L233 30L327 93L393 66L600 118V340H0Z','#72b4ac')+d('M0 155L128 91L196 134L381 85L600 158V340H0Z','#358984')+d('M0 190L282 65L600 218V340H0Z','#b5c978')+line('M0 230L300 93L600 243M294 91L370 130L82 280M0 188L320 340','#f6e6c4',13)+n(8,i=>tree(i*22,169-i*9))+part(0,block(180,56,106,74,4,'#fff6e0'))+part(1,block(316,129,143,55,3,'#f8ca9b'))+part(2,block(97,173,127,57,3,'#fff5d9'))+part(3,block(274,234,96,36,2,'#f3c887'))+n(7,i=>tree(413+i*23,316-i*10))+n(5,i=>tree(20+i*21,278+i*9))+d('M0 314Q106 280 229 340H0Z','#50aaba')

}
const shortNames={
 "ru": [
  "Вопрос,Знания,Траектории,Программа",
  "Карта сети,Ремонт,История,Затраты",
  "Задача,Дубли,Проверка,Роли",
  "Развилки,Потери,Маржа,Капитал",
  "Сезоны,Модули,Команды,Форматы",
  "Исследовательская гипотеза",
  "Условная карта",
  "Сборка функций",
  "Два сценария",
  "Эскиз пространства"
 ],
 "en": [
  "Question,Knowledge,Paths,Programme",
  "Network,Repairs,History,Cost",
  "Brief,Overlap,Review,Roles",
  "Options,Loss,Margin,Capital",
  "Seasons,Modules,Teams,Formats",
  "Research hypothesis",
  "Illustrative map",
  "Functional assembly",
  "Two scenarios",
  "Spatial concept"
 ],
 "de": [
  "Frage,Wissen,Wege,Programm",
  "Netz,Wartung,Verlauf,Kosten",
  "Auftrag,Doppelarbeit,Prüfung,Rollen",
  "Optionen,Verlust,Marge,Kapital",
  "Saison,Module,Teams,Formate",
  "Hypothese",
  "Modellkarte",
  "Zusammenspiel",
  "Zwei Szenarien",
  "Raumkonzept"
 ],
 "fr": [
  "Question,Savoir,Parcours,Programme",
  "Réseau,Entretien,Historique,Coût",
  "Mission,Doublons,Contrôle,Rôles",
  "Choix,Perte,Marge,Capital",
  "Saisons,Modules,Équipes,Formats",
  "Hypothèse",
  "Carte illustrative",
  "Assemblage",
  "Deux scénarios",
  "Concept spatial"
 ],
 "es": [
  "Pregunta,Saber,Rutas,Programa",
  "Red,Obras,Historial,Coste",
  "Tarea,Duplicados,Revisión,Roles",
  "Opciones,Pérdida,Margen,Capital",
  "Temporada,Módulos,Equipos,Formatos",
  "Hipótesis",
  "Mapa ilustrativo",
  "Ensamblaje",
  "Dos escenarios",
  "Concepto espacial"
 ],
 "pt": [
  "Questão,Saber,Percursos,Programa",
  "Rede,Obras,Histórico,Custo",
  "Tarefa,Duplicação,Revisão,Funções",
  "Opções,Perda,Margem,Capital",
  "Estações,Módulos,Equipas,Formatos",
  "Hipótese",
  "Mapa ilustrativo",
  "Montagem",
  "Dois cenários",
  "Conceito espacial"
 ],
 "ar": [
  "سؤال,معرفة,مسارات,برنامج",
  "شبكة,صيانة,سجل,تكلفة",
  "المهمة,التكرار,التحقق,الأدوار",
  "خيارات,خسارة,هامش,رأس المال",
  "المواسم,الوحدات,الفرق,الأنشطة",
  "فرضية",
  "خريطة توضيحية",
  "تجميع الوظائف",
  "سيناريوهان",
  "تصور مكاني"
 ],
 "zh": [
  "问题,知识,路径,计划",
  "管网,维修,历史,成本",
  "任务,重复,核验,分工",
  "选择,损失,利润,资本",
  "季节,模块,团队,业态",
  "研究假设",
  "示意图",
  "功能组合",
  "两种情景",
  "空间构想"
 ],
 "ja": [
  "問い,知識,経路,計画",
  "管網,修理,履歴,費用",
  "依頼,重複,検証,役割",
  "選択肢,損失,利益,資本",
  "季節,施設,チーム,用途",
  "研究仮説",
  "模式図",
  "機能の組合せ",
  "二つのシナリオ",
  "空間構想"
 ],
 "ko": [
  "질문,지식,경로,계획",
  "배관망,정비,이력,비용",
  "과제,중복,검증,역할",
  "선택,손실,마진,자본",
  "계절,모듈,팀,용도",
  "연구 가설",
  "개념도",
  "기능 조합",
  "두 시나리오",
  "공간 구상"
 ],
 "tr": [
  "Soru,Bilgi,Yollar,Program",
  "Şebeke,Onarım,Geçmiş,Maliyet",
  "Görev,Tekrar,Kontrol,Roller",
  "Seçim,Kayıp,Marj,Sermaye",
  "Mevsim,Modüller,Ekipler,Biçimler",
  "Hipotez",
  "Örnek harita",
  "İşlevler",
  "İki senaryo",
  "Mekân tasarımı"
 ],
 "hi": [
  "प्रश्न,ज्ञान,पथ,कार्यक्रम",
  "नेटवर्क,मरम्मत,इतिहास,लागत",
  "कार्य,दोहराव,जाँच,भूमिका",
  "विकल्प,हानि,मार्जिन,पूँजी",
  "मौसम,इकाइयाँ,दल,प्रारूप",
  "परिकल्पना",
  "सांकेतिक मानचित्र",
  "कार्य संयोजन",
  "दो परिदृश्य",
  "स्थान की अवधारणा"
 ]
};
function feature(id,host,items,title){
 const panel=doc.createElement('div');panel.className='rf-feature rf-'+id;
 const names=shortNames[lang()],slot=five.indexOf(id);
 panel.innerHTML='<div class="rf-art"><svg aria-hidden="true" viewBox="0 0 600 340">'+sceneArt(id)+'</svg></div><div class="rf-guide"><strong></strong><div class="rf-steps"></div><div class="rf-caption" aria-live="polite"></div></div>';
 const bar=panel.querySelector('.rf-steps'),message=panel.querySelector('.rf-caption');
 panel.querySelector('strong').textContent=names[slot+5]||title;
 function choose(i){
  panel.dataset.choice=i;
  bar.querySelectorAll('button').forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
  message.textContent=items[i]
 }
 items.forEach((item,i)=>{
  const b=doc.createElement('button');b.type='button';b.textContent=names[slot].split(',')[i];b.setAttribute('aria-label',b.textContent+' · '+title+' · '+item);b.onclick=()=>choose(i);bar.append(b)
 });
 choose(id==='superagent'?3:0);
 if(host.classList.contains('rfs-shell')){
  host.dataset.exemplar=id;
  if(id==='soma'||id==='fiohpr')host.prepend(panel);else host.append(panel)
 }else host.append(panel)
}
function compose(main,id,host,actions,brief,nav){
 main.dataset.exemplar=id;main.classList.add('rf-study');
 const headline=main.querySelector('h1'),sub=headline.nextElementSibling,meta=headline.previousElementSibling;
 const lead=doc.createElement('div'),copy=doc.createElement('div');lead.className='rf-lead';copy.className='rf-title';
 main.prepend(lead);copy.append(meta,headline,sub);lead.append(copy,host);
 if(id==='water')copy.append(nav);
 if(id==='superagent')copy.append(brief);
 if(id==='soma')lead.prepend(host);
 if(id==='business'){
  const a=main.querySelector('.rf-model'),b=a.cloneNode(true),pair=doc.createElement('div');
  pair.className='rf-pair';a.querySelector('legend').append(' A');b.querySelector('legend').append(' B');
  const [x,y]=b.querySelectorAll('input'),out=b.querySelector('output'),label=out.textContent.split(' · ')[0];
  b.oninput=()=>{
   const u=x.valueAsNumber,v=y.valueAsNumber,k=Math.ceil(Number((u/v).toPrecision(14)));
   out.textContent=label+' · '+(u>=0&&v>0&&Number.isSafeInteger(k)?new Intl.NumberFormat(lang()).format(k):'—')
  };
  pair.append(a,b);lead.after(pair)
 }
}
// Concept illustrations. Each layer corresponds to a source factor, before display sorting.
function atlas(id,active){
 const dark=['archi','energy','dam','discovery','twinmind','ai-audit','executive','nemt'].includes(id);
 const ink=dark?'#dcf2ef':'#193b45',sea=dark?'#39c6bf':'#147570',gold=dark?'#ffc46c':'#de642d',mist=dark?'#275060':'#bdd8cc',paper=dark?'#102735':'#fbf3e3';
 const g=(a,s)=>'<g transform="'+a+'">'+s+'</g>',repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const p=(d,f='none',s=ink,w=5)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>',
 r=(x,y,w,h,f=mist,b=8)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'" rx="'+b+'"/>',
 c=(x,y,d,f=gold)=>'<circle cx="'+x+'" cy="'+y+'" r="'+d+'" fill="'+f+'"/>',
 pin=(x,y)=>g('translate('+x+' '+y+')',p('M0 0Q-58 -70 0 -75Q58 -70 0 0',gold,paper,3)+c(0,-48,11,paper)),
 check=(x,y)=>g('translate('+x+' '+y+')',c(0,0,27,sea)+p('M-13 0L-3 11L14 -10','none','#fff',6)),
 doc=(x,y)=>g('translate('+x+' '+y+')',r(0,0,85,104,ink)+r(12,14,35,10,gold)+repeat(3,i=>r(12,39+i*16,60-i*7,5,paper))),
 person=(x,y,f)=>c(x,y,18,f)+r(x-28,y+23,56,55,f,24),
 arrow=(x,y)=>g('translate('+x+' '+y+')',p('M0 0h70m-20 -20 20 20 -20 20','none',gold,9));
 let base='',a=[];
 switch(id){
 case 'twinmind':
  base=p('M45 249H555M164 164H430','none',mist,13);
  a=[doc(45,96)+doc(82,132),r(220,86,156,156,sea,34)+repeat(4,i=>r(239,109+i*31,115,12,paper)),arrow(396,164)+check(514,164),p('M296 246v44H81v-28M296 290H519v-28','none',gold,8)+repeat(3,i=>c(80+i*219,285,11))];break;
 case 'archi':
  base=p('M23 257L176 311L573 227L418 180Z',mist,mist);
  a=[0,1,2,3].map(i=>g('translate('+(45+i*127)+' '+(109-i*22)+')',p('M0 0L44 -19L140 6L94 25Z',sea,ink,2)+p('M94 25L140 6V165L94 185Z',mist,ink,2)+r(0,25,94,160,ink,2)+repeat(i===active?6:4,j=>r(10,36+j*23,74,16,paper,2)+c(70,44+j*23,5,gold))));break;
 case 'matrix':
  base=c(206,171,142,mist)+c(397,171,142,sea)+p('M300 65Q219 171 300 277Q381 171 300 65',paper,paper);
  a=[p('M252 56V285','none',ink,7)+doc(118,114),person(432,135,paper)+person(489,164,paper),r(266,156,68,55,gold)+p('M281 156v-19a19 19 0 0 1 38 0v19'),repeat(6,i=>c(191+i*43,300,8))];break;
 case 'decision':
  base=p('M56 250H225L362 77H536M225 250H533','none',mist,15);
  a=[doc(48,132),person(218,150,sea),doc(375,31)+check(474,99),g('translate(401 249)',c(0,0,59,ink)+p('M-28 0L-5 20L28 -20','none',gold,12))];break;
 case 'cide':
  base=p('M0 258H600','none',ink,12)+repeat(12,i=>c(i*51+20,281,13,sea));
  a=[0,1,2,3].map(i=>g('translate('+(22+i*145)+' '+(i===active?80:126)+')',p('M0 24L56 0L120 24V117L61 130L0 110Z',i===active?gold:mist,ink,4)+p('M0 24L61 45L120 24M61 45V130')+r(14,54,30,23,paper,2)+(i===active?check(98,0):'')));break;
 case 'tourism':
  base=c(444,93,65,'#f4bb57')+p('M0 230L118 52L260 235L354 128L600 266V340H0Z',mist,mist)+p('M0 282Q96 185 267 264T600 219V340H0Z',sea,sea);
  a=[pin(86,211),p('M85 209Q154 125 240 236T499 210','none',paper,10),r(376,163,133,81,ink)+p('M350 164L443 103L530 164Z',gold,gold)+r(425,193,31,51,paper),check(512,129)];break;
 case 'energy':
  base=repeat(7,i=>p('M51 '+(42+i*42)+'H557','none',mist,2))+p('M50 268L139 196L218 232L321 72L416 162L546 81','none',ink,7);
  a=[p('M219 229L322 72L415 162Z',gold,gold),c(322,71,24)+p('M334 86L386 140','none',gold,15),p('M49 269L142 244L218 236L316 188L412 189L545 137','none',sea,10),p('M544 81v56m-15 -56h30m-30 56h30','none',gold,7)];break;
 case 'role':
  base=p('M85 287H528M130 287V207H265V144H391V72H520','none',mist,19);
  a=[person(127,130,ink),person(265,67,sea),p('M122 83Q231 -13 372 42M349 14L372 42L340 53','none',gold,9),check(440,67)];break;
 case 'aris':
  base=r(56,44,456,260,ink,23)+r(69,98,430,191,paper)+repeat(6,i=>r(101+i*68,25,14,44,gold));
  a=[r(89,120,181,36,sea),r(168,176,207,36,mist),r(267,229,194,36,gold),c(473,196,81,ink)+c(473,196,69,paper)+p('M473 148V196L517 217','none',sea,10)];break;
 case 'cranio':
  base=p('M39 67Q171 30 300 88Q430 30 561 67V287Q422 250 300 310Q170 250 39 287Z',mist,ink)+p('M300 88V310');
  a=[c(167,145,59,paper)+p('M139 150q29 38 57 0')+c(146,130,5,ink)+c(187,130,5,ink),p('M342 162q48 -45 86 -2t87 -23','none',sea,9),repeat(3,i=>r(346,197+i*19,155-i*23,7,ink)),p('M232 51V239L253 214L272 240V61Z',gold,gold)];break;
 case 'dam':
  base=p('M0 105H287V340H0Z',sea,sea)+p('M0 322L211 292L598 304V340H0Z',mist,mist)+p('M256 41H320L447 299H226Z',ink,ink)+p('M341 167L448 289H600','none',sea,20);
  a=[repeat(4,i=>p('M20 '+(138+i*40)+'h155','none',paper,4)),pin(295,167),p('M359 75L451 246M354 99L359 75L383 80','none',gold,9),doc(465,40)];break;
 case 'kleos':
  base=p('M42 163H552M310 163V234','none',mist,15);
  a=[p('M260 75L300 165L260 250M357 75L317 165L357 250','none',gold,12),person(86,106,sea)+person(178,106,ink),repeat(3,i=>r(393+i*48,225-i*38,32,54+i*38,sea)),check(458,77)];break;
 case 'vita':
  base=c(300,280,27,ink);
  a=[0,1,2,3].map(i=>g('rotate('+((i-1.5)*37)+' 300 275)',r(244,56,112,218,[sea,ink,gold,'#875281'][i],20)+c(300,100,24,paper)+repeat(3,j=>r(265,148+j*22,69-12*j,7,paper))));break;
 case 'nemt':
  base=repeat(5,i=>p('M'+(40+123*i)+' 0l80 340M0 '+(10+i*80)+'h600','none',mist,13));
  a=[pin(94,169),p('M94 169H240L265 250H525','none',gold,12),g('translate('+(active===2?308:178)+' 180)',r(0,0,132,64,ink)+r(91,10,30,26,sea)+c(24,66,16,paper)+c(105,66,16,paper)),pin(525,250)+check(501,128)];break;
 case 'executive':
  base=p('M39 171H553','none',mist,6)+repeat(58,i=>r(46+i*9,171-(i*47%63),5,2*(i*47%63),sea));
  a=[c(103,80,27,gold)+r(99,102,8,116,gold),r(190,48,13,248,ink)+r(195,48,45,10,ink),doc(323,145),person(495,115,ink)+check(527,210)];break;
 case 'discovery':
  base=repeat(5,i=>p('M20 '+(42+i*63)+'C235 '+(42+i*63)+' 209 172 294 172S427 '+(42+i*63)+' 576 '+(42+i*63),'none',mist,18));
  a=[c(299,171,57,gold)+c(299,171,39,paper)+p('M339 210l73 73','none',gold,20),repeat(5,i=>c(54,42+i*63,14,ink)),p('M99 44Q291 -11 516 44','none',sea,10),arrow(488,170)];break;
 case 'ai-audit':
  base=r(46,44,492,253,mist,18)+repeat(4,i=>r(77,76+i*54,224-i*34,17,ink));
  a=[r(68,60,248,48,gold),p('M403 62L516 251H290Z',gold,ink,6)+r(396,130,14,63,paper)+c(403,216,9,paper),p('M78 272H251V191H317','none',sea,9),check(515,74)];break;
 case 'passport':
  base=g('rotate(-9 267 172)',r(84,39,327,254,sea,18)+r(102,53,280,226,paper)+repeat(21,i=>r(135+i*9,200,i%3+2,47,ink)));
  a=[c(197,132,54,mist)+p('M153 130h87M195 77Q140 124 195 185Q255 124 195 77','none',sea),doc(294,98),check(444,97),arrow(428,220)];break;
 case 'trainmind':
  base=r(36,34,418,252,ink,15)+r(51,74,390,194,paper)+repeat(3,i=>c(62+i*23,54,6,gold));
  a=[r(77,108,170,28,gold),repeat(3,i=>r(76,160+i*27,206-i*31,11,mist)),p('M306 90H562V219H420L372 256V219H306Z',sea,sea)+person(421,120,paper),check(191,192)];break;
 case 'circular':
  base=c(300,170,147,mist)+c(300,170,107,paper)+p('M300 89Q194 236 300 242Q406 236 300 89',sea,sea);
  a=[p('M0 169H173Q174 46 299 43','none',ink,15),p('M299 43Q426 43 427 169H594','none',gold,15),p('M427 169Q426 295 301 297','none',ink,15),p('M301 297Q173 295 173 169M146 200L173 169L201 200','none',sea,15)];break;
 case 'duplication':
  base=p('M142 169H296V72H494M296 169V271H494','none',mist,18);
  a=[[47,124],[243,125],[421,25],[421,216]].map(([x,y],i)=>g('translate('+x+' '+y+')',r(0,23,104,70,i===active?gold:sea)+p('M-6 28L8 0H96L111 28Z',ink,ink)+r(15,44,26,49,paper)+r(53,44,34,32,paper)));break;
 }
 return r(0,0,600,340,paper,0)+base+a.map((part,i)=>'<g opacity="'+(i===active?1:.54)+'">'+part+'</g>').join('')+
 '<g transform="translate(18 20)">'+repeat(4,i=>r(i*24,0,18,6,i===active?gold:mist))+'</g>'
}


// Concept exercises, deliberately independent of the four value-factor buttons.
function exercise(id,panel,svg){
 const words={
 ru:'Модель|Подключённые модули|Резерв|Подтвердить передачу|Отправитель|Перевозчик|Получатель|Принято|Начать заново|Перенос в две точки|Регламент|Обучение|Выберите оба условия|Можно проверить перенос',
 en:'Model|Connected modules|Reserve|Confirm handover|Sender|Carrier|Recipient|Received|Start over|Transfer to two sites|Procedure|Training|Select both conditions|Ready to test transfer',
 de:'Modell|Aktive Module|Reserve|Übergabe bestätigen|Absender|Transporteur|Empfänger|Erhalten|Neu beginnen|Übertragung auf zwei Standorte|Verfahren|Schulung|Beide Bedingungen auswählen|Übertragung testbar',
 fr:'Modèle|Modules connectés|Réserve|Confirmer la remise|Expéditeur|Transporteur|Destinataire|Reçu|Recommencer|Transfert vers deux sites|Procédure|Formation|Sélectionner les deux conditions|Transfert à tester',
 es:'Modelo|Módulos conectados|Reserva|Confirmar entrega|Remitente|Transportista|Destinatario|Recibido|Reiniciar|Transferencia a dos sedes|Procedimiento|Formación|Elige ambas condiciones|Se puede probar la transferencia',
 pt:'Modelo|Módulos ligados|Reserva|Confirmar entrega|Remetente|Transportadora|Destinatário|Recebido|Reiniciar|Transferência para dois locais|Procedimento|Formação|Selecione as duas condições|Transferência pronta para teste',
 tr:'Model|Bağlı modüller|Yedek|Teslimi onayla|Gönderen|Taşıyıcı|Alıcı|Alındı|Yeniden başla|İki noktaya aktarım|Prosedür|Eğitim|İki koşulu da seçin|Aktarım denenebilir',
 ar:'نموذج|الوحدات المتصلة|الاحتياطي|تأكيد التسليم|المرسل|الناقل|المستلم|تم الاستلام|إعادة البدء|النقل إلى موقعين|الإجراء|التدريب|اختر الشرطين|يمكن اختبار النقل',
 hi:'मॉडल|जुड़े मॉड्यूल|आरक्षित|हस्तांतरण की पुष्टि करें|प्रेषक|वाहक|प्राप्तकर्ता|प्राप्त|फिर शुरू करें|दो स्थानों पर हस्तांतरण|प्रक्रिया|प्रशिक्षण|दोनों शर्तें चुनें|हस्तांतरण का परीक्षण संभव है',
 zh:'模型|已连接模块|备用|确认交接|发件人|承运人|收件人|已签收|重新开始|复制到两个地点|操作规程|培训|请选择两个条件|可以测试复制',
 ja:'モデル|接続モジュール|予備|引き渡しを確認|発送者|運送者|受取人|受領済み|最初から|二拠点への移転|手順|研修|両方の条件を選択|移転をテストできます',
 ko:'모형|연결 모듈|예비|인계 확인|발송인|운송인|수령인|수령 완료|다시 시작|두 지점에 이전|절차|교육|두 조건 선택|이전 시험 가능'
 }[lang()].split('|');
 const box=doc.createElement('fieldset'),legend=doc.createElement('legend'),out=doc.createElement('output');
 box.className='rf-exercise';box.append(legend);panel.querySelector('.rf-art').after(box);
 const render=(step,text,show)=>{
  svg.innerHTML=atlas(id,step);
  const layers=svg.querySelectorAll('g[opacity]');
  layers.forEach((g,i)=>g.setAttribute('opacity',show(i)?1:.13));
  out.textContent=text;
 };
 function input(type,name){
  const lab=doc.createElement('label'),el=doc.createElement('input');el.type=type;
  lab.append(name,el);box.append(lab);return el
 }
 legend.textContent=words[0]+' · '+words[id==='archi'?1:id==='cide'?3:9];
 if(id==='archi'){
  const slider=input('range',words[1]);slider.min=1;slider.max=4;slider.value=2;
  slider.oninput=()=>{const n=Number(slider.value);render(n-1,n+' / 4 · '+words[2]+' '+(4-n),i=>i<n)};
  slider.oninput()
 }else if(id==='cide'){
  let pos=0;const b=doc.createElement('button');b.type='button';box.append(b);
  function next(){render(pos,words[pos+4],i=>i<=pos);b.textContent=pos===3?words[8]:words[3]+' · '+words[pos+5]}
  b.onclick=()=>{pos=(pos+1)%4;next()};next()
 }else{
  const a=input('checkbox',words[10]),b=input('checkbox',words[11]);
  a.onchange=b.onchange=()=>{const ok=a.checked&&b.checked;
   const partial=a.checked!==b.checked;
   const hint=partial?'1 / 2 · '+words[12]+' (+ '+words[a.checked?11:10]+')':words[ok?13:12];
   render(ok?3:partial?1:0,hint,i=>i===0||ok||(i===1&&partial))};
  a.onchange()
 }
 box.append(out)
}

const spread={archi:1,matrix:2,decision:3,cide:4,tourism:2,energy:1,role:3,aris:4,cranio:2,dam:1,kleos:4,vita:3,nemt:1,executive:2,discovery:4,'ai-audit':3,passport:2,trainmind:4,circular:3,duplication:1,twinmind:2};
function mapFor(id,host,items,title){
 const sequence=exhibits[id]?[...exhibits[id].order].map(n=>Number(n)-1):[0,1,2,3];
 items=sequence.map(n=>items[n]);
 if(five.includes(id))return feature(id,host,items,title);
 const captions={
 "superagent": [
  "Задача,Дубли,Контроль,Роли",
  "Continuity,Overlap,Trace,Roles"
 ],
 "archi": [
  "Мощность,Энергия,План,Резерв",
  "Capacity,Energy,Plan,Resilience"
 ],
 "matrix": [
  "Данные,Эксперты,История,Доступ",
  "Exposure,Experts,Trace,Access"
 ],
 "decision": [
  "Опыт,Повтор,Преемник,Подготовка",
  "Expertise,Reuse,Continuity,Preparation"
 ],
 "cide": [
  "Поставка,Затраты,Партнёры,Масштаб",
  "Delivery,Cost,Partners,Scale"
 ],
 "tourism": [
  "Выбор,Координация,Доверие,Каналы",
  "Discovery,Coordination,Trust,Channels"
 ],
 "energy": [
  "Потери,Приоритет,Измерение,Вложения",
  "Losses,Priority,Measure,Investment"
 ],
 "role": [
  "Роль,Развитие,Структура,Карьера",
  "Role,Growth,Structure,Career"
 ],
 "aris": [
  "Контекст,Задачи,Действия,Повторы",
  "Context,Tasks,Action,Repetition"
 ],
 "cranio": [
  "Комфорт,Динамика,Практика,Участие",
  "Comfort,Tracking,Practice,Participation"
 ],
 "fiohpr": [
  "Вопрос,Знания,Сравнение,Основания",
  "Question,Knowledge,Compare,Evidence"
 ],
 "dam": [
  "Данные,Приоритет,История,Ресурсы",
  "Data,Priority,History,Resources"
 ],
 "kleos": [
  "Навыки,Барьеры,Оценка,Устойчивость",
  "Skills,Barriers,Review,Resilience"
 ],
 "vita": [
  "Сегменты,Модель,Экономика,Тираж",
  "Segments,Model,Economics,Replication"
 ],
 "nemt": [
  "Рейсы,Нагрузка,Связь,Загрузка",
  "Trips,Workload,Coordination,Utilization"
 ],
 "executive": [
  "Контекст,Передача,Потери,Подготовка",
  "Context,Transfer,Loss,Preparation"
 ],
 "discovery": [
  "Связи,Узкие места,Резерв,Изменения",
  "Links,Constraints,Capacity,Change"
 ],
 "ai-audit": [
  "Риски,Приоритет,Задача,План",
  "Risk,Priority,Need,Plan"
 ],
 "passport": [
  "Применение,Пояснения,Конверсия,Согласование",
  "Use,Explanation,Conversion,Consistency"
 ],
 "soma": [
  "Сезонность,Модули,Совмещение,Доходы",
  "Seasons,Modules,Integration,Revenue"
 ],
 "trainmind": [
  "Навыки,Зависимость,Опыт,Наставники",
  "Skills,Dependency,Practice,Trainers"
 ],
 "circular": [
  "Ресурсы,Потери,Цикл,Экология",
  "Resources,Losses,Loop,Impact"
 ],
 "duplication": [
  "Стандарт,Автономия,Барьеры,Лицензия",
  "Standard,Autonomy,Barriers,Licensing"
 ]
};
 const panel=doc.createElement('div');
 panel.className='rf-feature rf-atlas';
 host.dataset.exemplar=id;
 panel.innerHTML='<div class="rf-art"><svg viewBox="0 0 600 340" aria-hidden="true"></svg></div><div class="rf-guide"><div class="rf-steps"></div><div class="rf-caption" aria-live="polite"></div></div>';
 const bar=panel.querySelector('.rf-steps'),caption=panel.querySelector('.rf-caption'),svg=panel.querySelector('svg');
 const names=id==='twinmind'?story[lang()][ids.indexOf(id)]:captions[id]?.[{ru:0,en:1}[lang()]];
 if(!names)bar.classList.add('rf-compact');
 function choose(i){
  svg.innerHTML=atlas(id,sequence[i]);
  caption.textContent=items[i];
  bar.querySelectorAll('button').forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
 }
 items.forEach((item,i)=>{
  const b=doc.createElement('button');b.type='button';
  b.textContent=names?names.split(',')[i]:'0'+(i+1);
  b.title=item;b.setAttribute('aria-label',b.textContent+' · '+title+' · '+item);
  b.onclick=()=>choose(i);bar.append(b)
 });
 choose(0);
 if(!host.classList.contains('rfs-shell')&&['archi','cide','duplication'].includes(id)){
  const demo=panel.cloneNode(false);
  demo.className='rf-demo';
  const art=panel.querySelector('.rf-art');demo.append(art);panel.prepend(demo);
  exercise(id,demo,svg);
  bar.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
   caption.textContent=items[i];bar.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
  })
 }
 if(host.classList.contains('rfs-shell')&&spread[id]%2===0)host.prepend(panel);else host.append(panel)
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
 brief.innerHTML='<strong>'+(main.dataset.profile||words[4+ids.indexOf(id)])+'</strong><p>'+h[2].nextElementSibling.textContent+'</p>';
 brief.append(main.querySelector('section small').cloneNode(true));
 actions.before(brief);actions.append(request);
 if(main.querySelector('[data-evidence]'))actions.prepend(main.querySelector('[data-evidence]').cloneNode(true));
 if(id==='water')actions.prepend(main.querySelector('a[href^="/water-utility/"]').cloneNode(true));
 actions.after(nav);
 mapFor(id,host,labels,h[0].textContent);
 if(pilots[id])addModel(id,h[1]);
 compose(main,id,host,actions,brief,nav);
 if(spread[id]){
  main.dataset.spread=spread[id];
  if(spread[id]===2||spread[id]===4)host.parentElement.prepend(host);
  if(spread[id]===3)main.querySelector('.rf-title').append(brief);
  if(spread[id]===1)main.querySelector('.rf-title').append(nav);
 }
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
// A reading aid for the public model. Interactive cues never replace the underlying text.
(()=>{
 const page=document.querySelector('.rf-page main');
 if(!page)return;
 const id=page.querySelector('[data-bookmark]').dataset.bookmark;
 const flows={
 "water": [
  "Журнал ремонтов/Участок сети/Приоритет работ",
  "Repair log/Network district/Work priority"
 ],
 "twinmind": [
  "Рабочий случай/Аргументы эксперта/Проверка преемником",
  "Work case/Expert reasoning/Successor review"
 ],
 "business": [
  "Затраты/Вклад единицы/Порог объёма",
  "Costs/Unit contribution/Break-even volume"
 ],
 "superagent": [
  "Общий запрос/Разделение ролей/Проверка дублей",
  "Shared brief/Role assignment/Duplicate check"
 ],
 "archi": [
  "Профиль задач/Состав модулей/Стоимость задания",
  "Workload/Module mix/Cost per job"
 ],
 "matrix": [
  "Набор полей/Права роли/Список исключений",
  "Data fields/Role permissions/Exceptions"
 ],
 "decision": [
  "Решение/Аргументы/Повторная оценка",
  "Decision/Reasoning/Reassessment"
 ],
 "cide": [
  "Заказ/Две версии статуса/Расхождение",
  "Order/Two status records/Mismatch"
 ],
 "tourism": [
  "Отмена гостем/Ответ объекта/Подтверждение",
  "Guest cancellation/Host response/Confirmation"
 ],
 "energy": [
  "Показания/Поправка на нагрузку/Разница расхода",
  "Readings/Load adjustment/Usage delta"
 ],
 "role": [
  "Рабочая задача/Навык/Разрыв требований",
  "Task/Skill/Requirement gap"
 ],
 "aris": [
  "Перенос встречи/Зависимые задачи/Новый план",
  "Rescheduled event/Dependencies/Revised plan"
 ],
 "cranio": [
  "Наблюдение/Шкала комфорта/Полнота записи",
  "Observation/Comfort scale/Entry completeness"
 ],
 "fiohpr": [
  "Вопрос/Этическая оценка/Протокол проверки",
  "Question/Ethics review/Validation protocol"
 ],
 "dam": [
  "Архив показаний/Проверка инженером/Основания обследования",
  "Archived readings/Engineer review/Investigation basis"
 ],
 "kleos": [
  "Передача задачи/Ожидание/Причина задержки",
  "Handoff/Wait/Delay cause"
 ],
 "vita": [
  "Одна технология/Два сегмента/Стоимость обслуживания",
  "One technology/Two segments/Service cost"
 ],
 "nemt": [
  "Перенос поездки/Назначение машины/Пустой пробег",
  "Pickup change/Vehicle allocation/Empty miles"
 ],
 "executive": [
  "Выбор руководителя/Отклонённые варианты/Проверка преемником",
  "Executive choice/Rejected options/Successor review"
 ],
 "discovery": [
  "Регламент/Фактический путь/Узел задержки",
  "Procedure/Actual path/Bottleneck"
 ],
 "ai-audit": [
  "Риск/Требование/Ответственный",
  "Risk/Requirement/Owner"
 ],
 "passport": [
  "Задача покупателя/Доказательство/Путь к запросу",
  "Buyer need/Evidence/Inquiry route"
 ],
 "soma": [
  "Межсезонье/Работа и проживание/Загрузка по неделям",
  "Off season/Work and stay/Weekly occupancy"
 ],
 "trainmind": [
  "Задача с подсказкой/Повтор без помощи/Разбор ошибок",
  "Guided task/Unaided repeat/Error review"
 ],
 "circular": [
  "Исходный поток/Проверка качества/Баланс возврата",
  "Source flow/Quality check/Reuse balance"
 ],
 "duplication": [
  "Инструкция/Новая команда/Отклонения",
  "Playbook/New team/Deviations"
 ]
};
 const l=document.documentElement.lang;
 const model={ru:'Сценарий для проверки',en:'Scenario to test',de:'Prüfszenario',fr:'Scénario à tester',es:'Escenario a probar',pt:'Cenário a testar',tr:'Test senaryosu',zh:'待验证情景',ja:'検証シナリオ',ko:'검증 시나리오',hi:'परीक्षण परिदृश्य',ar:'سيناريو للاختبار'};
 const factors=[...page.querySelectorAll('section li')];
 const flow=document.createElement('div');flow.className='rfs-flow';
 const header=document.createElement('strong');header.textContent=model[l];flow.append(header);
 const nodes=document.createElement('ol');flow.append(nodes);
 const parts=l==='ru'||l==='en'?flows[id][Number(l==='en')].split('/'):[page.dataset.profile?.split(' · ').pop()||page.querySelector('.rf-title h2,main>h2').textContent,factors[0].textContent,factors[2].textContent];
 for(const text of parts){const step=document.createElement('li');step.textContent=text;nodes.append(step)}
 page.querySelector('.rf-brief').after(flow);
 const steps=[...page.querySelectorAll('.rf-steps button')];
 const group=page.querySelector('section ul');
 if(group&&steps.length===4){
  group.className='rf-index';
  for(const [i,step] of steps.entries()){
   const line=factors.find(li=>step.getAttribute('aria-label').endsWith('· '+li.textContent));
   if(!line)continue;
   const action=document.createElement('button');action.type='button';
   action.textContent='0'+(i+1)+'  '+line.textContent;
   action.onclick=()=>step.click();
   line.replaceChildren(action);group.append(line)
  }
  function highlight(){group.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',steps[i].getAttribute('aria-pressed')))}
  steps.forEach(b=>b.addEventListener('click',highlight));highlight()
 }
})();