// FIOHPR public experience. Edits stay in memory until reload.
(()=>{
const main=document.querySelector('main[data-exemplar="fiohpr"]');
if(!main)return;
const lang=document.documentElement.lang,ru=lang==='ru',t=(a,b)=>ru?a:b;
const dictionary=({
 "de": {
  "roles": [
   "Selbstständigkeit|Für mich sorgen|Den Tag organisieren|Selbst entscheiden|Zeit einteilen|Ordnung halten|Haushalt regeln|Geld verwalten|Zukunft planen",
   "Familie und Nahestehende|Sohn oder Tochter|Elternteil|Ehe- oder Lebenspartner|Bruder oder Schwester|Verwandte Person|Für Angehörige sorgen|Familienleben organisieren|Jüngere begleiten|Hilfe annehmen",
   "Freundschaft und Austausch|Freund|Gesprächspartner|Zuhörer|Ratgeber|Helfer|Treffen organisieren|Teil einer Gruppe|Streit schlichten|Menschen kennenlernen",
   "Beruf|Ausführende Person|Meister des Fachs|Fachkraft|Teammitglied|Selbstständig Arbeitende|Organisator|Führungskraft|Mentor|Experte|Berater|Ergebnis verantworten",
   "Unternehmertum und Führung|Unternehmer|Unternehmen gründen|Eigene Dienste verkaufen|Verhandlungen führen|Team aufbauen|Ressourcen verwalten|Produkte entwickeln|Schwierige Entscheidungen treffen",
   "Lernen und Entwicklung|Lernende Person|Studierende Person|Forscher|Beobachter|Experimentieren|Praktische Fähigkeiten erlernen|Lehrkraft|Erfahrung weitergeben",
   "Kreativität und Ausdruck|Ideengeber|Gestalter|Designer|Erfinder|Musiker|Künstler|Erzähler|Kreativarbeit organisieren|Ungewöhnliche Lösungen finden",
   "Bewegung und Aktivität|Fußgänger|Reisender|Fahrer|Spaziergänger|Körperlich arbeiten|Tanzen|Sport treiben|Bewegungsspiele spielen|Neue Orte erkunden",
   "Gesellschaft und Zusammenarbeit|Nachbar|Gemeinschaftsmitglied|Freiwillig helfen|Gemeinschaftsaktionen organisieren|Andere vertreten|An Projekten mitwirken|Veränderung anstoßen",
   "Lebensstil und Freiraum|Ausruhen|Spielen|Zum Vergnügen reisen|Freizeit genießen|Hobbys pflegen|Neues entdecken|Eigene Traditionen schaffen|Lebensstil wählen"
  ],
  "ui": [
   "Rollenbaum",
   "Zweig",
   "Rolle",
   "Rollenstatus",
   "Meine Wahl",
   "Hinzufügen",
   "Eigene Rolle",
   "Jetzt;Manchmal;Früher;Möchte ich;Gezwungenermaßen;Nein;Weiß nicht",
   "Offen;Wachstum;Reife;Pause;Bewusster Verzicht",
   "Was ist möglich?;Was interessiert mich?;Was brauche ich?"
  ]
 },
 "fr": {
  "roles": [
   "Autonomie|Prendre soin de moi|Organiser ma journée|Décider par moi-même|Gérer mon temps|Maintenir l’ordre|Gérer le quotidien|Gérer mon argent|Préparer mon avenir",
   "Famille et proches|Fils ou fille|Parent|Conjoint ou partenaire|Frère ou sœur|Membre de la famille|Prendre soin des proches|Organiser la vie familiale|Guider les plus jeunes|Accepter l’aide des proches",
   "Amitié et communication|Ami|Interlocuteur|Écouter|Donner conseil|Aider|Organiser des rencontres|Membre du groupe|Régler des conflits|Faire des rencontres",
   "Vie professionnelle|Exécutant|Maîtriser mon métier|Spécialiste|Équipier|Travailleur indépendant|Organisateur|Responsable|Mentor|Expert|Consultant|Répondre du résultat",
   "Entrepreneuriat et gestion|Entrepreneur|Créer mon entreprise|Vendre mes services|Négocier|Former une équipe|Gérer les ressources|Créer des produits|Prendre des décisions difficiles",
   "Apprentissage et développement|Élève|Étudiant|Chercheur|Observateur|Expérimenter|Acquérir un savoir-faire|Enseigner|Transmettre mon expérience",
   "Créativité et expression|Proposer des idées|Créateur|Designer|Inventeur|Musicien|Artiste|Conteur|Organiser la création|Trouver des solutions originales",
   "Mouvement et activité|Piéton|Voyageur|Conducteur|Aimer les promenades|Travailler physiquement|Danser|Faire du sport|Participer à des jeux actifs|Explorer de nouveaux lieux",
   "Vie collective|Voisin|Membre de la communauté|Bénévole|Organiser des actions collectives|Représenter les autres|Participer aux projets communs|Initier des changements",
   "Mode de vie et espace personnel|Me reposer|Jouer|Voyager pour le plaisir|Profiter de mon temps libre|Cultiver mes loisirs|Découvrir du nouveau|Créer mes traditions|Choisir mon mode de vie"
  ],
  "ui": [
   "Arbre des rôles",
   "Branche",
   "Rôle",
   "Rapport au rôle",
   "Mon choix",
   "Ajouter",
   "Mon rôle",
   "Maintenant;Parfois;Avant;Je souhaite;Par obligation;Non;Je ne sais pas",
   "Indécis;Croissance;Maturité;Pause;Renoncement choisi",
   "Qu’est-ce qui est possible ?;Qu’est-ce qui m’intéresse ?;De quoi ai-je besoin ?"
  ]
 },
 "es": {
  "roles": [
   "Autonomía|Cuidarme|Organizar mi día|Tomar decisiones propias|Gestionar mi tiempo|Mantener el orden|Resolver asuntos domésticos|Administrar mi dinero|Planificar mi futuro",
   "Familia y seres queridos|Hijo o hija|Padre o madre|Cónyuge o pareja|Hermano o hermana|Familiar|Cuidar a mis seres queridos|Organizar asuntos familiares|Orientar a los jóvenes|Aceptar ayuda de mis seres queridos",
   "Amistad y comunicación|Amigo|Interlocutor|Oyente|Consejero|Ayudante|Organizar encuentros|Miembro del grupo|Mediar en conflictos|Conocer gente",
   "Trabajo y profesión|Ejecutor|Dominar mi oficio|Especialista|Miembro del equipo|Trabajador independiente|Organizador|Responsable de equipo|Mentor|Experto|Consultor|Responder del resultado",
   "Emprendimiento y gestión|Emprendedor|Crear mi negocio|Vender mis servicios|Negociar|Crear un equipo|Gestionar recursos|Crear productos|Tomar decisiones difíciles",
   "Aprendizaje y desarrollo|Aprendiz|Estudiante|Investigador|Observador|Experimentar|Aprender habilidades prácticas|Docente|Transmitir experiencia",
   "Creatividad y expresión|Proponer ideas|Creador|Diseñador|Inventor|Músico|Artista|Narrador|Organizar el trabajo creativo|Encontrar soluciones originales",
   "Movimiento y actividad|Peatón|Viajero|Conductor|Amante de los paseos|Realizar trabajo físico|Bailar|Practicar deporte|Participar en juegos activos|Explorar nuevos lugares",
   "Sociedad y cooperación|Vecino|Miembro de la comunidad|Voluntario|Organizar actividades comunitarias|Representar a otros|Participar en proyectos comunes|Iniciar cambios",
   "Estilo de vida y espacio personal|Descansar|Jugar|Viajar por placer|Disfrutar del tiempo libre|Practicar aficiones|Explorar novedades|Crear tradiciones propias|Elegir mi estilo de vida"
  ],
  "ui": [
   "Árbol de roles",
   "Rama",
   "Rol",
   "Relación con el rol",
   "Mi elección",
   "Añadir",
   "Mi propio rol",
   "Ahora;A veces;Antes;Quiero;Por obligación;No;No sé",
   "Sin decidir;Crecimiento;Madurez;Pausa;Renuncia consciente",
   "¿Qué es posible?;¿Qué me interesa?;¿Qué recursos necesito?"
  ]
 },
 "pt": {
  "roles": [
   "Autonomia|Cuidar de mim|Organizar o meu dia|Decidir por mim|Gerir o tempo|Manter a ordem|Resolver questões domésticas|Gerir dinheiro|Planear o futuro",
   "Família e pessoas próximas|Filho ou filha|Pai ou mãe|Cônjuge ou parceiro|Irmão ou irmã|Familiar|Cuidar dos meus próximos|Organizar a vida familiar|Orientar os mais novos|Aceitar ajuda da família",
   "Amizade e comunicação|Amigo|Interlocutor|Ouvinte|Conselheiro|Ajudante|Organizar encontros|Membro do grupo|Mediar conflitos|Conhecer pessoas",
   "Trabalho e profissão|Executante|Dominar o ofício|Especialista|Membro da equipa|Trabalhador independente|Organizador|Líder|Mentor|Perito|Consultor|Responder pelo resultado",
   "Empreendedorismo e gestão|Empreendedor|Criar o meu negócio|Vender os meus serviços|Negociar|Formar uma equipa|Gerir recursos|Criar produtos|Tomar decisões difíceis",
   "Aprendizagem e desenvolvimento|Aprendiz|Estudante|Investigador|Observador|Experimentar|Adquirir competências práticas|Docente|Transmitir experiência",
   "Criatividade e expressão|Propor ideias|Criador|Designer|Inventor|Músico|Artista|Narrador|Organizar trabalho criativo|Encontrar soluções originais",
   "Movimento e atividade|Peão|Viajante|Condutor|Apreciador de passeios|Trabalhar fisicamente|Dançar|Praticar desporto|Participar em jogos ativos|Explorar novos locais",
   "Sociedade e cooperação|Vizinho|Membro da comunidade|Voluntário|Organizar iniciativas comunitárias|Representar os outros|Participar em projetos comuns|Iniciar mudanças",
   "Estilo de vida e espaço pessoal|Descansar|Jogar|Viajar por prazer|Desfrutar do tempo livre|Dedicar-me a passatempos|Explorar novidades|Criar tradições próprias|Escolher o meu estilo de vida"
  ],
  "ui": [
   "Árvore de papéis",
   "Ramo",
   "Papel",
   "Relação com o papel",
   "A minha escolha",
   "Adicionar",
   "O meu papel",
   "Agora;Às vezes;Antes;Quero;Por obrigação;Não;Não sei",
   "Indefinido;Crescimento;Maturidade;Pausa;Renúncia consciente",
   "O que é possível?;O que me interessa?;De que recursos preciso?"
  ]
 },
 "zh": {
  "roles": [
   "自主生活|照顾自己|安排一天|自主决策|管理时间|保持整洁|处理家务|管理金钱|规划未来",
   "家人与亲友|儿子或女儿|父母|配偶或伴侣|兄弟姐妹|亲属|照顾亲友|安排家庭事务|指导晚辈|接受亲友帮助",
   "友谊与交流|朋友|交谈者|倾听者|建议者|帮手|组织聚会|团体成员|调解争议|结识新朋友",
   "职业与工作|执行者|行家|专业人员|团队成员|独立工作者|组织者|领导者|导师|专家|顾问|对结果负责",
   "创业与管理|创业者|创办自己的企业|销售自己的服务|谈判者|组建团队|管理资源|开发新产品|做艰难决策",
   "学习与成长|学员|学生|研究者|观察者|实验者|掌握实践技能|教师|传授经验",
   "创作与表达|提出创意|创作者|设计师|发明家|音乐家|艺术家|讲故事的人|组织创作|寻找独特解法",
   "运动与活动|行人|旅行者|驾驶员|散步爱好者|从事体力劳动|跳舞|参加体育运动|参加运动游戏|探索新地点",
   "社会与合作|邻居|社区成员|志愿者|组织公共事务|代表他人利益|参与合作项目|发起变革",
   "生活方式与个人空间|休息|游戏|休闲旅行|享受闲暇|培养爱好|探索新事物|创造自己的传统|选择生活方式"
  ],
  "ui": [
   "角色树",
   "分支",
   "角色",
   "角色状态",
   "我的选择",
   "添加",
   "我的角色",
   "现在;有时;以前;想要;不得已;没有;不知道",
   "未定;成长;成熟;暂停;主动放弃",
   "目前能做什么？;什么让我感兴趣？;需要哪些资源？"
  ]
 },
 "ja": {
  "roles": [
   "自立|自分をいたわる|一日を計画する|自分で決める|時間を管理する|整理整頓する|家事をこなす|お金を管理する|将来を計画する",
   "家族と身近な人|息子・娘|親|配偶者・パートナー|きょうだい|親族|身近な人の世話をする|家族の予定を調整する|年下の人を導く|身近な人の助けを受ける",
   "友情と交流|友人|話し相手|聞き手|助言者|手伝い役|集まりを企画する|グループの一員|争いを仲裁する|新しい人と出会う",
   "仕事と職業|実行担当者|熟練者|専門職|チームの一員|独立して働く人|企画者|リーダー|指導役|専門家|コンサルタント|結果に責任を持つ",
   "起業と経営|起業家|自分の事業を立ち上げる|自分のサービスを売る|交渉役|チームを作る|資源を管理する|新製品を作る|難しい決断をする",
   "学びと成長|学習者|学生|研究者|観察者|実験者|実践的な技能を身につける|教師|経験を伝える",
   "創造と表現|発案者|創作者|デザイナー|発明家|音楽家|芸術家|語り手|創作活動を企画する|独自の解決策を探す",
   "運動と活動|歩行者|旅行者|運転者|散歩好き|肉体労働をする|踊る|スポーツをする|体を動かす遊びに参加する|新しい場所を探る",
   "社会と協力|隣人|地域の一員|ボランティア|地域活動を企画する|他者の利益を代表する|共同事業に参加する|変化を起こす",
   "暮らしと私的空間|休む|遊ぶ|楽しみのために旅をする|余暇を楽しむ|趣味に取り組む|新しいことを探る|自分の伝統を作る|生き方を選ぶ"
  ],
  "ui": [
   "役割の木",
   "枝",
   "役割",
   "役割との関係",
   "私の選択",
   "追加",
   "自分の役割",
   "今;時々;以前;希望する;やむを得ず;いいえ;分からない",
   "未定;成長;成熟;休止;自ら辞退",
   "今何ができるか？;何に興味があるか？;何が必要か？"
  ]
 },
 "ko": {
  "roles": [
   "자립|자신을 돌보기|하루 계획하기|스스로 결정하기|시간 관리하기|정리 정돈하기|집안일 해결하기|돈 관리하기|미래 계획하기",
   "가족과 가까운 사람|아들 또는 딸|부모|배우자 또는 동반자|형제자매|친척|가까운 사람 돌보기|가족 일 조율하기|어린 사람 이끌기|가까운 사람의 도움 받기",
   "우정과 소통|친구|대화 상대|경청자|조언자|조력자|모임 기획자|모임 구성원|갈등 중재자|새로운 사람 만나기",
   "일과 직업|실행자|숙련자|전문직 종사자|팀원|독립적으로 일하는 사람|기획자|관리자|멘토|전문가|컨설턴트|결과에 책임지기",
   "창업과 경영|기업가|사업 시작하기|내 서비스 판매하기|협상가|팀 구성하기|자원 관리하기|신제품 개발자|어려운 결정 내리기",
   "학습과 성장|학습자|학생|연구자|관찰자|실험자|실무 능력 익히기|교사|경험 전하기",
   "창의성과 표현|아이디어 제안자|창작자|디자이너|발명가|음악가|예술가|이야기꾼|창작 활동 기획자|독창적인 해결책 찾기",
   "움직임과 활동|보행자|여행자|운전자|산책 애호가|육체노동 하기|춤추기|운동하기|신체 놀이 참여하기|새로운 장소 탐색하기",
   "사회와 협력|이웃|공동체 구성원|자원봉사자|공동체 활동 기획자|다른 사람의 이익 대변하기|공동 프로젝트 참여자|변화 주도자",
   "생활 방식과 개인 공간|쉬기|놀기|즐거움을 위한 여행|여가 즐기기|취미 활동하기|새로운 것 탐색하기|나만의 전통 만들기|생활 방식 선택하기"
  ],
  "ui": [
   "역할 나무",
   "가지",
   "역할",
   "역할과의 관계",
   "나의 선택",
   "추가",
   "나만의 역할",
   "지금;가끔;이전;원함;어쩔 수 없이;아니요;모름",
   "미정;성장;성숙;휴식;스스로 포기",
   "지금 무엇이 가능한가요?;관심사는 무엇인가요?;무엇이 필요한가요?"
  ]
 },
 "tr": {
  "roles": [
   "Bağımsızlık|Kendime bakarım|Günümü düzenlerim|Kendi kararımı veririm|Zamanımı yönetirim|Düzeni korurum|Ev işlerini çözerim|Paramı yönetirim|Geleceği planlarım",
   "Aile ve yakınlar|Evlat|Ebeveyn|Eş veya partner|Kardeş|Akraba|Yakınlarımla ilgilenirim|Aile işlerini düzenlerim|Küçüklere rehber olurum|Yakınlarımdan yardım alırım",
   "Dostluk ve iletişim|Arkadaş|Sohbet arkadaşı|Dinleyici|Öğüt veren|Yardımcı|Buluşma düzenleyen|Grup üyesi|Arabulucu|Yeni insanlarla tanışırım",
   "İş ve meslek|Uygulayıcı|İşinin ustası|Uzman çalışan|Ekip üyesi|Bağımsız çalışan|Organizatör|Yönetici|Mentor|Alan uzmanı|Danışman|Sonuçtan sorumluyum",
   "Girişimcilik ve yönetim|Girişimci|Kendi işimi kurarım|Hizmetlerimi satarım|Müzakereci|Ekip kurarım|Kaynakları yönetirim|Yeni ürünler tasarlarım|Zor kararlar alırım",
   "Öğrenme ve gelişim|Öğrenen|Öğrenci|Araştırmacı|Gözlemci|Deney yapan|Pratik beceriler edinirim|Öğretmen|Deneyim aktarırım",
   "Yaratıcılık ve ifade|Fikir üreticisi|Yaratıcı|Tasarımcı|Mucit|Müzisyen|Sanatçı|Hikâye anlatıcısı|Yaratıcı işleri düzenleyen|Sıra dışı çözümler bulurum",
   "Hareket ve etkinlik|Yaya|Gezgin|Sürücü|Yürüyüş meraklısı|Fiziksel iş yaparım|Dans ederim|Spor yaparım|Hareketli oyunlara katılırım|Yeni yerler keşfederim",
   "Toplum ve ortak çalışmalar|Komşu|Topluluk üyesi|Gönüllü|Toplumsal etkinlik düzenleyen|Başkalarının çıkarlarını temsil ederim|Ortak projelere katılırım|Değişimi başlatırım",
   "Yaşam tarzı ve kişisel alan|Dinlenirim|Oyun oynarım|Keyif için seyahat ederim|Boş zamanın tadını çıkarırım|Hobilerimle uğraşırım|Yenilikleri araştırırım|Kendi geleneklerimi oluştururum|Yaşam tarzımı seçerim"
  ],
  "ui": [
   "Rol ağacı",
   "Dal",
   "Rol",
   "Rolle ilişkim",
   "Seçimim",
   "Ekle",
   "Kendi rolüm",
   "Şimdi;Bazen;Eskiden;İstiyorum;Mecburen;Hayır;Bilmiyorum",
   "Belirsiz;Gelişim;Olgunluk;Ara;Bilinçli vazgeçiş",
   "Şu an ne mümkün?;Neye ilgi duyuyorum?;Ne gerekiyor?"
  ]
 },
 "ar": {
  "roles": [
   "الاستقلالية|أعتني بنفسي|أنظم يومي|أتخذ قراراتي بنفسي|أدير وقتي|أحافظ على النظام|أدبر شؤون المنزل|أدير مالي|أخطط للمستقبل",
   "الأسرة والمقربون|ابن أو ابنة|أب أو أم|زوج أو شريك|أخ أو أخت|قريب|أرعى المقربين|أنظم شؤون الأسرة|أرشد الأصغر سنًا|أقبل مساعدة المقربين",
   "الصداقة والتواصل|صديق|محاور|مستمع|ناصح|مساعد|منظم لقاءات|عضو في مجموعة|وسيط في النزاعات|أتعرف إلى أشخاص جدد",
   "العمل والمهنة|منفذ|متقن لحرفتي|اختصاصي|عضو فريق|عامل مستقل|منظم|قائد|مرشد|خبير|مستشار|أتحمل مسؤولية النتيجة",
   "ريادة الأعمال والإدارة|رائد أعمال|أؤسس مشروعي|أبيع خدماتي|مفاوض|أبني فريقًا|أدير الموارد|أبتكر منتجات جديدة|أتخذ قرارات صعبة",
   "التعلم والتطور|متعلم|طالب|باحث|مراقب|مجرّب|أكتسب مهارات عملية|معلّم|أنقل خبرتي",
   "الإبداع والتعبير|صاحب أفكار|مبدع|مصمم|مخترع|موسيقي|فنان|راوي قصص|منظم أنشطة إبداعية|أجد حلولًا غير مألوفة",
   "الحركة والنشاط|ماشٍ|مسافر|سائق|محب للتنزه|أؤدي عملًا بدنيًا|أرقص|أمارس الرياضة|أشارك في ألعاب حركية|أستكشف أماكن جديدة",
   "المجتمع والتعاون|جار|عضو مجتمع|متطوع|منظم أنشطة مجتمعية|أمثل مصالح الآخرين|أشارك في مشاريع مشتركة|أبادر بالتغيير",
   "نمط الحياة والمساحة الشخصية|أستريح|ألعب|أسافر للمتعة|أستمتع بوقت الفراغ|أمارس هواياتي|أستكشف الجديد|أصنع تقاليدي|أختار أسلوب حياتي"
  ],
  "ui": [
   "شجرة الأدوار",
   "الفرع",
   "الدور",
   "علاقتي بالدور",
   "اختياري",
   "إضافة",
   "دوري الخاص",
   "الآن;أحيانًا;سابقًا;أرغب;اضطرارًا;لا;لا أعرف",
   "لم أحدد;نمو;نضج;توقف مؤقت;تخلٍّ واعٍ",
   "ما المتاح الآن؟;ما الذي يهمني؟;ما الموارد المطلوبة؟"
  ]
 },
 "hi": {
  "roles": [
   "आत्मनिर्भरता|अपना ख्याल रखना|दिन की योजना बनाना|स्वतंत्र निर्णय लेना|समय सँभालना|व्यवस्था रखना|घरेलू काम सँभालना|धन का प्रबंधन|भविष्य की योजना",
   "परिवार और प्रियजन|बेटा या बेटी|माता या पिता|जीवनसाथी या साथी|भाई या बहन|रिश्तेदार|प्रियजनों की देखभाल|पारिवारिक काम सँभालना|छोटों का मार्गदर्शन|प्रियजनों से मदद लेना",
   "मित्रता और संवाद|मित्र|बातचीत का साथी|श्रोता|सलाह देने वाला|सहायक|मुलाकातों का आयोजक|समूह का सदस्य|विवाद में मध्यस्थ|नए लोगों से मिलना",
   "काम और पेशा|कार्य निष्पादक|अपने काम में कुशल|पेशेवर|टीम सदस्य|स्वतंत्र कर्मी|आयोजक|प्रबंधक|मार्गदर्शक|विशेषज्ञ|परामर्शदाता|परिणाम की जिम्मेदारी लेना",
   "उद्यमिता और प्रबंधन|उद्यमी|अपना व्यवसाय शुरू करना|अपनी सेवाएँ बेचना|वार्ताकार|टीम बनाना|संसाधन सँभालना|नए उत्पाद बनाना|कठिन निर्णय लेना",
   "सीखना और विकास|शिक्षार्थी|विद्यार्थी|शोधकर्ता|पर्यवेक्षक|प्रयोगकर्ता|व्यावहारिक कौशल सीखना|शिक्षक|अनुभव बाँटना",
   "रचनात्मकता और अभिव्यक्ति|विचार देना|रचनाकार|डिज़ाइनर|आविष्कारक|संगीतकार|कलाकार|कथाकार|रचनात्मक कार्य का आयोजक|अनूठे समाधान खोजना",
   "गतिशीलता और गतिविधि|पैदल यात्री|यात्री|चालक|सैर का शौकीन|शारीरिक श्रम करना|नृत्य करना|खेलकूद करना|सक्रिय खेलों में भाग लेना|नई जगहें खोजना",
   "समाज और सहयोग|पड़ोसी|समुदाय का सदस्य|स्वयंसेवक|सामाजिक कार्य का आयोजक|दूसरों के हितों का प्रतिनिधित्व|साझा परियोजनाओं में भाग लेना|बदलाव शुरू करना",
   "जीवनशैली और निजी स्थान|आराम करना|खेलना|आनंद के लिए यात्रा करना|खाली समय का आनंद लेना|शौक पूरे करना|नई चीज़ें खोजना|अपनी परंपराएँ बनाना|जीवनशैली चुनना"
  ],
  "ui": [
   "भूमिकाओं का वृक्ष",
   "शाखा",
   "भूमिका",
   "भूमिका से संबंध",
   "मेरी पसंद",
   "जोड़ें",
   "मेरी अपनी भूमिका",
   "अभी;कभी-कभी;पहले;इच्छा है;मजबूरी में;नहीं;पता नहीं",
   "अनिर्णीत;विकास;परिपक्वता;विराम;स्वेच्छा से त्याग",
   "अभी क्या संभव है?;किसमें रुचि है?;कौन से संसाधन चाहिए?"
  ]
 }
})[lang];
const local=dictionary?.ui;
const catalog=dictionary?dictionary.roles.map(row=>{const [name,...items]=row.split('|');return [name,items]}):ru?[
 [
  "Самостоятельность",
  [
   "Забочусь о себе",
   "Организую свой день",
   "Принимаю самостоятельные решения",
   "Управляю временем",
   "Поддерживаю порядок",
   "Решаю бытовые вопросы",
   "Распоряжаюсь деньгами",
   "Планирую будущее"
  ]
 ],
 [
  "Семья и близкие",
  [
   "Сын или дочь",
   "Родитель",
   "Супруг или партнёр",
   "Брат или сестра",
   "Родственник",
   "Забочусь о близких",
   "Организую семейные дела",
   "Наставник младших",
   "Принимаю помощь от близких"
  ]
 ],
 [
  "Дружба и общение",
  [
   "Друг",
   "Собеседник",
   "Слушатель",
   "Советчик",
   "Помощник",
   "Организатор встреч",
   "Участник компании",
   "Посредник в спорах",
   "Знакомлюсь с новыми людьми"
  ]
 ],
 [
  "Работа и профессия",
  [
   "Исполнитель",
   "Мастер своего дела",
   "Специалист",
   "Сотрудник команды",
   "Самостоятельный работник",
   "Организатор",
   "Руководитель",
   "Наставник",
   "Эксперт",
   "Консультант",
   "Отвечаю за результат"
  ]
 ],
 [
  "Предпринимательство и управление",
  [
   "Предприниматель",
   "Создатель своего дела",
   "Продаю свои услуги",
   "Переговорщик",
   "Организатор команды",
   "Управляю ресурсами",
   "Автор новых продуктов",
   "Принимаю сложные решения"
  ]
 ],
 [
  "Обучение и развитие",
  [
   "Ученик",
   "Студент",
   "Исследователь",
   "Наблюдатель",
   "Экспериментатор",
   "Осваиваю практические навыки",
   "Преподаватель",
   "Передаю опыт"
  ]
 ],
 [
  "Творчество и самовыражение",
  [
   "Автор идей",
   "Создатель",
   "Дизайнер",
   "Изобретатель",
   "Музыкант",
   "Художник",
   "Рассказчик",
   "Организатор творчества",
   "Нахожу необычные решения"
  ]
 ],
 [
  "Движение и активность",
  [
   "Пешеход",
   "Путешественник",
   "Водитель",
   "Любитель прогулок",
   "Выполняю физическую работу",
   "Танцую",
   "Занимаюсь спортом",
   "Участник активных игр",
   "Исследую новые места"
  ]
 ],
 [
  "Общество и совместные дела",
  [
   "Сосед",
   "Участник сообщества",
   "Добровольный помощник",
   "Организатор общественных дел",
   "Представляю интересы других",
   "Участник совместных проектов",
   "Инициатор изменений"
  ]
 ],
 [
  "Образ жизни и личное пространство",
  [
   "Отдыхаю",
   "Играю",
   "Путешествую ради удовольствия",
   "Провожу свободное время с удовольствием",
   "Занимаюсь увлечениями",
   "Исследую новое",
   "Создаю собственные традиции",
   "Выбираю свой образ жизни"
  ]
 ]
]:[
 [
  "Independence",
  [
   "Self-care",
   "Organise my day",
   "Make my own decisions",
   "Manage time",
   "Keep things in order",
   "Handle household matters",
   "Manage money",
   "Plan for the future"
  ]
 ],
 [
  "Family and loved ones",
  [
   "Son or daughter",
   "Parent",
   "Spouse or partner",
   "Sibling",
   "Relative",
   "Care for loved ones",
   "Organise family matters",
   "Mentor younger relatives",
   "Accept help from loved ones"
  ]
 ],
 [
  "Friendship and communication",
  [
   "Friend",
   "Conversation partner",
   "Listener",
   "Adviser",
   "Helper",
   "Organise meetups",
   "Group member",
   "Mediate disputes",
   "Meet new people"
  ]
 ],
 [
  "Work and profession",
  [
   "Task performer",
   "Skilled practitioner",
   "Specialist",
   "Team member",
   "Independent worker",
   "Organiser",
   "Leader",
   "Mentor",
   "Expert",
   "Consultant",
   "Take responsibility for results"
  ]
 ],
 [
  "Entrepreneurship and management",
  [
   "Entrepreneur",
   "Start my own business",
   "Sell my services",
   "Negotiator",
   "Team organiser",
   "Manage resources",
   "Create new products",
   "Make difficult decisions"
  ]
 ],
 [
  "Learning and development",
  [
   "Learner",
   "Student",
   "Researcher",
   "Observer",
   "Experimenter",
   "Learn practical skills",
   "Teacher",
   "Pass on experience"
  ]
 ],
 [
  "Creativity and expression",
  [
   "Generate ideas",
   "Creator",
   "Designer",
   "Inventor",
   "Musician",
   "Artist",
   "Storyteller",
   "Organise creative work",
   "Find unusual solutions"
  ]
 ],
 [
  "Movement and activity",
  [
   "Pedestrian",
   "Traveller",
   "Driver",
   "Enjoy walking",
   "Do physical work",
   "Dancer",
   "Play sports",
   "Join active games",
   "Explore new places"
  ]
 ],
 [
  "Community and collaboration",
  [
   "Neighbour",
   "Community member",
   "Volunteer",
   "Organise community activities",
   "Represent others",
   "Join shared projects",
   "Initiate change"
  ]
 ],
 [
  "Lifestyle and personal space",
  [
   "Rest",
   "Play",
   "Travel for pleasure",
   "Enjoy leisure time",
   "Pursue hobbies",
   "Explore new things",
   "Create traditions",
   "Choose my lifestyle"
  ]
 ]
];
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n};
const panel=el('div',null,'fi');panel.lang=ru?'ru':'en';panel.dir='ltr';
const actions=main.querySelector('.rf-actions'),old=main.querySelector('.rf-jump');
const contact=actions.querySelector('a').href;
function ask(label){
 const a=el('a',label),dest=new URL(contact);
 dest.searchParams.set('product','FIOHPR / HUMAN POTENTIAL — '+label);a.href=dest.href;return a
}
function section(id,title,info){
 const s=el('section');s.id=id;s.tabIndex=-1;
 const h=el('h2',title);s.append(h);if(info)s.append(el('p',info));panel.append(s);return s
}
function fold(parent,name,body){
 const d=el('details');d.append(el('summary',name),el('p',body));parent.append(d);return d
}
const labels=t(['Управление','Профиль','Дерево ролей','Опыт','Практика','Институт','Участие'],['Control','Profile','Role tree','Case','Practice','Institute','Participate']);
const nav=el('nav',null,'fi-nav');
['control','profile','tree','case','practice','institute','join'].forEach((id,i)=>{const a=el('a',labels[i]);a.href='#'+id;nav.append(a)});
const intro=el('div',null,'fi-entry');
const mission=t('Институт развития и реализации человеческого потенциала','Human Potential Realization Institute');
intro.append(el('strong','FIOHPR  ·  '+mission),el('h2',t('Способность есть. Что мешает ею воспользоваться?','You have the ability. What stands between you and using it?')),el('p',t('Один и тот же человек может уверенно вести встречу утром и с трудом подбирать слова вечером. Что изменилось за день, если знания остались прежними?','A person can lead a meeting in the morning and struggle to find words by evening. If their knowledge has not changed, what has?')));
intro.append(el('p',t('Проект института исследует доступ к возможностям в конкретном состоянии. Человек сам выбирает нагрузку, роль и момент остановки. Участие в создании института открыто для обсуждения.','This proposed institute studies access to abilities in context. People choose their load, roles and when to stop. Founding participation is open for discussion.')));
const hero=main.querySelector('.rf-lead');
if(ru||lang==='en'){
 const copy=hero.querySelector('.rf-title');copy.querySelector('h2')?.remove();copy.append(intro);
 const primary=ask(t('Обсудить создание института','Discuss founding the institute'));primary.className='buy';actions.querySelector('a').replaceWith(primary);
 actions.querySelector('[data-bookmark]').setAttribute('aria-label',t('Сохранить архитектуру FIOHPR','Save FIOHPR architecture'));
}else panel.prepend(intro);
const origin=el('p',t('По словам основателя, специалисты годами наблюдали изменения у тысяч людей. Это источник исследовательских вопросов. Институт задуман для описания методов, сопоставления наблюдений и обучения специалистов. Подтверждения единого эффекта для всех нет.','The founder reports years of practice and observations involving thousands of people. These observations motivate research questions. The proposed institute would document methods, compare observations and train practitioners. A uniform effect has not been established.'));
panel.append(origin,nav);
const control=section('control',t('Управление открывает выбор','Control makes room for choice'),t('Измените две нижние ветви. Это качественный рисунок модели CONTROL / POTENTIAL. Он не вычисляет состояние человека.','Adjust both lower branches. This CONTROL / POTENTIAL sketch illustrates a concept. It does not calculate a person’s state.'));
const frame=el('div',null,'fi-split'),vector=el('div',null,'fi-vector'),controls=el('div');
control.append(frame);frame.append(vector,controls);
const pale='#f8efcd',mint='#90e4c8';
vector.innerHTML='<svg aria-hidden="true" viewBox="0 0 450 340"><g stroke="#568c83" fill="none" opacity=".5"><circle cx="225" cy="175" r="135"/><circle cx="225" cy="175" r="94"/><path d="M15 175H435M225 12V326" stroke-dasharray="3 6"/></g><g class="fan" stroke="'+mint+'" stroke-linecap="round"></g><path d="M225 175V39M215 51L225 36L235 51" fill="none" stroke="'+pale+'" stroke-width="4"/><g stroke="#ffac77" fill="none" stroke-linecap="round"><path d="M225 175L78 279"/><path d="M225 175L372 279"/><path d="M225 175V304M215 294L225 307L235 294"/></g><circle cx="225" cy="175" r="16" fill="'+pale+'"/><g fill="'+pale+'" font-size="18" text-anchor="middle"><text x="225" y="181" fill="#123630">0</text><text x="225" y="23">+</text><text x="56" y="295">I</text><text x="397" y="295">II</text><text x="225" y="330">−</text></g></svg>';
const sliders=[t('I · Дефицит активности','I · Activity deficit'),t('II · Неуправляемая активность','II · Uncontrolled activity')].map((label,i)=>{
 const wrap=el('label',label),v=el('input');v.type='range';v.min=0;v.max=2;v.step=1;v.value=i?1:2;wrap.append(v);controls.append(wrap);return v
});
const desc=el('p');desc.setAttribute('aria-live','polite');controls.append(desc,el('p',t('0 — стабилизация. Дальше можно отдыхать, держать фокус, действовать, менять роль или завершать действие. Выбирать спокойствие так же важно, как активность.','0 marks stabilisation. Rest, focus, action, switching roles and stopping become options. Calm is as much a choice as activity.')));
function draw(){
 const [a,b]=sliders.map(v=>+v.value);
 sliders.forEach(v=>v.setAttribute('aria-valuetext',t(['нет','умеренно','сильно'],['absent','moderate','strong'])[v.value]));
 const svg=vector.querySelector('svg'),fan=svg.querySelector('.fan');fan.replaceChildren();
 const limit=Math.max(a,b);
 for(let i=-5;i<=5;i++){
 const ray=document.createElementNS(svg.namespaceURI,'path');
 ray.setAttribute('d','M225 175 Q225 120 '+(225+i*[35,20,8][limit]+(a-b)*12)+' '+(50+Math.abs(i)*9+limit*22));
 ray.setAttribute('stroke-width',i%2?2:5);ray.setAttribute('opacity','.7');ray.setAttribute('fill','none');fan.append(ray)
 }
 svg.querySelectorAll('g:nth-of-type(3) path').forEach((p,i)=>p.setAttribute('stroke-width',[1+5*a,1+5*b,1+3*limit][i]));
 svg.querySelector('svg>circle').setAttribute('r',limit===0?23:16);
 desc.textContent=!limit?t('Веер раскрыт. Выбор возможен без требования постоянной активности.','The fan opens. Choice does not require constant activity.'):a>b?t('Слева преобладает дефицит. В модели труднее начать действие.','The left branch dominates. Starting an activity is harder in this model.'):b>a?t('Справа преобладает импульсивность. В модели труднее остановиться и переключиться.','The right branch dominates. Stopping and switching are harder in this model.'):t('Две ветви ограничивают выбор одновременно. Нижняя ось показывает сужение возможностей.','Both branches restrict choice. The lower axis represents a narrower range of options.')
}
sliders.forEach(v=>v.oninput=draw);draw();
const profile=section('profile',t('Один человек, разные оси','One person, many dimensions'),t('HUMAN POTENTIAL TRANSITION SYSTEMS · Концептуальная шкала −10…+10. Это учебный пример, без диагностической валидации и без пересчёта в BSI. Слева — расход и компенсация, в центре — устойчивость, справа — расширение выбора.','HUMAN POTENTIAL TRANSITION SYSTEMS · A conceptual −10…+10 scale. This example is not validated for diagnosis or convertible to BSI. Left means depletion or compensation, centre means stability, right means broader choice.'));
const axes=t('Самочувствие|Настроение|Функциональное состояние|Физическая выносливость|Когнитивная нагрузка|Физическая нагрузка|Психическая нагрузка|Эмоциональная нагрузка|Ясность мышления|Концентрация|Спокойствие|Управляемость раздражительности|Восстановление|Творческая активность|Профессиональные возможности|Социальные возможности|Качество отношений|Ролевой профиль|Экономическая продуктивность, если применимо','Wellbeing|Mood|Functional state|Physical endurance|Cognitive load|Physical load|Mental load|Emotional load|Clarity|Concentration|Calm|Managing irritability|Recovery|Creativity|Professional opportunities|Social opportunities|Relationships|Role profile|Economic productivity where applicable').split('|');
const axisBox=el('div',null,'fi-axes'),more=el('details');
more.append(el('summary',t('Ещё 15 осей','15 more dimensions')));
profile.append(el('strong',t('Демонстрационные значения · ○ было → ● стало','Illustrative values · ○ before → ● after')),axisBox,more);
const examples={9:[-4,1],12:[-2,0],13:[0,3],17:[-1,1]};
const prompts=t(['В разговоре трудно удерживать нить. Что меняется в роли слушателя при меньшем числе отвлечений?','После нагрузки нужен перерыв. Удаётся ли наставнику вернуться к задаче после паузы?','На поиск вариантов не хватает ресурса. Появляется ли у автора возможность рассмотреть ещё одно решение?','Две роли конкурируют за время. Может ли человек осознанно прервать одну задачу и вернуться к другой?'],['A conversation is hard to follow. Can a listener stay engaged with fewer distractions?','A break is needed after effort. Can a mentor resume the task after resting?','There is little room for alternatives. Can a creator explore another option?','Two roles compete for time. Can a person pause one task and return to the other?']);
const sample=Object.keys(examples).map(Number);
[...sample,...axes.map((_,i)=>i).filter(i=>!examples[i])].forEach((i,n)=>{
 const row=el('details'),sum=el('summary'),bar=el('span',null,'fi-bar'),v=examples[i];row.className='fi-row';
 sum.append(el('span',axes[i]),bar,el('b',v?v.join(' → '):'—'));
 if(v)v.forEach((x,j)=>{const mark=el('i');mark.style.left=(x+10)*5+'%';mark.className=j?'after':'';bar.append(mark)});
 row.append(sum,el('p',prompts[n]||t('Данных нет. Для сопоставления сначала нужны выбранная роль, одинаковая задача, нагрузка и критерий наблюдения.','No observations yet. First specify the role, a comparable task and load, and an observation criterion.')));
 (v?axisBox:more).append(row)
});
const tree=section('tree',local?local[0]:t('Дерево человеческого потенциала','Tree of human potential'),t('Корни — условия и ограничения. Ствол — устойчивость и управление. Выберите плод или ветвь, затем примеряйте роль. Развивать каждую роль не требуется.','Roots represent conditions and constraints. The trunk stands for stability and control. Choose a fruit or a branch to try on a role. Developing every role is optional.'));
tree.append(el('strong',t('10 ветвей · 86 исходных ролей · CRANIO Personal Navigator T0 v0.2','10 branches · 86 original roles · CRANIO Personal Navigator T0 v0.2')));
const spread=el('div',null,'fi-split'),canopy=el('div',null,'fi-canopy'),editor=el('div',null,'fi-editor');
tree.append(spread);spread.append(canopy,editor);
function treePicture(){
 const points=[[85,255],[100,155],[155,76],[244,60],[339,110],[405,191],[379,281],[289,212],[195,170],[193,285]];
 let svg='<svg viewBox="0 0 490 440" aria-hidden="true"><path d="M198 408Q253 366 232 221L256 151Q245 353 287 408Q245 390 198 408" fill="#705034"/>';
 for(let i=0;i<13;i++)svg+='<path d="M244 370Q'+(208+i*6)+' 400 '+(96+i*25)+' '+(408+i%3*9)+'" fill="none" stroke="#927451" stroke-width="3"/>';
 const fruit=[];
 points.forEach(([x,y],i)=>{
 svg+='<path d="M244 '+(355-y*.23)+'Q'+(x*.4+148)+' '+(y+80)+' '+x+' '+y+'" fill="none" stroke="#735434" stroke-width="8" stroke-linecap="round"/>';
 const colors=['#245544','#437556','#55834c','#165248','#456937'];
 svg+='<circle cx="'+x+'" cy="'+y+'" r="50" fill="'+colors[i%5]+'"/>';
 for(let j=0;j<25;j++){
  const a=j*2.4,r=27+j%4*6;
  svg+='<circle cx="'+(x+Math.cos(a)*r)+'" cy="'+(y+Math.sin(a)*r)+'" r="14" fill="'+colors[i%5]+'"/>'
 }
 svg+='<text x="'+x+'" y="'+(y+6)+'" text-anchor="middle" fill="white" font-size="18" font-weight="bold">'+(i+1)+'</text>';
 catalog[i][1].forEach((_,j)=>{const a=2*Math.PI*j/catalog[i][1].length;fruit.push([i,j,x+Math.cos(a)*34,y+Math.sin(a)*34])})
 });
 return [svg+'</svg>',fruit]
}
const [drawing,points]=treePicture();canopy.innerHTML=drawing;
function select(name,options){
 const wrap=el('label',name),s=el('select');
 options.forEach((label,i)=>s.add(new Option(label,i)));
 wrap.append(s);editor.append(wrap);return s
}
const branch=select(local?local[1]:t('Ветвь','Branch'),catalog.map(([n],i)=>(i+1)+' · '+n)),role=select(local?local[2]:t('Роль','Role'),[]);
const stateNames=local?local[7].split(';'):t(['Сейчас','Иногда','Раньше','Хочу','Вынужденно','Нет','Не знаю'],['Now','Sometimes','Previously','Want to','Obliged','No','Unsure']);
const status=select(local?local[3]:t('Отношение к роли','Role status'),stateNames);
const stage=select(local?local[4]:t('Мой выбор','My choice'),local?local[8].split(';'):t(['Не определено','Рост','Зрелость','Пауза','Осознанный отказ'],['Undecided','Growth','Maturity','Pause','Deliberate refusal']));
const questions=local?local[9].split(';'):t(['Что доступно сейчас?','Что интересно?','Какие ресурсы нужны?'],['What is accessible now?','What interests you?','Which resources are needed?']);
const fields=questions.map(q=>{const input=el('input');input.maxLength=160;input.placeholder=q;input.setAttribute('aria-label',q);editor.append(input);return input});
const form=el('form'),custom=el('input'),add=el('button',local?local[5]:t('Добавить','Add'));
custom.placeholder=local?local[6]:t('Моя роль','My own role');custom.setAttribute('aria-label',custom.placeholder);custom.maxLength=70;form.append(custom,add);editor.append(form);
const saved=new Map(),buttons=new Map();
const key=()=>branch.value+'-'+role.value;
function change(){
 saved.set(key(),[status.value,stage.value,...fields.map(f=>f.value)]);
 const fruit=buttons.get(key());if(fruit){fruit.dataset.stage=stage.value;fruit.title=role.selectedOptions[0].text+' · '+stage.selectedOptions[0].text}
}
function show(){
 const [v,w,...values]=saved.get(key())||['6','0'];
 status.value=v;stage.value=w;fields.forEach((f,i)=>f.value=values[i]||'');
 buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===key())))
}
function pick(i,j){
 branch.value=String(i);role.replaceChildren();catalog[i][1].forEach((name,k)=>role.add(new Option(name,k)));
 role.value=String(j);show()
}
for(const [i,j,x,y] of points){
 const b=el('button',null,'fruit');b.type='button';b.title=catalog[i][1][j];b.setAttribute('aria-label',b.title);
 b.style.left=(x/4.9)+'%';b.style.top=(y/4.4)+'%';
 b.tabIndex=-1;b.onclick=()=>{pick(i,j);role.focus({preventScroll:true})};
 buttons.set(i+'-'+j,b);canopy.append(b)
}
branch.onchange=()=>pick(+branch.value,0);role.onchange=show;
[status,stage,...fields].forEach(f=>f.oninput=change);
form.onsubmit=e=>{e.preventDefault();const name=custom.value.trim();if(!name)return;const n=+branch.value;const list=catalog[n][1];if(!list.includes(name))list.push(name);pick(n,list.indexOf(name));custom.value='';role.focus()};
pick(5,2);
tree.append(el('small',t('Примерочная ролей · Цвет и форма плода показывают ваш выбор, не оценку личности. Свои роли доступны в списке ветви. Записи остаются только на этой странице до перезагрузки. Закладка сохраняет архитектуру отдельно.','Role fitting · Fruit colour and shape show your choices, not a personal score. Custom roles appear in the branch list. Entries last until reload. The bookmark saves the architecture separately.')));

