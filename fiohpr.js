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
const guides={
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
 
const scenes={
 "de": [
  [
   "Steuerung",
   "Profil",
   "Rollenbaum",
   "Erfahrung",
   "Praxis",
   "Institut",
   "Mitwirken"
  ],
  [
   "Institut zur Entfaltung menschlicher Potenziale",
   "Morgens eine Sitzung leiten, abends nach Worten suchen. Was hat sich bei gleichem Wissen verändert?",
   "Wir untersuchen, wie Zustand, Belastung und Umfeld den Zugang zu Fähigkeiten beeinflussen. Der Mensch wählt seine Ziele.",
   "FIOHPR speichern",
   "Der Gründer berichtet von jahrelanger Praxis mit Tausenden Menschen. Die Beobachtungen geben Forschungsfragen auf. Methoden dokumentieren, Vergleiche ermöglichen und Fachkräfte ausbilden sind Ziele. Ein allgemeiner Effekt ist nicht belegt."
  ],
  [
   "Beide Regler verändern die Darstellung, ohne den Zustand einer Person zu berechnen.",
   "Antriebsmangel",
   "Unkontrollierte Aktivität",
   "Null steht für Stabilität. Ruhe, Fokus und Aktivität werden wählbar.",
   "Die Möglichkeiten öffnen sich auch ohne ständige Aktivität.",
   "Links fällt der Anfang schwer.",
   "Rechts fallen Anhalten und Wechsel schwer.",
   "Beide Seiten begrenzen die Wahl.",
   "Kein",
   "Mäßig",
   "Stark"
  ],
  [
   "Wohlbefinden",
   "Stimmung",
   "Funktionszustand",
   "Ausdauer",
   "Kognitive Belastung",
   "Körperliche Belastung",
   "Psychische Belastung",
   "Emotionale Belastung",
   "Klarheit",
   "Konzentration",
   "Ruhe",
   "Umgang mit Reizbarkeit",
   "Erholung",
   "Kreativität",
   "Berufliche Möglichkeiten",
   "Soziale Möglichkeiten",
   "Beziehungen",
   "Rollenprofil",
   "Wirtschaftliche Produktivität, soweit relevant"
  ],
  [
   "15 weitere Dimensionen",
   "Beispiel · ○ vorher → ● nachher",
   "Keine Daten. Rolle, Aufgabe und Bedingungen festlegen.",
   "Hilft weniger Ablenkung beim Zuhören?",
   "Kann die Betreuung nach einer Pause weitergehen?",
   "Bleibt Raum für eine weitere Idee?",
   "Kann ich zwischen Aufgaben wechseln und zurückkehren?"
  ],
  [
   "Früher · Nebel und Erschöpfung",
   "Später · Klarheit und parallele Gedanken",
   "Std./Tag",
   "Privater Bericht H075 vom 27.09.2026. Die Person beschreibt neue Ideen. Kein Zeitplan, keine Prognose. Vergleichbare Aufgaben, Belastung, Pausen und Erholung müssten dokumentiert werden. Die Ursache bleibt offen."
  ],
  [
   "Mensch",
   "Vorgeschichte, Kompensationen und Körperstruktur prägen den Kontext.",
   "Was begrenzt das Handeln? Vorgehen wählen und Veränderung erfassen.",
   "Rolle erkennen, ausprobieren und Richtung wählen.",
   "Anforderungen verstehen, sich anpassen und präsent bleiben.",
   "Was ist nun möglich und erwünscht?"
  ],
  [
   "Praxis beschreiben",
   "Beobachtungen, Prinzipien und Verfahren trennen.",
   "Ausgangslage",
   "Ziel, Einwilligung, Zuständigkeit und Messgrößen festlegen.",
   "Wiederholen",
   "Bedingungen vergleichen und Unterschiede dokumentieren.",
   "Veröffentlichen",
   "Qualität und Grenzen diskutieren, Daten schützen.",
   "Ausbilden",
   "Fachkräfte schulen und Verfahren erneut prüfen."
  ],
  [
   "Fachkräfte untersuchen mögliche Beziehungen zwischen Kopf, Wirbelsäule, Kompensation und Zustand im Rahmen ihrer Qualifikation. Sie planen den Vorher-Nachher-Vergleich.",
   "Einzelne bioelektrische Signale erklären weder den Menschen noch sein Verhalten vollständig.",
   "Protokollbibliothek",
   "Eignung, Bedingungen, Ausgangslage, Schritte, Messungen, Verlauf, Änderungsregeln, Grenzen und Schulung festhalten."
  ],
  [
   "Zustand und Handlungsspielraum",
   "Belastung, Anpassung und Erholung",
   "Rollenlernen und Bildung",
   "Vergleichbarkeit und Datenschutz",
   "Bioelektrik und Grenzen der Deutung",
   "Reproduzierbarkeit der Praxis"
  ],
  [
   "Gemeinsame Begriffe bestimmen Messgrößen. Ein Zustandsgraph könnte ein digitales Modell und KI-Hilfe ermöglichen. Forschung, Lehre und Übertragbarkeit müssen geprüft werden.",
   "Das Institut für Symmetrie untersucht die Struktur des Menschen. FIOHPR fragt nach Handlungsspielraum, Selbststeuerung und Rollenwahl."
  ],
  [
   "Gründung",
   "Auftrag und Zuständigkeiten vereinbaren",
   "Förderung",
   "Programm, Berichte und Gemeinwohl klären",
   "Forschung",
   "Fragestellung, Ethik und Publikation prüfen",
   "Fachpraxis",
   "Methode, Grenzen und Schulung beschreiben",
   "Partnerschaft",
   "Auftrag und Abnahme definieren",
   "Teilnahme",
   "Nur Informationen zur möglichen Aufnahme",
   "Geistiges Eigentum",
   "Materialien, Rechte, Anpassung und Übertragung prüfen"
  ],
  [
   "Beitrag, Rechte und Ergebnisse sind auszuhandeln. Der Nutzen hängt von Anwendbarkeit und Prüfkosten ab.",
   "Kurzprofil und Vergleich",
   "Anfrage"
  ],
  [
   "Ausgangslage",
   "Handlungsspielraum",
   "Rollenwahl",
   "Rollenwechsel",
   "Entfaltung",
   "Digitales Zustandsmodell",
   "Links Verbrauch und Ausgleich, in der Mitte Stabilität, rechts mehr Optionen. Keine Umrechnung in BSI.",
   "Farben zeigen Ihre Wahl ohne Benotung. Das Lesezeichen speichert nur das Projekt."
  ]
 ],
 "fr": [
  [
   "Régulation",
   "Profil",
   "Rôles",
   "Témoignage",
   "Pratique",
   "Institut",
   "Participer"
  ],
  [
   "Institut de réalisation du potentiel humain",
   "Animer une réunion le matin puis chercher ses mots le soir. Qu’est-ce qui a changé à connaissances égales ?",
   "Nous étudions comment état, charge et contexte influencent l’accès aux capacités. Chacun choisit ses objectifs.",
   "Enregistrer FIOHPR",
   "Le fondateur rapporte des années de pratique auprès de milliers de personnes. Ces observations motivent la description des méthodes, leur comparaison et la formation. Aucun effet uniforme établi."
  ],
  [
   "Réglez les deux branches. Le schéma illustre une idée sans mesurer votre état.",
   "Manque d’élan",
   "Activité incontrôlée",
   "À zéro, la stabilité permet de choisir repos, concentration ou action.",
   "Les possibilités s’ouvrent sans devoir rester actif.",
   "À gauche, démarrer devient difficile.",
   "À droite, s’arrêter ou changer devient difficile.",
   "Les deux freins limitent le choix.",
   "Absent",
   "Modéré",
   "Fort"
  ],
  [
   "Bien-être",
   "Humeur",
   "État fonctionnel",
   "Endurance",
   "Charge cognitive",
   "Effort physique",
   "Charge psychique",
   "Charge émotionnelle",
   "Clarté",
   "Concentration",
   "Calme",
   "Gestion de l’irritabilité",
   "Récupération",
   "Créativité",
   "Perspectives professionnelles",
   "Possibilités sociales",
   "Relations",
   "Profil des rôles",
   "Productivité économique si pertinente"
  ],
  [
   "15 autres dimensions",
   "Exemple · ○ avant → ● après",
   "Aucune donnée. Préciser rôle, tâche et conditions.",
   "Moins de distractions facilitent-elles l’écoute ?",
   "Peut-on reprendre le mentorat après une pause ?",
   "Reste-t-il de la place pour une autre idée ?",
   "Peut-on suspendre une tâche puis y revenir ?"
  ],
  [
   "Avant · brouillard et fatigue",
   "Après · clarté et pensées parallèles",
   "h/jour",
   "Récit H075 du 27 septembre 2026. L’auteur décrit un regain de créativité. Aucune prévision ni durée conseillée. Comparer tâches, charge, pauses et récupération avant toute hypothèse causale."
  ],
  [
   "Personne",
   "Situer les antécédents, compensations et structures corporelles.",
   "Identifier le frein, choisir une approche et observer le changement.",
   "Reconnaître le rôle, l’essayer et choisir une transition.",
   "Comprendre les exigences, s’adapter et rester présent.",
   "Quelles possibilités sont désormais accessibles et souhaitées ?"
  ],
  [
   "Décrire",
   "Distinguer observations, principes et méthodes.",
   "État initial",
   "Définir objectif, consentement, compétences et mesures.",
   "Répéter",
   "Comparer les conditions et consigner les écarts.",
   "Publier",
   "Discuter qualité et limites, protéger les données.",
   "Former",
   "Former les spécialistes et réévaluer la méthode."
  ],
  [
   "Des professionnels qualifiés étudient les liens possibles entre tête, colonne, compensations et état. Ils encadrent le bilan avant et après.",
   "Un signal bioélectrique isolé ne suffit pas à expliquer la personne ou sa conduite.",
   "Bibliothèque de protocoles",
   "Documenter admissibilité, conditions, état initial, étapes, mesures, suivi, révision, limites et formation."
  ],
  [
   "État et accès à l’action",
   "Charge, adaptation et récupération",
   "Apprentissage des rôles",
   "Comparabilité et protection des données",
   "Bioélectricité et limites d’interprétation",
   "Reproductibilité des méthodes"
  ],
  [
   "Un vocabulaire commun définit les mesures. Un graphe des états pourrait alimenter un jumeau numérique et une assistance par IA. Recherche, formation et transfert restent à évaluer.",
   "L’Institut de symétrie étudie la structure humaine. FIOHPR examine l’accès à l’action, la régulation et la liberté de choisir ses rôles."
  ],
  [
   "Fondation",
   "Définir mission et gouvernance",
   "Mécénat",
   "Préciser programme, rapports et utilité sociale",
   "Recherche",
   "Examiner question, éthique et publication",
   "Pratique",
   "Décrire méthode, limites et formation",
   "Partenariat",
   "Définir commande et réception",
   "Participation",
   "Se renseigner sans inscription",
   "Propriété intellectuelle",
   "Vérifier supports, droits, adaptation et cession"
  ],
  [
   "Accord distinct sur contributions, droits et résultats. La valeur dépend des usages et coûts de vérification.",
   "Fiche et comparaison",
   "Contacter"
  ],
  [
   "Situation initiale",
   "Capacité d’agir",
   "Choix du rôle",
   "Changement de rôle",
   "Réalisation",
   "Jumeau numérique",
   "À gauche dépense et compensation, au centre stabilité, à droite choix élargi. Aucune conversion en BSI.",
   "Les couleurs indiquent vos choix sans notation. Le favori conserve uniquement le projet."
  ]
 ],
 "es": [
  [
   "Regulación",
   "Perfil",
   "Roles",
   "Testimonio",
   "Práctica",
   "Instituto",
   "Participar"
  ],
  [
   "Instituto de realización del potencial humano",
   "Dirigir una reunión por la mañana y buscar las palabras por la tarde. ¿Qué cambió si el conocimiento sigue ahí?",
   "Estudiamos cómo el estado, la carga y el contexto influyen en el acceso a las capacidades. Cada persona elige sus metas.",
   "Guardar FIOHPR",
   "El fundador refiere años de práctica con miles de personas. Las observaciones motivan documentar métodos, compararlos y formar especialistas. No se ha demostrado un efecto uniforme."
  ],
  [
   "Ajusta ambas ramas. El esquema ilustra una idea sin medir tu estado.",
   "Falta de energía",
   "Actividad sin control",
   "En cero, la estabilidad permite elegir descanso, atención o acción.",
   "Se abren opciones sin exigir actividad constante.",
   "A la izquierda cuesta empezar.",
   "A la derecha cuesta parar o cambiar.",
   "Ambas limitaciones reducen las opciones.",
   "Ausente",
   "Moderada",
   "Fuerte"
  ],
  [
   "Bienestar",
   "Ánimo",
   "Estado funcional",
   "Resistencia",
   "Carga cognitiva",
   "Carga física",
   "Carga mental",
   "Carga emocional",
   "Claridad",
   "Concentración",
   "Calma",
   "Manejo de la irritabilidad",
   "Recuperación",
   "Creatividad",
   "Opciones profesionales",
   "Opciones sociales",
   "Relaciones",
   "Perfil de roles",
   "Productividad económica si procede"
  ],
  [
   "15 dimensiones más",
   "Ejemplo · ○ antes → ● después",
   "Sin datos. Precisar rol, tarea y condiciones.",
   "¿Ayuda a escuchar reducir las distracciones?",
   "¿Puede retomarse la tutoría tras descansar?",
   "¿Queda margen para otra idea?",
   "¿Es posible pausar una tarea y retomarla?"
  ],
  [
   "Antes · confusión y cansancio",
   "Después · claridad y varias líneas de pensamiento",
   "h/día",
   "Relato H075 del 27 de septiembre de 2026. El autor describe mayor creatividad. Sin pronóstico ni horario recomendado. Para evaluar causas hacen falta tareas comparables y registros de carga, pausas y recuperación."
  ],
  [
   "Persona",
   "Situar la historia, las compensaciones y la estructura corporal.",
   "Identificar el límite, elegir el enfoque y observar el cambio.",
   "Reconocer el rol, probarlo y elegir una transición.",
   "Comprender exigencias, adaptarse y mantener la presencia.",
   "¿Qué opciones se han abierto y cuáles se desean?"
  ],
  [
   "Describir",
   "Separar observaciones, principios y métodos.",
   "Estado inicial",
   "Acordar objetivo, consentimiento, competencias y medidas.",
   "Repetir",
   "Comparar condiciones y registrar diferencias.",
   "Publicar",
   "Debatir calidad y límites, proteger los datos.",
   "Formar",
   "Preparar especialistas y reevaluar el método."
  ],
  [
   "Profesionales cualificados estudian posibles vínculos entre cabeza, columna, compensaciones y estado. Definen la evaluación antes y después dentro de su competencia.",
   "Una señal bioeléctrica aislada no explica por sí sola la conducta de una persona.",
   "Biblioteca de protocolos",
   "Documentar criterios de inclusión, condiciones, inicio, pasos, mediciones, seguimiento, revisión, límites y formación."
  ],
  [
   "Estado y acceso a la acción",
   "Carga, adaptación y recuperación",
   "Aprendizaje de roles",
   "Comparabilidad y protección de datos",
   "Bioelectricidad y límites de interpretación",
   "Reproducibilidad de los métodos"
  ],
  [
   "Un vocabulario común define las medidas. Un grafo de estados podría sustentar un gemelo digital y asistencia de IA. Habría que investigar, formar y evaluar la transferencia.",
   "El Instituto de Simetría estudia la estructura humana. FIOHPR examina la capacidad de actuar, regularse y elegir roles."
  ],
  [
   "Fundación",
   "Acordar misión y gobierno",
   "Mecenazgo",
   "Precisar programa, informes y utilidad social",
   "Investigación",
   "Revisar pregunta, ética y publicación",
   "Práctica",
   "Describir método, límites y formación",
   "Colaboración",
   "Definir encargo y aceptación",
   "Participación",
   "Pedir información sin inscribirse",
   "Propiedad intelectual",
   "Verificar materiales, derechos, adaptación y cesión"
  ],
  [
   "Acordar por separado aportaciones, derechos y resultados. El valor depende del uso y los costes de verificación.",
   "Ficha y comparación",
   "Consultar"
  ],
  [
   "Situación inicial",
   "Capacidad de actuar",
   "Elección del rol",
   "Cambio de rol",
   "Realización",
   "Gemelo digital",
   "A la izquierda gasto y compensación, al centro estabilidad, a la derecha más opciones. Sin conversión a BSI.",
   "El color señala tu elección sin puntuación. El marcador solo guarda el proyecto."
  ]
 ],
 "pt": [
  [
   "Regulação",
   "Perfil",
   "Papéis",
   "Relato",
   "Prática",
   "Instituto",
   "Participar"
  ],
  [
   "Instituto de realização do potencial humano",
   "Conduzir uma reunião de manhã e procurar palavras à tarde. O que mudou se o conhecimento se manteve?",
   "Estudamos como o estado, a carga e o contexto afetam o acesso às capacidades. Cada pessoa escolhe os seus objetivos.",
   "Guardar FIOHPR",
   "O fundador relata anos de prática com milhares de pessoas. As observações motivam a documentação e comparação de métodos e a formação de especialistas. Não está demonstrado um efeito uniforme."
  ],
  [
   "Ajuste os dois ramos. O desenho ilustra uma hipótese sem medir o seu estado.",
   "Falta de energia",
   "Atividade descontrolada",
   "No zero, a estabilidade permite escolher entre repouso, concentração e ação.",
   "Abrem-se opções sem exigir atividade constante.",
   "À esquerda custa começar.",
   "À direita custa parar ou mudar.",
   "As duas limitações reduzem a escolha.",
   "Ausente",
   "Moderada",
   "Forte"
  ],
  [
   "Bem-estar",
   "Humor",
   "Estado funcional",
   "Resistência",
   "Carga cognitiva",
   "Carga física",
   "Carga mental",
   "Carga emocional",
   "Clareza",
   "Concentração",
   "Calma",
   "Gestão da irritabilidade",
   "Recuperação",
   "Criatividade",
   "Oportunidades profissionais",
   "Possibilidades sociais",
   "Relações",
   "Perfil de papéis",
   "Produtividade económica quando aplicável"
  ],
  [
   "Mais 15 dimensões",
   "Exemplo · ○ antes → ● depois",
   "Sem dados. Defina papel, tarefa e condições.",
   "Menos distrações ajudam a ouvir?",
   "É possível retomar a orientação depois de uma pausa?",
   "Há lugar para outra ideia?",
   "Consegue interromper uma tarefa e retomá-la?"
  ],
  [
   "Antes · confusão e fadiga",
   "Depois · clareza e várias linhas de pensamento",
   "h/dia",
   "Relato H075 de 27 de setembro de 2026. O autor descreve maior criatividade. Não prevê resultados nem recomenda horários. Para avaliar causas é preciso comparar tarefas e registar carga, pausas e recuperação."
  ],
  [
   "Pessoa",
   "Situar o historial, as compensações e a estrutura corporal.",
   "Identificar o limite, escolher a abordagem e observar a mudança.",
   "Reconhecer o papel, experimentá-lo e escolher a transição.",
   "Compreender exigências, adaptar-se e manter a presença.",
   "Que possibilidades se abriram e quais são desejadas?"
  ],
  [
   "Descrição",
   "Distinguir observações, princípios e métodos.",
   "Estado inicial",
   "Acordar objetivo, consentimento, competências e medidas.",
   "Repetição",
   "Comparar condições e registar diferenças.",
   "Publicação",
   "Discutir qualidade e limites, proteger os dados.",
   "Formação",
   "Preparar especialistas e reavaliar o método."
  ],
  [
   "Profissionais qualificados estudam possíveis ligações entre cabeça, coluna, compensações e estado. Definem a avaliação antes e depois dentro das suas competências.",
   "Um sinal bioelétrico isolado não explica por si só o comportamento de uma pessoa.",
   "Biblioteca de protocolos",
   "Documentar critérios, condições, início, etapas, medições, acompanhamento, revisão, limites e formação."
  ],
  [
   "Estado e acesso à ação",
   "Carga, adaptação e recuperação",
   "Aprendizagem de papéis",
   "Comparabilidade e proteção de dados",
   "Bioeletricidade e limites de interpretação",
   "Reprodutibilidade dos métodos"
  ],
  [
   "Conceitos comuns definem medidas. Um grafo de estados pode apoiar um gémeo digital e assistência por IA. Seguem-se investigação, formação e avaliação da transferência.",
   "O Instituto de Simetria estuda a estrutura humana. FIOHPR estuda a ação, a regulação e a liberdade de escolher papéis."
  ],
  [
   "Fundação",
   "Acordar missão e governação",
   "Mecenato",
   "Definir programa, relatórios e utilidade social",
   "Investigação",
   "Examinar questão, ética e publicação",
   "Prática",
   "Descrever método, limites e formação",
   "Parceria",
   "Definir encomenda e aceitação",
   "Participação",
   "Pedir informação sem inscrição",
   "Propriedade intelectual",
   "Verificar materiais, direitos, adaptação e cessão"
  ],
  [
   "Acordar separadamente contribuições, direitos e resultados. O valor depende da aplicação e dos custos de verificação.",
   "Ficha e comparação",
   "Consultar"
  ],
  [
   "Situação inicial",
   "Capacidade de agir",
   "Escolha do papel",
   "Mudança de papel",
   "Realização",
   "Gémeo digital",
   "À esquerda consumo e compensação, ao centro estabilidade, à direita mais opções. Sem conversão em BSI.",
   "A cor indica a escolha sem classificação. O favorito guarda apenas o projeto."
  ]
 ],
 "tr": [
  [
   "Denetim",
   "Profil",
   "Roller",
   "Deneyim",
   "Uygulama",
   "Enstitü",
   "Katılım"
  ],
  [
   "İnsan Potansiyelini Gerçekleştirme Enstitüsü",
   "Sabah bir toplantıyı yönetip akşam kelime bulmakta zorlanıyoruz. Bilgi aynıysa ne değişti?",
   "Durum, yük ve bağlamın becerilere erişimi nasıl etkilediğini inceliyoruz. Hedefleri kişi seçer.",
   "FIOHPR kaydet",
   "Kurucu binlerce kişiyi kapsayan yıllara dayalı deneyim aktarıyor. Bu gözlemler yöntemleri belgelemeye, karşılaştırmaya ve uzman yetiştirmeye yön veriyor. Herkes için aynı etki kanıtlanmadı."
  ],
  [
   "İki dalı ayarlayın. Şema kişisel durumunuzu ölçmeden kavramı gösterir.",
   "Harekete geçememe",
   "Kontrolsüz hareketlilik",
   "Sıfırda denge, dinlenme, odaklanma veya eylem seçimini sağlar.",
   "Sürekli hareket gerekmeden seçenekler artar.",
   "Solda başlamak zorlaşır.",
   "Sağda durmak veya geçiş yapmak zorlaşır.",
   "İkisi de seçimi kısıtlar.",
   "Yok",
   "Orta",
   "Güçlü"
  ],
  [
   "İyilik hali",
   "Ruh hali",
   "İşlevsel durum",
   "Dayanıklılık",
   "Bilişsel yük",
   "Fiziksel yük",
   "Ruhsal yük",
   "Duygusal yük",
   "Zihin açıklığı",
   "Odaklanma",
   "Sakinlik",
   "Öfke kontrolü",
   "Toparlanma",
   "Yaratıcılık",
   "Mesleki fırsatlar",
   "Sosyal olanaklar",
   "İlişkiler",
   "Rol profili",
   "Uygunsa ekonomik üretkenlik"
  ],
  [
   "15 boyut daha",
   "Örnek · ○ önce → ● sonra",
   "Veri yok. Rolü, görevi ve koşulları belirleyin.",
   "Daha az uyaran dinlemeyi kolaylaştırıyor mu?",
   "Moladan sonra rehberlik sürdürülebiliyor mu?",
   "Başka bir fikre yer var mı?",
   "Bir işi durdurup sonra devam edebilir miyim?"
  ],
  [
   "Önce · bulanıklık ve yorgunluk",
   "Sonra · açıklık ve paralel düşünceler",
   "saat/gün",
   "27 Eylül 2026 tarihli H075 anlatısı. Yazar yeni fikirlerden söz ediyor. Süre önerisi veya öngörü yok. Nedenleri değerlendirmek için benzer görevler ile yük, mola ve toparlanma kayıtları gerekir."
  ],
  [
   "Kişi",
   "Geçmişi, telafileri ve bedensel yapıyı değerlendirin.",
   "Engeli bulun, yöntem seçin ve değişimi izleyin.",
   "Rolü tanıyın, deneyin ve geçişi seçin.",
   "Gereksinimleri anlayın, uyum sağlayın ve anda kalın.",
   "Hangi seçenekler açıldı, hangileri isteniyor?"
  ],
  [
   "Tanımlama",
   "Gözlemleri, ilkeleri ve yöntemleri ayırın.",
   "Başlangıç",
   "Hedefi, onayı, yetkinliği ve ölçümleri belirleyin.",
   "Tekrar",
   "Koşulları karşılaştırın ve farkları kaydedin.",
   "Yayın",
   "Kalite ve sınırları tartışın, veriyi koruyun.",
   "Eğitim",
   "Uzman yetiştirin ve yöntemi yeniden inceleyin."
  ],
  [
   "Yetkin uzmanlar baş, omurga, telafiler ve durum arasındaki olası bağları araştırır. Yetki sınırları içinde önce ve sonra değerlendirme planlar.",
   "Tek bir biyoelektrik sinyal kişinin davranışını bütünüyle açıklamaz.",
   "Protokol kitaplığı",
   "Uygunluk, koşullar, başlangıç, adımlar, ölçümler, izleme, düzeltme, sınırlar ve eğitim belgelenir."
  ],
  [
   "Durum ve eyleme erişim",
   "Yük, uyum ve toparlanma",
   "Rol öğrenimi",
   "Karşılaştırma ve veri koruma",
   "Biyoelektrik ve yorum sınırları",
   "Yöntemlerin tekrarlanabilirliği"
  ],
  [
   "Ortak kavramlar ölçümleri tanımlar. Durum grafiği dijital ikizi ve yapay zekâ desteğini besleyebilir. Araştırma, eğitim ve aktarım sınanmalıdır.",
   "Simetri Enstitüsü insanın yapısını inceler. FIOHPR eylem kapasitesi, öz denetim ve rol seçimi özgürlüğünü araştırır."
  ],
  [
   "Kuruluş",
   "Amaç ve yönetimi belirleme",
   "Destek",
   "Program, rapor ve toplumsal yarar",
   "Araştırma",
   "Soru, etik ve yayın",
   "Uygulama",
   "Yöntem, sınır ve eğitim",
   "Ortaklık",
   "Proje ve kabul şartları",
   "Katılım",
   "Kaydolmadan bilgi alma",
   "Fikrî mülkiyet",
   "Malzeme, hak, uyarlama ve devir denetimi"
  ],
  [
   "Katkılar, haklar ve sonuçlar ayrı anlaşma gerektirir. Değer uygulamaya ve doğrulama maliyetine bağlıdır.",
   "Özet ve karşılaştırma",
   "Görüşme"
  ],
  [
   "Başlangıç",
   "Eylem kapasitesi",
   "Rol seçimi",
   "Rol geçişi",
   "Gerçekleşme",
   "Dijital ikiz",
   "Solda tüketim ve telafi, ortada denge, sağda daha çok seçenek. BSI dönüşümü yok.",
   "Renk seçimi gösterir, puan vermez. Yer imi yalnızca projeyi saklar."
  ]
 ],
 "zh": [
  [
   "调节",
   "状态剖面",
   "角色树",
   "个人经历",
   "实践",
   "研究院",
   "参与"
  ],
  [
   "人类潜能实现研究院",
   "早上能主持会议，晚上却找不到合适的词。知识没变，什么变了？",
   "我们研究状态、负荷和环境如何影响能力的发挥。目标由本人选择。",
   "收藏 FIOHPR",
   "据创始人介绍，多年的实践中观察过数千人。这些观察为记录方法、比较结果和培训专业人员提供了研究线索，尚未证实普遍效果。"
  ],
  [
   "调节下方两条分支。示意图不计算个人状态。",
   "活力不足",
   "活动失控",
   "零点代表稳定，可以自主选择休息、专注或行动。",
   "不必一直活跃，也能拥有更多选择。",
   "左侧占主导时，开始行动更难。",
   "右侧占主导时，停止和切换更难。",
   "两种限制都会缩小选择空间。",
   "无",
   "中等",
   "强"
  ],
  [
   "身心感受",
   "心情",
   "功能状态",
   "体能耐力",
   "认知负荷",
   "体力负荷",
   "心理负荷",
   "情绪负荷",
   "思维清晰度",
   "专注力",
   "平静程度",
   "烦躁调节",
   "恢复能力",
   "创造力",
   "职业机会",
   "社交机会",
   "人际关系",
   "角色剖面",
   "适用时的经济生产力"
  ],
  [
   "另外15个维度",
   "示例 · ○ 之前 → ● 之后",
   "暂无数据。请先明确角色、任务和条件。",
   "减少干扰能否帮助倾听？",
   "休息后能否继续指导他人？",
   "能否探索另一种创意？",
   "暂停一项任务后能否回来继续？"
  ],
  [
   "之前 · 思维模糊、疲惫",
   "之后 · 清晰、能同时思考多个方向",
   "小时/天",
   "H075 自述记录于2026年9月27日。作者提到创造力提升。时长并非建议或预测。判断原因还需要可比任务、负荷、休息和恢复记录。"
  ],
  [
   "个人",
   "了解经历、积累的代偿和身体结构。",
   "识别限制，选择方法，观察变化。",
   "认识并尝试角色，自主决定是否转换。",
   "理解要求，适应变化，在角色中保持投入。",
   "现在有哪些机会？本人想选什么？"
  ],
  [
   "描述实践",
   "区分观察、原理和方法。",
   "起始评估",
   "明确目标、知情同意、资质和测量指标。",
   "重复观察",
   "比较条件并记录差异。",
   "发表",
   "讨论质量与局限，保护数据。",
   "培训",
   "培训专业人员并重新评估方法。"
  ],
  [
   "具备资质的人员研究头部、脊柱、代偿与状态之间的可能联系，在执业范围内设计前后评估。",
   "单个生物电信号不足以解释一个人的行为。",
   "方案库",
   "记录适用对象、条件、起点、步骤、测量、随访、修订标准、限制和培训要求。"
  ],
  [
   "状态与行动能力",
   "负荷、适应与恢复",
   "角色学习与教育",
   "可比性与数据保护",
   "生物电与解释边界",
   "实践方法的可重复性"
  ],
  [
   "共同的概念体系定义测量指标。状态图可能支持数字孪生和人工智能辅助，还需研究、培训和推广验证。",
   "对称研究院关注人体结构。FIOHPR 关注行动能力、状态调节和角色选择自由。"
  ],
  [
   "共同创办",
   "商定使命与治理",
   "资助",
   "明确计划、报告与社会价值",
   "研究",
   "审查问题、伦理与发表条件",
   "专业实践",
   "描述方法、限制与培训",
   "合作",
   "确定委托与验收标准",
   "参与",
   "仅咨询，不代表报名",
   "知识产权",
   "核实材料、权属、改编与转让限制"
  ],
  [
   "贡献、权利和成果分配须另行商定。价值取决于适用性与验证成本。",
   "简要档案与比较",
   "咨询"
  ],
  [
   "初始状态",
   "行动能力",
   "角色选择",
   "角色转换",
   "潜能实现",
   "数字孪生",
   "左侧表示消耗与代偿，中间表示稳定，右侧表示更多选择。与 BSI 不作换算。",
   "颜色表示选择，不作评分。收藏只保存项目。"
  ]
 ],
 "ja": [
  [
   "調整",
   "状態像",
   "役割の木",
   "体験",
   "実践",
   "研究所",
   "参加"
  ],
  [
   "人間の潜在能力を引き出す研究所",
   "朝は会議を進められたのに夕方は言葉に詰まる。知識が同じなら何が変わったのでしょう。",
   "状態や負荷、環境が能力の発揮にどう関わるかを研究します。目標は本人が決めます。",
   "FIOHPR を保存",
   "創設者によれば長年にわたり数千人を観察しました。手法の記録、比較、専門家の育成につなげる構想です。一律の効果は確認されていません。"
  ],
  [
   "下の二つの枝を調整してください。図は個人の状態を計算しません。",
   "活力不足",
   "制御しにくい活動",
   "ゼロは安定を表し、休息、集中、行動を選べます。",
   "常に活動しなくても選択肢が広がります。",
   "左が強いと始めにくくなります。",
   "右が強いと停止や切り替えが難しくなります。",
   "どちらも選択を狭めます。",
   "なし",
   "中程度",
   "強い"
  ],
  [
   "体調",
   "気分",
   "機能状態",
   "持久力",
   "認知負荷",
   "身体負荷",
   "精神的負荷",
   "感情的負荷",
   "思考の明瞭さ",
   "集中力",
   "落ち着き",
   "いら立ちの調整",
   "回復力",
   "創造性",
   "職業上の可能性",
   "社会的な可能性",
   "人間関係",
   "役割の構成",
   "該当する場合の経済的生産性"
  ],
  [
   "ほかの15項目",
   "例 · ○ 前 → ● 後",
   "データなし。役割、課題、条件を先に決めます。",
   "気が散る要因が減れば話を聞きやすいですか。",
   "休息後に指導を再開できますか。",
   "別の発想を試す余裕がありますか。",
   "作業を中断して戻れますか。"
  ],
  [
   "以前 · ぼんやりして疲れる",
   "その後 · 明瞭で複数の考えを保てる",
   "時間／日",
   "2026年9月27日付の体験記 H075。本人は発想が豊かになったと述べています。推奨時間や予測ではありません。原因の検討には同様の課題、負荷、休息、回復の記録が必要です。"
  ],
  [
   "個人",
   "経緯、蓄積した代償、身体構造を把握します。",
   "制約を見つけ、方法を選び、変化を観察します。",
   "役割に気づき、試し、移行を選びます。",
   "要件を理解し、適応し、その場に集中します。",
   "何が可能になり、何を望みますか。"
  ],
  [
   "記述",
   "観察、原理、方法を分けます。",
   "初期評価",
   "目的、同意、専門性、指標を確認します。",
   "反復",
   "条件を比較し、差を記録します。",
   "発表",
   "質と限界を議論し、データを守ります。",
   "教育",
   "専門家を育成し、手法を再評価します。"
  ],
  [
   "有資格者が頭部、脊柱、代償、状態の関連を研究し、専門範囲内で前後の評価を設計します。",
   "一つの生体電気信号だけで個人の行動を説明することはできません。",
   "手順書ライブラリー",
   "対象、条件、初期状態、手順、測定、経過、見直し基準、限界、教育を記録します。"
  ],
  [
   "状態と行動の可能性",
   "負荷、適応、回復",
   "役割の学習と教育",
   "比較可能性とデータ保護",
   "生体電気と解釈の限界",
   "手法の再現性"
  ],
  [
   "共通の概念で測定を定義し、状態グラフによるデジタルツインと AI 支援を構想します。研究、教育、移転の検証が必要です。",
   "対称性研究所は人体構造を扱います。FIOHPR は行動、状態調整、役割選択の自由に焦点を当てます。"
  ],
  [
   "設立",
   "使命と運営を協議",
   "支援",
   "計画、報告、社会的価値を確認",
   "研究",
   "問い、倫理、発表を検討",
   "専門実践",
   "方法、限界、研修を記述",
   "協力",
   "委託と検収条件を決定",
   "参加",
   "問い合わせのみで登録はしません",
   "知的財産",
   "資料、権利、改変、譲渡の制限を確認"
  ],
  [
   "貢献、権利、成果配分は別途合意します。価値は適用性と検証費用に左右されます。",
   "概要と比較",
   "相談"
  ],
  [
   "初期状態",
   "行動能力",
   "役割選択",
   "役割の移行",
   "実現",
   "デジタルツイン",
   "左は消耗と代償、中央は安定、右は選択の拡大。BSI への換算はありません。",
   "色は選択を表し、採点はしません。保存対象はプロジェクトのみです。"
  ]
 ],
 "ko": [
  [
   "조절",
   "상태",
   "역할 나무",
   "경험",
   "실무",
   "연구소",
   "참여"
  ],
  [
   "인간 잠재력 실현 연구소",
   "아침에 회의를 진행하고 저녁에는 말이 잘 떠오르지 않습니다. 지식이 같다면 무엇이 달라졌을까요?",
   "상태와 부담, 환경이 능력 발휘에 미치는 영향을 연구합니다. 목표는 본인이 정합니다.",
   "FIOHPR 저장",
   "설립자는 여러 해 동안 수천 명을 관찰했다고 전합니다. 이를 바탕으로 방법을 기록하고 비교하며 전문가를 양성하려 합니다. 보편적인 효과는 입증되지 않았습니다."
  ],
  [
   "아래 두 가지를 조절하세요. 개인의 상태를 계산하지 않는 개념도입니다.",
   "활력 부족",
   "통제하기 힘든 활동",
   "영점은 안정을 뜻합니다. 휴식과 집중, 행동을 선택할 수 있습니다.",
   "계속 움직이지 않아도 선택지가 늘어납니다.",
   "왼쪽이 강하면 시작하기 어렵습니다.",
   "오른쪽이 강하면 멈추거나 전환하기 어렵습니다.",
   "두 제약 모두 선택을 좁힙니다.",
   "없음",
   "보통",
   "강함"
  ],
  [
   "몸 상태",
   "기분",
   "기능 상태",
   "지구력",
   "인지 부담",
   "신체 부담",
   "정신적 부담",
   "정서적 부담",
   "사고의 명료성",
   "집중력",
   "평온함",
   "짜증 조절",
   "회복력",
   "창의성",
   "직업적 가능성",
   "사회적 가능성",
   "인간관계",
   "역할 구성",
   "해당 시 경제적 생산성"
  ],
  [
   "다른 15개 항목",
   "예시 · ○ 전 → ● 후",
   "자료 없음. 역할, 과제와 조건을 먼저 정하세요.",
   "방해가 줄면 더 잘 들을 수 있나요?",
   "휴식 후 지도를 다시 시작할 수 있나요?",
   "다른 아이디어를 탐색할 여유가 있나요?",
   "한 일을 멈췄다가 돌아올 수 있나요?"
  ],
  [
   "이전 · 흐릿함과 피로",
   "이후 · 명료함과 여러 갈래의 생각",
   "시간/일",
   "2026년 9월 27일 기록 H075에서 본인은 창의성이 늘었다고 합니다. 권장 시간이나 예측이 아닙니다. 원인을 살피려면 비교 가능한 과제와 부담, 휴식, 회복 기록이 필요합니다."
  ],
  [
   "개인",
   "이력, 누적된 보상 작용과 신체 구조를 파악합니다.",
   "제약을 찾고 방법을 골라 변화를 관찰합니다.",
   "역할을 인식하고 시도한 뒤 전환을 선택합니다.",
   "요구를 이해하고 적응하며 역할에 집중합니다.",
   "무엇이 가능해졌고 무엇을 원하는가요?"
  ],
  [
   "기술",
   "관찰, 원리, 방법을 구분합니다.",
   "초기 평가",
   "목표, 동의, 전문 역량과 지표를 정합니다.",
   "반복",
   "조건을 비교하고 차이를 기록합니다.",
   "발표",
   "품질과 한계를 논의하고 데이터를 보호합니다.",
   "교육",
   "전문가를 양성하고 방법을 다시 평가합니다."
  ],
  [
   "자격을 갖춘 전문가가 머리, 척추, 보상 작용과 상태의 관련성을 조사하고 전문 범위 내에서 전후 평가를 설계합니다.",
   "생체 전기 신호 하나만으로 개인의 행동을 설명할 수 없습니다.",
   "절차 자료실",
   "대상, 조건, 초기 상태, 단계, 측정, 경과, 수정 기준, 한계와 교육을 기록합니다."
  ],
  [
   "상태와 행동 가능성",
   "부담, 적응과 회복",
   "역할 학습과 교육",
   "비교 가능성과 데이터 보호",
   "생체 전기와 해석의 한계",
   "방법의 재현성"
  ],
  [
   "공통 개념으로 측정을 정의합니다. 상태 그래프를 디지털 트윈과 인공지능 지원에 활용할 가능성이 있습니다. 연구, 교육, 이전 검증이 필요합니다.",
   "대칭 연구소는 인체 구조를 다룹니다. FIOHPR은 행동 가능성, 상태 조절과 역할 선택의 자유를 연구합니다."
  ],
  [
   "설립",
   "사명과 운영 합의",
   "후원",
   "계획, 보고와 공익 확인",
   "연구",
   "질문, 윤리와 발표 검토",
   "실무",
   "방법, 한계와 교육 기록",
   "협력",
   "의뢰와 검수 조건 결정",
   "참여",
   "등록 없이 문의만 진행",
   "지식재산",
   "자료, 권리, 수정 및 양도 제한 확인"
  ],
  [
   "기여와 권리, 성과 배분은 별도로 합의합니다. 가치는 적용 가능성과 검증 비용에 따라 달라집니다.",
   "요약 및 비교",
   "문의"
  ],
  [
   "초기 상태",
   "행동 능력",
   "역할 선택",
   "역할 전환",
   "실현",
   "디지털 트윈",
   "왼쪽은 소모와 보상, 중앙은 안정, 오른쪽은 선택의 확대입니다. BSI로 환산하지 않습니다.",
   "색은 선택을 나타내며 점수가 아닙니다. 즐겨찾기는 프로젝트만 저장합니다."
  ]
 ],
 "ar": [
  [
   "التحكم",
   "الملف",
   "شجرة الأدوار",
   "التجربة",
   "الممارسة",
   "المعهد",
   "المشاركة"
  ],
  [
   "معهد تحقيق الإمكانات البشرية",
   "تدير اجتماعًا صباحًا ثم يصعب عليك إيجاد الكلمات مساءً. ما الذي تغيّر إذا بقيت المعرفة كما هي؟",
   "ندرس كيف تؤثر الحالة والأعباء والسياق في استخدام القدرات. يختار الإنسان أهدافه بنفسه.",
   "حفظ مشروع FIOHPR",
   "يفيد المؤسس بأن الممارسة امتدت سنوات وشملت ملاحظة آلاف الأشخاص. تدفع هذه الملاحظات إلى توثيق الطرق ومقارنتها وتدريب المختصين. لم يثبت أثر موحّد للجميع."
  ],
  [
   "عدّل الفرعين السفليين. الرسم يشرح تصورًا ولا يحسب حالتك.",
   "نقص النشاط",
   "نشاط يصعب ضبطه",
   "يشير الصفر إلى استقرار يسمح باختيار الراحة أو التركيز أو الفعل.",
   "تتسع الخيارات دون الحاجة إلى نشاط دائم.",
   "عندما يغلب الفرع الأيسر يصعب البدء.",
   "عندما يغلب الأيمن يصعب التوقف والانتقال.",
   "يضيّق القيدان مجال الاختيار.",
   "غائب",
   "متوسط",
   "شديد"
  ],
  [
   "العافية",
   "المزاج",
   "الحالة الوظيفية",
   "التحمل البدني",
   "العبء المعرفي",
   "العبء البدني",
   "العبء النفسي",
   "العبء العاطفي",
   "صفاء الذهن",
   "التركيز",
   "الهدوء",
   "ضبط الانفعال",
   "التعافي",
   "الإبداع",
   "الفرص المهنية",
   "الإمكانات الاجتماعية",
   "العلاقات",
   "ملف الأدوار",
   "الإنتاجية الاقتصادية عند انطباقها"
  ],
  [
   "خمسة عشر بُعدًا آخر",
   "مثال · ○ قبل ← ● بعد",
   "لا بيانات. حدّد الدور والمهمة والظروف أولًا.",
   "هل يسهل الإصغاء مع تقليل المشتتات؟",
   "هل يمكن استئناف الإرشاد بعد الراحة؟",
   "هل هناك مجال لفكرة أخرى؟",
   "هل يمكن إيقاف مهمة ثم العودة إليها؟"
  ],
  [
   "سابقًا · ضبابية وإرهاق",
   "لاحقًا · وضوح ومسارات فكرية متعددة",
   "ساعة يوميًا",
   "في الشهادة H075 المؤرخة في 27 سبتمبر 2026 يصف صاحبها زيادة في توليد الأفكار. المدة ليست توصية أو توقعًا. يتطلب بحث الأسباب مهام قابلة للمقارنة وسجلات للعبء والراحة والتعافي."
  ],
  [
   "الإنسان",
   "فهم التاريخ والتعويضات المتراكمة وبنية الجسم.",
   "تحديد القيد واختيار النهج وملاحظة التغير.",
   "تمييز الدور وتجربته واختيار الانتقال.",
   "فهم المتطلبات والتكيف والحضور في الدور.",
   "ما الذي أصبح متاحًا وماذا يريد الشخص؟"
  ],
  [
   "الوصف",
   "فصل الملاحظات عن المبادئ والطرق.",
   "خط الأساس",
   "تحديد الهدف والموافقة والكفاءة والقياسات.",
   "التكرار",
   "مقارنة الظروف وتوثيق الفروق.",
   "النشر",
   "مناقشة الجودة والحدود وحماية البيانات.",
   "التدريب",
   "إعداد المختصين وإعادة تقييم الطريقة."
  ],
  [
   "يدرس المؤهلون الروابط المحتملة بين الرأس والعمود الفقري والتعويضات والحالة، ويخططون للتقييم قبل العمل وبعده ضمن اختصاصهم.",
   "لا تكفي إشارة كهربائية حيوية واحدة لتفسير سلوك الإنسان.",
   "مكتبة البروتوكولات",
   "توثيق الملاءمة والظروف والبداية والخطوات والقياسات والمتابعة ومعايير المراجعة والحدود والتدريب."
  ],
  [
   "الحالة وإمكان الفعل",
   "العبء والتكيف والتعافي",
   "تعلم الأدوار والتعليم",
   "قابلية المقارنة وحماية البيانات",
   "الكهرباء الحيوية وحدود التفسير",
   "إمكان تكرار الطرق"
  ],
  [
   "تحدد المفاهيم المشتركة القياسات. قد تدعم شبكة الحالات توأمًا رقميًا ومساعدة بالذكاء الاصطناعي. يلزم البحث والتعليم واختبار قابلية النقل.",
   "يدرس معهد التناظر بنية الإنسان. يدرس FIOHPR إمكان الفعل وضبط الحالة وحرية اختيار الأدوار."
  ],
  [
   "التأسيس",
   "الاتفاق على الرسالة والحوكمة",
   "الرعاية",
   "تحديد البرنامج والتقارير والنفع العام",
   "البحث",
   "مراجعة السؤال والأخلاق والنشر",
   "الممارسة",
   "وصف الطريقة والحدود والتدريب",
   "الشراكة",
   "تحديد المشروع وشروط القبول",
   "المشاركة",
   "استفسار فقط دون تسجيل",
   "الملكية الفكرية",
   "فحص المواد والحقوق وقيود التعديل والنقل"
  ],
  [
   "تُحدّد المساهمات والحقوق وتقاسم النتائج باتفاق مستقل. تعتمد القيمة على التطبيق وتكلفة التحقق.",
   "ملخص ومقارنة",
   "استفسار"
  ],
  [
   "الحالة الأولية",
   "القدرة على الفعل",
   "اختيار الدور",
   "الانتقال بين الأدوار",
   "التحقق",
   "التوأم الرقمي",
   "اليسار استهلاك وتعويض والوسط استقرار واليمين اتساع الخيارات. لا تحويل إلى مؤشر BSI.",
   "اللون يعبّر عن اختيارك بلا تقييم. الحفظ يخص المشروع وحده."
  ]
 ],
 "hi": [
  [
   "नियंत्रण",
   "प्रोफ़ाइल",
   "भूमिकाएँ",
   "अनुभव",
   "अभ्यास",
   "संस्थान",
   "भागीदारी"
  ],
  [
   "मानव क्षमता साकार करने का संस्थान",
   "सुबह बैठक का संचालन और शाम को सही शब्द खोजने में कठिनाई। यदि ज्ञान वही है तो क्या बदला?",
   "हम देखते हैं कि स्थिति, भार और संदर्भ क्षमताओं के उपयोग को कैसे प्रभावित करते हैं। लक्ष्य व्यक्ति चुनता है।",
   "FIOHPR सहेजें",
   "संस्थापक के अनुसार वर्षों के अभ्यास में हज़ारों लोगों का अवलोकन किया गया। इससे विधियों के दस्तावेज़ीकरण, तुलना और विशेषज्ञ प्रशिक्षण के प्रश्न उठते हैं। सभी पर एक जैसा प्रभाव प्रमाणित नहीं है।"
  ],
  [
   "नीचे की दोनों शाखाएँ बदलें। चित्र अवधारणा समझाता है और आपकी स्थिति की गणना नहीं करता।",
   "सक्रियता की कमी",
   "अनियंत्रित सक्रियता",
   "शून्य स्थिरता दर्शाता है। आराम, एकाग्रता और काम में से चुना जा सकता है।",
   "लगातार सक्रिय रहे बिना भी विकल्प बढ़ते हैं।",
   "बायाँ पक्ष हावी हो तो शुरुआत कठिन है।",
   "दायाँ पक्ष हावी हो तो रुकना या बदलना कठिन है।",
   "दोनों बाधाएँ विकल्प घटाती हैं।",
   "अनुपस्थित",
   "मध्यम",
   "तीव्र"
  ],
  [
   "कुशलता का अनुभव",
   "मनोदशा",
   "कार्यात्मक स्थिति",
   "शारीरिक सहनशक्ति",
   "संज्ञानात्मक भार",
   "शारीरिक भार",
   "मानसिक भार",
   "भावनात्मक भार",
   "विचारों की स्पष्टता",
   "एकाग्रता",
   "शांति",
   "चिड़चिड़ेपन पर नियंत्रण",
   "पुनर्बहाली",
   "रचनात्मकता",
   "पेशेवर अवसर",
   "सामाजिक अवसर",
   "संबंध",
   "भूमिका प्रोफ़ाइल",
   "जहाँ लागू हो आर्थिक उत्पादकता"
  ],
  [
   "15 और आयाम",
   "उदाहरण · ○ पहले → ● बाद में",
   "आँकड़े नहीं हैं। पहले भूमिका, कार्य और परिस्थितियाँ तय करें।",
   "क्या कम व्यवधान से सुनना आसान होता है?",
   "क्या आराम के बाद मार्गदर्शन फिर शुरू हो सकता है?",
   "क्या दूसरे विचार की जगह है?",
   "क्या काम रोककर उस पर वापस लौट सकते हैं?"
  ],
  [
   "पहले · धुंधलापन और थकान",
   "बाद में · स्पष्टता और कई विचारधाराएँ",
   "घंटे प्रतिदिन",
   "27 सितंबर 2026 के व्यक्तिगत विवरण H075 में लेखक ने अधिक विचार आने की बात कही। अवधि कोई सलाह या पूर्वानुमान नहीं है। कारण जाँचने के लिए तुलनीय कार्य, भार, आराम और पुनर्बहाली के अभिलेख चाहिए।"
  ],
  [
   "व्यक्ति",
   "इतिहास, संचित क्षतिपूर्ति और शरीर की संरचना को समझें।",
   "बाधा पहचानें, तरीका चुनें और बदलाव देखें।",
   "भूमिका पहचानें, आज़माएँ और बदलाव चुनें।",
   "माँगें समझें, अनुकूलन करें और भूमिका में उपस्थित रहें।",
   "अब क्या संभव है और व्यक्ति क्या चाहता है?"
  ],
  [
   "विवरण",
   "अवलोकन, सिद्धांत और विधियाँ अलग करें।",
   "आरंभिक स्थिति",
   "उद्देश्य, सहमति, योग्यता और माप तय करें।",
   "दोहराव",
   "परिस्थितियों की तुलना करें और अंतर लिखें।",
   "प्रकाशन",
   "गुणवत्ता और सीमाओं पर चर्चा करें, डेटा सुरक्षित रखें।",
   "प्रशिक्षण",
   "विशेषज्ञ तैयार करें और विधि फिर जाँचें।"
  ],
  [
   "योग्य विशेषज्ञ सिर, रीढ़, क्षतिपूर्ति और स्थिति के संभावित संबंधों का अध्ययन करते हैं। वे अपनी योग्यता के दायरे में पहले और बाद का आकलन तय करते हैं।",
   "अकेला जैवविद्युत संकेत व्यक्ति के व्यवहार को पूरी तरह नहीं समझाता।",
   "प्रोटोकॉल संग्रह",
   "पात्रता, परिस्थितियाँ, आरंभ, चरण, माप, निगरानी, संशोधन के नियम, सीमाएँ और प्रशिक्षण दर्ज करें।"
  ],
  [
   "स्थिति और कार्य की उपलब्धता",
   "भार, अनुकूलन और पुनर्बहाली",
   "भूमिका सीखना और शिक्षा",
   "तुलनीयता और डेटा सुरक्षा",
   "जैवविद्युत और व्याख्या की सीमाएँ",
   "विधियों की पुनरावृत्ति"
  ],
  [
   "साझी अवधारणाओं से माप तय होते हैं। स्थितियों का ग्राफ़ डिजिटल प्रतिरूप और कृत्रिम बुद्धिमत्ता की सहायता का आधार बन सकता है। शोध, प्रशिक्षण और हस्तांतरण की जाँच आवश्यक है।",
   "सममिति संस्थान मानव संरचना का अध्ययन करता है। FIOHPR काम करने की क्षमता, स्थिति के नियमन और भूमिका चुनने की स्वतंत्रता पर केंद्रित है।"
  ],
  [
   "स्थापना",
   "उद्देश्य और शासन तय करें",
   "सहयोग",
   "कार्यक्रम, रिपोर्ट और जनहित तय करें",
   "शोध",
   "प्रश्न, नैतिकता और प्रकाशन जाँचें",
   "व्यावसायिक अभ्यास",
   "विधि, सीमाएँ और प्रशिक्षण दर्ज करें",
   "साझेदारी",
   "परियोजना और स्वीकृति की शर्तें तय करें",
   "भागीदारी",
   "सिर्फ़ जानकारी, पंजीकरण नहीं",
   "बौद्धिक संपदा",
   "सामग्री, अधिकार, अनुकूलन और हस्तांतरण की सीमाएँ जाँचें"
  ],
  [
   "योगदान, अधिकार और परिणामों के लिए अलग समझौता चाहिए। मूल्य उपयोगिता और सत्यापन की लागत पर निर्भर है।",
   "सार और तुलना",
   "पूछताछ"
  ],
  [
   "आरंभिक स्थिति",
   "कार्य क्षमता",
   "भूमिका चुनना",
   "भूमिका बदलना",
   "साकार करना",
   "डिजिटल प्रतिरूप",
   "बाईं ओर खर्च और क्षतिपूर्ति, मध्य में स्थिरता और दाईं ओर अधिक विकल्प हैं। BSI में रूपांतरण नहीं है।",
   "रंग चयन दिखाता है, अंक नहीं। बुकमार्क केवल परियोजना सहेजता है।"
  ]
 ]
};
const lex=scenes[lang];
function content([nav,entry,control,axes,profile,story,human,cycle,methods,labs,model,paths,end,steps],g){
 return [
 entry[0],g[0],entry[1],entry[2],g[7],entry[3],entry[4],
 nav[0],g[1]+' '+control[0],'I · '+control[1],'II · '+control[2],...control.slice(3,8),
 nav[1],g[2]+' '+steps[6],axes.join('|'),...profile.slice(0,3),
 local[0],g[3],'10 / 86 · CRANIO Personal Navigator T0 v0.2',...local.slice(1,7),steps[7],
 nav[3],g[4],story[0],story[1],' '+story[2],story[3],
 nav[4],g[5],...human,nav[5],...cycle,...methods,
 nav[5],g[6],...model,nav[6],g[9],end[0],end[1]
 ]
}
const strings=lex&&content(lex,guides[lang]);
function L(index,base){return strings?strings[index]:base}
const panel=el('div',null,'fi');panel.lang=lang;panel.dir=lang==='ar'?'rtl':'ltr';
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
const labels=lex?lex[0]:t(['Управление','Профиль','Дерево ролей','Опыт','Практика','Институт','Участие'],['Control','Profile','Role tree','Case','Practice','Institute','Participate']);
const nav=el('nav',null,'fi-nav');
['control','profile','tree','reflection','case','practice','institute','join'].forEach((id,i)=>{const a=el('a',id==='reflection'?'00':labels[i>3?i-1:i]);a.href='#'+id;if(id==='reflection')a.setAttribute('aria-label','00 · '+(lex?guides[lang][0]:ru?'Кто я?':'Who am I?'));nav.append(a)});
const intro=el('div',null,'fi-entry');
intro.lang=lang;intro.dir=panel.dir;
const mission=L(0,t('Институт развития и реализации человеческого потенциала','Human Potential Realization Institute'));
intro.append(el('strong','FIOHPR  ·  '+mission),el('h2',L(1,t('Способность есть. Что мешает ею воспользоваться?','You have the ability. What stands between you and using it?'))),el('p',L(2,t('Один и тот же человек может уверенно вести встречу утром и с трудом подбирать слова вечером. Что изменилось за день, если знания остались прежними?','A person can lead a meeting in the morning and struggle to find words by evening. If their knowledge has not changed, what has?'))));
intro.append(el('p',L(3,t('Проект института исследует доступ к возможностям в конкретном состоянии. Человек сам выбирает нагрузку, роль и момент остановки. Участие в создании института открыто для обсуждения.','This proposed institute studies access to abilities in context. People choose their load, roles and when to stop. Founding participation is open for discussion.'))));
const hero=main.querySelector('.rf-lead');
main.dir=panel.dir;
{
 const copy=hero.querySelector('.rf-title');copy.querySelector('h2')?.remove();copy.append(intro);
 const primary=ask(L(4,t('Обсудить создание института','Discuss founding the institute')));primary.className='buy';actions.querySelector('a').replaceWith(primary);
 actions.querySelector('[data-bookmark]').setAttribute('aria-label',L(5,t('Сохранить архитектуру FIOHPR','Save FIOHPR architecture')));
}
const origin=el('p',L(6,t('По словам основателя, специалисты годами наблюдали изменения у тысяч людей. Это источник исследовательских вопросов. Институт задуман для описания методов, сопоставления наблюдений и обучения специалистов. Подтверждения единого эффекта для всех нет.','The founder reports years of practice and observations involving thousands of people. These observations motivate research questions. The proposed institute would document methods, compare observations and train practitioners. A uniform effect has not been established.')));
panel.append(origin,nav);
const control=section('control',L(7,t('Управление открывает выбор','Control makes room for choice')),L(8,t('Измените две нижние ветви. Это качественный рисунок модели CONTROL / POTENTIAL. Он не вычисляет состояние человека.','Adjust both lower branches. This CONTROL / POTENTIAL sketch illustrates a concept. It does not calculate a person’s state.')));
const frame=el('div',null,'fi-split'),vector=el('div',null,'fi-vector'),controls=el('div');
control.append(frame);frame.append(vector,controls);
const pale='#f8efcd',mint='#90e4c8';
vector.innerHTML='<svg aria-hidden="true" viewBox="0 0 450 340"><g stroke="#568c83" fill="none" opacity=".5"><circle cx="225" cy="175" r="135"/><circle cx="225" cy="175" r="94"/><path d="M15 175H435M225 12V326" stroke-dasharray="3 6"/></g><g class="fan" stroke="'+mint+'" stroke-linecap="round"></g><path d="M225 175V39M215 51L225 36L235 51" fill="none" stroke="'+pale+'" stroke-width="4"/><g stroke="#ffac77" fill="none" stroke-linecap="round"><path d="M225 175L78 279"/><path d="M225 175L372 279"/><path d="M225 175V304M215 294L225 307L235 294"/></g><circle cx="225" cy="175" r="16" fill="'+pale+'"/><g fill="'+pale+'" font-size="18" text-anchor="middle"><text x="225" y="181" fill="#123630">0</text><text x="225" y="23">+</text><text x="56" y="295">I</text><text x="397" y="295">II</text><text x="225" y="330">−</text></g></svg>';
const sliders=[L(9,t('I · Дефицит активности','I · Activity deficit')),L(10,t('II · Неуправляемая активность','II · Uncontrolled activity'))].map((label,i)=>{
 const wrap=el('label',label),v=el('input');v.type='range';v.min=0;v.max=2;v.step=1;v.value=i?1:2;wrap.append(v);controls.append(wrap);return v
});
const desc=el('p');desc.setAttribute('aria-live','polite');controls.append(desc,el('p',L(11,t('0 — стабилизация. Дальше можно отдыхать, держать фокус, действовать, менять роль или завершать действие. Выбирать спокойствие так же важно, как активность.','0 marks stabilisation. Rest, focus, action, switching roles and stopping become options. Calm is as much a choice as activity.'))));
function draw(){
 const [a,b]=sliders.map(v=>+v.value);
 sliders.forEach(v=>v.setAttribute('aria-valuetext',(lex?lex[2].slice(8):t(['нет','умеренно','сильно'],['absent','moderate','strong']))[v.value]));
 const svg=vector.querySelector('svg'),fan=svg.querySelector('.fan');fan.replaceChildren();
 const limit=Math.max(a,b);
 for(let i=-5;i<=5;i++){
 const ray=document.createElementNS(svg.namespaceURI,'path');
 ray.setAttribute('d','M225 175 Q225 120 '+(225+i*[35,20,8][limit]+(a-b)*12)+' '+(50+Math.abs(i)*9+limit*22));
 ray.setAttribute('stroke-width',i%2?2:5);ray.setAttribute('opacity','.7');ray.setAttribute('fill','none');fan.append(ray)
 }
 svg.querySelectorAll('g:nth-of-type(3) path').forEach((p,i)=>p.setAttribute('stroke-width',[1+5*a,1+5*b,1+3*limit][i]));
 svg.querySelector('svg>circle').setAttribute('r',limit===0?23:16);
 desc.textContent=!limit?L(12,t('Веер раскрыт. Выбор возможен без требования постоянной активности.','The fan opens. Choice does not require constant activity.')):a>b?L(13,t('Слева преобладает дефицит. В модели труднее начать действие.','The left branch dominates. Starting an activity is harder in this model.')):b>a?L(14,t('Справа преобладает импульсивность. В модели труднее остановиться и переключиться.','The right branch dominates. Stopping and switching are harder in this model.')):L(15,t('Две ветви ограничивают выбор одновременно. Нижняя ось показывает сужение возможностей.','Both branches restrict choice. The lower axis represents a narrower range of options.'))
}
sliders.forEach(v=>v.oninput=draw);draw();
const profile=section('profile',L(16,t('Один человек, разные оси','One person, many dimensions')),L(17,t('HUMAN POTENTIAL TRANSITION SYSTEMS · Концептуальная шкала −10…+10. Это учебный пример, без диагностической валидации и без пересчёта в BSI. Слева — расход и компенсация, в центре — устойчивость, справа — расширение выбора.','HUMAN POTENTIAL TRANSITION SYSTEMS · A conceptual −10…+10 scale. This example is not validated for diagnosis or convertible to BSI. Left means depletion or compensation, centre means stability, right means broader choice.')));
const axes=L(18,t('Самочувствие|Настроение|Функциональное состояние|Физическая выносливость|Когнитивная нагрузка|Физическая нагрузка|Психическая нагрузка|Эмоциональная нагрузка|Ясность мышления|Концентрация|Спокойствие|Управляемость раздражительности|Восстановление|Творческая активность|Профессиональные возможности|Социальные возможности|Качество отношений|Ролевой профиль|Экономическая продуктивность, если применимо','Wellbeing|Mood|Functional state|Physical endurance|Cognitive load|Physical load|Mental load|Emotional load|Clarity|Concentration|Calm|Managing irritability|Recovery|Creativity|Professional opportunities|Social opportunities|Relationships|Role profile|Economic productivity where applicable')).split('|');
const axisBox=el('div',null,'fi-axes'),more=el('details');
more.append(el('summary',L(19,t('Ещё 15 осей','15 more dimensions'))));
profile.append(el('strong',L(20,t('Демонстрационные значения · ○ было → ● стало','Illustrative values · ○ before → ● after'))),axisBox,more);
const examples={9:[-4,1],12:[-2,0],13:[0,3],17:[-1,1]};
const prompts=lex?lex[4].slice(3):t(['В разговоре трудно удерживать нить. Что меняется в роли слушателя при меньшем числе отвлечений?','После нагрузки нужен перерыв. Удаётся ли наставнику вернуться к задаче после паузы?','На поиск вариантов не хватает ресурса. Появляется ли у автора возможность рассмотреть ещё одно решение?','Две роли конкурируют за время. Может ли человек осознанно прервать одну задачу и вернуться к другой?'],['A conversation is hard to follow. Can a listener stay engaged with fewer distractions?','A break is needed after effort. Can a mentor resume the task after resting?','There is little room for alternatives. Can a creator explore another option?','Two roles compete for time. Can a person pause one task and return to the other?']);
const sample=Object.keys(examples).map(Number);
[...sample,...axes.map((_,i)=>i).filter(i=>!examples[i])].forEach((i,n)=>{
 const row=el('details'),sum=el('summary'),bar=el('span',null,'fi-bar'),v=examples[i];row.className='fi-row';
 sum.append(el('span',axes[i]),bar,el('b',v?v.join(' → '):'—'));
 sum.lastElementChild.dir='ltr';if(v)v.forEach((x,j)=>{const mark=el('i');mark.style.left=(x+10)*5+'%';mark.className=j?'after':'';bar.append(mark)});
 row.append(sum,el('p',prompts[n]||L(21,t('Данных нет. Для сопоставления сначала нужны выбранная роль, одинаковая задача, нагрузка и критерий наблюдения.','No observations yet. First specify the role, a comparable task and load, and an observation criterion.'))));
 (v?axisBox:more).append(row)
});
const tree=section('tree',local?local[0]:L(22,t('Дерево человеческого потенциала','Tree of human potential')),L(23,t('Корни — условия и ограничения. Ствол — устойчивость и управление. Выберите плод или ветвь, затем примеряйте роль. Развивать каждую роль не требуется.','Roots represent conditions and constraints. The trunk stands for stability and control. Choose a fruit or a branch to try on a role. Developing every role is optional.')));
tree.append(el('strong',L(24,t('10 ветвей · 86 исходных ролей · CRANIO Personal Navigator T0 v0.2','10 branches · 86 original roles · CRANIO Personal Navigator T0 v0.2'))));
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
const branch=select(local?local[1]:L(25,t('Ветвь','Branch')),catalog.map(([n],i)=>(i+1)+' · '+n)),role=select(local?local[2]:L(26,t('Роль','Role')),[]);
const stateNames=local?local[7].split(';'):t(['Сейчас','Иногда','Раньше','Хочу','Вынужденно','Нет','Не знаю'],['Now','Sometimes','Previously','Want to','Obliged','No','Unsure']);
const status=select(local?local[3]:L(27,t('Отношение к роли','Role status')),stateNames);
const stage=select(local?local[4]:L(28,t('Мой выбор','My choice')),local?local[8].split(';'):t(['Не определено','Рост','Зрелость','Пауза','Осознанный отказ'],['Undecided','Growth','Maturity','Pause','Deliberate refusal']));
const questions=local?local[9].split(';'):t(['Что доступно сейчас?','Что интересно?','Какие ресурсы нужны?'],['What is accessible now?','What interests you?','Which resources are needed?']);
const fields=questions.map(q=>{const input=el('input');input.maxLength=160;input.placeholder=q;input.setAttribute('aria-label',q);editor.append(input);return input});
const form=el('form'),custom=el('input'),add=el('button',local?local[5]:L(29,t('Добавить','Add')));
custom.placeholder=local?local[6]:L(30,t('Моя роль','My own role'));custom.setAttribute('aria-label',custom.placeholder);custom.maxLength=70;form.append(custom,add);editor.append(form);
const saved=new Map(),buttons=new Map();
const key=()=>branch.value+'-'+role.value;
function change(){
 saved.set(key(),[status.value,stage.value,...fields.map(f=>f.value)]);
 const fruit=buttons.get(key());if(fruit){fruit.dataset.stage=stage.value;fruit.title=role.selectedOptions[0].text+' · '+stage.selectedOptions[0].text}
}
function show(){
 const [v,w,...values]=saved.get(key())||['6','0'];
 status.value=v;stage.value=w;fields.forEach((f,i)=>f.value=values[i]||'');
 const selected=buttons.has(key())?key():'0-0';
 buttons.forEach((b,k)=>{b.tabIndex=k===selected?0:-1;b.setAttribute('aria-pressed',String(k===key()))})
}
function pick(i,j){
 branch.value=String(i);role.replaceChildren();catalog[i][1].forEach((name,k)=>role.add(new Option(name,k)));
 role.value=String(j);show()
}
for(const [i,j,x,y] of points){
 const b=el('button',null,'fruit');b.type='button';b.title=catalog[i][1][j];b.setAttribute('aria-label',b.title);
 b.style.left=(x/4.9)+'%';b.style.top=(y/4.4)+'%';
 b.tabIndex=-1;b.onclick=()=>{pick(i,j);role.focus()};
 b.onkeydown=e=>{
  const delta={ArrowRight:1,ArrowLeft:-1,ArrowUp:-1,ArrowDown:1}[e.key];
  if(!delta&&!['Home','End'].includes(e.key))return;
  e.preventDefault();
  const list=[...buttons.values()],index=list.indexOf(b);
  const n=e.key==='Home'?0:e.key==='End'?list.length-1:(index+delta+list.length)%list.length;
  b.tabIndex=-1;list[n].tabIndex=0;list[n].focus()
 };
 buttons.set(i+'-'+j,b);canopy.append(b)
}
branch.onchange=()=>pick(+branch.value,0);role.onchange=show;
[status,stage,...fields].forEach(f=>f.oninput=change);
form.onsubmit=e=>{e.preventDefault();const name=custom.value.trim();if(!name)return;const n=+branch.value;const list=catalog[n][1];if(!list.includes(name))list.push(name);pick(n,list.indexOf(name));custom.value='';role.focus()};
pick(5,2);
tree.append(el('small',L(31,t('Примерочная ролей · Цвет и форма плода показывают ваш выбор, не оценку личности. Свои роли доступны в списке ветви. Записи остаются только на этой странице до перезагрузки. Закладка сохраняет архитектуру отдельно.','Role fitting · Fruit colour and shape show your choices, not a personal score. Custom roles appear in the branch list. Entries last until reload. The bookmark saves the architecture separately.'))));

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
 const jump=nav.querySelector('[href="#reflection"]');jump.textContent='00 · '+who;jump.removeAttribute('aria-label');
 scene.id='reflection';scene.tabIndex=-1;scene.lang=lang;scene.dir=lang==='ar'?'rtl':'ltr';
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
  direction.textContent=((backward!==(lang==='ar'))?'→ ':'← ')+(backward?forward:reverse);
  strip.replaceChildren(...order);order[0].click()
 }
 direction.onclick=()=>{backward=!backward;renderQuestions()};
 renderQuestions();
 panel.append(scene)
}
const story=section('case',L(32,t('Когда меняется доступ к работе','When access to work changes')),L(33,t('Личное свидетельство из архива практики, запись H075 от 27.09.2026. Дата относится к рассказу. Это не датированный эксперимент, не норма рабочего дня и не прогноз для других людей.','Personal account in practice archive entry H075, 27 September 2026. The date belongs to the account. This is neither a measured experiment nor a recommended schedule or forecast.')));
const bars=el('div',null,'fi-bars');
for(const [label,range,width] of [[L(34,t('Раньше · туман и истощение','Earlier · fog and fatigue')),'3–4',33],[L(35,t('Позднее · ясность и работа с несколькими идеями','Later · clarity and several lines of thought')),'8–12',100]]){
 const b=el('p',label);b.append(el('b',' · '+range+L(36,t(' ч/день',' h/day'))));const stripe=el('i');stripe.style.width=width+'%';b.append(stripe);bars.append(b)
}
story.append(bars,el('p',L(37,t('Автор описывает переход от компенсации и расхода ресурса к более длительной ясной работе и созданию новых идей. Чтобы оценить изменение, нужны сопоставимые задачи, записи нагрузки, отдыха и восстановления. Причину по этому рассказу определить нельзя.','The author describes a shift from compensation and depletion to sustained clarity and generating ideas. Evaluation would require comparable tasks, records of workload, rest and recovery. This account cannot establish causation.'))));
const practice=section('practice',L(38,t('От наблюдения к проверяемому подходу','From observation to a testable approach')),L(39,t('На одной задаче исследователь сравнивает исходное и повторное наблюдение. Сам человек определяет, что для него важно и когда прекратить участие.','A researcher compares an initial and repeat observation on the same task. The person chooses what matters and when to stop.')));
const lanes=el('div',null,'fi-lanes');practice.append(lanes);
function lane(title,items){
 const d=el('div');d.append(el('strong',title));items.forEach(([name,body],i)=>fold(d,lex&&title===lex[6][0]?lex[13][i]:name,body));lanes.append(d)
}
lane(L(40,t('Человек','Person')),[
 ['ACTUAL HUMAN → HUMAN STATE',L(41,t('История и накопленные компенсации, структурная организация, условия жизни. Какая задача доступна сегодня?','History, accumulated compensations, structural organisation and living conditions. Which task is accessible today?'))],
 ['HUMAN CAPACITY → ROLE VECTOR CAPACITY',L(42,t('Что ограничивает доступ к состоянию? Выбор подхода, наблюдаемое изменение и ресурс на конкретную роль. Учесть конкуренцию ролей, поддержание и восстановление.','What limits state access? Choose an approach, observe change and consider the resources, competing roles, maintenance and recovery involved.'))],
 ['ROLE AWARENESS → ROLE NAVIGATION',L(43,t('Распознать роль, примерить её, выбрать переход или паузу.','Notice the role, try it on and choose a transition or a pause.'))],
 ['ROLE LITERACY → ROLE FLUENCY → ROLE PRESENCE',L(44,t('Понимать требования, адаптироваться, переключаться и оставаться в выбранной роли.','Understand demands, adapt, switch and stay present in a chosen role.'))],
 ['REALIZATION → EXPANDED HUMAN POTENTIAL',L(45,t('Какие возможности человек смог использовать и что теперь выбирает?','What became available, and what does the person now choose?'))]
]);
lane(L(46,t('Институт · проект цикла','Institute · proposed cycle')),[
 [L(47,t('Практика → описание','Practice → description')),L(48,t('Собрать наблюдения, разграничить принципы, подходы, методы и технологии.','Collect observations and distinguish principles, approaches, methods and technologies.'))],
 [L(49,t('Протокол → исходное состояние','Protocol → baseline')),L(50,t('Определить цель, условия, согласие, специалиста, параметры и критерии пересмотра.','Define a goal, conditions, consent, practitioner, measures and review criteria.'))],
 [L(51,t('Повторение → изменение','Repetition → change')),L(52,t('При сопоставимых условиях повторить оценку. Зафиксировать разницу, отсутствие изменений и альтернативные объяснения.','Repeat under comparable conditions. Record differences, null observations and alternative explanations.'))],
 [L(53,t('Анализ → публикация','Analysis → publication')),L(54,t('Проверить качество данных и ограничения, обсудить результаты и согласовать обезличенное раскрытие.','Review quality and limitations, discuss findings and agree on anonymised disclosure.'))],
 [L(55,t('Обучение → новая проверка','Training → reassessment')),L(56,t('Подготовить специалистов и пересмотреть метод после независимого повторения.','Train practitioners and revise the method after independent replication.'))]
]);
fold(practice,'PRIMORDIS / CRANIO SYSTEMS',L(57,t('Исходный физический контур практики. Исследуется возможная связь организации головы и позвоночника, компенсаций и состояния. Программу и оценку до и после определяет квалифицированный специалист в пределах компетенций.','The physical practice explores possible links between head and spine organisation, compensations and state. Qualified practitioners define the programme and before-and-after assessment within their remit.')));
fold(practice,lex?lex[9][4]:'HUMAN ELECTRICAL ORGANIZATION',L(58,t('Отдельный исследовательский вопрос о связи биоэлектрических характеристик с состоянием. Его нельзя сводить к одному сигналу или использовать как готовое объяснение поведения.','A separate question about bioelectrical characteristics and state. A single signal cannot stand in for the whole person or explain behaviour by itself.')));
fold(practice,L(59,t('Что войдёт в библиотеку протоколов','Proposed protocol library')),L(60,t('Кому подходит подход, при каких ограничениях и условиях, каково исходное состояние, последовательность действий специалиста, измерения, контроль, пересмотр и обучение. Это план документации. Защищённые методы и инструкции вмешательства не публикуются.','Eligibility, conditions, baseline, professional workflow, measurements, monitoring, review and training. This is a documentation plan. Proprietary methods and intervention instructions are excluded.')));
const institution=section('institute',L(61,t('Шесть проектируемых лабораторий','Six proposed laboratories')),L(62,t('Как превратить единичное наблюдение в знание, которое можно проверить и передать? Лаборатории ниже — проект распределения задач.','How can one observation become knowledge others can test and teach? These labs represent proposed responsibilities.')));
const labs=el('div',null,'fi-labs');institution.append(labs);
['Human State Lab','Human Capacity Lab','Role Research & Education Lab','Measurement & Data Lab','Human Electrical Research Lab','Methods & Practice Lab'].forEach((name,i)=>{
 const card=el('div');card.append(el('b',lex?'0'+(i+1):name),el('p',lex?lex[9][i]:t(['Контекст состояния и доступ к действию','Нагрузка, адаптация и восстановление','Освоение ролей и обучение специалистов','Сопоставимость измерений и защита данных','Биоэлектрические характеристики и пределы интерпретации','Описание практики и повторяемость протоколов'],['State context and access to action','Workload, adaptation and recovery','Role learning and professional training','Comparable measures and data protection','Bioelectrical characteristics and interpretation limits','Practice descriptions and protocol reproducibility'])[i]));labs.append(card)
});
fold(institution,lex?lex[13][5]:'Human State Twin / Human Twin',L(63,t('Предлагаемая последовательность разработки. Онтология и общее семантическое ядро задают смысл измерений. Граф состояний может стать основой модели человека и ИИ-сопровождения. Далее нужны исследовательская проверка, обучение и оценка переносимости.','Proposed sequence. Ontology and shared semantics define the measurements. A state graph could support a human model and AI assistance. Research, training and transfer evaluation must follow.')));
institution.append(el('p',L(64,t('Институт симметрии — самостоятельное направление структурной организации человека. В центре FIOHPR — доступность действий, управление состоянием и свобода выбора ролей.','The Institute of Symmetry is a separate direction focused on human structural organisation. FIOHPR examines access to action, state regulation and freedom to choose roles.'))));
const join=section('join',L(65,t('Какую часть института вы хотите создать?','What would you like to help build?')),L(66,t('Проект опирается на практику отдельных специалистов. Юридическая институция, открытый набор и действующие лаборатории не заявлены. Первый шаг — обсуждение задачи, вклада, ответственности и доступа к результатам.','This proposal draws on individual practitioners’ experience. It does not claim an operating institution, active recruitment or established laboratories. First agree goals, contributions, responsibilities and access to results.')));
const paths=lex?Array.from({length:7},(_,i)=>[lex[11][2*i],i===0?guides[lang][7]:i===5?guides[lang][8]:lex[12][2]+' · '+lex[11][2*i],lex[11][2*i+1]]):t([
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
join.append(el('p',L(67,t('Потенциальная ценность — более осознанный выбор для человека, сопоставимые наблюдения для науки, обучение специалистов и возможность совместной разработки. Экономика зависит от стоимости проверки и применимости методов. Права, вклад и распределение результатов определяются отдельным соглашением.','Potential value includes personal agency, comparable observations, practitioner education and joint development. Economics depend on verification costs and applicability. Rights, contributions and distribution of results require separate agreement.'))));
{
 actions.after(panel);
 const archive=el('details',null,'fi-passport');archive.append(el('summary',L(68,t('Краткий паспорт и ориентир для сравнения','Short passport and comparison reference'))));
 for(const child of [...main.children])if(![hero,actions,panel].includes(child))archive.append(child);
 main.append(archive);if(archive.querySelector('#'+(['value','cost','ownership','next'].includes(location.hash.slice(1))?location.hash.slice(1):'none')))archive.open=true;
}
const target=document.getElementById(location.hash.slice(1));if(target&&panel.contains(target)){if(panel.parentElement.tagName==='DETAILS')panel.parentElement.open=true;target.scrollIntoView()}
})();