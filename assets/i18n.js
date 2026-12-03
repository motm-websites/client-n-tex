/* N-TEX language switcher (loaded from the shared header in index.html, synced to pSEO pages).
   English stays the source text in the HTML. Homepage + shared header/footer text is swapped
   from the hand-written dictionary below (matched by its exact English text). pSEO article
   bodies (main.pseo-generated-content) are machine-translated by Google's free Website
   Translator, loaded only on those pages and only when a non-English language is chosen. */
(function () {
function init() {
  'use strict';

  var LANGS = ['en', 'fr', 'ar', 'sw', 'am'];
  var STORE = 'ntex-lang';

  // [English, Français, العربية, Kiswahili, አማርኛ]. Brand names, model names and acronyms
  // (N-TEX, FIBC, HDPE, PP, PET, D-Cut, WhatsApp) are kept as-is on purpose.
  var T = [
    ['Home', 'Accueil', 'الرئيسية', 'Nyumbani', 'መነሻ'],
    ['Challenges', 'Défis', 'التحديات', 'Changamoto', 'ተግዳሮቶች'],
    ['Why N-TEX', 'Pourquoi N-TEX', 'لماذا N-TEX', 'Kwa Nini N-TEX', 'ለምን N-TEX'],
    ['Solutions', 'Solutions', 'الحلول', 'Suluhisho', 'መፍትሄዎች'],
    ['Machinery', 'Machines', 'الآلات', 'Mashine', 'ማሽኖች'],
    ['Industries', 'Industries', 'الصناعات', 'Viwanda', 'ኢንዱስትሪዎች'],
    ['Machine Selection', 'Choix des machines', 'اختيار الآلات', 'Uchaguzi wa Mashine', 'የማሽን ምርጫ'],
    ['Quality', 'Qualité', 'الجودة', 'Ubora', 'ጥራት'],
    ['FAQ', 'FAQ', 'الأسئلة الشائعة', 'Maswali', 'ጥያቄዎች'],
    ['Talk to Us', 'Contactez-nous', 'تواصل معنا', 'Tuongee', 'ያግኙን'],
    ['Skip to main content', 'Aller au contenu principal', 'تخطَّ إلى المحتوى الرئيسي', 'Ruka hadi maudhui makuu', 'ወደ ዋናው ይዘት ይዝለሉ'],
    ['N-TEX Industrial Machinery', 'N-TEX Machines industrielles', 'N-TEX للآلات الصناعية', 'N-TEX Mashine za Viwandani', 'N-TEX የኢንዱስትሪ ማሽኖች'],
    ['Machinery That Solves', 'Des machines qui résolvent', 'آلات تحلّ', 'Mashine Zinazotatua', 'የምርት ተግዳሮቶችን የሚፈቱ'],
    ['Production Challenges', 'vos défis de production', 'تحديات الإنتاج', 'Changamoto za Uzalishaji', 'ማሽኖች'],
    ['From woven sacks and FIBC to corrugation, jute, non-woven and textile applications, N-TEX provides industrial machinery designed to improve production efficiency, process consistency and material handling.',
      'Des sacs tissés et FIBC au carton ondulé, au jute, au non-tissé et au textile, N-TEX fournit des machines industrielles conçues pour améliorer l\'efficacité de production, la régularité des procédés et la manutention des matières.',
      'من الأكياس المنسوجة وأكياس FIBC إلى الكرتون المموج والجوت والأقمشة غير المنسوجة والمنسوجات، توفر N-TEX آلات صناعية مصممة لتحسين كفاءة الإنتاج وثبات العمليات ومناولة المواد.',
      'Kuanzia magunia ya kusokotwa na FIBC hadi kadibodi ya bati, jute, non-woven na matumizi ya nguo, N-TEX hutoa mashine za viwandani zilizoundwa kuboresha ufanisi wa uzalishaji, uthabiti wa mchakato na ushughulikiaji wa malighafi.',
      'ከተሸመኑ ከረጢቶችና FIBC እስከ ኮሩጌሽን፣ ጁት፣ ኖን-ዎቨን እና የጨርቃጨርቅ አገልግሎቶች ድረስ፣ N-TEX የምርት ቅልጥፍናን፣ የሂደት ወጥነትን እና የቁሳቁስ አያያዝን ለማሻሻል የተነደፉ የኢንዱስትሪ ማሽኖችን ያቀርባል።'],
    ['When production slows down, quality becomes inconsistent or manual processes create unnecessary losses, the right machinery solves these challenges and makes a measurable difference.',
      'Lorsque la production ralentit, que la qualité devient irrégulière ou que les opérations manuelles génèrent des pertes inutiles, la bonne machine résout ces difficultés et apporte une différence mesurable.',
      'عندما يتباطأ الإنتاج، أو تصبح الجودة غير ثابتة، أو تتسبب العمليات اليدوية في خسائر غير ضرورية، فإن الآلات المناسبة تحل هذه التحديات وتُحدث فرقًا ملموسًا.',
      'Uzalishaji unapopungua kasi, ubora unapokosa uthabiti au michakato ya mikono inaposababisha hasara zisizo za lazima, mashine sahihi hutatua changamoto hizi na kuleta tofauti inayopimika.',
      'ምርት ሲቀንስ፣ ጥራት ወጥነት ሲያጣ ወይም በእጅ የሚሠሩ ሂደቶች አላስፈላጊ ኪሳራ ሲያስከትሉ፣ ትክክለኛው ማሽን እነዚህን ተግዳሮቶች ይፈታል፤ ሊለካ የሚችል ለውጥም ያመጣል።'],
    ['N-TEX combines automation, engineering experience and application-focused solutions to help manufacturers build more efficient production processes.',
      'N-TEX associe automatisation, expérience en ingénierie et solutions adaptées à chaque application pour aider les fabricants à bâtir des processus de production plus efficaces.',
      'تجمع N-TEX بين الأتمتة والخبرة الهندسية والحلول التي تركّز على التطبيق لمساعدة المصنّعين على بناء عمليات إنتاج أكثر كفاءة.',
      'N-TEX inaunganisha uendeshaji otomatiki, uzoefu wa kihandisi na suluhisho zinazolenga matumizi mahususi ili kuwasaidia watengenezaji kujenga michakato ya uzalishaji yenye ufanisi zaidi.',
      'N-TEX አምራቾች ይበልጥ ቀልጣፋ የምርት ሂደቶችን እንዲገነቡ ለማገዝ አውቶሜሽንን፣ የምህንድስና ልምድን እና በአጠቃቀም ላይ ያተኮሩ መፍትሄዎችን ያጣምራል።'],
    ['Talk to Our Technical Team', 'Parler à notre équipe technique', 'تحدّث إلى فريقنا الفني', 'Zungumza na Timu Yetu ya Kiufundi', 'ከቴክኒክ ቡድናችን ጋር ይነጋገሩ'],
    ['Explore Machinery', 'Découvrir les machines', 'استكشف الآلات', 'Gundua Mashine', 'ማሽኖችን ያስሱ'],
    ['Flexographic Printing', 'Impression flexographique', 'الطباعة الفلكسوغرافية', 'Uchapishaji wa Flexographic', 'ፍሌክሶግራፊክ ህትመት'],
    ['Fabric & Reel-to-Sheet Cutting', 'Découpe de tissu et bobine-feuille', 'قص الأقمشة والقص من البكرة إلى الألواح', 'Ukataji wa Kitambaa na Reel-to-Sheet', 'የጨርቅ እና ሪል-ቱ-ሺት መቁረጥ'],
    ['High-Speed Winding', 'Bobinage à grande vitesse', 'اللف عالي السرعة', 'Uzungushaji wa Kasi ya Juu', 'ከፍተኛ ፍጥነት ያለው ማጠንጠን'],
    ['Hydraulic Bale Pressing', 'Pressage hydraulique en balles', 'كبس البالات الهيدروليكي', 'Kubana Marobota kwa Haidroliki', 'የሃይድሮሊክ ባሌ ፕሬስ'],
    ['Bag Conversion Lines', 'Lignes de transformation de sacs', 'خطوط تحويل الأكياس', 'Laini za Kutengeneza Mifuko', 'የከረጢት ማምረቻ መስመሮች'],
    ['Board Pressing', 'Pressage de carton', 'كبس الألواح', 'Kubana Bodi', 'የቦርድ መጫን'],
    ['D-Cut Offset Printing', 'Impression offset D-Cut', 'طباعة الأوفست لأكياس D-Cut', 'Uchapishaji wa Offset wa D-Cut', 'D-Cut ኦፍሴት ህትመት'],
    ['Wide Width Paper Printing', 'Impression papier grande laize', 'طباعة الورق عريض المقاس', 'Uchapishaji wa Karatasi Pana', 'ሰፊ ወረቀት ህትመት'],
    ['HDPE & PP Woven Sacks', 'Sacs tissés HDPE et PP', 'أكياس HDPE وPP المنسوجة', 'Magunia ya Kusokotwa ya HDPE na PP', 'HDPE እና PP የተሸመኑ ከረጢቶች'],
    ['FIBC & Big Bag Printing', 'Impression FIBC et big bags', 'طباعة أكياس FIBC والأكياس الكبيرة', 'Uchapishaji wa FIBC na Big Bag', 'FIBC እና ቢግ ባግ ህትመት'],
    ['Jute & Canvas Bags', 'Sacs en jute et en toile', 'أكياس الجوت والقماش', 'Mifuko ya Jute na Turubai', 'የጁት እና የሸራ ቦርሳዎች'],
    ['Industrial Substrate Printing', 'Impression de supports industriels', 'الطباعة على الركائز الصناعية', 'Uchapishaji kwenye Malighafi za Viwandani', 'የኢንዱስትሪ ንጣፎች ህትመት'],
    ['The Problem', 'Le problème', 'المشكلة', 'Tatizo', 'ችግሩ'],
    ['Is Your Production Process Working Harder Than It Should?', 'Votre processus de production travaille-t-il plus dur qu\'il ne le devrait ?', 'هل تعمل عملية الإنتاج لديك بجهد أكبر مما ينبغي؟', 'Je, Mchakato Wako wa Uzalishaji Unafanya Kazi Kupita Kiasi?', 'የምርት ሂደትዎ ከሚገባው በላይ እየደከመ ነው?'],
    ['Manufacturing challenges often don\'t come from a single machine. They arise from bottlenecks across the production process.',
      'Les difficultés de fabrication viennent rarement d\'une seule machine. Elles naissent de goulots d\'étranglement tout au long du processus de production.',
      'لا تنشأ تحديات التصنيع غالبًا من آلة واحدة، بل من الاختناقات على امتداد عملية الإنتاج.',
      'Changamoto za utengenezaji mara nyingi hazitokani na mashine moja. Zinatokana na vizuizi katika mchakato mzima wa uzalishaji.',
      'የማምረት ተግዳሮቶች ብዙውን ጊዜ ከአንድ ማሽን ብቻ አይመነጩም። በምርት ሂደቱ ውስጥ ካሉ ማነቆዎች ይነሳሉ።'],
    ['Common Production Bottlenecks', 'Goulots d\'étranglement fréquents', 'اختناقات الإنتاج الشائعة', 'Vizuizi vya Kawaida vya Uzalishaji', 'የተለመዱ የምርት ማነቆዎች'],
    ['Common challenges include:', 'Les difficultés courantes sont notamment :', 'تشمل التحديات الشائعة ما يلي:', 'Changamoto za kawaida ni pamoja na:', 'የተለመዱ ተግዳሮቶች የሚከተሉትን ያካትታሉ፦'],
    ['Slow cutting and conversion processes', 'Découpe et transformation trop lentes', 'بطء عمليات القص والتحويل', 'Michakato ya polepole ya ukataji na utengenezaji', 'ቀርፋፋ የመቁረጥ እና የማቀነባበር ሂደቶች'],
    ['Inconsistent printing quality', 'Qualité d\'impression irrégulière', 'عدم ثبات جودة الطباعة', 'Ubora usio thabiti wa uchapishaji', 'ወጥነት የሌለው የህትመት ጥራት'],
    ['Excessive manual handling', 'Manutention manuelle excessive', 'المناولة اليدوية المفرطة', 'Ushughulikiaji wa mikono kupita kiasi', 'ከመጠን ያለፈ የእጅ ሥራ'],
    ['Material wastage', 'Gaspillage de matière', 'هدر المواد', 'Upotevu wa malighafi', 'የቁሳቁስ ብክነት'],
    ['Difficult bale handling and storage', 'Manutention et stockage difficiles des balles', 'صعوبة مناولة البالات وتخزينها', 'Ugumu wa kushughulikia na kuhifadhi marobota', 'አስቸጋሪ የባሌ አያያዝ እና ማከማቻ'],
    ['Inconsistent winding tension', 'Tension de bobinage irrégulière', 'عدم ثبات شد اللف', 'Mvutano usio thabiti wa uzungushaji', 'ወጥነት የሌለው የማጠንጠን ውጥረት'],
    ['Low production flexibility', 'Faible flexibilité de production', 'ضعف مرونة الإنتاج', 'Unyumbufu mdogo wa uzalishaji', 'ዝቅተኛ የምርት ተለዋዋጭነት'],
    ['Frequent process interruptions', 'Interruptions fréquentes du processus', 'توقفات متكررة في العملية', 'Kukatizwa mara kwa mara kwa mchakato', 'ተደጋጋሚ የሂደት መቋረጦች'],
    ['Difficulty scaling production capacity', 'Difficulté à augmenter la capacité de production', 'صعوبة توسيع الطاقة الإنتاجية', 'Ugumu wa kuongeza uwezo wa uzalishaji', 'የምርት አቅምን የማሳደግ ችግር'],
    ['Higher operating costs', 'Coûts d\'exploitation plus élevés', 'ارتفاع تكاليف التشغيل', 'Gharama kubwa za uendeshaji', 'ከፍተኛ የሥራ ማስኬጃ ወጪዎች'],
    ['When these issues continue, they can affect productivity, delivery schedules, quality and overall manufacturing efficiency.',
      'Lorsque ces problèmes persistent, ils peuvent affecter la productivité, les délais de livraison, la qualité et l\'efficacité globale de la fabrication.',
      'عندما تستمر هذه المشكلات، فقد تؤثر على الإنتاجية وجداول التسليم والجودة والكفاءة التصنيعية الإجمالية.',
      'Matatizo haya yanapoendelea, yanaweza kuathiri tija, ratiba za usafirishaji, ubora na ufanisi wa jumla wa utengenezaji.',
      'እነዚህ ችግሮች ከቀጠሉ ምርታማነትን፣ የማቅረቢያ መርሃ ግብሮችን፣ ጥራትን እና አጠቃላይ የማምረት ቅልጥፍናን ሊጎዱ ይችላሉ።'],
    ['The Solution Starts With the Right Process', 'La solution commence par le bon processus', 'يبدأ الحل بالعملية الصحيحة', 'Suluhisho Huanza na Mchakato Sahihi', 'መፍትሄው በትክክለኛው ሂደት ይጀምራል'],
    ['Instead of simply adding more manpower, manufacturers can improve productivity by identifying where the process is losing time, consistency or material—and selecting machinery accordingly.',
      'Plutôt que d\'ajouter simplement de la main-d\'œuvre, les fabricants peuvent améliorer leur productivité en identifiant où le processus perd du temps, de la régularité ou de la matière — puis en choisissant les machines en conséquence.',
      'بدلًا من مجرد زيادة القوى العاملة، يمكن للمصنّعين تحسين الإنتاجية من خلال تحديد المواضع التي تفقد فيها العملية الوقت أو الثبات أو المواد، ثم اختيار الآلات وفقًا لذلك.',
      'Badala ya kuongeza wafanyakazi tu, watengenezaji wanaweza kuboresha tija kwa kubaini mahali mchakato unapopoteza muda, uthabiti au malighafi—na kuchagua mashine ipasavyo.',
      'አምራቾች የሰው ኃይል ብቻ ከመጨመር ይልቅ ሂደቱ ጊዜን፣ ወጥነትን ወይም ቁሳቁስን የሚያባክንበትን ቦታ በመለየት እና በዚያው መሠረት ማሽኖችን በመምረጥ ምርታማነትን ማሻሻል ይችላሉ።'],
    ['N-TEX helps manufacturers address these challenges with application-focused machinery solutions.',
      'N-TEX aide les fabricants à relever ces défis grâce à des solutions de machines adaptées à chaque application.',
      'تساعد N-TEX المصنّعين على مواجهة هذه التحديات من خلال حلول آلات تركّز على التطبيق.',
      'N-TEX huwasaidia watengenezaji kukabiliana na changamoto hizi kwa suluhisho za mashine zinazolenga matumizi mahususi.',
      'N-TEX አምራቾች እነዚህን ተግዳሮቶች በአጠቃቀም ላይ ባተኮሩ የማሽን መፍትሄዎች እንዲፈቱ ይረዳል።'],
    ['Why N-TEX?', 'Pourquoi N-TEX ?', 'لماذا N-TEX؟', 'Kwa Nini N-TEX?', 'ለምን N-TEX?'],
    ['Engineering Machinery Around Your Production Needs', 'Des machines conçues autour de vos besoins de production', 'آلات مصممة وفق احتياجاتك الإنتاجية', 'Mashine Zilizoundwa Kulingana na Mahitaji Yako ya Uzalishaji', 'በምርት ፍላጎቶችዎ ዙሪያ የተቀረጹ ማሽኖች'],
    ['Every manufacturing operation has different materials, output requirements, product dimensions and process conditions.',
      'Chaque activité de fabrication a ses propres matières, exigences de production, dimensions de produits et conditions de procédé.',
      'لكل عملية تصنيع موادها ومتطلبات إنتاجها وأبعاد منتجاتها وظروف تشغيلها الخاصة.',
      'Kila shughuli ya utengenezaji ina malighafi, mahitaji ya uzalishaji, vipimo vya bidhaa na hali za mchakato tofauti.',
      'እያንዳንዱ የማምረት ሥራ የተለያዩ ቁሳቁሶች፣ የምርት መጠን መስፈርቶች፣ የምርት ልኬቶች እና የሂደት ሁኔታዎች አሉት።'],
    ['That is why machinery selection should not begin with:', 'C\'est pourquoi le choix d\'une machine ne doit pas commencer par :', 'لهذا السبب لا ينبغي أن يبدأ اختيار الآلات بالسؤال:', 'Ndiyo sababu uchaguzi wa mashine haupaswi kuanza na:', 'ለዚህም ነው የማሽን ምርጫ በዚህ ጥያቄ መጀመር የሌለበት፦'],
    ['“Which machine should we buy?”', '« Quelle machine devons-nous acheter ? »', '«أي آلة يجب أن نشتري؟»', '“Tununue mashine gani?”', '“የትኛውን ማሽን እንግዛ?”'],
    ['It should begin with:', 'Il doit commencer par :', 'بل ينبغي أن يبدأ بالسؤال:', 'Unapaswa kuanza na:', 'መጀመር ያለበት በዚህ ነው፦'],
    ['“What problem are we trying to solve?”', '« Quel problème cherchons-nous à résoudre ? »', '«ما المشكلة التي نحاول حلها؟»', '“Tunajaribu kutatua tatizo gani?”', '“ለመፍታት የምንሞክረው ችግር ምንድነው?”'],
    ['N-TEX focuses on understanding the application and providing machinery suited to the process.',
      'N-TEX s\'attache à comprendre l\'application et à fournir des machines adaptées au procédé.',
      'تركّز N-TEX على فهم التطبيق وتوفير آلات تناسب العملية.',
      'N-TEX inalenga kuelewa matumizi na kutoa mashine zinazofaa mchakato.',
      'N-TEX አጠቃቀሙን በመረዳት እና ለሂደቱ ተስማሚ ማሽኖችን በማቅረብ ላይ ያተኩራል።'],
    ['The company states that its approach is based on understanding customer requirements, newer technologies and solutions designed around client needs.',
      'L\'entreprise indique que son approche repose sur la compréhension des besoins des clients, les technologies récentes et des solutions conçues autour de leurs besoins.',
      'تؤكد الشركة أن نهجها يقوم على فهم متطلبات العملاء والتقنيات الحديثة والحلول المصممة وفق احتياجاتهم.',
      'Kampuni inaeleza kuwa mbinu yake inategemea kuelewa mahitaji ya wateja, teknolojia mpya na suluhisho zilizoundwa kulingana na mahitaji ya wateja.',
      'ኩባንያው አቀራረቡ የደንበኞችን መስፈርቶች በመረዳት፣ በአዳዲስ ቴክኖሎጂዎች እና በደንበኞች ፍላጎት ዙሪያ በተቀረጹ መፍትሄዎች ላይ የተመሠረተ መሆኑን ይገልጻል።'],
    ['What N-TEX Brings', 'Ce qu\'apporte N-TEX', 'ما تقدمه N-TEX', 'Kile N-TEX Inacholeta', 'N-TEX የሚያመጣው'],
    ['Automation', 'Automatisation', 'الأتمتة', 'Uendeshaji Otomatiki', 'አውቶሜሽን'],
    ['Technology designed to reduce unnecessary manual intervention.', 'Une technologie conçue pour réduire les interventions manuelles inutiles.', 'تقنية مصممة لتقليل التدخل اليدوي غير الضروري.', 'Teknolojia iliyoundwa kupunguza uingiliaji wa mikono usio wa lazima.', 'አላስፈላጊ የእጅ ጣልቃገብነትን ለመቀነስ የተነደፈ ቴክኖሎጂ።'],
    ['Innovation', 'Innovation', 'الابتكار', 'Ubunifu', 'ፈጠራ'],
    ['Machinery developed around changing manufacturing requirements.', 'Des machines développées en fonction de l\'évolution des besoins de fabrication.', 'آلات مطوّرة لمواكبة متطلبات التصنيع المتغيرة.', 'Mashine zilizotengenezwa kulingana na mahitaji ya utengenezaji yanayobadilika.', 'በሚለዋወጡ የማምረት መስፈርቶች ዙሪያ የተገነቡ ማሽኖች።'],
    ['Application Knowledge', 'Connaissance des applications', 'المعرفة بالتطبيقات', 'Ujuzi wa Matumizi', 'የአጠቃቀም ዕውቀት'],
    ['Solutions across multiple packaging, textile, agricultural and material-handling applications.', 'Des solutions pour de nombreuses applications d\'emballage, textiles, agricoles et de manutention.', 'حلول تشمل تطبيقات متعددة في التعبئة والتغليف والنسيج والزراعة ومناولة المواد.', 'Suluhisho kwa matumizi mbalimbali ya ufungashaji, nguo, kilimo na ushughulikiaji wa malighafi.', 'በበርካታ የማሸጊያ፣ የጨርቃጨርቅ፣ የግብርና እና የቁሳቁስ አያያዝ አገልግሎቶች ላይ ያሉ መፍትሄዎች።'],
    ['Customization', 'Personnalisation', 'التخصيص', 'Ubinafsishaji', 'ማበጀት'],
    ['Customized solutions are available for several machine applications.', 'Des solutions sur mesure sont disponibles pour plusieurs applications de machines.', 'تتوفر حلول مخصصة للعديد من تطبيقات الآلات.', 'Suluhisho zilizobinafsishwa zinapatikana kwa matumizi kadhaa ya mashine.', 'ለበርካታ የማሽን አገልግሎቶች የተበጁ መፍትሄዎች ይገኛሉ።'],
    ['Quality Focus', 'Priorité à la qualité', 'التركيز على الجودة', 'Kuzingatia Ubora', 'በጥራት ላይ ትኩረት'],
    ['N-TEX describes its quality approach around testing, updated standards and consistent manufacturing practices.',
      'N-TEX fonde sa démarche qualité sur les essais, des normes actualisées et des pratiques de fabrication constantes.',
      'تصف N-TEX نهجها في الجودة بأنه قائم على الاختبار والمعايير المحدّثة وممارسات التصنيع المتسقة.',
      'N-TEX inaeleza mbinu yake ya ubora kuwa inajikita katika upimaji, viwango vilivyosasishwa na mbinu thabiti za utengenezaji.',
      'N-TEX የጥራት አቀራረቡን በሙከራ፣ በዘመኑ ደረጃዎች እና ወጥነት ባላቸው የማምረት ልምዶች ዙሪያ ይገልጻል።'],
    ['Request a Technical Consultation', 'Demander une consultation technique', 'اطلب استشارة فنية', 'Omba Ushauri wa Kiufundi', 'የቴክኒክ ምክክር ይጠይቁ'],
    ['Solutions by Production Challenge', 'Solutions par défi de production', 'الحلول حسب تحدي الإنتاج', 'Suluhisho kwa Changamoto ya Uzalishaji', 'መፍትሄዎች በምርት ተግዳሮት'],
    ['One Manufacturing Process. Multiple Possible Bottlenecks.', 'Un seul processus de fabrication. Plusieurs goulots possibles.', 'عملية تصنيع واحدة. اختناقات محتملة متعددة.', 'Mchakato Mmoja wa Utengenezaji. Vizuizi Vingi Vinavyowezekana.', 'አንድ የማምረት ሂደት። በርካታ ሊሆኑ የሚችሉ ማነቆዎች።'],
    ['Challenge 01', 'Défi 01', 'التحدي 01', 'Changamoto 01', 'ተግዳሮት 01'],
    ['Challenge 02', 'Défi 02', 'التحدي 02', 'Changamoto 02', 'ተግዳሮት 02'],
    ['Challenge 03', 'Défi 03', 'التحدي 03', 'Changamoto 03', 'ተግዳሮት 03'],
    ['Challenge 04', 'Défi 04', 'التحدي 04', 'Changamoto 04', 'ተግዳሮት 04'],
    ['Printing Is Slowing Down Production', 'L\'impression ralentit la production', 'الطباعة تُبطئ الإنتاج', 'Uchapishaji Unapunguza Kasi ya Uzalishaji', 'ህትመት ምርትን እያዘገየ ነው'],
    ['For woven sacks, FIBC, jute bags, corrugated materials and other substrates, printing requirements can vary significantly.',
      'Pour les sacs tissés, les FIBC, les sacs en jute, le carton ondulé et d\'autres supports, les exigences d\'impression peuvent varier considérablement.',
      'تختلف متطلبات الطباعة اختلافًا كبيرًا بين الأكياس المنسوجة وأكياس FIBC وأكياس الجوت والمواد المموجة وغيرها من الركائز.',
      'Kwa magunia ya kusokotwa, FIBC, mifuko ya jute, malighafi za bati na malighafi nyingine, mahitaji ya uchapishaji yanaweza kutofautiana sana.',
      'ለተሸመኑ ከረጢቶች፣ FIBC፣ የጁት ቦርሳዎች፣ ኮሩጌትድ ቁሳቁሶች እና ሌሎች ንጣፎች የህትመት መስፈርቶች በከፍተኛ ሁኔታ ሊለያዩ ይችላሉ።'],
    ['N-TEX Solution:', 'Solution N-TEX :', 'حل N-TEX:', 'Suluhisho la N-TEX:', 'የN-TEX መፍትሄ፦'],
    ['Flexographic Printing Machinery', 'Machines d\'impression flexographique', 'آلات الطباعة الفلكسوغرافية', 'Mashine za Uchapishaji wa Flexographic', 'ፍሌክሶግራፊክ ማተሚያ ማሽኖች'],
    ['Designed for applications including:', 'Conçues pour des applications telles que :', 'مصممة لتطبيقات تشمل:', 'Zimeundwa kwa matumizi yakiwemo:', 'ለሚከተሉት አገልግሎቶች የተነደፉ፦'],
    ['HDPE / PP woven sacks', 'Sacs tissés HDPE / PP', 'أكياس HDPE / PP المنسوجة', 'Magunia ya kusokotwa ya HDPE / PP', 'HDPE / PP የተሸመኑ ከረጢቶች'],
    ['Big Bags', 'Big bags', 'الأكياس الكبيرة (Big Bags)', 'Big Bags', 'ቢግ ባጎች'],
    ['Jute & canvas bags', 'Sacs en jute et en toile', 'أكياس الجوت والقماش', 'Mifuko ya jute na turubai', 'የጁት እና የሸራ ቦርሳዎች'],
    ['Corrugated paper', 'Papier ondulé', 'الورق المموج', 'Karatasi ya bati', 'ኮሩጌትድ ወረቀት'],
    ['Multiwall paper sacks', 'Sacs papier multiplis', 'أكياس الورق متعددة الطبقات', 'Magunia ya karatasi ya tabaka nyingi', 'ባለብዙ ንብርብር የወረቀት ከረጢቶች'],
    ['Other industrial substrates', 'Autres supports industriels', 'ركائز صناعية أخرى', 'Malighafi nyingine za viwandani', 'ሌሎች የኢንዱስትሪ ንጣፎች'],
    ['N-TEX offers flexographic printing machines in multiple configurations, including machines with different numbers of printing colours depending on the application.',
      'N-TEX propose des machines d\'impression flexographique en plusieurs configurations, notamment avec différents nombres de couleurs d\'impression selon l\'application.',
      'تقدم N-TEX آلات طباعة فلكسوغرافية بتكوينات متعددة، منها آلات بأعداد مختلفة من ألوان الطباعة حسب التطبيق.',
      'N-TEX hutoa mashine za uchapishaji wa flexographic katika miundo mbalimbali, zikiwemo mashine zenye idadi tofauti ya rangi za uchapishaji kulingana na matumizi.',
      'N-TEX ፍሌክሶግራፊክ ማተሚያ ማሽኖችን በተለያዩ አወቃቀሮች ያቀርባል፤ እንደ አጠቃቀሙ የተለያየ የህትመት ቀለም ብዛት ያላቸውን ማሽኖች ጨምሮ።'],
    ['Find the Right Printing Solution →', 'Trouver la bonne solution d\'impression →', 'اعثر على حل الطباعة المناسب ←', 'Pata Suluhisho Sahihi la Uchapishaji →', 'ትክክለኛውን የህትመት መፍትሄ ያግኙ →'],
    ['Cutting Is Creating Manual Bottlenecks', 'La découpe crée des goulots manuels', 'القص يسبب اختناقات يدوية', 'Ukataji Unasababisha Vizuizi vya Kazi za Mikono', 'መቁረጥ የእጅ ሥራ ማነቆዎችን እየፈጠረ ነው'],
    ['Manual cutting can become difficult when production volumes increase.', 'La découpe manuelle peut devenir difficile lorsque les volumes de production augmentent.', 'قد يصبح القص اليدوي صعبًا عند زيادة أحجام الإنتاج.', 'Ukataji wa mikono unaweza kuwa mgumu kiasi cha uzalishaji kinapoongezeka.', 'የምርት መጠን ሲጨምር በእጅ መቁረጥ አስቸጋሪ ሊሆን ይችላል።'],
    ['The objective isn\'t simply to cut material—it is to achieve repeatable cutting, easier operation and better process control.',
      'L\'objectif n\'est pas seulement de couper la matière, mais d\'obtenir une découpe répétable, une utilisation plus simple et un meilleur contrôle du procédé.',
      'الهدف ليس مجرد قص المواد، بل تحقيق قص متكرر بدقة، وتشغيل أسهل، وتحكم أفضل في العملية.',
      'Lengo si kukata malighafi tu—bali ni kupata ukataji unaorudiwa kwa usahihi, uendeshaji rahisi na udhibiti bora wa mchakato.',
      'ዓላማው ቁሳቁስን መቁረጥ ብቻ አይደለም—ተደጋጋሚ ወጥ መቁረጥን፣ ቀላል አሠራርን እና የተሻለ የሂደት ቁጥጥርን ማሳካት ነው።'],
    ['N-TEX Solution: Fabric & Reel-to-Sheet Cutting Machinery', 'Solution N-TEX : machines de découpe de tissu et bobine-feuille', 'حل N-TEX: آلات قص الأقمشة والقص من البكرة إلى الألواح', 'Suluhisho la N-TEX: Mashine za Kukata Kitambaa na Reel-to-Sheet', 'የN-TEX መፍትሄ፦ የጨርቅ እና ሪል-ቱ-ሺት መቁረጫ ማሽኖች'],
    ['Solutions are available for woven sack fabric and other material applications, including manual and automatic cutting configurations.',
      'Des solutions existent pour le tissu de sacs tissés et d\'autres matières, en configurations de découpe manuelle et automatique.',
      'تتوفر حلول لأقمشة الأكياس المنسوجة وتطبيقات المواد الأخرى، بما في ذلك تكوينات القص اليدوي والآلي.',
      'Suluhisho zinapatikana kwa kitambaa cha magunia ya kusokotwa na malighafi nyingine, zikiwemo mifumo ya ukataji wa mikono na otomatiki.',
      'ለተሸመነ የከረጢት ጨርቅ እና ለሌሎች ቁሳቁሶች፣ በእጅ እና አውቶማቲክ የመቁረጫ አወቃቀሮችን ጨምሮ መፍትሄዎች ይገኛሉ።'],
    ['Explore Cutting Machinery →', 'Découvrir les machines de découpe →', 'استكشف آلات القص ←', 'Gundua Mashine za Ukataji →', 'የመቁረጫ ማሽኖችን ያስሱ →'],
    ['Winding Quality Is Affecting the Next Process', 'La qualité du bobinage pénalise l\'étape suivante', 'جودة اللف تؤثر على المرحلة التالية', 'Ubora wa Uzungushaji Unaathiri Mchakato Unaofuata', 'የማጠንጠን ጥራት ቀጣዩን ሂደት እየጎዳ ነው'],
    ['Poor winding can create downstream problems such as:', 'Un bobinage médiocre peut créer des problèmes en aval, tels que :', 'قد يسبب اللف الرديء مشكلات في المراحل اللاحقة مثل:', 'Uzungushaji duni unaweza kusababisha matatizo katika hatua zinazofuata kama vile:', 'ደካማ ማጠንጠን በቀጣይ ሂደቶች ላይ የሚከተሉትን ችግሮች ሊፈጥር ይችላል፦'],
    ['Uneven material handling', 'Manutention irrégulière des matières', 'مناولة غير متوازنة للمواد', 'Ushughulikiaji usio sawa wa malighafi', 'ያልተመጣጠነ የቁሳቁስ አያያዝ'],
    ['Inconsistent roll formation', 'Formation irrégulière des bobines', 'تكوّن غير منتظم للبكرات', 'Uundaji usio thabiti wa roli', 'ወጥነት የሌለው የጥቅል አፈጣጠር'],
    ['Process interruptions', 'Interruptions du processus', 'توقفات العملية', 'Kukatizwa kwa mchakato', 'የሂደት መቋረጦች'],
    ['Difficulty maintaining production consistency', 'Difficulté à maintenir une production régulière', 'صعوبة الحفاظ على ثبات الإنتاج', 'Ugumu wa kudumisha uthabiti wa uzalishaji', 'የምርት ወጥነትን የመጠበቅ ችግር'],
    ['N-TEX Solution: Winding Machinery', 'Solution N-TEX : machines de bobinage', 'حل N-TEX: آلات اللف', 'Suluhisho la N-TEX: Mashine za Uzungushaji', 'የN-TEX መፍትሄ፦ የማጠንጠኛ ማሽኖች'],
    ['N-TEX offers winding solutions including:', 'N-TEX propose des solutions de bobinage, notamment :', 'تقدم N-TEX حلول لف تشمل:', 'N-TEX hutoa suluhisho za uzungushaji zikiwemo:', 'N-TEX የሚከተሉትን ጨምሮ የማጠንጠን መፍትሄዎችን ያቀርባል፦'],
    ['High-Speed Magnetic Cheese Winder', 'Bobinoir magnétique à grande vitesse (cheese winder)', 'آلة لف البكرات الأسطوانية المغناطيسية عالية السرعة', 'Mashine ya Kasi ya Juu ya Kuzungusha Uzi (Magnetic Cheese Winder)', 'ከፍተኛ ፍጥነት ያለው ማግኔቲክ ቺዝ ዋይንደር'],
    ['and', 'et', 'و', 'na', 'እና'],
    ['Automatic Pirn Winder Machines', 'Canetières automatiques (pirn winder)', 'آلات لف المواسير الآلية (Pirn Winder)', 'Mashine Otomatiki za Kuzungusha Pirn (Pirn Winder)', 'አውቶማቲክ የፐርን ዋይንደር ማሽኖች'],
    ['The automatic pirn winding range is designed for textile applications and includes different winding capacities and operating speeds depending on material/application requirements.',
      'La gamme de canetières automatiques est conçue pour les applications textiles et propose différentes capacités de bobinage et vitesses de fonctionnement selon les exigences de la matière ou de l\'application.',
      'صُممت مجموعة آلات لف المواسير الآلية للتطبيقات النسيجية، وتشمل سعات لف وسرعات تشغيل مختلفة حسب متطلبات المادة أو التطبيق.',
      'Mfululizo wa mashine otomatiki za pirn umeundwa kwa matumizi ya nguo na una uwezo tofauti wa uzungushaji na kasi za uendeshaji kulingana na mahitaji ya malighafi/matumizi.',
      'የአውቶማቲክ ፐርን ማጠንጠኛ ክልል ለጨርቃጨርቅ አገልግሎት የተነደፈ ሲሆን እንደ ቁሳቁሱ/አጠቃቀሙ መስፈርት የተለያዩ የማጠንጠን አቅሞችን እና የሥራ ፍጥነቶችን ያካትታል።'],
    ['Explore Winding Solutions →', 'Découvrir les solutions de bobinage →', 'استكشف حلول اللف ←', 'Gundua Suluhisho za Uzungushaji →', 'የማጠንጠን መፍትሄዎችን ያስሱ →'],
    ['Loose Materials Are Consuming Valuable Space', 'Les matières en vrac occupent un espace précieux', 'المواد السائبة تستهلك مساحة ثمينة', 'Malighafi Zilizolegea Zinachukua Nafasi ya Thamani', 'የተበታተኑ ቁሳቁሶች ውድ ቦታ እየያዙ ነው'],
    ['Waste materials, finished bags and recyclable materials can occupy significant storage space when they are not properly compressed.',
      'Les déchets, les sacs finis et les matières recyclables peuvent occuper beaucoup d\'espace de stockage lorsqu\'ils ne sont pas correctement compactés.',
      'قد تشغل مواد النفايات والأكياس الجاهزة والمواد القابلة لإعادة التدوير مساحة تخزين كبيرة إذا لم تُكبس بشكل صحيح.',
      'Taka, mifuko iliyokamilika na malighafi zinazoweza kurejelezwa zinaweza kuchukua nafasi kubwa ya kuhifadhi zisipobanwa ipasavyo.',
      'ቆሻሻ ቁሳቁሶች፣ የተጠናቀቁ ከረጢቶች እና እንደገና ጥቅም ላይ የሚውሉ ቁሳቁሶች በአግባቡ ካልተጨመቁ ከፍተኛ የማከማቻ ቦታ ሊይዙ ይችላሉ።'],
    ['N-TEX Solution: Hydraulic Bale Press', 'Solution N-TEX : presse à balles hydraulique', 'حل N-TEX: مكبس البالات الهيدروليكي', 'Suluhisho la N-TEX: Mashine ya Haidroliki ya Kubana Marobota', 'የN-TEX መፍትሄ፦ ሃይድሮሊክ ባሌ ፕሬስ'],
    ['Baling can help convert loose materials into more manageable compressed units.', 'La mise en balles permet de transformer les matières en vrac en unités compactées plus faciles à gérer.', 'يساعد الكبس في بالات على تحويل المواد السائبة إلى وحدات مضغوطة يسهل التعامل معها.', 'Kubana marobota husaidia kubadilisha malighafi zilizolegea kuwa vipande vilivyobanwa vinavyoweza kushughulikiwa kwa urahisi.', 'ባሌ ማድረግ የተበታተኑ ቁሳቁሶችን በቀላሉ ሊያዙ ወደሚችሉ የተጨመቁ ክፍሎች ለመቀየር ይረዳል።'],
    ['N-TEX bale press solutions are available across applications including:', 'Les presses à balles N-TEX sont disponibles pour des applications telles que :', 'تتوفر حلول مكابس البالات من N-TEX لتطبيقات تشمل:', 'Suluhisho za N-TEX za kubana marobota zinapatikana kwa matumizi yakiwemo:', 'የN-TEX ባሌ ፕሬስ መፍትሄዎች የሚከተሉትን ጨምሮ ለተለያዩ አገልግሎቶች ይገኛሉ፦'],
    ['FIBC bags', 'Sacs FIBC', 'أكياس FIBC', 'Mifuko ya FIBC', 'FIBC ከረጢቶች'],
    ['Paper waste', 'Déchets de papier', 'نفايات الورق', 'Taka za karatasi', 'የወረቀት ቆሻሻ'],
    ['Cotton', 'Coton', 'القطن', 'Pamba', 'ጥጥ'],
    ['Coir', 'Fibre de coco', 'ألياف جوز الهند', 'Kumbi la nazi', 'የኮኮናት ቃጫ'],
    ['PET bottles', 'Bouteilles PET', 'زجاجات PET', 'Chupa za PET', 'PET ጠርሙሶች'],
    ['Metal scrap', 'Ferraille', 'خردة المعادن', 'Chuma chakavu', 'የብረት ቁርጥራጭ'],
    ['Aluminium', 'Aluminium', 'الألومنيوم', 'Alumini', 'አሉሚኒየም'],
    ['Tin scrap', 'Déchets d\'étain', 'خردة الصفيح', 'Bati chakavu', 'የቆርቆሮ ቁርጥራጭ'],
    ['Agricultural materials', 'Matières agricoles', 'المواد الزراعية', 'Malighafi za kilimo', 'የግብርና ቁሳቁሶች'],
    ['Models are available from 10 tons to 200 tons and above, with different operating configurations.',
      'Les modèles vont de 10 tonnes à 200 tonnes et plus, avec différentes configurations de fonctionnement.',
      'تتوفر طرازات من 10 أطنان إلى 200 طن وأكثر، بتكوينات تشغيل مختلفة.',
      'Modeli zinapatikana kuanzia tani 10 hadi tani 200 na zaidi, zikiwa na mifumo tofauti ya uendeshaji.',
      'ሞዴሎች ከ10 ቶን እስከ 200 ቶን እና ከዚያ በላይ በተለያዩ የአሠራር አወቃቀሮች ይገኛሉ።'],
    ['Explore Bale Press Solutions →', 'Découvrir les presses à balles →', 'استكشف حلول مكابس البالات ←', 'Gundua Suluhisho za Kubana Marobota →', 'የባሌ ፕሬስ መፍትሄዎችን ያስሱ →'],
    ['Product Solutions', 'Solutions produits', 'حلول المنتجات', 'Suluhisho za Bidhaa', 'የምርት መፍትሄዎች'],
    ['Machinery for Multiple Industrial Applications', 'Des machines pour de multiples applications industrielles', 'آلات لتطبيقات صناعية متعددة', 'Mashine kwa Matumizi Mbalimbali ya Viwandani', 'ለበርካታ የኢንዱስትሪ አገልግሎቶች የሚውሉ ማሽኖች'],
    ['Woven Sacks & Raffia', 'Sacs tissés et raphia', 'الأكياس المنسوجة والرافيا', 'Magunia ya Kusokotwa na Raffia', 'የተሸመኑ ከረጢቶች እና ራፊያ'],
    ['Flexographic Printing Machines', 'Machines d\'impression flexographique', 'آلات الطباعة الفلكسوغرافية', 'Mashine za Uchapishaji wa Flexographic', 'ፍሌክሶግራፊክ ማተሚያ ማሽኖች'],
    ['Roll-to-Roll / Roll-to-Cut Printing Machines', 'Machines d\'impression bobine-bobine / bobine-découpe', 'آلات الطباعة من بكرة إلى بكرة / من بكرة إلى قص', 'Mashine za Uchapishaji za Roll-to-Roll / Roll-to-Cut', 'ሮል-ቱ-ሮል / ሮል-ቱ-ካት ማተሚያ ማሽኖች'],
    ['Automatic Cutting Machines', 'Machines de découpe automatiques', 'آلات القص الآلية', 'Mashine Otomatiki za Kukata', 'አውቶማቲክ መቁረጫ ማሽኖች'],
    ['Manual Cutting Machines', 'Machines de découpe manuelles', 'آلات القص اليدوية', 'Mashine za Kukata kwa Mkono', 'በእጅ የሚሠሩ መቁረጫ ማሽኖች'],
    ['Cheese Winding Machines', 'Bobinoirs (cheese winding)', 'آلات لف البكرات الأسطوانية', 'Mashine za Kuzungusha Uzi (Cheese Winding)', 'ቺዝ ዋይንዲንግ ማሽኖች'],
    ['Cheese Pipe Straighteners', 'Redresseurs de tubes à bobines', 'آلات تقويم أنابيب البكرات', 'Mashine za Kunyoosha Mabomba ya Cheese', 'ቺዝ ፓይፕ ማቃኛዎች'],
    ['Hydraulic Bale Presses', 'Presses à balles hydrauliques', 'مكابس البالات الهيدروليكية', 'Mashine za Haidroliki za Kubana Marobota', 'ሃይድሮሊክ ባሌ ፕሬሶች'],
    ['Sheeted Flexographic Printing Machines', 'Machines d\'impression flexographique feuille à feuille', 'آلات الطباعة الفلكسوغرافية على الألواح', 'Mashine za Uchapishaji wa Flexographic kwa Karatasi Zilizokatwa', 'በሉህ የሚሠሩ ፍሌክሶግራፊክ ማተሚያ ማሽኖች'],
    ['Belt Cutting Machines', 'Machines de découpe de sangles', 'آلات قص الأحزمة', 'Mashine za Kukata Mikanda', 'የቀበቶ መቁረጫ ማሽኖች'],
    ['Wide Width Fabric Cutting Machines', 'Machines de découpe de tissu grande laize', 'آلات قص الأقمشة عريضة المقاس', 'Mashine za Kukata Kitambaa Kipana', 'ሰፊ ጨርቅ መቁረጫ ማሽኖች'],
    ['Palletizing Hydraulic Bale Presses', 'Presses à balles hydrauliques avec palettisation', 'مكابس البالات الهيدروليكية مع التحميل على المنصات', 'Mashine za Haidroliki za Kubana Marobota kwa Paleti', 'የፓሌት ሃይድሮሊክ ባሌ ፕሬሶች'],
    ['Jute', 'Jute', 'الجوت', 'Jute', 'ጁት'],
    ['Reel-to-Sheet Cutting Machines', 'Machines de découpe bobine-feuille', 'آلات القص من البكرة إلى الألواح', 'Mashine za Ukataji wa Reel-to-Sheet', 'ሪል-ቱ-ሺት መቁረጫ ማሽኖች'],
    ['Heavy-Duty Bale Presses', 'Presses à balles robustes', 'مكابس بالات للخدمة الشاقة', 'Mashine Imara za Kubana Marobota', 'ለከባድ ሥራ የሚውሉ ባሌ ፕሬሶች'],
    ['Corrugated Packaging Solutions', 'Solutions pour emballages en carton ondulé', 'حلول التغليف بالكرتون المموج', 'Suluhisho za Vifungashio vya Bati', 'የኮሩጌትድ ማሸጊያ መፍትሄዎች'],
    ['Kraft Paper Printing Machines', 'Machines d\'impression sur papier kraft', 'آلات الطباعة على ورق الكرافت', 'Mashine za Uchapishaji wa Karatasi ya Kraft', 'የክራፍት ወረቀት ማተሚያ ማሽኖች'],
    ['Board Pressing Machines', 'Presses à carton', 'آلات كبس الألواح', 'Mashine za Kubana Bodi', 'የቦርድ መጫኛ ማሽኖች'],
    ['Waste Paper Hydraulic Presses', 'Presses hydrauliques pour vieux papiers', 'مكابس هيدروليكية لنفايات الورق', 'Mashine za Haidroliki za Kubana Taka za Karatasi', 'የቆሻሻ ወረቀት ሃይድሮሊክ ፕሬሶች'],
    ['Textile Manufacturing Solutions', 'Solutions pour l\'industrie textile', 'حلول تصنيع المنسوجات', 'Suluhisho za Utengenezaji wa Nguo', 'የጨርቃጨርቅ ማምረቻ መፍትሄዎች'],
    ['Cotton Hydraulic Bale Presses', 'Presses à balles hydrauliques pour coton', 'مكابس بالات القطن الهيدروليكية', 'Mashine za Haidroliki za Kubana Marobota ya Pamba', 'የጥጥ ሃይድሮሊክ ባሌ ፕሬሶች'],
    ['Non-Woven & Shopping Bags', 'Non-tissé et sacs de courses', 'الأكياس غير المنسوجة وأكياس التسوق', 'Mifuko ya Non-Woven na ya Manunuzi', 'ኖን-ዎቨን እና የገበያ ቦርሳዎች'],
    ['D-Cut Bag Offset Printing Machines', 'Machines d\'impression offset pour sacs D-Cut', 'آلات طباعة الأوفست لأكياس D-Cut', 'Mashine za Uchapishaji wa Offset wa Mifuko ya D-Cut', 'D-Cut ቦርሳ ኦፍሴት ማተሚያ ማሽኖች'],
    ['Wide Width Paper Printing Machines', 'Machines d\'impression papier grande laize', 'آلات طباعة الورق عريض المقاس', 'Mashine za Uchapishaji wa Karatasi Pana', 'ሰፊ ወረቀት ማተሚያ ማሽኖች'],
    ['Plastic & Scrap', 'Plastique et déchets', 'البلاستيك والخردة', 'Plastiki na Taka', 'ፕላስቲክ እና ቁርጥራጭ'],
    ['Hydraulic PET / Plastic Scrap Bale Presses', 'Presses à balles hydrauliques pour PET / déchets plastiques', 'مكابس بالات هيدروليكية لخردة PET / البلاستيك', 'Mashine za Haidroliki za Kubana Marobota ya PET / Taka za Plastiki', 'የPET / የፕላስቲክ ቁርጥራጭ ሃይድሮሊክ ባሌ ፕሬሶች'],
    ['Agricultural Machinery Solutions', 'Solutions de machines agricoles', 'حلول الآلات الزراعية', 'Suluhisho za Mashine za Kilimo', 'የግብርና ማሽን መፍትሄዎች'],
    ['N-TEX\'s current product catalogue spans these application categories.', 'Le catalogue actuel de N-TEX couvre ces catégories d\'applications.', 'يغطي كتالوج منتجات N-TEX الحالي فئات التطبيقات هذه.', 'Katalogi ya sasa ya bidhaa za N-TEX inajumuisha makundi haya ya matumizi.', 'የN-TEX ወቅታዊ የምርት ካታሎግ እነዚህን የአገልግሎት ምድቦች ያካትታል።'],
    ['Get My Machinery Recommendation', 'Obtenir ma recommandation de machines', 'احصل على توصية الآلات المناسبة لي', 'Pata Pendekezo Langu la Mashine', 'የማሽን ምክረ ሃሳቤን አግኝ'],
    ['Industry Applications', 'Applications industrielles', 'التطبيقات الصناعية', 'Matumizi ya Viwandani', 'የኢንዱስትሪ አገልግሎቶች'],
    ['Built for Diverse Manufacturing Environments', 'Conçues pour des environnements de fabrication variés', 'مصممة لبيئات تصنيع متنوعة', 'Zimejengwa kwa Mazingira Mbalimbali ya Utengenezaji', 'ለተለያዩ የማምረቻ አካባቢዎች የተሠሩ'],
    ['Packaging', 'Emballage', 'التعبئة والتغليف', 'Ufungashaji', 'ማሸጊያ'],
    ['Woven sacks, FIBC, paper bags and flexible packaging require reliable printing, cutting and conversion processes.',
      'Les sacs tissés, les FIBC, les sacs en papier et les emballages souples exigent des procédés fiables d\'impression, de découpe et de transformation.',
      'تتطلب الأكياس المنسوجة وأكياس FIBC والأكياس الورقية والتغليف المرن عمليات طباعة وقص وتحويل موثوقة.',
      'Magunia ya kusokotwa, FIBC, mifuko ya karatasi na vifungashio laini vinahitaji michakato ya kuaminika ya uchapishaji, ukataji na utengenezaji.',
      'የተሸመኑ ከረጢቶች፣ FIBC፣ የወረቀት ቦርሳዎች እና ተጣጣፊ ማሸጊያዎች አስተማማኝ የህትመት፣ የመቁረጥ እና የማቀነባበር ሂደቶችን ይፈልጋሉ።'],
    ['Textile', 'Textile', 'النسيج', 'Nguo', 'ጨርቃጨርቅ'],
    ['Winding and material-handling processes require consistency and controlled operation.', 'Les procédés de bobinage et de manutention exigent régularité et fonctionnement maîtrisé.', 'تتطلب عمليات اللف ومناولة المواد ثباتًا وتشغيلًا مُحكمًا.', 'Michakato ya uzungushaji na ushughulikiaji wa malighafi inahitaji uthabiti na uendeshaji unaodhibitiwa.', 'የማጠንጠን እና የቁሳቁስ አያያዝ ሂደቶች ወጥነትን እና ቁጥጥር ያለው አሠራርን ይፈልጋሉ።'],
    ['Corrugation', 'Carton ondulé', 'الكرتون المموج', 'Bati', 'ኮሩጌሽን'],
    ['Printing, cutting, pressing and waste handling all contribute to production efficiency.', 'L\'impression, la découpe, le pressage et la gestion des déchets contribuent tous à l\'efficacité de la production.', 'تُسهم الطباعة والقص والكبس ومعالجة النفايات جميعها في كفاءة الإنتاج.', 'Uchapishaji, ukataji, ubanaji na ushughulikiaji wa taka vyote huchangia ufanisi wa uzalishaji.', 'ህትመት፣ መቁረጥ፣ መጫን እና የቆሻሻ አያያዝ ሁሉም ለምርት ቅልጥፍና አስተዋጽኦ ያደርጋሉ።'],
    ['Agriculture', 'Agriculture', 'الزراعة', 'Kilimo', 'ግብርና'],
    ['Baling and material handling can help manage agricultural materials more efficiently.', 'La mise en balles et la manutention aident à gérer plus efficacement les matières agricoles.', 'يساعد الكبس في بالات ومناولة المواد على إدارة المواد الزراعية بكفاءة أكبر.', 'Kubana marobota na ushughulikiaji wa malighafi husaidia kusimamia mazao ya kilimo kwa ufanisi zaidi.', 'ባሌ ማድረግ እና የቁሳቁስ አያያዝ የግብርና ቁሳቁሶችን በብቃት ለማስተዳደር ይረዳሉ።'],
    ['Recycling & Scrap', 'Recyclage et déchets', 'إعادة التدوير والخردة', 'Urejelezaji na Taka', 'መልሶ መጠቀም እና ቁርጥራጭ'],
    ['Compressing recyclable materials can make storage, transportation and handling more manageable.', 'Compacter les matières recyclables facilite le stockage, le transport et la manutention.', 'يجعل كبس المواد القابلة لإعادة التدوير التخزين والنقل والمناولة أسهل.', 'Kubana malighafi zinazoweza kurejelezwa hurahisisha uhifadhi, usafirishaji na ushughulikiaji.', 'እንደገና ጥቅም ላይ የሚውሉ ቁሳቁሶችን መጨመቅ ማከማቻን፣ መጓጓዣን እና አያያዝን ቀላል ያደርጋል።'],
    ['Plastic Processing', 'Transformation des plastiques', 'معالجة البلاستيك', 'Uchakataji wa Plastiki', 'የፕላስቲክ ማቀነባበሪያ'],
    ['Specialized bale pressing solutions can support handling of plastic and PET scrap.', 'Des solutions spécialisées de mise en balles facilitent la gestion des déchets plastiques et PET.', 'تدعم حلول الكبس المتخصصة مناولة خردة البلاستيك وPET.', 'Suluhisho maalum za kubana marobota husaidia kushughulikia taka za plastiki na PET.', 'ልዩ የባሌ ፕሬስ መፍትሄዎች የፕላስቲክ እና የPET ቁርጥራጮችን አያያዝ ይደግፋሉ።'],
    ['Protective Film', 'Film de protection', 'الأغشية الواقية', 'Filamu ya Kinga', 'መከላከያ ፊልም'],
    ['Specialized applicator machinery can support film application for laminated and stainless-steel sheet applications.',
      'Des machines d\'application spécialisées permettent la pose de film sur des tôles laminées et en acier inoxydable.',
      'تدعم آلات التطبيق المتخصصة وضع الأغشية على الألواح المصفحة وألواح الفولاذ المقاوم للصدأ.',
      'Mashine maalum za kubandika filamu husaidia kuweka filamu kwenye karatasi za laminate na za chuma cha pua.',
      'ልዩ የፊልም መለጠፊያ ማሽኖች ለተነባበሩ እና ለአይዝጌ ብረት ሉሆች የፊልም አተገባበርን ይደግፋሉ።'],
    ['Machinery Selection', 'Sélection des machines', 'اختيار الآلات', 'Uchaguzi wa Mashine', 'የማሽን ምርጫ'],
    ['How Do You Choose the Right Industrial Machine?', 'Comment choisir la bonne machine industrielle ?', 'كيف تختار الآلة الصناعية المناسبة؟', 'Unachaguaje Mashine Sahihi ya Viwandani?', 'ትክክለኛውን የኢንዱስትሪ ማሽን እንዴት ይመርጣሉ?'],
    ['Buying machinery based only on speed or price can create problems later.', 'Acheter une machine uniquement sur la base de la vitesse ou du prix peut créer des problèmes par la suite.', 'قد يؤدي شراء الآلات بناءً على السرعة أو السعر فقط إلى مشكلات لاحقًا.', 'Kununua mashine kwa kuzingatia kasi au bei pekee kunaweza kusababisha matatizo baadaye.', 'ማሽንን በፍጥነት ወይም በዋጋ ብቻ መግዛት በኋላ ችግር ሊፈጥር ይችላል።'],
    ['A better approach is to evaluate the complete production requirement.', 'Mieux vaut évaluer l\'ensemble des besoins de production.', 'النهج الأفضل هو تقييم متطلبات الإنتاج بالكامل.', 'Mbinu bora ni kutathmini mahitaji yote ya uzalishaji.', 'የተሻለው አቀራረብ ሙሉውን የምርት መስፈርት መገምገም ነው።'],
    ['What Material Are You Processing?', 'Quelle matière transformez-vous ?', 'ما المادة التي تعالجها؟', 'Unachakata Malighafi Gani?', 'ምን ዓይነት ቁሳቁስ እያቀነባበሩ ነው?'],
    ['HDPE, PP, paper, jute, textile, non-woven and other materials behave differently during processing.',
      'Le HDPE, le PP, le papier, le jute, le textile, le non-tissé et les autres matières se comportent différemment lors de la transformation.',
      'تتصرف مواد HDPE وPP والورق والجوت والمنسوجات وغير المنسوجات وغيرها بشكل مختلف أثناء المعالجة.',
      'HDPE, PP, karatasi, jute, nguo, non-woven na malighafi nyingine hutenda kwa njia tofauti wakati wa uchakataji.',
      'HDPE፣ PP፣ ወረቀት፣ ጁት፣ ጨርቃጨርቅ፣ ኖን-ዎቨን እና ሌሎች ቁሳቁሶች በማቀነባበር ወቅት የተለያየ ባህሪ ያሳያሉ።'],
    ['What Is Your Required Output?', 'Quelle production visez-vous ?', 'ما الإنتاجية المطلوبة؟', 'Unahitaji Uzalishaji wa Kiasi Gani?', 'የሚፈልጉት የምርት መጠን ምን ያህል ነው?'],
    ['Machine capacity should match your current production requirements while considering future growth.', 'La capacité de la machine doit correspondre à vos besoins actuels tout en anticipant la croissance future.', 'يجب أن تتوافق سعة الآلة مع متطلبات إنتاجك الحالية مع مراعاة النمو المستقبلي.', 'Uwezo wa mashine unapaswa kulingana na mahitaji yako ya sasa ya uzalishaji huku ukizingatia ukuaji wa baadaye.', 'የማሽኑ አቅም የወደፊት ዕድገትን ታሳቢ በማድረግ አሁን ካለው የምርት ፍላጎትዎ ጋር መመጣጠን አለበት።'],
    ['How Much Automation Do You Need?', 'De quel niveau d\'automatisation avez-vous besoin ?', 'ما مستوى الأتمتة الذي تحتاجه؟', 'Unahitaji Kiwango Gani cha Otomatiki?', 'ምን ያህል አውቶሜሽን ያስፈልግዎታል?'],
    ['Manual, semi-automatic and fully automatic systems can offer different levels of control, labour involvement and investment.',
      'Les systèmes manuels, semi-automatiques et entièrement automatiques offrent différents niveaux de contrôle, de main-d\'œuvre et d\'investissement.',
      'توفر الأنظمة اليدوية وشبه الآلية والآلية بالكامل مستويات مختلفة من التحكم والعمالة والاستثمار.',
      'Mifumo ya mikono, nusu-otomatiki na otomatiki kamili hutoa viwango tofauti vya udhibiti, ushiriki wa wafanyakazi na uwekezaji.',
      'በእጅ፣ ከፊል-አውቶማቲክ እና ሙሉ በሙሉ አውቶማቲክ ሥርዓቶች የተለያየ የቁጥጥር፣ የሰው ኃይል ተሳትፎ እና የኢንቨስትመንት ደረጃዎችን ይሰጣሉ።'],
    ['What Is the Downstream Process?', 'Quelle est l\'étape en aval ?', 'ما العملية اللاحقة؟', 'Mchakato Unaofuata ni Upi?', 'ቀጣዩ ሂደት ምንድነው?'],
    ['A machine should work effectively with the processes before and after it.', 'Une machine doit fonctionner efficacement avec les étapes qui la précèdent et la suivent.', 'يجب أن تعمل الآلة بفعالية مع العمليات التي تسبقها والتي تليها.', 'Mashine inapaswa kufanya kazi vizuri na michakato iliyo kabla na baada yake.', 'አንድ ማሽን ከሱ በፊት እና በኋላ ካሉ ሂደቶች ጋር በብቃት መሥራት አለበት።'],
    ['What Quality Level Do You Need?', 'Quel niveau de qualité recherchez-vous ?', 'ما مستوى الجودة الذي تحتاجه؟', 'Unahitaji Kiwango Gani cha Ubora?', 'ምን ዓይነት የጥራት ደረጃ ያስፈልግዎታል?'],
    ['Printing accuracy, cutting consistency, winding quality and bale density can all influence the final production outcome.',
      'La précision d\'impression, la régularité de la découpe, la qualité du bobinage et la densité des balles influencent toutes le résultat final.',
      'تؤثر دقة الطباعة وثبات القص وجودة اللف وكثافة البالات جميعها على النتيجة النهائية للإنتاج.',
      'Usahihi wa uchapishaji, uthabiti wa ukataji, ubora wa uzungushaji na msongamano wa marobota vyote vinaweza kuathiri matokeo ya mwisho ya uzalishaji.',
      'የህትመት ትክክለኛነት፣ የመቁረጥ ወጥነት፣ የማጠንጠን ጥራት እና የባሌ ጥግግት ሁሉም የመጨረሻውን የምርት ውጤት ሊነኩ ይችላሉ።'],
    ['Is Customization Required?', 'Une personnalisation est-elle nécessaire ?', 'هل تحتاج إلى تخصيص؟', 'Je, Ubinafsishaji Unahitajika?', 'ማበጀት ያስፈልጋል?'],
    ['Some applications require machinery configurations adapted to specific materials, dimensions or production requirements.',
      'Certaines applications exigent des configurations de machines adaptées à des matières, des dimensions ou des besoins de production spécifiques.',
      'تتطلب بعض التطبيقات تكوينات آلات مُكيّفة لمواد أو أبعاد أو متطلبات إنتاج محددة.',
      'Baadhi ya matumizi yanahitaji miundo ya mashine iliyorekebishwa kwa malighafi, vipimo au mahitaji maalum ya uzalishaji.',
      'አንዳንድ አገልግሎቶች ለተወሰኑ ቁሳቁሶች፣ ልኬቶች ወይም የምርት መስፈርቶች የተስተካከሉ የማሽን አወቃቀሮችን ይፈልጋሉ።'],
    ['The right machine isn\'t necessarily the fastest machine.', 'La bonne machine n\'est pas forcément la plus rapide.', 'الآلة المناسبة ليست بالضرورة الأسرع.', 'Mashine sahihi si lazima iwe ile yenye kasi zaidi.', 'ትክክለኛው ማሽን የግድ ፈጣኑ ማሽን አይደለም።'],
    ['It is the machine that fits your complete production process.', 'C\'est celle qui s\'intègre à l\'ensemble de votre processus de production.', 'بل هي الآلة التي تناسب عملية إنتاجك بالكامل.', 'Ni mashine inayoendana na mchakato wako wote wa uzalishaji.', 'ከሙሉ የምርት ሂደትዎ ጋር የሚስማማው ማሽን ነው።'],
    ['Why Process-Based Machinery Matters', 'Pourquoi des machines pensées pour le processus', 'لماذا تهم الآلات المبنية على العملية', 'Kwa Nini Mashine Zinazozingatia Mchakato ni Muhimu', 'ሂደትን መሠረት ያደረጉ ማሽኖች ለምን ያስፈልጋሉ'],
    ['Don\'t Optimize One Machine. Optimize the Process.', 'N\'optimisez pas une machine. Optimisez le processus.', 'لا تحسّن آلة واحدة. حسّن العملية بأكملها.', 'Usiboreshe Mashine Moja. Boresha Mchakato.', 'አንድ ማሽን ብቻ አያሻሽሉ። ሂደቱን ያሻሽሉ።'],
    ['How One Slow Stage Affects the Whole Line', 'Comment une étape lente affecte toute la ligne', 'كيف تؤثر مرحلة بطيئة واحدة على الخط بأكمله', 'Jinsi Hatua Moja ya Polepole Inavyoathiri Laini Nzima', 'አንድ ቀርፋፋ ደረጃ መላውን መስመር እንዴት እንደሚጎዳ'],
    ['Imagine a production line where:', 'Imaginez une ligne de production où :', 'تخيّل خط إنتاج يتكون من:', 'Fikiria laini ya uzalishaji ambapo:', 'የሚከተለውን የምርት መስመር አስቡ፦'],
    ['Printing', 'Impression', 'الطباعة', 'Uchapishaji', 'ህትመት'],
    ['→', '→', '←', '→', '→'],
    ['Cutting', 'Découpe', 'القص', 'Ukataji', 'መቁረጥ'],
    ['Conversion', 'Transformation', 'التحويل', 'Ugeuzaji', 'ማቀነባበር'],
    ['Baling', 'Mise en balles', 'الكبس في بالات', 'Kubana Marobota', 'ባሌ ማድረግ'],
    ['If one stage operates significantly slower than the others, the entire process can develop a bottleneck.', 'Si une étape fonctionne nettement plus lentement que les autres, tout le processus peut se retrouver bloqué.', 'إذا عملت مرحلة واحدة أبطأ بكثير من غيرها، فقد يحدث اختناق في العملية بأكملها.', 'Ikiwa hatua moja inafanya kazi polepole sana kuliko nyingine, mchakato mzima unaweza kukwama.', 'አንድ ደረጃ ከሌሎቹ በእጅጉ ቀርፋፋ ከሆነ መላው ሂደት ማነቆ ሊገጥመው ይችላል።'],
    ['Similarly, increasing machine speed without addressing:', 'De même, augmenter la vitesse d\'une machine sans traiter :', 'وبالمثل، فإن زيادة سرعة الآلة دون معالجة:', 'Vilevile, kuongeza kasi ya mashine bila kushughulikia:', 'በተመሳሳይ፣ የሚከተሉትን ሳይፈቱ የማሽን ፍጥነትን መጨመር፦'],
    ['material handling,', 'la manutention,', 'مناولة المواد،', 'ushughulikiaji wa malighafi,', 'የቁሳቁስ አያያዝ፣'],
    ['operator intervention,', 'l\'intervention de l\'opérateur,', 'تدخل المشغل،', 'uingiliaji wa mwendeshaji,', 'የኦፕሬተር ጣልቃገብነት፣'],
    ['changeover time,', 'le temps de changement de série,', 'وقت التبديل،', 'muda wa kubadilisha kazi,', 'የለውጥ ጊዜ፣'],
    ['downstream capacity,', 'la capacité en aval,', 'السعة في المراحل اللاحقة،', 'uwezo wa hatua zinazofuata,', 'የቀጣይ ሂደቶች አቅም፣'],
    ['quality control,', 'le contrôle qualité,', 'مراقبة الجودة،', 'udhibiti wa ubora,', 'የጥራት ቁጥጥር፣'],
    ['may not deliver the expected improvement.', 'peut ne pas apporter l\'amélioration attendue.', 'قد لا تحقق التحسن المتوقع.', 'huenda kusilete maboresho yanayotarajiwa.', 'የሚጠበቀውን መሻሻል ላያመጣ ይችላል።'],
    ['A Better Approach', 'Une meilleure approche', 'نهج أفضل', 'Mbinu Bora Zaidi', 'የተሻለ አቀራረብ'],
    ['Identify', 'Identifier', 'التحديد', 'Bainisha', 'መለየት'],
    ['Analyze', 'Analyser', 'التحليل', 'Changanua', 'መተንተን'],
    ['Select', 'Sélectionner', 'الاختيار', 'Chagua', 'መምረጥ'],
    ['Integrate', 'Intégrer', 'الدمج', 'Unganisha', 'ማዋሃድ'],
    ['Optimize', 'Optimiser', 'التحسين', 'Boresha', 'ማሻሻል'],
    ['N-TEX\'s broad machinery portfolio allows manufacturers to evaluate solutions across different stages of their production process.',
      'Le large portefeuille de machines de N-TEX permet aux fabricants d\'évaluer des solutions pour les différentes étapes de leur processus de production.',
      'تتيح محفظة آلات N-TEX الواسعة للمصنّعين تقييم الحلول عبر مختلف مراحل عملية الإنتاج.',
      'Wigo mpana wa mashine za N-TEX huwawezesha watengenezaji kutathmini suluhisho katika hatua mbalimbali za mchakato wao wa uzalishaji.',
      'የN-TEX ሰፊ የማሽን ስብስብ አምራቾች በምርት ሂደታቸው የተለያዩ ደረጃዎች ላይ መፍትሄዎችን እንዲገመግሙ ያስችላቸዋል።'],
    ['Quality & Engineering', 'Qualité et ingénierie', 'الجودة والهندسة', 'Ubora na Uhandisi', 'ጥራት እና ምህንድስና'],
    ['Built Around Quality. Developed Through Experience.', 'Construit autour de la qualité. Développé par l\'expérience.', 'مبنية على الجودة. مطوّرة بالخبرة.', 'Imejengwa kwa Ubora. Imeendelezwa kwa Uzoefu.', 'በጥራት ላይ የተገነባ። በልምድ የዳበረ።'],
    ['N-TEX describes its quality approach as combining in-house testing, quality-control processes, updated standards and testing technologies to maintain consistent product quality.',
      'N-TEX décrit sa démarche qualité comme une combinaison d\'essais internes, de procédures de contrôle qualité, de normes actualisées et de technologies d\'essai visant une qualité de produit constante.',
      'تصف N-TEX نهجها في الجودة بأنه يجمع بين الاختبارات الداخلية وعمليات مراقبة الجودة والمعايير المحدّثة وتقنيات الاختبار للحفاظ على جودة منتجات ثابتة.',
      'N-TEX inaeleza mbinu yake ya ubora kuwa inaunganisha upimaji wa ndani, michakato ya udhibiti wa ubora, viwango vilivyosasishwa na teknolojia za upimaji ili kudumisha ubora thabiti wa bidhaa.',
      'N-TEX የጥራት አቀራረቡን ወጥ የምርት ጥራትን ለመጠበቅ የውስጥ ሙከራን፣ የጥራት ቁጥጥር ሂደቶችን፣ የዘመኑ ደረጃዎችን እና የሙከራ ቴክኖሎጂዎችን የሚያጣምር እንደሆነ ይገልጻል።'],
    ['Our Core Values', 'Nos valeurs fondamentales', 'قيمنا الأساسية', 'Maadili Yetu ya Msingi', 'ዋና እሴቶቻችን'],
    ['The company also identifies its core values as:', 'L\'entreprise définit également ses valeurs fondamentales ainsi :', 'كما تحدد الشركة قيمها الأساسية على النحو التالي:', 'Kampuni pia inataja maadili yake ya msingi kuwa:', 'ኩባንያው ዋና እሴቶቹን እንደሚከተለው ይገልጻል፦'],
    ['New-Age', 'Moderne', 'العصرية', 'Kisasa', 'ዘመናዊ'],
    ['Embracing evolving manufacturing technologies.', 'Adopter les technologies de fabrication en constante évolution.', 'تبنّي تقنيات التصنيع المتطورة.', 'Kukumbatia teknolojia za utengenezaji zinazobadilika.', 'እየተሻሻሉ ያሉ የማምረቻ ቴክኖሎጂዎችን መቀበል።'],
    ['Trusted', 'Fiable', 'الموثوقية', 'Kuaminika', 'ታማኝ'],
    ['Building long-term relationships through dependable solutions.', 'Bâtir des relations durables grâce à des solutions fiables.', 'بناء علاقات طويلة الأمد من خلال حلول يُعتمد عليها.', 'Kujenga mahusiano ya muda mrefu kupitia suluhisho za kuaminika.', 'በአስተማማኝ መፍትሄዎች የረጅም ጊዜ ግንኙነቶችን መገንባት።'],
    ['Experienced', 'Expérimenté', 'الخبرة', 'Uzoefu', 'ልምድ ያለው'],
    ['Applying decades of industry experience to machinery development.', 'Mettre des décennies d\'expérience industrielle au service du développement de machines.', 'توظيف عقود من الخبرة الصناعية في تطوير الآلات.', 'Kutumia miongo ya uzoefu wa sekta katika kutengeneza mashine.', 'የአሥርተ ዓመታት የኢንዱስትሪ ልምድን በማሽን ልማት ላይ መተግበር።'],
    ['N-TEX\'s website states that the group has roots going back to 1972, with international export activity.',
      'Selon le site de N-TEX, le groupe trouve ses origines en 1972 et exerce une activité d\'exportation internationale.',
      'يذكر موقع N-TEX أن جذور المجموعة تعود إلى عام 1972، ولها نشاط تصدير دولي.',
      'Tovuti ya N-TEX inaeleza kuwa kundi hili lilianzia mwaka 1972, na lina shughuli za kimataifa za usafirishaji nje.',
      'የN-TEX ድረ-ገጽ ቡድኑ ከ1972 ጀምሮ መሠረት ያለው እና ዓለም አቀፍ የኤክስፖርት እንቅስቃሴ እንዳለው ይገልጻል።'],
    ['Customized Machinery', 'Machines sur mesure', 'آلات مخصصة', 'Mashine Zilizobinafsishwa', 'የተበጁ ማሽኖች'],
    ['Your Production Is Different. Your Machine Can Be Too.', 'Votre production est unique. Votre machine peut l\'être aussi.', 'إنتاجك مختلف. ويمكن أن تكون آلتك كذلك.', 'Uzalishaji Wako ni Tofauti. Mashine Yako Inaweza Kuwa Hivyo Pia.', 'ምርትዎ የተለየ ነው። ማሽንዎም እንዲሁ ሊሆን ይችላል።'],
    ['Not every production line operates under identical conditions.', 'Toutes les lignes de production ne fonctionnent pas dans des conditions identiques.', 'لا تعمل جميع خطوط الإنتاج في ظروف متطابقة.', 'Si kila laini ya uzalishaji hufanya kazi katika hali sawa.', 'ሁሉም የምርት መስመሮች በተመሳሳይ ሁኔታ አይሠሩም።'],
    ['Material type, product dimensions, output requirements, automation level and process layout can influence machine selection.',
      'Le type de matière, les dimensions du produit, les besoins de production, le niveau d\'automatisation et l\'agencement du procédé peuvent influencer le choix de la machine.',
      'يمكن أن يؤثر نوع المادة وأبعاد المنتج ومتطلبات الإنتاج ومستوى الأتمتة وتخطيط العملية على اختيار الآلة.',
      'Aina ya malighafi, vipimo vya bidhaa, mahitaji ya uzalishaji, kiwango cha otomatiki na mpangilio wa mchakato vinaweza kuathiri uchaguzi wa mashine.',
      'የቁሳቁስ ዓይነት፣ የምርት ልኬቶች፣ የምርት መጠን መስፈርቶች፣ የአውቶሜሽን ደረጃ እና የሂደት አቀማመጥ የማሽን ምርጫን ሊነኩ ይችላሉ።'],
    ['That\'s why N-TEX provides customized solutions for applicable machinery requirements.', 'C\'est pourquoi N-TEX propose des solutions sur mesure pour les besoins concernés.', 'لهذا توفر N-TEX حلولًا مخصصة لمتطلبات الآلات المعنية.', 'Ndiyo sababu N-TEX hutoa suluhisho zilizobinafsishwa kwa mahitaji husika ya mashine.', 'ለዚህም ነው N-TEX ለሚመለከታቸው የማሽን መስፈርቶች የተበጁ መፍትሄዎችን የሚያቀርበው።'],
    ['Tell Us About Your Process', 'Parlez-nous de votre processus', 'حدّثنا عن عمليتك', 'Tueleze Kuhusu Mchakato Wako', 'ስለ ሂደትዎ ይንገሩን'],
    ['Share:', 'Indiquez-nous :', 'شاركنا:', 'Tushirikishe:', 'ያጋሩን፦'],
    ['Material type', 'Type de matière', 'نوع المادة', 'Aina ya malighafi', 'የቁሳቁስ ዓይነት'],
    ['Product/application', 'Produit/application', 'المنتج/التطبيق', 'Bidhaa/matumizi', 'ምርት/አጠቃቀም'],
    ['Required output', 'Production requise', 'الإنتاجية المطلوبة', 'Kiasi cha uzalishaji kinachohitajika', 'የሚፈለገው የምርት መጠን'],
    ['Product dimensions', 'Dimensions du produit', 'أبعاد المنتج', 'Vipimo vya bidhaa', 'የምርት ልኬቶች'],
    ['Current production method', 'Méthode de production actuelle', 'طريقة الإنتاج الحالية', 'Njia ya sasa ya uzalishaji', 'የአሁኑ የምርት ዘዴ'],
    ['Automation requirement', 'Besoin d\'automatisation', 'متطلبات الأتمتة', 'Mahitaji ya otomatiki', 'የአውቶሜሽን ፍላጎት'],
    ['Existing machinery', 'Machines existantes', 'الآلات الحالية', 'Mashine zilizopo', 'ያሉ ማሽኖች'],
    ['Specific production challenge', 'Défi de production spécifique', 'تحدي الإنتاج المحدد', 'Changamoto mahususi ya uzalishaji', 'የተለየ የምርት ተግዳሮት'],
    ['Our team can help identify the appropriate machinery configuration.', 'Notre équipe peut vous aider à déterminer la configuration de machine appropriée.', 'يمكن لفريقنا المساعدة في تحديد تكوين الآلة المناسب.', 'Timu yetu inaweza kusaidia kubaini muundo sahihi wa mashine.', 'ቡድናችን ተገቢውን የማሽን አወቃቀር ለመለየት ሊረዳ ይችላል።'],
    ['Decision-Making', 'Prise de décision', 'اتخاذ القرار', 'Kufanya Uamuzi', 'ውሳኔ አሰጣጥ'],
    ['Before You Invest in Machinery, Ask These 7 Questions', 'Avant d\'investir dans une machine, posez-vous ces 7 questions', 'قبل أن تستثمر في الآلات، اطرح هذه الأسئلة السبعة', 'Kabla ya Kuwekeza kwenye Mashine, Uliza Maswali Haya 7', 'በማሽን ላይ ኢንቨስት ከማድረግዎ በፊት እነዚህን 7 ጥያቄዎች ይጠይቁ'],
    ['What is my biggest production bottleneck?', 'Quel est mon principal goulot d\'étranglement ?', 'ما أكبر اختناق في إنتاجي؟', 'Kizuizi changu kikubwa zaidi cha uzalishaji ni kipi?', 'ትልቁ የምርት ማነቆዬ ምንድነው?'],
    ['Where am I losing time or material?', 'Où est-ce que je perds du temps ou de la matière ?', 'أين أفقد الوقت أو المواد؟', 'Ninapoteza muda au malighafi wapi?', 'ጊዜ ወይም ቁሳቁስ የማባክነው የት ነው?'],
    ['Is the current process too dependent on manual labour?', 'Le processus actuel dépend-il trop du travail manuel ?', 'هل تعتمد العملية الحالية كثيرًا على العمل اليدوي؟', 'Je, mchakato wa sasa unategemea sana kazi za mikono?', 'አሁን ያለው ሂደት በእጅ ጉልበት ላይ ከመጠን በላይ ጥገኛ ነው?'],
    ['What production capacity do I actually need?', 'De quelle capacité de production ai-je réellement besoin ?', 'ما الطاقة الإنتاجية التي أحتاجها فعلًا؟', 'Ninahitaji uwezo gani wa uzalishaji kwa kweli?', 'በእርግጥ የሚያስፈልገኝ የምርት አቅም ምን ያህል ነው?'],
    ['What level of automation makes sense for my operation?', 'Quel niveau d\'automatisation est pertinent pour mon activité ?', 'ما مستوى الأتمتة المناسب لعملياتي؟', 'Kiwango gani cha otomatiki kinafaa shughuli yangu?', 'ለሥራዬ የሚስማማው የአውቶሜሽን ደረጃ የትኛው ነው?'],
    ['Will the new machine integrate with my existing process?', 'La nouvelle machine s\'intégrera-t-elle à mon processus existant ?', 'هل ستتكامل الآلة الجديدة مع عمليتي الحالية؟', 'Je, mashine mpya itaendana na mchakato wangu uliopo?', 'አዲሱ ማሽን አሁን ካለው ሂደቴ ጋር ይዋሃዳል?'],
    ['Can the machine support future production growth?', 'La machine peut-elle accompagner la croissance future de la production ?', 'هل يمكن للآلة دعم نمو الإنتاج مستقبلًا؟', 'Je, mashine inaweza kusaidia ukuaji wa uzalishaji wa baadaye?', 'ማሽኑ የወደፊት የምርት ዕድገትን መደገፍ ይችላል?'],
    ['Need Help Answering These Questions?', 'Besoin d\'aide pour répondre à ces questions ?', 'هل تحتاج إلى مساعدة في الإجابة عن هذه الأسئلة؟', 'Unahitaji Msaada wa Kujibu Maswali Haya?', 'እነዚህን ጥያቄዎች ለመመለስ እገዛ ይፈልጋሉ?'],
    ['Talk to an N-TEX Technical Expert', 'Parler à un expert technique N-TEX', 'تحدّث إلى خبير فني من N-TEX', 'Zungumza na Mtaalamu wa Kiufundi wa N-TEX', 'ከN-TEX የቴክኒክ ባለሙያ ጋር ይነጋገሩ'],
    ['The N-TEX Differentiator', 'Ce qui distingue N-TEX', 'ما يميّز N-TEX', 'Kinachoitofautisha N-TEX', 'የN-TEX ልዩነት'],
    ['From Machinery Selection to Production Solutions', 'Du choix des machines aux solutions de production', 'من اختيار الآلات إلى حلول الإنتاج', 'Kutoka Uchaguzi wa Mashine hadi Suluhisho za Uzalishaji', 'ከማሽን ምርጫ እስከ የምርት መፍትሄዎች'],
    ['N-TEX isn\'t positioned simply around individual machines.', 'N-TEX ne se limite pas à des machines individuelles.', 'لا يقتصر تموضع N-TEX على الآلات المنفردة.', 'N-TEX haijikiti tu kwenye mashine moja moja.', 'N-TEX በግለሰብ ማሽኖች ዙሪያ ብቻ የተወሰነ አይደለም።'],
    ['Its portfolio covers multiple stages of industrial production—from printing and cutting to winding, conversion and baling.',
      'Son portefeuille couvre plusieurs étapes de la production industrielle — de l\'impression et la découpe au bobinage, à la transformation et à la mise en balles.',
      'تغطي محفظتها مراحل متعددة من الإنتاج الصناعي، من الطباعة والقص إلى اللف والتحويل والكبس في بالات.',
      'Wigo wake unajumuisha hatua nyingi za uzalishaji wa viwandani—kuanzia uchapishaji na ukataji hadi uzungushaji, ugeuzaji na kubana marobota.',
      'ስብስቡ በርካታ የኢንዱስትሪ ምርት ደረጃዎችን ይሸፍናል—ከህትመት እና መቁረጥ እስከ ማጠንጠን፣ ማቀነባበር እና ባሌ ማድረግ።'],
    ['That broader perspective can help manufacturers evaluate machinery based on the complete application rather than an isolated machine.',
      'Cette vision globale aide les fabricants à évaluer les machines en fonction de l\'application complète plutôt que d\'une machine isolée.',
      'تساعد هذه الرؤية الأشمل المصنّعين على تقييم الآلات بناءً على التطبيق الكامل بدلًا من آلة منفردة.',
      'Mtazamo huo mpana unaweza kuwasaidia watengenezaji kutathmini mashine kwa kuzingatia matumizi kamili badala ya mashine moja pekee.',
      'ይህ ሰፊ እይታ አምራቾች ማሽኖችን ከአንድ ገለልተኛ ማሽን ይልቅ በሙሉ አጠቃቀሙ ላይ ተመሥርተው እንዲገመግሙ ይረዳል።'],
    ['Your material.', 'Votre matière.', 'مادتك.', 'Malighafi yako.', 'ቁሳቁስዎ።'],
    ['Your process.', 'Votre processus.', 'عمليتك.', 'Mchakato wako.', 'ሂደትዎ።'],
    ['Your production target.', 'Votre objectif de production.', 'هدفك الإنتاجي.', 'Lengo lako la uzalishaji.', 'የምርት ግብዎ።'],
    ['Your machinery solution.', 'Votre solution machine.', 'حلّ الآلات الخاص بك.', 'Suluhisho lako la mashine.', 'የማሽን መፍትሄዎ።'],
    ['Frequently Asked Questions', 'Questions fréquentes', 'الأسئلة الشائعة', 'Maswali Yanayoulizwa Mara kwa Mara', 'ተደጋግመው የሚጠየቁ ጥያቄዎች'],
    ['Still have a question?', 'Vous avez encore une question ?', 'هل لديك سؤال آخر؟', 'Bado una swali?', 'አሁንም ጥያቄ አለዎት?'],
    ['Tell us what you manufacture and where your production is facing challenges.', 'Dites-nous ce que vous fabriquez et où votre production rencontre des difficultés.', 'أخبرنا بما تصنعه وأين تواجه عملية إنتاجك تحديات.', 'Tueleze unachotengeneza na mahali uzalishaji wako unapokabiliwa na changamoto.', 'ምን እንደሚያመርቱ እና ምርትዎ የት ተግዳሮት እንደገጠመው ይንገሩን።'],
    ['What industries does N-TEX serve?', 'Quels secteurs N-TEX dessert-elle ?', 'ما القطاعات التي تخدمها N-TEX؟', 'N-TEX huhudumia viwanda gani?', 'N-TEX የትኞቹን ኢንዱስትሪዎች ያገለግላል?'],
    ['N-TEX provides machinery for applications across woven sacks, FIBC, tarpaulin, jute, corrugation, plastic, protective film, textile, non-woven, paper bags and agriculture.',
      'N-TEX fournit des machines pour les sacs tissés, les FIBC, les bâches, le jute, le carton ondulé, le plastique, les films de protection, le textile, le non-tissé, les sacs en papier et l\'agriculture.',
      'توفر N-TEX آلات لتطبيقات الأكياس المنسوجة وأكياس FIBC والمشمعات والجوت والكرتون المموج والبلاستيك والأغشية الواقية والنسيج وغير المنسوجات والأكياس الورقية والزراعة.',
      'N-TEX hutoa mashine kwa matumizi ya magunia ya kusokotwa, FIBC, turubai, jute, bati, plastiki, filamu ya kinga, nguo, non-woven, mifuko ya karatasi na kilimo.',
      'N-TEX ለተሸመኑ ከረጢቶች፣ FIBC፣ ታርፖሊን፣ ጁት፣ ኮሩጌሽን፣ ፕላስቲክ፣ መከላከያ ፊልም፣ ጨርቃጨርቅ፣ ኖን-ዎቨን፣ የወረቀት ቦርሳዎች እና ግብርና አገልግሎቶች ማሽኖችን ያቀርባል።'],
    ['What types of machinery does N-TEX manufacture?', 'Quels types de machines N-TEX fabrique-t-elle ?', 'ما أنواع الآلات التي تصنعها N-TEX؟', 'N-TEX hutengeneza aina gani za mashine?', 'N-TEX ምን ዓይነት ማሽኖችን ያመርታል?'],
    ['Its portfolio includes flexographic printing machines, cutting machines, winding machines, bag conversion machinery, bale presses, cheese pipe straighteners and other application-specific machinery.',
      'Son portefeuille comprend des machines d\'impression flexographique, des machines de découpe, des bobinoirs, des machines de transformation de sacs, des presses à balles, des redresseurs de tubes à bobines et d\'autres machines spécifiques.',
      'تشمل محفظتها آلات الطباعة الفلكسوغرافية وآلات القص وآلات اللف وآلات تحويل الأكياس ومكابس البالات وآلات تقويم أنابيب البكرات وغيرها من الآلات المخصصة لتطبيقات محددة.',
      'Wigo wake unajumuisha mashine za uchapishaji wa flexographic, mashine za kukata, mashine za uzungushaji, mashine za kutengeneza mifuko, mashine za kubana marobota, mashine za kunyoosha mabomba ya cheese na mashine nyingine maalum.',
      'ስብስቡ ፍሌክሶግራፊክ ማተሚያ ማሽኖችን፣ መቁረጫ ማሽኖችን፣ የማጠንጠኛ ማሽኖችን፣ የከረጢት ማምረቻ ማሽኖችን፣ ባሌ ፕሬሶችን፣ ቺዝ ፓይፕ ማቃኛዎችን እና ሌሎች ለተወሰነ አገልግሎት የሚውሉ ማሽኖችን ያካትታል።'],
    ['Does N-TEX provide customized machinery?', 'N-TEX propose-t-elle des machines sur mesure ?', 'هل توفر N-TEX آلات مخصصة؟', 'Je, N-TEX hutoa mashine zilizobinafsishwa?', 'N-TEX የተበጁ ማሽኖችን ያቀርባል?'],
    ['Yes. N-TEX indicates that customized solutions are available for applicable machine requirements.', 'Oui. N-TEX indique que des solutions sur mesure sont disponibles pour les besoins concernés.', 'نعم. تشير N-TEX إلى توفر حلول مخصصة لمتطلبات الآلات المعنية.', 'Ndiyo. N-TEX inaeleza kuwa suluhisho zilizobinafsishwa zinapatikana kwa mahitaji husika ya mashine.', 'አዎ። N-TEX ለሚመለከታቸው የማሽን መስፈርቶች የተበጁ መፍትሄዎች እንደሚገኙ ይገልጻል።'],
    ['What capacity options are available for bale presses?', 'Quelles capacités sont disponibles pour les presses à balles ?', 'ما خيارات السعة المتاحة لمكابس البالات؟', 'Ni chaguo gani za uwezo zinazopatikana kwa mashine za kubana marobota?', 'ለባሌ ፕሬሶች ምን ዓይነት የአቅም አማራጮች አሉ?'],
    ['N-TEX lists bale press models from 10 tons to 200 tons and above, depending on application and configuration.',
      'N-TEX propose des modèles de presses à balles de 10 tonnes à 200 tonnes et plus, selon l\'application et la configuration.',
      'تدرج N-TEX طرازات مكابس بالات من 10 أطنان إلى 200 طن وأكثر، حسب التطبيق والتكوين.',
      'N-TEX inaorodhesha modeli za mashine za kubana marobota kuanzia tani 10 hadi tani 200 na zaidi, kulingana na matumizi na muundo.',
      'N-TEX እንደ አጠቃቀሙ እና አወቃቀሩ ከ10 ቶን እስከ 200 ቶን እና ከዚያ በላይ የባሌ ፕሬስ ሞዴሎችን ይዘረዝራል።'],
    ['Can N-TEX help with machine selection?', 'N-TEX peut-elle aider au choix d\'une machine ?', 'هل يمكن أن تساعد N-TEX في اختيار الآلة؟', 'Je, N-TEX inaweza kusaidia katika uchaguzi wa mashine?', 'N-TEX በማሽን ምርጫ ሊረዳ ይችላል?'],
    ['The company\'s stated approach is to understand customer requirements and provide machinery suited to the application.',
      'L\'approche déclarée de l\'entreprise consiste à comprendre les besoins des clients et à fournir des machines adaptées à l\'application.',
      'يتمثل النهج المعلن للشركة في فهم متطلبات العملاء وتوفير آلات تناسب التطبيق.',
      'Mbinu iliyoelezwa na kampuni ni kuelewa mahitaji ya wateja na kutoa mashine zinazofaa matumizi.',
      'የኩባንያው የተገለጸ አቀራረብ የደንበኞችን መስፈርቶች መረዳት እና ለአጠቃቀሙ ተስማሚ ማሽኖችን ማቅረብ ነው።'],
    ['Have a Production Challenge?', 'Un défi de production ?', 'هل لديك تحدٍّ في الإنتاج؟', 'Una Changamoto ya Uzalishaji?', 'የምርት ተግዳሮት አለዎት?'],
    ['Don\'t start with a machine.', 'Ne commencez pas par une machine.', 'لا تبدأ بالآلة.', 'Usianze na mashine.', 'በማሽን አይጀምሩ።'],
    ['Start with the problem.', 'Commencez par le problème.', 'ابدأ بالمشكلة.', 'Anza na tatizo.', 'በችግሩ ይጀምሩ።'],
    ['Tell us what you manufacture, what material you process and where your production is facing challenges.',
      'Dites-nous ce que vous fabriquez, quelle matière vous transformez et où votre production rencontre des difficultés.',
      'أخبرنا بما تصنعه، والمادة التي تعالجها، وأين تواجه عملية إنتاجك تحديات.',
      'Tueleze unachotengeneza, malighafi unayochakata na mahali uzalishaji wako unapokabiliwa na changamoto.',
      'ምን እንደሚያመርቱ፣ ምን ቁሳቁስ እንደሚያቀነባብሩ እና ምርትዎ የት ተግዳሮት እንደገጠመው ይንገሩን።'],
    ['Our team can help you identify the machinery solution that fits your application.', 'Notre équipe peut vous aider à identifier la solution machine adaptée à votre application.', 'يمكن لفريقنا مساعدتك في تحديد حل الآلات المناسب لتطبيقك.', 'Timu yetu inaweza kukusaidia kubaini suluhisho la mashine linalofaa matumizi yako.', 'ቡድናችን ለአጠቃቀምዎ የሚስማማውን የማሽን መፍትሄ እንዲለዩ ሊረዳዎ ይችላል።'],
    ['Discuss Your Requirement', 'Discutons de votre besoin', 'ناقش متطلباتك', 'Jadili Mahitaji Yako', 'ፍላጎትዎን ይወያዩ'],
    ['Explore All Machinery', 'Découvrir toutes les machines', 'استكشف جميع الآلات', 'Gundua Mashine Zote', 'ሁሉንም ማሽኖች ያስሱ'],
    ['Let\'s Understand Your Requirement', 'Comprenons votre besoin', 'دعنا نفهم متطلباتك', 'Hebu Tuelewe Mahitaji Yako', 'ፍላጎትዎን እንረዳ'],
    ['Get in touch with our technical team.', 'Contactez notre équipe technique.', 'تواصل مع فريقنا الفني.', 'Wasiliana na timu yetu ya kiufundi.', 'ከቴክኒክ ቡድናችን ጋር ይገናኙ።'],
    ['Name*', 'Nom*', 'الاسم*', 'Jina*', 'ስም*'],
    ['Company Name*', 'Nom de l\'entreprise*', 'اسم الشركة*', 'Jina la Kampuni*', 'የኩባንያ ስም*'],
    ['Business Email*', 'E-mail professionnel*', 'البريد الإلكتروني للعمل*', 'Barua Pepe ya Kikazi*', 'የሥራ ኢሜይል*'],
    ['Phone / WhatsApp*', 'Téléphone / WhatsApp*', 'الهاتف / واتساب*', 'Simu / WhatsApp*', 'ስልክ / WhatsApp*'],
    ['Tell Us About Your Requirement*', 'Décrivez-nous votre besoin*', 'أخبرنا عن متطلباتك*', 'Tueleze Kuhusu Mahitaji Yako*', 'ስለ ፍላጎትዎ ይንገሩን*'],
    ['Thank you. Your enquiry has been received. Our technical team will be in touch shortly.',
      'Merci. Votre demande a bien été reçue. Notre équipe technique vous contactera rapidement.',
      'شكرًا لك. تم استلام استفسارك، وسيتواصل معك فريقنا الفني قريبًا.',
      'Asante. Ombi lako limepokelewa. Timu yetu ya kiufundi itawasiliana nawe hivi karibuni.',
      'እናመሰግናለን። ጥያቄዎ ደርሶናል። የቴክኒክ ቡድናችን በቅርቡ ያገኝዎታል።'],
    ['Something went wrong. Please try again or email us directly at sales1@ntex.in.',
      'Une erreur s\'est produite. Veuillez réessayer ou nous écrire directement à sales1@ntex.in.',
      'حدث خطأ ما. يُرجى المحاولة مرة أخرى أو مراسلتنا مباشرة عبر sales1@ntex.in.',
      'Hitilafu imetokea. Tafadhali jaribu tena au tutumie barua pepe moja kwa moja kupitia sales1@ntex.in.',
      'የሆነ ችግር ተፈጥሯል። እባክዎ እንደገና ይሞክሩ ወይም በቀጥታ በsales1@ntex.in ኢሜይል ይላኩልን።'],
    ['Sending…', 'Envoi…', 'جارٍ الإرسال…', 'Inatuma…', 'በመላክ ላይ…'],
    ['Please fill out this field.', 'Veuillez remplir ce champ.', 'يُرجى ملء هذا الحقل.', 'Tafadhali jaza sehemu hii.', 'እባክዎ ይህን መስክ ይሙሉ።'],
    ['Please enter a valid email address.', 'Veuillez saisir une adresse e-mail valide.', 'يُرجى إدخال عنوان بريد إلكتروني صالح.', 'Tafadhali weka anwani sahihi ya barua pepe.', 'እባክዎ ትክክለኛ የኢሜይል አድራሻ ያስገቡ።'],
    ['Please enter a valid value.', 'Veuillez saisir une valeur valide.', 'يُرجى إدخال قيمة صالحة.', 'Tafadhali weka thamani sahihi.', 'እባክዎ ትክክለኛ ዋጋ ያስገቡ።'],
    ['Let\'s Discuss Your Production Needs', 'Parlons de vos besoins de production', 'لنناقش احتياجاتك الإنتاجية', 'Tujadili Mahitaji Yako ya Uzalishaji', 'ስለ ምርት ፍላጎቶችዎ እንወያይ'],
    ['Don\'t start with a machine. Start with the problem.', 'Ne commencez pas par une machine. Commencez par le problème.', 'لا تبدأ بالآلة. ابدأ بالمشكلة.', 'Usianze na mashine. Anza na tatizo.', 'በማሽን አይጀምሩ። በችግሩ ይጀምሩ።'],
    ['Engineering Solutions for Every Industry', 'Des solutions d\'ingénierie pour chaque industrie', 'حلول هندسية لكل صناعة', 'Suluhisho za Kihandisi kwa Kila Sekta', 'ለእያንዳንዱ ኢንዱስትሪ የምህንድስና መፍትሄዎች'],
    ['N-TEX provides industrial machinery solutions for woven sack and FIBC manufacturing, corrugation, jute, non-woven and textile industries.',
      'N-TEX fournit des solutions de machines industrielles pour la fabrication de sacs tissés et de FIBC, le carton ondulé, le jute, le non-tissé et le textile.',
      'توفر N-TEX حلول آلات صناعية لتصنيع الأكياس المنسوجة وأكياس FIBC وصناعات الكرتون المموج والجوت وغير المنسوجات والنسيج.',
      'N-TEX hutoa suluhisho za mashine za viwandani kwa utengenezaji wa magunia ya kusokotwa na FIBC, bati, jute, non-woven na viwanda vya nguo.',
      'N-TEX ለተሸመኑ ከረጢቶችና FIBC ማምረቻ፣ ለኮሩጌሽን፣ ለጁት፣ ለኖን-ዎቨን እና ለጨርቃጨርቅ ኢንዱስትሪዎች የኢንዱስትሪ ማሽን መፍትሄዎችን ያቀርባል።'],
    ['Navigate', 'Navigation', 'التنقل', 'Urambazaji', 'ማሰሻ'],
    ['Cutting Machines', 'Machines de découpe', 'آلات القص', 'Mashine za Kukata', 'መቁረጫ ማሽኖች'],
    ['Winding Machines', 'Bobinoirs', 'آلات اللف', 'Mashine za Uzungushaji', 'የማጠንጠኛ ማሽኖች'],
    ['Bale Presses', 'Presses à balles', 'مكابس البالات', 'Mashine za Kubana Marobota', 'ባሌ ፕሬሶች'],
    ['All Machinery', 'Toutes les machines', 'جميع الآلات', 'Mashine Zote', 'ሁሉም ማሽኖች'],
    ['Industries We Serve', 'Secteurs desservis', 'الصناعات التي نخدمها', 'Viwanda Tunavyohudumia', 'የምናገለግላቸው ኢንዱስትሪዎች'],
    ['Woven Sacks', 'Sacs tissés', 'الأكياس المنسوجة', 'Magunia ya Kusokotwa', 'የተሸመኑ ከረጢቶች'],
    ['Tarpaulin', 'Bâches', 'المشمعات', 'Turubai', 'ታርፖሊን'],
    ['Plastic', 'Plastique', 'البلاستيك', 'Plastiki', 'ፕላስቲክ'],
    ['Non-Woven', 'Non-tissé', 'غير المنسوجات', 'Non-Woven', 'ኖን-ዎቨን'],
    ['Paper Bags', 'Sacs en papier', 'الأكياس الورقية', 'Mifuko ya Karatasi', 'የወረቀት ቦርሳዎች'],
    ['View all industries →', 'Voir tous les secteurs →', 'عرض جميع الصناعات ←', 'Tazama viwanda vyote →', 'ሁሉንም ኢንዱስትሪዎች ይመልከቱ →'],
    ['All rights reserved.', 'Tous droits réservés.', 'جميع الحقوق محفوظة.', 'Haki zote zimehifadhiwa.', 'መብቱ በህግ የተጠበቀ ነው።'],
    ['Back to top ↑', 'Retour en haut ↑', 'العودة إلى الأعلى ↑', 'Rudi juu ↑', 'ወደ ላይ ተመለስ ↑']
  ];

  var norm = function (s) { return s.replace(/\s+/g, ' ').trim(); };
  var dict = {};
  LANGS.forEach(function (l, i) {
    if (!i) return;
    dict[l] = {};
    T.forEach(function (row) { dict[l][norm(row[0])] = row[i]; });
  });

  var lang = 'en';
  var t = function (en) { return (lang !== 'en' && dict[lang][norm(en)]) || en; };

  // Text owned by others: page scripts, the select's own labels, and Google-translated articles.
  var SKIP = 'script,style,noscript,select,.pseo-generated-content,.skiptranslate,#goog-gt-tt';
  var orig = new WeakMap(); // text node -> its English text
  var mine = new WeakMap(); // text node -> the text this script last wrote into it

  function translateNode(node) {
    if (mine.get(node) !== node.data) orig.set(node, node.data); // new node, or the page changed it
    var en = orig.get(node);
    var key = norm(en);
    var out = key && lang !== 'en' && dict[lang][key];
    out = out ? en.replace(en.trim(), function () { return out; }) : en; // keep surrounding whitespace
    if (out !== node.data) node.data = out;
    mine.set(node, out);
  }

  function walk(root) {
    if (root.nodeType === 3) {
      if (root.parentElement && !root.parentElement.closest(SKIP)) translateNode(root);
      return;
    }
    if (root.nodeType !== 1 || root.closest(SKIP)) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (n.nodeType === 3) return NodeFilter.FILTER_ACCEPT;
        return n.matches(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP;
      }
    });
    for (var n; (n = w.nextNode());) translateNode(n);
  }

  var observer;
  function watch() {
    if (observer || !window.MutationObserver) return;
    // Catches text the page sets later: "Sending…", form errors, the footer year.
    observer = new MutationObserver(function (records) {
      records.forEach(function (r) {
        if (r.type === 'characterData') walk(r.target);
        else r.addedNodes.forEach(walk);
      });
    });
    observer.observe(document.body, { childList: true, characterData: true, subtree: true });
  }

  // ---- pSEO article bodies: Google Website Translator (free, no API key) ----
  var article = document.querySelector('main.pseo-generated-content');
  var gtLoaded = false;
  var TERMS = /N-TEX|\b(?:FIBC|HDPE|LDPE|BOPP|PP|PET|GSM)\b|\b\d+(?:[.,]\d+)?\s?(?:mm|cm|kg|tons?|tonnes?|m\/min|rpm|kW|HP|gsm)\b/g;

  function protectTerms() {
    // Keep brand names, material codes and specs (e.g. "200 tons") out of machine translation.
    var w = document.createTreeWalker(article, NodeFilter.SHOW_TEXT), nodes = [];
    var has = new RegExp(TERMS.source);
    for (var n; (n = w.nextNode());) if (has.test(n.data) && !n.parentElement.closest('script,style,.notranslate')) nodes.push(n);
    nodes.forEach(function (node) {
      var frag = document.createDocumentFragment(), s = node.data, last = 0, m;
      TERMS.lastIndex = 0;
      while ((m = TERMS.exec(s))) {
        frag.appendChild(document.createTextNode(s.slice(last, m.index)));
        var span = document.createElement('span');
        span.className = 'notranslate';
        span.textContent = m[0];
        frag.appendChild(span);
        last = m.index + m[0].length;
      }
      frag.appendChild(document.createTextNode(s.slice(last)));
      node.parentNode.replaceChild(frag, node);
    });
  }

  function clearGoogleCookie() {
    var exp = '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
    var h = location.hostname;
    document.cookie = 'googtrans' + exp;
    document.cookie = 'googtrans' + exp + '; domain=' + h;
    document.cookie = 'googtrans' + exp + '; domain=.' + h;
  }

  function translateArticle() {
    if (!article) return;
    if (lang === 'en') {
      clearGoogleCookie();
      if (gtLoaded) location.reload(); // Google's widget has no reliable in-page "restore original"
      return;
    }
    var combo = document.querySelector('select.goog-te-combo');
    if (combo) {
      combo.value = lang;
      combo.dispatchEvent(new Event('change'));
      return;
    }
    document.cookie = 'googtrans=/en/' + lang + '; path=/'; // widget translates to this on load
    if (gtLoaded) return;
    gtLoaded = true;
    protectTerms();
    ['nav', 'footer'].forEach(function (id) { // header/footer use the dictionary above
      var el = document.getElementById(id);
      if (el) el.classList.add('notranslate');
    });
    var css = document.createElement('style');
    css.textContent = 'body{top:0!important;position:static!important}iframe.skiptranslate,.goog-te-banner-frame,#goog-gt-tt,.goog-te-balloon-frame,.goog-te-spinner-pos,.VIpgJd-ZVi9od-aZ2wEe-wOHMyf{display:none!important}.goog-text-highlight{background:none!important;box-shadow:none!important}';
    document.head.appendChild(css);
    var box = document.createElement('div');
    box.id = 'gt-el';
    box.style.display = 'none';
    document.body.appendChild(box);
    window.ntexGtInit = function () {
      new google.translate.TranslateElement({ pageLanguage: 'en', includedLanguages: 'fr,ar,sw,am', autoDisplay: false }, 'gt-el');
    };
    var s = document.createElement('script');
    s.src = 'https://translate.google.com/translate_a/element.js?cb=ntexGtInit';
    document.body.appendChild(s);
  }

  function apply(next) {
    lang = LANGS.indexOf(next) > -1 ? next : 'en';
    var html = document.documentElement;
    html.lang = lang;
    if (lang === 'ar') html.dir = 'rtl'; else html.removeAttribute('dir');
    var sel = document.getElementById('nav-lang');
    if (sel) sel.value = lang;
    var code = document.getElementById('nav-lang-code');
    if (code) code.textContent = lang.toUpperCase();
    walk(document.body);
    if (lang !== 'en') watch();
    translateArticle();
  }

  // Browser validation bubbles follow the browser's language, so supply our own text.
  document.addEventListener('invalid', function (e) {
    var el = e.target;
    if (!el.setCustomValidity) return;
    el.setCustomValidity('');
    if (lang === 'en' || el.validity.valid) return;
    el.setCustomValidity(t(el.validity.valueMissing ? 'Please fill out this field.'
      : el.validity.typeMismatch ? 'Please enter a valid email address.' : 'Please enter a valid value.'));
  }, true);
  document.addEventListener('input', function (e) {
    if (e.target.setCustomValidity) e.target.setCustomValidity('');
  }, true);

  var sel = document.getElementById('nav-lang');
  if (sel) sel.addEventListener('change', function () {
    try { localStorage.setItem(STORE, sel.value); } catch (e) {}
    apply(sel.value);
  });

  var saved = 'en';
  try { saved = localStorage.getItem(STORE) || 'en'; } catch (e) {}
  if (saved !== 'en') apply(saved);
}
  // Loaded as an async script, so wait for the page to finish parsing before walking it.
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