// Manifesto 0. Only the question index changes. No personal answers collected.
{
 const translations={
 "ru": [
  "Кто я?",
  "Архитектура осознанной любви",
  "Сначала исследуйте себя. Затем можно обратиться к другим людям, ролям, культуре, знаниям и деятельности. Любовь возможна, но не обязательна.",
  "Узнал;Исследовал;Разобрался;Понял;Оценил;Полюбил",
  "Что я замечаю в себе?;Что мне любопытно исследовать?;Что я отличаю от чужих ожиданий?;Как я понимаю свой выбор?;Что я ценю и почему?;Что я чувствую, если разрешаю себе любой ответ?",
  "Раскрыть ценность",
  "Исследовать основания оценки"
 ],
 "en": [
  "Who am I?",
  "The architecture of conscious love",
  "Start with yourself. Then explore other people, roles, culture, knowledge and activities. Love is possible, never required.",
  "Discover;Explore;Distinguish;Understand;Appreciate;Love",
  "What do I notice about myself?;What am I curious about?;What can I separate from others’ expectations?;How do I understand my choice?;What do I value and why?;What do I feel when any answer is welcome?",
  "Discover value",
  "Explore the grounds for my judgement"
 ],
 "fr": [
  "Qui suis-je ?",
  "L’architecture de l’amour conscient",
  "Commencez par vous, puis explorez les autres, les rôles, la culture, les savoirs et les activités. Aimer reste une possibilité libre.",
  "Découvrir;Explorer;Distinguer;Comprendre;Apprécier;Aimer",
  "Que remarqué-je en moi ?;Que voudrais-je explorer ?;Que puis-je distinguer des attentes des autres ?;Comment comprendre mon choix ?;À quoi est-ce que je tiens et pourquoi ?;Que ressens-je si toute réponse est permise ?",
  "Découvrir la valeur",
  "Revenir aux raisons de mon jugement"
 ],
 "de": [
  "Wer bin ich?",
  "Architektur bewusster Liebe",
  "Beginnen Sie bei sich selbst. Erkunden Sie dann andere Menschen, Rollen, Kultur, Wissen und Tätigkeiten. Liebe bleibt eine freie Möglichkeit.",
  "Entdecken;Erkunden;Unterscheiden;Verstehen;Wertschätzen;Lieben",
  "Was fällt mir an mir auf?;Was möchte ich erkunden?;Was lässt sich von fremden Erwartungen trennen?;Wie verstehe ich meine Wahl?;Was schätze ich und warum?;Was fühle ich, wenn jede Antwort erlaubt ist?",
  "Wert entdecken",
  "Gründe meines Urteils erkunden"
 ],
 "es": [
  "¿Quién soy?",
  "Arquitectura del amor consciente",
  "Empieza por ti. Luego explora a otras personas, roles, cultura, conocimientos y actividades. Amar es una posibilidad libre.",
  "Descubrir;Explorar;Distinguir;Comprender;Valorar;Amar",
  "¿Qué observo en mí?;¿Qué me da curiosidad?;¿Qué puedo separar de las expectativas ajenas?;¿Cómo entiendo mi elección?;¿Qué valoro y por qué?;¿Qué siento si toda respuesta es válida?",
  "Descubrir el valor",
  "Explorar las razones de mi valoración"
 ],
 "pt": [
  "Quem sou eu?",
  "Arquitetura do amor consciente",
  "Comece por si. Depois explore outras pessoas, papéis, cultura, conhecimentos e atividades. Amar é uma possibilidade livre.",
  "Descobrir;Explorar;Distinguir;Compreender;Valorizar;Amar",
  "O que percebo em mim?;O que desperta a minha curiosidade?;O que consigo separar das expectativas alheias?;Como entendo a minha escolha?;O que valorizo e porquê?;O que sinto se qualquer resposta for possível?",
  "Descobrir o valor",
  "Explorar as razões da minha avaliação"
 ],
 "ar": [
  "من أنا؟",
  "هندسة الحب الواعي",
  "ابدأ بنفسك ثم استكشف الآخرين والأدوار والثقافة والمعرفة والأنشطة. الحب احتمال وليس واجبًا.",
  "الاكتشاف;الاستكشاف;التمييز;الفهم;التقدير;الحب",
  "ماذا ألاحظ في نفسي؟;ما الذي يثير فضولي؟;ما الذي أميزه عن توقعات الآخرين؟;كيف أفهم اختياري؟;ماذا أقدّر ولماذا؟;ماذا أشعر حين تكون كل الإجابات مقبولة؟",
  "اكتشاف القيمة",
  "استكشاف أسباب التقييم"
 ],
 "zh": [
  "我是谁？",
  "自觉之爱的架构",
  "先认识自己，再探索他人、角色、文化、知识和活动。爱是一种可能，没有义务。",
  "发现;探索;辨析;理解;珍视;爱",
  "我注意到自己的哪些特点？;什么让我好奇？;哪些想法可以与他人的期待区分开？;我如何理解自己的选择？;我珍视什么，为什么？;如果任何答案都可以，我有什么感受？",
  "发现价值",
  "追溯评价依据"
 ],
 "ja": [
  "私は誰か？",
  "自覚的な愛の構造",
  "まず自分自身から。次に他者、役割、文化、知識、活動へ。愛は可能性の一つであり、義務ではありません。",
  "知る;探る;見分ける;理解する;価値を認める;愛する",
  "自分について何に気づくか？;何を探ってみたいか？;他人の期待と区別できるものは何か？;自分の選択をどう理解するか？;何をなぜ大切にするか？;どんな答えでもよいとしたら何を感じるか？",
  "価値を発見する",
  "判断の根拠をたどる"
 ],
 "ko": [
  "나는 누구인가?",
  "의식적인 사랑의 구조",
  "자신에서 시작해 다른 사람과 역할, 문화, 지식, 활동을 탐색하세요. 사랑은 가능성이며 의무가 아닙니다.",
  "발견;탐구;구별;이해;가치 인식;사랑",
  "나에게서 무엇을 발견하는가?;무엇이 궁금한가?;다른 사람의 기대와 구별할 수 있는 것은 무엇인가?;내 선택을 어떻게 이해하는가?;무엇을 왜 소중히 여기는가?;어떤 답도 괜찮다면 무엇을 느끼는가?",
  "가치 발견",
  "판단의 근거 탐색"
 ],
 "tr": [
  "Ben kimim?",
  "Bilinçli sevginin mimarisi",
  "Kendinizden başlayın. Ardından insanları, rolleri, kültürü, bilgiyi ve etkinlikleri keşfedin. Sevgi bir olasılıktır, zorunluluk değildir.",
  "Tanı;Araştır;Ayırt et;Anla;Değer ver;Sev",
  "Kendimde ne fark ediyorum?;Neyi merak ediyorum?;Neyi başkalarının beklentilerinden ayırabilirim?;Seçimimi nasıl anlıyorum?;Neye neden değer veriyorum?;Her yanıt mümkünse ne hissediyorum?",
  "Değeri keşfet",
  "Yargımın temelini araştır"
 ],
 "hi": [
  "मैं कौन हूँ?",
  "सजग प्रेम की संरचना",
  "पहले स्वयं को जानें। फिर दूसरे लोगों, भूमिकाओं, संस्कृति, ज्ञान और गतिविधियों को समझें। प्रेम एक संभावना है, बाध्यता नहीं।",
  "जानना;खोजना;परखना;समझना;महत्त्व पहचानना;प्रेम करना",
  "मैं अपने बारे में क्या देखता हूँ?;मेरी जिज्ञासा किसमें है?;दूसरों की अपेक्षाओं से अलग क्या है?;मैं अपनी पसंद को कैसे समझता हूँ?;मेरे लिए क्या महत्त्वपूर्ण है और क्यों?;यदि कोई भी उत्तर स्वीकार्य हो तो मुझे कैसा लगता है?",
  "मूल्य खोजें",
  "मूल्यांकन का आधार समझें"
 ]
};
 const [who,heading,explanation,steps,prompts,forward,reverse]=translations[lang]||translations.en;
 const scene=el('section',null,'fi-reflect'),direction=el('button',reverse),question=el('p'),strip=el('div');
 scene.id='reflection';scene.lang=lang;scene.dir=lang==='ar'?'rtl':'ltr';
 scene.append(el('small','00 · '+heading),el('h2',who),el('p',explanation),direction,strip,question);
 direction.type='button';question.setAttribute('aria-live','polite');
 let backward=false;
 const questions=prompts.split(';');
 const tabs=steps.split(';').map((word,i)=>{
  const b=el('button',word);b.type='button';
  b.onclick=()=>{tabs.forEach(x=>x.setAttribute('aria-pressed',String(b===x)));question.textContent=questions[i]};
  return b
 });
 function renderQuestions(){
  const order=backward?tabs.slice().reverse():tabs;
  direction.textContent=(backward?'→ ':'← ')+(backward?forward:reverse);
  strip.replaceChildren(...order);order[0].click()
 }
 direction.onclick=()=>{backward=!backward;renderQuestions()};
 renderQuestions();
 if(ru||lang==='en')panel.append(scene);else actions.after(scene)
}
const story=section('case',t('Когда меняется доступ к работе','When access to work changes'),t('Личное свидетельство из архива практики, запись H075 от 27.09.2026. Дата относится к рассказу. Это не датированный эксперимент, не норма рабочего дня и не прогноз для других людей.','Personal account in practice archive entry H075, 27 September 2026. The date belongs to the account. This is neither a measured experiment nor a recommended schedule or forecast.'));
const bars=el('div',null,'fi-bars');
for(const [label,range,width] of [[t('Раньше · туман и истощение','Earlier · fog and fatigue'),'3–4',33],[t('Позднее · ясность и работа с несколькими идеями','Later · clarity and several lines of thought'),'8–12',100]]){
 const b=el('p',label);b.append(el('b',' · '+range+t(' ч/день',' h/day')));const stripe=el('i');stripe.style.width=width+'%';b.append(stripe);bars.append(b)
}
story.append(bars,el('p',t('Автор описывает переход от компенсации и расхода ресурса к более длительной ясной работе и созданию новых идей. Чтобы оценить изменение, нужны сопоставимые задачи, записи нагрузки, отдыха и восстановления. Причину по этому рассказу определить нельзя.','The author describes a shift from compensation and depletion to sustained clarity and generating ideas. Evaluation would require comparable tasks, records of workload, rest and recovery. This account cannot establish causation.')));
const practice=section('practice',t('От наблюдения к проверяемому подходу','From observation to a testable approach'),t('На одной задаче исследователь сравнивает исходное и повторное наблюдение. Сам человек определяет, что для него важно и когда прекратить участие.','A researcher compares an initial and repeat observation on the same task. The person chooses what matters and when to stop.'));
const lanes=el('div',null,'fi-lanes');practice.append(lanes);
function lane(title,items){
 const d=el('div');d.append(el('strong',title));items.forEach(([name,body])=>fold(d,name,body));lanes.append(d)
}
lane(t('Человек','Person'),[
 ['ACTUAL HUMAN → HUMAN STATE',t('История и накопленные компенсации, структурная организация, условия жизни. Какая задача доступна сегодня?','History, accumulated compensations, structural organisation and living conditions. Which task is accessible today?')],
 ['HUMAN CAPACITY → ROLE VECTOR CAPACITY',t('Что ограничивает доступ к состоянию? Выбор подхода, наблюдаемое изменение и ресурс на конкретную роль. Учесть конкуренцию ролей, поддержание и восстановление.','What limits state access? Choose an approach, observe change and consider the resources, competing roles, maintenance and recovery involved.')],
 ['ROLE AWARENESS → ROLE NAVIGATION',t('Распознать роль, примерить её, выбрать переход или паузу.','Notice the role, try it on and choose a transition or a pause.')],
 ['ROLE LITERACY → ROLE FLUENCY → ROLE PRESENCE',t('Понимать требования, адаптироваться, переключаться и оставаться в выбранной роли.','Understand demands, adapt, switch and stay present in a chosen role.')],
 ['REALIZATION → EXPANDED HUMAN POTENTIAL',t('Какие возможности человек смог использовать и что теперь выбирает?','What became available, and what does the person now choose?')]
]);
lane(t('Институт · проект цикла','Institute · proposed cycle'),[
 [t('Практика → описание','Practice → description'),t('Собрать наблюдения, разграничить принципы, подходы, методы и технологии.','Collect observations and distinguish principles, approaches, methods and technologies.')],
 [t('Протокол → исходное состояние','Protocol → baseline'),t('Определить цель, условия, согласие, специалиста, параметры и критерии пересмотра.','Define a goal, conditions, consent, practitioner, measures and review criteria.')],
 [t('Повторение → изменение','Repetition → change'),t('При сопоставимых условиях повторить оценку. Зафиксировать разницу, отсутствие изменений и альтернативные объяснения.','Repeat under comparable conditions. Record differences, null observations and alternative explanations.')],
 [t('Анализ → публикация','Analysis → publication'),t('Проверить качество данных и ограничения, обсудить результаты и согласовать обезличенное раскрытие.','Review quality and limitations, discuss findings and agree on anonymised disclosure.')],
 [t('Обучение → новая проверка','Training → reassessment'),t('Подготовить специалистов и пересмотреть метод после независимого повторения.','Train practitioners and revise the method after independent replication.')]
]);
fold(practice,'PRIMORDIS / CRANIO SYSTEMS',t('Исходный физический контур практики. Исследуется возможная связь организации головы и позвоночника, компенсаций и состояния. Программу и оценку до и после определяет квалифицированный специалист в пределах компетенций.','The physical practice explores possible links between head and spine organisation, compensations and state. Qualified practitioners define the programme and before-and-after assessment within their remit.'));
fold(practice,'HUMAN ELECTRICAL ORGANIZATION',t('Отдельный исследовательский вопрос о связи биоэлектрических характеристик с состоянием. Его нельзя сводить к одному сигналу или использовать как готовое объяснение поведения.','A separate question about bioelectrical characteristics and state. A single signal cannot stand in for the whole person or explain behaviour by itself.'));
fold(practice,t('Что войдёт в библиотеку протоколов','Proposed protocol library'),t('Кому подходит подход, при каких ограничениях и условиях, каково исходное состояние, последовательность действий специалиста, измерения, контроль, пересмотр и обучение. Это план документации. Защищённые методы и инструкции вмешательства не публикуются.','Eligibility, conditions, baseline, professional workflow, measurements, monitoring, review and training. This is a documentation plan. Proprietary methods and intervention instructions are excluded.'));
const institution=section('institute',t('Шесть проектируемых лабораторий','Six proposed laboratories'),t('Как превратить единичное наблюдение в знание, которое можно проверить и передать? Лаборатории ниже — проект распределения задач.','How can one observation become knowledge others can test and teach? These labs represent proposed responsibilities.'));
const labs=el('div',null,'fi-labs');institution.append(labs);
['Human State Lab','Human Capacity Lab','Role Research & Education Lab','Measurement & Data Lab','Human Electrical Research Lab','Methods & Practice Lab'].forEach((name,i)=>{
 const card=el('div');card.append(el('b',name),el('p',t(['Контекст состояния и доступ к действию','Нагрузка, адаптация и восстановление','Освоение ролей и обучение специалистов','Сопоставимость измерений и защита данных','Биоэлектрические характеристики и пределы интерпретации','Описание практики и повторяемость протоколов'],['State context and access to action','Workload, adaptation and recovery','Role learning and professional training','Comparable measures and data protection','Bioelectrical characteristics and interpretation limits','Practice descriptions and protocol reproducibility'])[i]));labs.append(card)
});
fold(institution,'Human State Twin / Human Twin',t('Предлагаемая последовательность разработки. Онтология и общее семантическое ядро задают смысл измерений. Граф состояний может стать основой модели человека и ИИ-сопровождения. Далее нужны исследовательская проверка, обучение и оценка переносимости.','Proposed sequence. Ontology and shared semantics define the measurements. A state graph could support a human model and AI assistance. Research, training and transfer evaluation must follow.'));
institution.append(el('p',t('Институт симметрии — самостоятельное направление структурной организации человека. В центре FIOHPR — доступность действий, управление состоянием и свобода выбора ролей.','The Institute of Symmetry is a separate direction focused on human structural organisation. FIOHPR examines access to action, state regulation and freedom to choose roles.')));
const join=section('join',t('Какую часть института вы хотите создать?','What would you like to help build?'),t('Проект опирается на практику отдельных специалистов. Юридическая институция, открытый набор и действующие лаборатории не заявлены. Первый шаг — обсуждение задачи, вклада, ответственности и доступа к результатам.','This proposal draws on individual practitioners’ experience. It does not claim an operating institution, active recruitment or established laboratories. First agree goals, contributions, responsibilities and access to results.'));
const paths=t([
 ['Учредитель','Обсудить создание института','Миссия, управление, границы полномочий и дорожная карта.'],
 ['Меценат','Обсудить финансирование программы','Выбор направления, критерии отчёта и общественный результат.'],
 ['Исследователь','Обсудить исследовательский вопрос','Дизайн наблюдения, этическая оценка и условия публикации.'],
 ['Специалист','Обсудить описание практики','Карта метода, границы применения и требования к обучению.'],
 ['Партнёр','Обсудить заказ проекта','Задача, проверяемый результат и порядок приёмки.'],
 ['Участник','Участвовать в исследовательской программе','Запросить сведения о возможном наборе. Это не запись в исследование.'],
 ['Владелец интеллектуальных активов','Обсудить приобретение или лицензию','Проверить перечень материалов, правообладание, допустимую адаптацию и ограничения передачи.']
],[
 ['Founder','Discuss founding the institute','Mission, governance, responsibilities and roadmap.'],
 ['Patron','Discuss programme funding','Research scope, reporting criteria and public benefit.'],
 ['Researcher','Discuss a research question','Study design, ethics and publication conditions.'],
 ['Practitioner','Discuss documenting practice','Method scope, limitations and training requirements.'],
 ['Partner','Discuss commissioning a project','Scope, testable result and acceptance process.'],
 ['Participant','Ask about research participation','Request information about possible recruitment. This is not enrolment.'],
 ['IP owner','Discuss acquisition or licensing','Verify materials, ownership, adaptation rights and transfer restrictions.']
]);
paths.forEach(([name,label,body])=>fold(join,name,body).append(ask(label)));
join.append(el('p',t('Потенциальная ценность — более осознанный выбор для человека, сопоставимые наблюдения для науки, обучение специалистов и возможность совместной разработки. Экономика зависит от стоимости проверки и применимости методов. Права, вклад и распределение результатов определяются отдельным соглашением.','Potential value includes personal agency, comparable observations, practitioner education and joint development. Economics depend on verification costs and applicability. Rights, contributions and distribution of results require separate agreement.')));
if(ru||lang==='en'){
 actions.after(panel);
 const archive=el('details',null,'fi-passport');archive.append(el('summary',t('Краткий паспорт и ориентир для сравнения','Short passport and comparison reference')));
 for(const child of [...main.children])if(![hero,actions,panel].includes(child))archive.append(child);
 main.append(archive);if(archive.querySelector('#'+(['value','cost','ownership','next'].includes(location.hash.slice(1))?location.hash.slice(1):'none')))archive.open=true;
}else{
 const extra=el('details',null,'fi-passport');extra.append(el('summary','FIOHPR · English · 10 / 86'),panel);const guides={
 "de": [
  "Eine Fähigkeit ist vorhanden. Wann kann ich sie einsetzen?",
  "Erschöpfung und unkontrollierte Aktivität können den Handlungsspielraum einengen. Stabilität schafft die Möglichkeit, bewusst zu handeln oder zu ruhen.",
  "19 Dimensionen von −10 bis +10 zeigen einen möglichen Übergang. Die Beispiele dienen der Anschauung und keiner Diagnose.",
  "Wählen Sie aus 86 Rollen in zehn Bereichen oder ergänzen Sie eine eigene. Auch eine Pause oder ein Verzicht ist möglich. Einträge verschwinden beim Neuladen.",
  "Ein persönlicher Bericht beschreibt längere konzentrierte Arbeit. Unabhängige Messungen fehlen.",
  "Ausgangslage beschreiben, unter vergleichbaren Bedingungen wiederholen und Veränderungen mit ihren Grenzen festhalten.",
  "Sechs Labore sind geplant. Forschung, gemeinsame Auswertung, Veröffentlichung und Ausbildung sollen die Praxis überprüfbar machen.",
  "Gründung besprechen",
  "Informationen zur Forschung anfragen",
  "Rechte und Beiträge sind einzeln zu vereinbaren. Eine Anmeldung ist derzeit nicht bestätigt."
 ],
 "fr": [
  "Une capacité existe. Quand puis-je y accéder ?",
  "La fatigue ou une activité difficile à maîtriser peuvent restreindre le choix. La stabilité permet de choisir entre action et repos.",
  "Les 19 axes de −10 à +10 illustrent une transition possible sans valeur diagnostique.",
  "Choisissez parmi 86 rôles répartis en dix branches ou ajoutez le vôtre. Une pause ou un refus est possible. Le rechargement efface les saisies.",
  "Une personne rapporte avoir pu se concentrer plus longtemps. Il manque des mesures indépendantes.",
  "Décrire le point de départ, répéter dans des conditions comparables et consigner les changements et leurs limites.",
  "Six laboratoires sont envisagés pour relier recherche, examen collectif, publication et formation à la pratique.",
  "Discuter de la création de l’institut",
  "Demander des renseignements sur la recherche",
  "Les droits et contributions exigent un accord distinct. Aucun recrutement ouvert n’est confirmé."
 ],
 "es": [
  "Tengo una capacidad. ¿Cuándo puedo usarla?",
  "El agotamiento o la actividad descontrolada pueden limitar la elección. La estabilidad facilita elegir entre actuar y descansar.",
  "Los 19 ejes de −10 a +10 ilustran una transición posible sin valor diagnóstico.",
  "Elige entre 86 roles en diez ramas o añade uno propio. Puedes hacer una pausa o renunciar. Al recargar se borran las entradas.",
  "Una persona describe períodos de concentración más largos. Faltan mediciones independientes.",
  "Describir el punto de partida, repetir en condiciones comparables y registrar los cambios y sus límites.",
  "Se proponen seis laboratorios para conectar la práctica con la investigación, la revisión, la publicación y la formación.",
  "Hablar de la creación del instituto",
  "Solicitar información sobre investigación",
  "Los derechos y aportaciones requieren un acuerdo específico. No se ha confirmado una convocatoria abierta."
 ],
 "pt": [
  "Tenho uma capacidade. Quando consigo usá-la?",
  "O cansaço e a atividade descontrolada podem restringir a escolha. A estabilidade permite escolher entre agir e descansar.",
  "Os 19 eixos de −10 a +10 ilustram uma transição possível sem valor diagnóstico.",
  "Escolha entre 86 papéis em dez ramos ou acrescente um papel próprio. Pode fazer uma pausa ou recusar. Recarregar apaga os dados inseridos.",
  "Uma pessoa relata períodos de concentração mais longos. Faltam medições independentes.",
  "Descrever a situação inicial, repetir em condições comparáveis e registar as mudanças e os limites.",
  "Estão propostos seis laboratórios para ligar prática, investigação, análise, publicação e formação.",
  "Discutir a criação do instituto",
  "Pedir informações sobre investigação",
  "Os direitos e as contribuições exigem acordo próprio. Não há confirmação de inscrições abertas."
 ],
 "tr": [
  "Bir yeteneğim var. Onu ne zaman kullanabiliyorum?",
  "Tükenmişlik ve kontrolsüz hareketlilik seçenekleri daraltabilir. Denge, harekete geçme veya dinlenme seçimini kolaylaştırır.",
  "−10 ile +10 arasındaki 19 boyut olası bir değişimi gösterir. Örnekler tanı amacı taşımaz.",
  "On daldaki 86 rolden birini seçin veya kendi rolünüzü ekleyin. Ara vermek veya vazgeçmek serbesttir. Sayfa yenilendiğinde girdiler silinir.",
  "Bir kişi daha uzun süre odaklanabildiğini bildiriyor. Bağımsız ölçüm bulunmuyor.",
  "Başlangıç durumunu tanımlayın, benzer koşullarda tekrarlayın, değişimleri ve sınırları kaydedin.",
  "Uygulamayı araştırma, değerlendirme, yayın ve eğitimle buluşturan altı laboratuvar öneriliyor.",
  "Enstitünün kuruluşunu görüşün",
  "Araştırma hakkında bilgi isteyin",
  "Haklar ve katkılar ayrı bir anlaşma gerektirir. Başvuruların açıldığı doğrulanmadı."
 ],
 "zh": [
  "我有这种能力，什么时候才能运用它？",
  "精力不足或活动失控可能限制选择。状态稳定后，可以自主决定行动或休息。",
  "从 −10 到 +10 的 19 个维度展示可能的变化。示例没有诊断用途。",
  "从十个分支的 86 个角色中选择，或添加自己的角色。可以暂停或放弃。刷新后输入会消失。",
  "个人自述提到专注时间延长，尚无独立测量。",
  "描述初始状态，在可比条件下重复观察，记录变化和局限。",
  "拟设六个实验室，将实践与研究、同行讨论、发表及培训联系起来。",
  "讨论共同创办研究院",
  "咨询研究计划",
  "权利和投入须另行约定。目前尚未确认开放招募。"
 ],
 "ja": [
  "能力があっても、いつそれを発揮できるでしょうか。",
  "消耗や制御しにくい活動は選択肢を狭めます。安定すると、行動と休息を自分で選びやすくなります。",
  "−10から+10までの19軸は変化の可能性を示す例です。診断には使えません。",
  "10の枝にある86の役割から選ぶか、自分の役割を追加できます。休止や辞退も自由です。再読み込みで入力は消えます。",
  "集中時間が延びたという個人の体験談です。独立した測定はありません。",
  "初期状態を記述し、比較できる条件で観察を繰り返し、変化と限界を記録します。",
  "実践と研究、検討、発表、教育をつなぐ六つの研究室を構想しています。",
  "研究所の設立を相談する",
  "研究計画について問い合わせる",
  "権利と貢献は個別の合意が必要です。募集の開始は確認されていません。"
 ],
 "ko": [
  "능력이 있어도 언제 발휘할 수 있을까요?",
  "소진과 통제하기 어려운 활동은 선택을 좁힐 수 있습니다. 안정되면 행동과 휴식을 스스로 선택하기 쉬워집니다.",
  "−10부터 +10까지 19개 축은 가능한 변화를 보여 주는 예시입니다. 진단에 쓸 수 없습니다.",
  "열 가지 가지에 속한 86개 역할에서 선택하거나 역할을 추가하세요. 쉬거나 거절해도 됩니다. 새로 고치면 입력 내용이 사라집니다.",
  "집중 시간이 늘었다는 개인의 경험담입니다. 독립 측정 자료는 없습니다.",
  "초기 상태를 기술하고 비슷한 조건에서 관찰을 반복해 변화와 한계를 기록합니다.",
  "실무를 연구, 검토, 출판, 교육과 연결하는 여섯 연구실을 구상하고 있습니다.",
  "연구소 설립 논의",
  "연구 프로그램 문의",
  "권리와 기여는 별도 합의가 필요합니다. 공개 모집은 확인되지 않았습니다."
 ],
 "ar": [
  "أملك القدرة، فمتى أستطيع استخدامها؟",
  "قد يحد الإرهاق أو النشاط غير المنضبط من الخيارات. يتيح الاستقرار اختيار العمل أو الراحة بوعي.",
  "توضح الأبعاد التسعة عشر من −10 إلى +10 تغيرًا ممكنًا. الأمثلة ليست أداة للتشخيص.",
  "اختر من بين 86 دورًا في عشرة فروع أو أضف دورك. لك حرية التوقف أو الرفض. تُمحى المدخلات عند إعادة التحميل.",
  "تصف شهادة شخصية قدرة أطول على التركيز. لا تتوفر قياسات مستقلة.",
  "وصف الحالة الأولية وتكرار الملاحظة في ظروف مماثلة وتوثيق التغيرات وحدودها.",
  "يُقترح إنشاء ستة مختبرات لربط الممارسة بالبحث والمراجعة والنشر والتدريب.",
  "مناقشة تأسيس المعهد",
  "طلب معلومات عن برنامج البحث",
  "تخضع الحقوق والمساهمات لاتفاق مستقل. لم يتأكد فتح باب المشاركة."
 ],
 "hi": [
  "क्षमता है, पर मैं उसका उपयोग कब कर पाता हूँ?",
  "थकान और अनियंत्रित सक्रियता विकल्प घटा सकती हैं। स्थिरता से काम या आराम चुनना आसान होता है।",
  "−10 से +10 तक 19 आयाम संभावित बदलाव के उदाहरण हैं। इनसे निदान नहीं किया जा सकता।",
  "दस शाखाओं में 86 भूमिकाओं में से चुनें या अपनी भूमिका जोड़ें। विराम लेना या मना करना भी संभव है। पृष्ठ फिर लोड करने पर प्रविष्टियाँ मिट जाती हैं।",
  "एक व्यक्ति ने लंबे समय तक ध्यान लगा पाने का अनुभव बताया। स्वतंत्र माप उपलब्ध नहीं हैं।",
  "आरंभिक स्थिति लिखें, तुलनीय परिस्थितियों में अवलोकन दोहराएँ और बदलाव व सीमाएँ दर्ज करें।",
  "छह प्रस्तावित प्रयोगशालाएँ व्यावहारिक अनुभव को शोध, समीक्षा, प्रकाशन और प्रशिक्षण से जोड़ेंगी।",
  "संस्थान की स्थापना पर चर्चा करें",
  "शोध कार्यक्रम की जानकारी माँगें",
  "अधिकारों और योगदान के लिए अलग समझौता आवश्यक है। खुली भर्ती की पुष्टि नहीं हुई है।"
 ]
};
 const guide=el('section',null,'fi-local'),copy=guides[lang];
 if(copy){
  guide.append(el('h2',copy[0]));
  const anchors=['control','profile','tree','case','practice','institute'];
  anchors.forEach((key,i)=>{
   const row=el('p'),link=el('a','0'+(i+1)+'  '+copy[i+1]+' ↗');
   link.href='#'+key;link.addEventListener('click',()=>{if(key!=='tree')extra.open=true});
   row.append(link);guide.append(row)
  });
  guide.append(el('p',copy[9]),ask(copy[7]),el('br'),ask(copy[8]))
 }
 const rolePanel=el('div',null,'fi');
 if(copy){
  tree.lang=lang;tree.dir=lang==='ar'?'rtl':'ltr';
  tree.querySelector('p').textContent=copy[3];
  tree.querySelector('strong').textContent='10 / 86 · CRANIO Personal Navigator T0 v0.2';
  tree.querySelector('small').remove();
  rolePanel.append(tree);
  extra.querySelector('summary').textContent='FIOHPR · English';
 }
 main.querySelector("#reflection").after(guide,rolePanel,extra)
}
const target=document.getElementById(location.hash.slice(1));if(target&&panel.contains(target)){if(panel.parentElement.tagName==='DETAILS')panel.parentElement.open=true;target.scrollIntoView()}
})();