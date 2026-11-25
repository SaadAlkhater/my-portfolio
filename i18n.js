/* ============================================================================
   i18n.js — language state and every interface string, in English and Arabic.
   ----------------------------------------------------------------------------
   Portfolio content (projects, hackathon story, chatbot answers) lives in
   data.js as { en: '…', ar: '…' } pairs. This file holds the interface: the
   static page copy, labels built by script.js, and the GeoAI demo's strings.

   assets/lang-init.js sets <html lang/dir> before paint; this file owns the
   language from then on. Anything that renders text registers a callback with
   I18n.onChange() and re-renders itself when the language switches.

   A key missing from one language is never papered over with the other: it
   renders as ⟦key⟧ and is reported in the console, so it cannot ship unseen.
   ========================================================================== */
(function () {
  'use strict';

  var STRINGS = {
    en: {
      /* ---- document ---- */
      'meta.title': 'Saad Alkhater · Product Engineer & Full-Stack Developer',
      'meta.desc': 'Saad Alkhater · product engineer in Riyadh building full-stack systems, internal business tooling, automation and data analysis. Top 15 finalist at the Absher Tuwaiq Hackathon.',

      /* ---- header & navigation ---- */
      'skip': 'Skip to content',
      'logo.label': 'Saad Alkhater, home',
      'nav.label': 'Primary',
      'nav.home': 'Home', 'nav.about': 'About', 'nav.hackathon': 'Hackathon',
      'nav.projects': 'Projects', 'nav.demo': 'AI Demo', 'nav.contact': 'Contact',
      'nav.cta': 'Get in touch',
      'nav.cv': 'View CV',
      'lang.group': 'Language',
      'menu.open': 'Open menu', 'menu.close': 'Close menu',

      /* ---- hero ---- */
      'hero.name': 'SAAD ALKHATER',
      'hero.headline': 'From the <em>world\'s largest hackathon</em> stage to the core of business operations.',
      'hero.roles': ['internal systems', 'geospatial systems',
                     'computer information systems', 'from idea to launch'],
      'hero.desc': 'From Information Systems classrooms to the Absher Tuwaiq finals, to the Top 15 teams.',
      'hero.work': 'View My Work',
      'hero.demo': 'Try the AI Demo',
      'hero.supported': 'Supported by',
      'hero.scroll': 'Scroll',
      'hero.scrollLabel': 'Scroll to about section',
      'social.github': 'GitHub profile',
      'social.linkedin': 'LinkedIn profile',
      'social.email': 'Email Saad',
      'brand.garage': 'The Garage',
      'brand.geoai': 'GeoAI',

      /* ---- about ---- */
      'about.portraitAlt': 'Saad Alkhater, photographed at an exhibition display.',
      'about.eyebrow': 'About',
      'about.lede': 'I build intelligent tech solutions that accelerate <em>Saudi Vision 2030</em>.',
      'about.p1': 'I hold a bachelor’s degree in Computer Information Systems from Prince Sattam bin Abdulaziz University (2019–2024). Most recently I was a Product Engineer at The Garage, developing and improving technology products for startups as a full-stack engineer, building internal business systems and CRM solutions, and turning ideas and business needs into practical technical solutions. I hold The Garage Adapted Card.',
      'about.p2': 'Through 2025 I worked as a technical solutions freelancer with YS Advance International Group, building customised websites to client and business requirements and developing automation that removed manual work from daily operations. Before that I trained as a Healthcare Data Analyst at Armed Forces Medical Services, analysing datasets across 24 military hospitals, creating patient-centred data models and Power BI dashboards, and automating KPI tracking with Python and SQL, and as Application Support at Shore International, handling L1/L2 issues for business applications and helping improve ticket response times.',
      'about.p3': 'Earlier roles kept me close to the systems themselves: a year at Al Mahbra Library maintaining ERP, CRM and internal systems including live server and network updates, and three years at Araqat Al-Ru’ya Trading Company on system updates, troubleshooting and device maintenance. Alongside the degree I have completed CompTIA A+ and Cloud+ through Udemy, and UI/UX Design at Prince Sattam bin Abdulaziz University.',
      'about.skills': 'Skills & tools',
      'tag.api': 'API Integration',
      'tag.fullstack': 'Full-Stack Development',
      'tag.automation': 'Automation',
      'stat.years': 'Years of experience',
      'stat.projects': 'Projects completed',
      'stat.top': 'Top 15 of 2,000+ projects',
      'about.affiliations': 'Affiliations',
      'logo.personal': 'Saad Alkhater personal mark',
      'logo.psau': 'Prince Sattam bin Abdulaziz University logo',
      'org.psau': 'Prince Sattam bin Abdulaziz University',
      'logo.geoai': 'GeoAI logo',

      /* ---- hackathon ---- */
      'hack.eyebrow': 'Achievement',
      'hack.title': 'The Absher Tuwaiq Hackathon',
      'hack.sub': 'A stage, a countdown, and a team code called out at the hackathon Guinness World Records recognised as the largest digital solutions hackathon ever held. Here is what we built to finish among its fifteen finalist teams.',
      'hack.event': 'Event', 'hack.location': 'Location', 'hack.when': 'When',
      'hack.team': 'Team', 'hack.scale': 'Scale',
      'hack.videoLabel': 'Video: {caption}',
      'hack.videoFallback': 'Your browser cannot play this video.',
      'hack.play': 'Play the winning-call video, 10 seconds',
      'hack.contribution': 'My contribution',
      'hack.story': 'The full story',
      'hack.builtWith': 'Built with',
      'hack.organisedBy': 'Organised by',
      'hack.eventLogos': 'Event',
      'hack.partner': 'Strategic partner',
      'hack.sponsor': 'Conference sponsor',
      'hack.award': 'Award',
      'hack.seeProjects': 'See the projects behind it',
      'hack.ask': 'Ask me about it',
      'hack.expandAll': 'Expand all stages',
      'hack.collapseAll': 'Collapse all stages',

      /* ---- projects ---- */
      'proj.eyebrow': 'Selected work',
      'proj.title': 'Projects',
      'proj.sub': 'Browse professional and academic projects, and open any card for more details.',
      'proj.filterLabel': 'Filter projects by category',
      'proj.empty': 'No projects in that category.',
      'kind.All': 'All', 'kind.AI': 'AI', 'kind.Web App': 'Web App', 'kind.Academic': 'Academic',
      'kind.Data': 'Data', 'kind.ML': 'ML', 'kind.Professional': 'Professional',
      'proj.details': 'View details',
      'proj.code': 'Code',
      'proj.onGithub': '{name} on GitHub',
      'proj.demo': 'Demo',
      'proj.close': 'Close details',
      'proj.results': 'Results',
      'proj.story': 'The story',
      'proj.decisions': 'Technical decisions',
      'proj.stack': 'Tech stack',
      'proj.viewGithub': 'View on GitHub',
      'proj.openDemo': 'Open the demo',
      'pv.chat': 'Illustration of a chat conversation between a student and an assistant',
      'pv.forecast': 'Illustration of a population curve rising to a peak, then a dashed forecast of decline',
      'pv.peak': 'peak 2035–40',
      'pv.systems': 'Illustration of internal records for employees, clients and operations',
      'pv.sentiment': 'Illustration of sentiment bars, with negative reviews weighted heaviest',
      'pv.positive': 'positive',
      'pv.negative': 'negative · weighted',
      'pv.neutral': 'neutral',

      /* ---- chatbot demo ---- */
      'demo.eyebrow': 'Live demo',
      'demo.title': 'University AI Chatbot',
      'demo.sub': 'The concept behind the University AI Chatbot, running here on a local dataset so you can try it without a backend. Ask it something a student would ask.',
      'demo.isH': 'What this is',
      'demo.isP': 'A working demonstration of the chat experience: suggested questions, typing state, message history and a reset. The interaction is the point: the answers come from a small offline knowledge base bundled with this page.',
      'demo.notH': 'What it is not',
      'demo.notP': 'It is not connected to the real project. There is no API call, no key, no database and no configuration from the original repository anywhere in this site. Everything you type stays in your browser.',
      'demo.tryH': 'Try asking',
      'demo.tryP': 'About registration and add/drop, admission requirements, class schedules, academic advising, office hours, fees, transcripts, graduation, the library, or campus Wi-Fi.',
      'demo.repo': 'View the real repository',
      'chat.name': 'University Assistant',
      'chat.online': 'Online',
      'chat.mode': 'Demo mode',
      'chat.modeTitle': 'Answers come from a local dataset bundled with this page',
      'chat.reset': 'Reset conversation',
      'chat.log': 'Conversation',
      'chat.inputLabel': 'Ask the university assistant a question',
      'chat.placeholder': 'Ask about registration, advising, fees…',
      'chat.send': 'Send message',
      'chat.foot': 'Demo mode · answers come from a local dataset. Nothing leaves your browser.',
      'chat.you': 'You',
      'chat.typing': 'Assistant is typing',
      'chat.emptyP': 'Ask a question the way a student would. Or pick one below to get started.',

      /* ---- contact & footer ---- */
      'contact.eyebrow': 'Contact',
      'contact.title': 'GET IN TOUCH',
      'contact.lede': 'Whether it\'s a job opportunity or a project idea, I\'d love to talk.',
      'contact.email': 'Email',
      'contact.location': 'Location',
      'contact.city': 'Riyadh, Saudi Arabia',
      'contact.social': 'Social',
      'contact.copy': 'Copy email',
      'contact.copied': 'Email address copied to the clipboard.',
      'contact.copyFail': 'Could not copy automatically. The address is selected: press Ctrl+C or ⌘C.',
      'contact.write': 'Write an email',
      'footer.name': 'Saad Alkhater',
      'footer.top': 'Back to top',

      /* ---- GeoAI demo dialog ---- */
      'gdm.title': 'GeoAI interface demo, a frontend-only showcase with synthetic data',
      'gdm.close': 'Close demo',
      'gdm.error': 'The demo could not be loaded.',
      'gdm.loading': 'Loading the demo\u2026',

      /* ---- GeoAI dashboard (assets/geoai-demo.js) ---- */
      'gd.cities': {
        Riyadh: 'Riyadh', Jeddah: 'Jeddah', Dammam: 'Dammam', Medina: 'Medina', Mecca: 'Mecca',
        Abha: 'Abha', Tabuk: 'Tabuk', Buraydah: 'Buraydah', Hail: 'Hail', Jubail: 'Jubail',
        Taif: 'Taif', Yanbu: 'Yanbu', Najran: 'Najran', 'Al Kharj': 'Al Kharj', Sakaka: 'Sakaka'
      },
      'gd.names': [
        'North Corridor Survey', 'Urban Analysis', 'Infrastructure Review', 'Coastal Basin Mapping',
        'Industrial Zone Scan', 'Highland Terrain Model', 'Northern Route Study', 'Central Plateau Grid',
        'Ring Road Assessment', 'Watershed Delineation', 'Port Access Survey', 'Utility Network Audit',
        'District Boundary Review', 'Elevation Baseline', 'Airfield Approach Study', 'Rail Corridor Scan',
        'Flood Risk Overlay', 'Land Parcel Reconciliation', 'Substation Siting Study', 'Pipeline Route Review',
        'Coastal Erosion Monitor', 'Desert Track Mapping', 'Municipal Asset Index', 'Green Belt Assessment'
      ],
      'gd.ago': ['8 min ago', '24 min ago', '1 h ago', '3 h ago', 'yesterday', '2 d ago', '4 d ago'],
      'gd.node': '{name} · node {n}',
      'gd.status': { active: 'Active', review: 'Review', planned: 'Planned', complete: 'Complete' },
      'gd.layers': {
        projects: 'Projects', locations: 'Locations', infra: 'Infrastructure', survey: 'Survey Areas',
        boundaries: 'Boundaries', grid: 'Grid', analysis: 'Analysis Zones'
      },
      'gd.basemaps': { dark: 'Dark', light: 'Light', sat: 'Satellite' },
      'gd.kpi': {
        projects: 'Projects', locations: 'Locations', layers: 'Layers', active: 'Active'
      },
      'gd.kpiDelta': {
        projects: '+3 this week', locations: '+126 this month', layers: '2 updated', active: 'live now'
      },
      'gd.alerts': [
        ['3 locations require review', 'Survey Areas · 12 min ago'],
        ['2 layers have recent changes', 'Infrastructure · 40 min ago'],
        ['Nightly geometry validation passed', 'System · 3 h ago']
      ],
      'gd.navGroups': { workspace: 'Workspace', data: 'Data', system: 'System' },
      'gd.nav': {
        overview: 'Overview', gis: 'GIS Map', analytics: 'Analytics', projects: 'Projects',
        layers: 'Layers', reports: 'Reports', settings: 'Settings'
      },
      'gd.brandAlt': 'Saad Alkhater',
      'gd.brandSub': 'Interface demo',
      'gd.search': 'Search projects, locations…',
      'gd.searchLabel': 'Search the demo dataset',
      'gd.alertsBtn': 'Alerts',
      'gd.synthetic': 'Synthetic data',
      'gd.demo': 'Demo',
      'gd.workspaces': 'Workspaces',
      'gd.env': 'Demo environment',
      'gd.envSub': 'Synthetic data · no backend',
      'gd.coord': '{lat} N · {lng} E',
      'gd.zoom': 'z {z}',
      'gd.zoomIn': 'Zoom in', 'gd.zoomOut': 'Zoom out',
      'gd.counts': '{p} projects · {l} locations',
      'gd.nominal': 'All layers nominal',
      'gd.coverage': 'Coverage',
      'gd.sites': '{n} sites',
      'gd.recent': 'Recent activity',
      'gd.updatedAgo': '{id} · updated {when}',
      'gd.alertsH': 'Alerts',
      'gd.layersH': 'Layers',
      'gd.baseH': 'Base map',
      'gd.statusH': 'Status',
      'gd.all': 'All',
      'gd.legendNote': 'Schematic geometry · invented coordinates',
      'gd.noSel': 'No feature selected',
      'gd.noSelSub': 'Pick a marker or a record to inspect it.',
      'gd.projectId': 'Project ID', 'gd.area': 'Area', 'gd.records': 'Records',
      'gd.updated': 'Updated', 'gd.featureId': 'Feature ID', 'gd.parent': 'Parent',
      'gd.type': 'Type', 'gd.surveyNode': 'Survey node', 'gd.syntheticV': 'synthetic',
      'gd.project': 'Project', 'gd.location': 'Location',
      'gd.clear': 'Clear selection',
      'gd.spark': 'Synthetic activity trend',
      'gd.trend': 'Activity trend',
      'gd.trendSub': 'last 24 intervals · synthetic',
      'gd.projStatus': 'Project status',
      'gd.geo': 'Geographic distribution',
      'gd.layerStats': 'Layer statistics',
      'gd.layerStatsSub': 'features per layer',
      'gd.ofTotal': '{n} of {total}',
      'gd.colId': 'ID', 'gd.colStatus': 'Status',
      'gd.noMatchFilter': 'No projects match this filter.',
      'gd.catalogue': 'Layer catalogue',
      'gd.colLayer': 'Layer', 'gd.colKey': 'Key', 'gd.colFeatures': 'Features', 'gd.colState': 'State',
      'gd.visible': 'Visible', 'gd.hidden': 'Hidden',
      'gd.reports': 'Reports',
      'gd.reportNames': ['Weekly coverage summary', 'Layer integrity report',
                         'Survey completion digest', 'Boundary change log'],
      'gd.reportWhen': ['today', 'yesterday', '2 d ago', '5 d ago'],
      'gd.generated': 'Generated {when} · synthetic',
      'gd.settings': 'Settings',
      'gd.settingsP': 'This is a read-only interface demo. Preferences are not persisted and no account, session or backend exists behind this screen.',
      'gd.environment': 'Environment',
      'gd.dataSource': 'Data source', 'gd.dataSourceV': 'In-memory synthetic fixtures',
      'gd.network': 'Network', 'gd.networkV': 'None — fully local',
      'gd.builtBy': 'Built by', 'gd.builtByV': 'Saad Alkhater · YS',
      'gd.noMatch': 'No match in the demo dataset.'
    },

    ar: {
      /* ---- document ---- */
      'meta.title': 'سعد الخاطر · مهندس منتجات ومطوّر ويب متكامل',
      'meta.desc': 'سعد الخاطر · مهندس منتجات في الرياض يبني أنظمة متكاملة وأدوات أعمال داخلية، ويعمل في الأتمتة وتحليل البيانات. ضمن أفضل 15 فريقًا في نهائي هاكاثون أبشر طويق.',

      /* ---- header & navigation ---- */
      'skip': 'تخطَّ إلى المحتوى',
      'logo.label': 'سعد الخاطر، الصفحة الرئيسية',
      'nav.label': 'التنقل الرئيسي',
      'nav.home': 'الرئيسية', 'nav.about': 'نبذة', 'nav.hackathon': 'الهاكاثون',
      'nav.projects': 'المشاريع', 'nav.demo': 'المساعد الذكي', 'nav.contact': 'تواصل',
      'nav.cta': 'تواصل معي',
      'nav.cv': 'السيرة الذاتية',
      'lang.group': 'اللغة',
      'menu.open': 'فتح القائمة', 'menu.close': 'إغلاق القائمة',

      /* ---- hero ---- */
      'hero.name': 'سعد الخاطر',
      'hero.headline': 'من منصة <em>أكبر هاكاثون في العالم</em> إلى قلب عمليات الشركات.',
      'hero.roles': ['الأنظمة الداخلية', 'الأنظمة الجغرافية المكانية',
                     'نظم المعلومات الحاسوبية', 'من الفكرة إلى الإطلاق'],
      'hero.desc': 'من قاعات نظم المعلومات إلى نهائيات أبشر طويق، إلى أفضل 15 فريقًا.',
      'hero.work': 'استعرض أعمالي',
      'hero.demo': 'جرّب المساعد الذكي',
      'hero.supported': 'بدعم من',
      'hero.scroll': 'مرّر',
      'hero.scrollLabel': 'الانتقال إلى قسم النبذة',
      'social.github': 'الملف الشخصي على GitHub',
      'social.linkedin': 'الملف الشخصي على LinkedIn',
      'social.email': 'راسل سعد عبر البريد الإلكتروني',
      'brand.garage': 'الكراج',
      'brand.geoai': 'GeoAI',

      /* ---- about ---- */
      'about.portraitAlt': 'سعد الخاطر في أحد المعارض.',
      'about.eyebrow': 'نبذة عني',
      'about.lede': 'أبني حلولًا تقنية ذكية تُسرّع تحقيق <em>رؤية السعودية 2030</em>.',
      'about.p1': 'حاصل على درجة البكالوريوس في نظم المعلومات الحاسوبية من جامعة الأمير سطام بن عبدالعزيز (2019–2024). عملت مؤخرًا مهندسَ منتجات في الكراج، حيث طوّرت المنتجات التقنية للشركات الناشئة وحسّنتها بصفتي مهندسًا متكاملًا، وبنيت أنظمة أعمال داخلية وحلولًا لإدارة علاقات العملاء (CRM)، وحوّلت الأفكار واحتياجات الأعمال إلى حلول تقنية عملية. وأحمل بطاقة Adapted من الكراج.',
      'about.p2': 'خلال عام 2025 عملت مستقلًا في الحلول التقنية مع مجموعة YS Advance International، فبنيت مواقع مخصّصة وفق متطلبات العملاء والأعمال، وطوّرت حلول أتمتة أزالت العمل اليدوي من العمليات اليومية. وقبل ذلك تدرّبت محلّلَ بيانات صحية في الخدمات الطبية للقوات المسلحة، فحلّلت مجموعات بيانات من 24 مستشفى عسكريًا، وأنشأت نماذج بيانات تتمحور حول المريض ولوحات معلومات في Power BI، وأتمتُّ متابعة مؤشرات الأداء الرئيسية باستخدام Python وSQL. كما عملت في دعم التطبيقات لدى Shore International، فعالجت مشكلات المستويين الأول والثاني في تطبيقات الأعمال، وأسهمت في تحسين أوقات الاستجابة للتذاكر.',
      'about.p3': 'أبقتني أدواري السابقة قريبًا من الأنظمة نفسها: عام في مكتبة المحبرة صنتُ فيه أنظمة تخطيط موارد المؤسسة (ERP) وإدارة علاقات العملاء (CRM) والأنظمة الداخلية، بما في ذلك تحديثات الخوادم والشبكات أثناء التشغيل، وثلاث سنوات في شركة عراقة الرؤية التجارية في تحديث الأنظمة واستكشاف الأعطال وإصلاحها وصيانة الأجهزة. وإلى جانب الدراسة أتممتُ شهادتَي CompTIA A+ وCloud+ عبر Udemy، ودورة تصميم واجهات وتجربة المستخدم (UI/UX) في جامعة الأمير سطام بن عبدالعزيز.',
      'about.skills': 'المهارات والأدوات',
      'tag.api': 'تكامل واجهات API',
      'tag.fullstack': 'التطوير المتكامل',
      'tag.automation': 'الأتمتة',
      'stat.years': 'سنوات من الخبرة',
      'stat.projects': 'مشاريع منجزة',
      'stat.top': 'ضمن أفضل 15 من أكثر من 2,000 مشروع',
      'about.affiliations': 'جهات الانتساب',
      'logo.personal': 'الشعار الشخصي لسعد الخاطر',
      'logo.psau': 'شعار جامعة الأمير سطام بن عبدالعزيز',
      'org.psau': 'جامعة الأمير سطام بن عبدالعزيز',
      'logo.geoai': 'شعار GeoAI',

      /* ---- hackathon ---- */
      'hack.eyebrow': 'إنجاز',
      'hack.title': 'هاكاثون أبشر طويق',
      'hack.sub': 'منصة، وعدٌّ تنازلي، ورمز فريق يُعلَن في هاكاثون اعترفت به موسوعة غينيس للأرقام القياسية بوصفه أكبر هاكاثون للحلول الرقمية على الإطلاق. هذا ما بنيناه لنكون ضمن فرقه الخمسة عشر المتأهلة إلى النهائي.',
      'hack.event': 'الحدث', 'hack.location': 'المكان', 'hack.when': 'التاريخ',
      'hack.team': 'الفريق', 'hack.scale': 'النطاق',
      'hack.videoLabel': 'فيديو: {caption}',
      'hack.videoFallback': 'لا يدعم متصفحك تشغيل هذا الفيديو.',
      'hack.play': 'شغّل فيديو إعلان الفريق، 10 ثوانٍ',
      'hack.contribution': 'مساهمتي',
      'hack.story': 'القصة كاملة',
      'hack.builtWith': 'بُني بمشاركة',
      'hack.organisedBy': 'الجهة المنظِّمة',
      'hack.eventLogos': 'الحدث',
      'hack.partner': 'الشريك الاستراتيجي',
      'hack.sponsor': 'راعي المؤتمر',
      'hack.award': 'الجائزة',
      'hack.seeProjects': 'استعرض المشاريع التي تقف خلفه',
      'hack.ask': 'اسألني عنه',
      'hack.expandAll': 'توسيع كل المراحل',
      'hack.collapseAll': 'طيّ كل المراحل',

      /* ---- projects ---- */
      'proj.eyebrow': 'أعمال مختارة',
      'proj.title': 'المشاريع',
      'proj.sub': 'تصفّح المشاريع المهنية والأكاديمية، وافتح أي بطاقة لمزيد من التفاصيل.',
      'proj.filterLabel': 'تصفية المشاريع حسب الفئة',
      'proj.empty': 'لا توجد مشاريع في هذه الفئة.',
      'kind.All': 'الكل', 'kind.AI': 'ذكاء اصطناعي', 'kind.Web App': 'تطبيق ويب', 'kind.Academic': 'أكاديمي',
      'kind.Data': 'بيانات', 'kind.ML': 'تعلّم آلي', 'kind.Professional': 'مهني',
      'proj.details': 'عرض التفاصيل',
      'proj.code': 'الشيفرة',
      'proj.onGithub': '{name} على GitHub',
      'proj.demo': 'العرض',
      'proj.close': 'إغلاق التفاصيل',
      'proj.results': 'النتائج',
      'proj.story': 'القصة',
      'proj.decisions': 'القرارات التقنية',
      'proj.stack': 'التقنيات المستخدمة',
      'proj.viewGithub': 'عرض على GitHub',
      'proj.openDemo': 'افتح العرض',
      'pv.chat': 'رسم توضيحي لمحادثة بين طالب ومساعد',
      'pv.forecast': 'رسم توضيحي لمنحنى سكاني يرتفع إلى ذروة، يليه تنبؤ متقطع بالتراجع',
      // The range is isolated (LRI … PDI) or bidi reverses it to "40–2035".
      'pv.peak': 'الذروة \u20662035–40\u2069',
      'pv.systems': 'رسم توضيحي لسجلات داخلية للموظفين والعملاء والعمليات',
      'pv.sentiment': 'رسم توضيحي لأشرطة المشاعر، مع منح التقييمات السلبية الوزن الأكبر',
      'pv.positive': 'إيجابي',
      'pv.negative': 'سلبي · مرجّح',
      'pv.neutral': 'محايد',

      /* ---- chatbot demo ---- */
      'demo.eyebrow': 'عرض حي',
      'demo.title': 'المساعد الجامعي الذكي',
      'demo.sub': 'فكرة المساعد الجامعي الذكي، تعمل هنا على مجموعة بيانات محلية لتتمكّن من تجربتها دون خادم خلفي. اسأله ما قد يسأله أي طالب.',
      'demo.isH': 'ما هذا',
      'demo.isP': 'عرض عملي لتجربة المحادثة: أسئلة مقترحة، ومؤشر الكتابة، وسجل الرسائل، وإعادة الضبط. التفاعل هو الغاية، أما الإجابات فمصدرها قاعدة معرفية صغيرة غير متصلة بالإنترنت مضمّنة في هذه الصفحة.',
      'demo.notH': 'ما ليس هو',
      'demo.notP': 'ليس متصلًا بالمشروع الحقيقي. لا يوجد أي استدعاء لواجهة برمجية، ولا مفتاح، ولا قاعدة بيانات، ولا أي إعدادات من المستودع الأصلي في أي مكان من هذا الموقع. كل ما تكتبه يبقى في متصفحك.',
      'demo.tryH': 'جرّب أن تسأل',
      'demo.tryP': 'عن التسجيل والحذف والإضافة، وشروط القبول، والجداول الدراسية، والإرشاد الأكاديمي، وساعات الدوام، والرسوم، والسجل الأكاديمي، والتخرج، والمكتبة، وشبكة Wi-Fi في الحرم الجامعي.',
      'demo.repo': 'عرض المستودع الحقيقي',
      'chat.name': 'المساعد الجامعي',
      'chat.online': 'متصل',
      'chat.mode': 'وضع العرض',
      'chat.modeTitle': 'تأتي الإجابات من مجموعة بيانات محلية مضمّنة في هذه الصفحة',
      'chat.reset': 'إعادة ضبط المحادثة',
      'chat.log': 'المحادثة',
      'chat.inputLabel': 'اطرح سؤالًا على المساعد الجامعي',
      'chat.placeholder': 'اسأل عن التسجيل، أو الإرشاد، أو الرسوم…',
      'chat.send': 'إرسال الرسالة',
      'chat.foot': 'وضع العرض · الإجابات من مجموعة بيانات محلية. لا شيء يغادر متصفحك.',
      'chat.you': 'أنت',
      'chat.typing': 'المساعد يكتب',
      'chat.emptyP': 'اطرح سؤالك كما يطرحه أي طالب، أو اختر أحد الأسئلة أدناه للبدء.',

      /* ---- contact & footer ---- */
      'contact.eyebrow': 'تواصل',
      'contact.title': 'تواصل معي',
      'contact.lede': 'سواء كانت فرصة عمل أو فكرة مشروع، يسعدني أن نتحدث.',
      'contact.email': 'البريد الإلكتروني',
      'contact.location': 'الموقع',
      'contact.city': 'الرياض، المملكة العربية السعودية',
      'contact.social': 'التواصل الاجتماعي',
      'contact.copy': 'نسخ البريد',
      'contact.copied': 'تم نسخ عنوان البريد الإلكتروني.',
      'contact.copyFail': 'تعذّر النسخ تلقائيًا. العنوان محدَّد الآن: اضغط Ctrl+C أو ⌘C.',
      'contact.write': 'اكتب رسالة',
      'footer.name': 'سعد الخاطر',
      'footer.top': 'العودة إلى الأعلى',

      /* ---- GeoAI demo dialog ---- */
      'gdm.title': 'عرض واجهة GeoAI، عرض للواجهة الأمامية فقط ببيانات اصطناعية',
      'gdm.close': 'إغلاق العرض',
      'gdm.error': 'تعذّر تحميل العرض.',
      'gdm.loading': 'جارٍ تحميل العرض\u2026',

      /* ---- GeoAI dashboard (assets/geoai-demo.js) ---- */
      'gd.cities': {
        Riyadh: 'الرياض', Jeddah: 'جدة', Dammam: 'الدمام', Medina: 'المدينة المنورة', Mecca: 'مكة المكرمة',
        Abha: 'أبها', Tabuk: 'تبوك', Buraydah: 'بريدة', Hail: 'حائل', Jubail: 'الجبيل',
        Taif: 'الطائف', Yanbu: 'ينبع', Najran: 'نجران', 'Al Kharj': 'الخرج', Sakaka: 'سكاكا'
      },
      'gd.names': [
        'مسح الممر الشمالي', 'التحليل الحضري', 'مراجعة البنية التحتية', 'رسم خرائط الحوض الساحلي',
        'مسح المنطقة الصناعية', 'نموذج تضاريس المرتفعات', 'دراسة المسار الشمالي', 'شبكة الهضبة الوسطى',
        'تقييم الطريق الدائري', 'تحديد مستجمعات المياه', 'مسح منافذ الميناء', 'تدقيق شبكة المرافق',
        'مراجعة حدود الأحياء', 'خط الأساس للارتفاعات', 'دراسة مسار الاقتراب للمطار', 'مسح ممر السكك الحديدية',
        'طبقة مخاطر السيول', 'مطابقة قطع الأراضي', 'دراسة مواقع محطات التحويل', 'مراجعة مسار خطوط الأنابيب',
        'رصد التآكل الساحلي', 'رسم خرائط المسارات الصحراوية', 'فهرس الأصول البلدية', 'تقييم الحزام الأخضر'
      ],
      'gd.ago': ['قبل 8 دقائق', 'قبل 24 دقيقة', 'قبل ساعة', 'قبل 3 ساعات', 'أمس', 'قبل يومين', 'قبل 4 أيام'],
      'gd.node': '{name} · عقدة {n}',
      'gd.status': { active: 'نشط', review: 'قيد المراجعة', planned: 'مخطط', complete: 'مكتمل' },
      'gd.layers': {
        projects: 'المشاريع', locations: 'المواقع', infra: 'البنية التحتية', survey: 'مناطق المسح',
        boundaries: 'الحدود', grid: 'الشبكة', analysis: 'مناطق التحليل'
      },
      'gd.basemaps': { dark: 'داكنة', light: 'فاتحة', sat: 'قمر صناعي' },
      'gd.kpi': {
        projects: 'المشاريع', locations: 'المواقع', layers: 'الطبقات', active: 'النشطة'
      },
      'gd.kpiDelta': {
        projects: '+3 هذا الأسبوع', locations: '+126 هذا الشهر', layers: 'تحديث طبقتين', active: 'مباشر الآن'
      },
      'gd.alerts': [
        ['3 مواقع تتطلب المراجعة', 'مناطق المسح · قبل 12 دقيقة'],
        ['طبقتان بهما تغييرات حديثة', 'البنية التحتية · قبل 40 دقيقة'],
        ['نجح التحقق الليلي من الأشكال الهندسية', 'النظام · قبل 3 ساعات']
      ],
      'gd.navGroups': { workspace: 'مساحة العمل', data: 'البيانات', system: 'النظام' },
      'gd.nav': {
        overview: 'نظرة عامة', gis: 'خريطة GIS', analytics: 'التحليلات', projects: 'المشاريع',
        layers: 'الطبقات', reports: 'التقارير', settings: 'الإعدادات'
      },
      'gd.brandAlt': 'سعد الخاطر',
      'gd.brandSub': 'عرض الواجهة',
      'gd.search': 'ابحث في المشاريع والمواقع…',
      'gd.searchLabel': 'ابحث في بيانات العرض',
      'gd.alertsBtn': 'التنبيهات',
      'gd.synthetic': 'بيانات اصطناعية',
      'gd.demo': 'عرض',
      'gd.workspaces': 'مساحات العمل',
      'gd.env': 'بيئة العرض',
      'gd.envSub': 'بيانات اصطناعية · بلا خادم خلفي',
      'gd.coord': '{lat} ش · {lng} ق',
      'gd.zoom': 'مستوى التكبير {z}',
      'gd.zoomIn': 'تكبير', 'gd.zoomOut': 'تصغير',
      'gd.counts': '{p} مشروعًا · {l} موقعًا',
      'gd.nominal': 'جميع الطبقات تعمل بشكل طبيعي',
      'gd.coverage': 'التغطية',
      'gd.sites': '{n} موقعًا',
      'gd.recent': 'النشاط الأخير',
      'gd.updatedAgo': '{id} · حُدِّث {when}',
      'gd.alertsH': 'التنبيهات',
      'gd.layersH': 'الطبقات',
      'gd.baseH': 'الخريطة الأساسية',
      'gd.statusH': 'الحالة',
      'gd.all': 'الكل',
      'gd.legendNote': 'أشكال تخطيطية · إحداثيات افتراضية',
      'gd.noSel': 'لم يُحدَّد أي عنصر',
      'gd.noSelSub': 'اختر علامة أو سجلًا لاستعراضه.',
      'gd.projectId': 'معرّف المشروع', 'gd.area': 'المنطقة', 'gd.records': 'السجلات',
      'gd.updated': 'آخر تحديث', 'gd.featureId': 'معرّف العنصر', 'gd.parent': 'المشروع الأصل',
      'gd.type': 'النوع', 'gd.surveyNode': 'عقدة مسح', 'gd.syntheticV': 'اصطناعي',
      'gd.project': 'مشروع', 'gd.location': 'موقع',
      'gd.clear': 'إلغاء التحديد',
      'gd.spark': 'اتجاه نشاط اصطناعي',
      'gd.trend': 'اتجاه النشاط',
      'gd.trendSub': 'آخر 24 فترة · اصطناعي',
      'gd.projStatus': 'حالة المشاريع',
      'gd.geo': 'التوزيع الجغرافي',
      'gd.layerStats': 'إحصاءات الطبقات',
      'gd.layerStatsSub': 'العناصر لكل طبقة',
      'gd.ofTotal': '{n} من {total}',
      'gd.colId': 'المعرّف', 'gd.colStatus': 'الحالة',
      'gd.noMatchFilter': 'لا توجد مشاريع مطابقة لهذه التصفية.',
      'gd.catalogue': 'فهرس الطبقات',
      'gd.colLayer': 'الطبقة', 'gd.colKey': 'المفتاح', 'gd.colFeatures': 'العناصر', 'gd.colState': 'الحالة',
      'gd.visible': 'ظاهرة', 'gd.hidden': 'مخفية',
      'gd.reports': 'التقارير',
      'gd.reportNames': ['ملخص التغطية الأسبوعي', 'تقرير سلامة الطبقات',
                         'موجز إنجاز المسوحات', 'سجل تغييرات الحدود'],
      'gd.reportWhen': ['اليوم', 'أمس', 'قبل يومين', 'قبل 5 أيام'],
      'gd.generated': 'أُنشئ {when} · اصطناعي',
      'gd.settings': 'الإعدادات',
      'gd.settingsP': 'هذا عرض للواجهة للقراءة فقط. لا تُحفظ التفضيلات، ولا يوجد أي حساب أو جلسة أو خادم خلفي وراء هذه الشاشة.',
      'gd.environment': 'البيئة',
      'gd.dataSource': 'مصدر البيانات', 'gd.dataSourceV': 'بيانات اصطناعية في الذاكرة',
      'gd.network': 'الشبكة', 'gd.networkV': 'لا يوجد — محلي بالكامل',
      'gd.builtBy': 'من تطوير', 'gd.builtByV': 'سعد الخاطر · YS',
      'gd.noMatch': 'لا توجد نتائج في بيانات العرض.'
    }
  };

  var root = document.documentElement;
  var lang = root.lang === 'en' ? 'en' : 'ar';
  var listeners = [];
  var reported = {};

  /* A missing translation is shown, not hidden behind the other language. */
  function missing(where) {
    if (!reported[lang + where]) {
      reported[lang + where] = true;
      console.error('[i18n] Missing "' + lang + '" translation: ' + where);
    }
    return '⟦' + where + '⟧';
  }

  /* Interface string by key. {name} placeholders are filled from `vars`. */
  function t(key, vars) {
    var s = STRINGS[lang][key];
    if (s == null) return missing(key);
    if (vars && typeof s === 'string') {
      s = s.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; });
    }
    return s;
  }

  /* Content value from data.js. A { en, ar } pair resolves to the current
     language; a plain string is language-neutral (a tech name, a year, an
     "EDIT:" placeholder) and is returned as is. */
  function pick(v) {
    if (v == null || typeof v !== 'object' || Array.isArray(v) || !('en' in v)) return v;
    return v[lang] != null ? v[lang] : missing('content "' + String(v.en).slice(0, 50) + '"');
  }

  /* Static markup: data-i18n sets text, data-i18n-html sets trusted markup
     from this file, data-i18n-attr="attr:key; attr:key" sets attributes. */
  function applyStatic(scope) {
    var r = scope || document;
    r.querySelectorAll('[data-i18n]').forEach(function (n) {
      n.textContent = t(n.getAttribute('data-i18n'));
    });
    r.querySelectorAll('[data-i18n-html]').forEach(function (n) {
      n.innerHTML = t(n.getAttribute('data-i18n-html'));
    });
    r.querySelectorAll('[data-i18n-attr]').forEach(function (n) {
      n.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var p = pair.split(':');
        if (p.length === 2) n.setAttribute(p[0].trim(), t(p[1].trim()));
      });
    });
  }

  function set(next, persist) {
    next = next === 'en' ? 'en' : 'ar';
    var changed = next !== lang;
    lang = next;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    applyStatic();
    if (persist) {
      try { localStorage.setItem('lang', lang); } catch (e) { /* storage blocked */ }
    }
    if (changed) listeners.forEach(function (fn) { fn(lang); });
  }

  window.I18n = {
    t: t,
    pick: pick,
    set: set,
    apply: applyStatic,
    onChange: function (fn) { listeners.push(fn); },
    get lang() { return lang; },
    strings: STRINGS            // exposed for the key-parity check
  };

  set(lang, false);
}());
