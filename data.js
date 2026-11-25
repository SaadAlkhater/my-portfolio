/* ============================================================================
   data.js — ALL EDITABLE CONTENT LIVES HERE.
   ----------------------------------------------------------------------------
   The site is bilingual. Every piece of reader-facing text is a pair:
       { en: 'English text', ar: 'النص العربي' }
   and the page shows whichever language is selected. A plain string (a tech
   name, a year, a team code) is treated as language-neutral and shown as is.
   If you add a pair and leave one side out, the page shows ⟦…⟧ in its place
   and logs it in the console rather than quietly falling back.

   Anything written as "EDIT: ..." is a PLACEHOLDER. It is never rendered; it
   stays here as a reminder of what is still to be written. When you fill one
   in, write it as an { en, ar } pair.

   One caveat: story and description text is inserted as HTML so that a few
   fields can carry <code>, <strong> and links. Write plain prose and you will
   never notice — but if your text needs a literal < or &, write &lt; or &amp;.
   ========================================================================== */

/* Story beat headings, shared by the hackathon and every project. */
const BEAT = {
  problem:   { en: 'The Problem',   ar: 'المشكلة' },
  idea:      { en: 'The Idea',      ar: 'الفكرة' },
  build:     { en: 'The Build',     ar: 'البناء' },
  challenge: { en: 'The Challenge', ar: 'التحدي' },
  result:    { en: 'The Result',    ar: 'النتيجة' }
};

/* --------------------------------------------------------------------------
   1. HACKATHON — the achievement section.
   -------------------------------------------------------------------------- */
const HACKATHON = {
  /* Verified against: Guinness World Records (record page for "largest digital
     solutions hackathon"), Arab News coverage of the finalists and of the GWR
     award, and geoai.sa. Sources are listed in `links` below. The project
     name, role, tech, challenge and GeoAI's present ownership of Map Engine
     are a first-hand account; no public source covers them. */

  name: { en: 'Absher Tuwaiq Hackathon', ar: 'هاكاثون أبشر طويق' },

  // Arab News names exactly 15 finalist teams, YS Advance International among them.
  placement: {
    en: 'Top 15 finalist · 1 of 15 teams from 2,000+',
    ar: 'ضمن أفضل 15 فريقًا في النهائي · فريق من 15 اختيرت من بين أكثر من 2,000 مشروع'
  },

  event: {
    en: 'Saudi Ministry of Interior with Tuwaiq Academy',
    ar: 'وزارة الداخلية السعودية بالتعاون مع أكاديمية طويق'
  },
  location: {
    en: 'Riyadh Front Exhibition & Convention Centre, Riyadh',
    ar: 'مركز واجهة الرياض للمعارض والمؤتمرات، الرياض'
  },
  date: { en: 'December 2025', ar: 'ديسمبر 2025' },

  scale: {
    en: '2,000+ projects · 4,000+ participants · Guinness World Records: largest digital solutions hackathon',
    ar: 'أكثر من 2,000 مشروع · أكثر من 4,000 مشارك · موسوعة غينيس للأرقام القياسية: أكبر هاكاثون للحلول الرقمية'
  },

  // Company name and team code are proper names, the same in both languages.
  team: 'YS Advance International',
  teamCode: 'C14-7',

  projectName: 'Map Engine',
  tagline: {
    en: 'A Saudi geospatial platform with custom algorithms to analyse geographic data and reduce manual map scanning.',
    ar: 'منصة جغرافية مكانية سعودية بخوارزميات مخصّصة لتحليل البيانات الجغرافية وتقليل الفحص اليدوي للخرائط.'
  },

  role: {
    en: 'I worked full-stack across the whole build rather than owning a single layer, moving between the interface, the services behind it and the mapping work as the three days demanded.',
    ar: 'عملت مطوّرًا متكاملًا على المشروع بأكمله بدل الاكتفاء بطبقة واحدة، متنقّلًا بين الواجهة والخدمات التي تقف خلفها وأعمال الخرائط بحسب ما تطلّبته الأيام الثلاثة.'
  },

  // The people the project was built with.
  tech: [
    { en: 'Eng. Saad Alkhater',   ar: 'م. سعد الخاطر' },
    { en: 'Eng. Yazed Almasbahi', ar: 'م. يزيد المصبحي' }
  ],

  award: { en: 'Adapted Card to the Garage', ar: 'بطاقة Adapted من الكراج' },

  // Organiser branding. Official mark, linked to the organisation's own site.
  orgLogos: [
    {
      src: 'assets/img/logos/moi.png',
      alt: { en: 'Emblem of the Saudi Ministry of Interior', ar: 'شعار وزارة الداخلية السعودية' },
      label: { en: 'Saudi Ministry of Interior', ar: 'وزارة الداخلية السعودية' },
      href: 'https://www.moi.gov.sa/'
    },
    {
      src: 'assets/img/logos/tuwaiq.png',
      alt: { en: 'Tuwaiq Academy logo', ar: 'شعار أكاديمية طويق' },
      label: { en: 'Tuwaiq Academy', ar: 'أكاديمية طويق' },
      href: 'https://tuwaiq.edu.sa/',
      // Supplied asset has a solid white background (no alpha), so it is
      // framed on a light chip. The mark's own colours are untouched.
      light: true
    }
  ],

  // Event branding: the hackathon's own mark and the conference it ran within.
  // Neither is an organiser, so they carry their own label rather than sitting
  // under "Organised by".
  eventLogos: [
    {
      src: 'assets/img/logos/absher-tuwaiq.jpeg',
      alt: { en: 'Absher Tuwaiq hackathon logo', ar: 'شعار هاكاثون أبشر طويق' },
      label: { en: 'Absher Tuwaiq', ar: 'أبشر طويق' }
    },
    {
      src: 'assets/img/logos/absher-conference.png',
      alt: { en: 'Absher Conference logo', ar: 'شعار مؤتمر أبشر' },
      label: { en: 'Absher Conference', ar: 'مؤتمر أبشر' }
    }
  ],

  // SDAIA acted as strategic partner, judging the technical solutions
  // submitted to the hackathon (Saudi Press Agency).
  partnerLogos: [
    {
      src: 'assets/img/logos/sdaia.jpeg',
      alt: {
        en: 'SDAIA, the Saudi Data and Artificial Intelligence Authority, logo',
        ar: 'شعار سدايا، الهيئة السعودية للبيانات والذكاء الاصطناعي'
      },
      label: {
        en: 'SDAIA — Saudi Data & AI Authority',
        ar: 'سدايا — الهيئة السعودية للبيانات والذكاء الاصطناعي'
      },
      href: 'https://sdaia.gov.sa/',
      light: true
    }
  ],

  // Elm was the main sponsor of Absher Conference 2025, not of the hackathon
  // itself, so it is labelled accordingly.
  sponsorLogos: [
    {
      src: 'assets/img/logos/elm.png',
      alt: { en: 'Elm logo', ar: 'شعار شركة علم' },
      label: { en: 'Elm', ar: 'علم' },
      href: 'https://www.elm.sa/',
      light: true
    }
  ],

  // The award itself was an Adapted Card to The Garage, so its mark belongs
  // with the award, not in the general affiliations strip.
  awardLogos: [
    {
      src: 'assets/img/logos/garage.png',
      alt: { en: 'The Garage logo', ar: 'شعار الكراج' },
      label: { en: 'The Garage', ar: 'الكراج' },
      href: 'https://thegarage.sa/'
    }
  ],

  // Supporting sources, rendered as buttons in the existing footer row.
  links: [
    { href: 'https://geoai.sa/', label: { en: 'Learn more about GeoAI', ar: 'اعرف المزيد عن GeoAI' } }
  ],

  story: [
    {
      label: BEAT.problem,
      text: {
        en: 'The Saudi Ministry of Interior ran the hackathon with Tuwaiq Academy, and the brief was concrete rather than open-ended: build something the Ministry could actually deploy. There were four tracks: digital identity and its security applications, AI for predictive and proactive security, IoT supporting field operations, and new or expanded services on the Absher platform. More than 4,000 people from every region of the Kingdom entered, so the hard part was never finding an idea. It was finding one that held up under a ministry’s constraints. We went at the geospatial side, because field operations and security are decided on a map, and reading that map by hand is slow.',
        ar: 'نظّمت وزارة الداخلية السعودية الهاكاثون بالتعاون مع أكاديمية طويق، وكان التكليف محددًا لا مفتوحًا: ابنِ شيئًا تستطيع الوزارة تشغيله فعلًا. وتوزّعت المسارات على أربعة: الهوية الرقمية وتطبيقاتها الأمنية، والذكاء الاصطناعي للأمن التنبؤي والاستباقي، وإنترنت الأشياء لدعم العمليات الميدانية، والخدمات الجديدة أو الموسّعة على منصة أبشر. شارك أكثر من 4,000 شخص من مختلف مناطق المملكة، فلم تكن الصعوبة في إيجاد فكرة، بل في إيجاد فكرة تصمد أمام قيود وزارة. اخترنا الجانب الجغرافي المكاني، لأن العمليات الميدانية والأمنية تُحسم على الخريطة، وقراءة تلك الخريطة يدويًا عملية بطيئة.'
      }
    },
    {
      label: BEAT.idea,
      text: {
        en: 'Rather than have a person pan and zoom across imagery looking for what matters, let the map do the reading. We built a Saudi geospatial platform and wrote custom algorithms over it to analyse the geographic data directly, so the areas worth human attention surface on their own. The aim was to take manual map scanning out of the loop: the same map, arriving with the analysis already applied.',
        ar: 'بدل أن يتنقّل شخص بين الصور تكبيرًا وتصغيرًا بحثًا عمّا يهم، دع الخريطة تتولّى القراءة. بنينا منصة جغرافية مكانية سعودية وكتبنا فوقها خوارزميات مخصّصة تحلّل البيانات الجغرافية مباشرة، فتبرز المناطق التي تستحق انتباه الإنسان من تلقاء نفسها. كان الهدف إخراج الفحص اليدوي للخرائط من المعادلة: الخريطة نفسها، لكنها تصل والتحليل مطبَّق عليها مسبقًا.'
      }
    },
    {
      label: BEAT.build,
      text: {
        en: 'We built Map Engine for YS Advance International over the three days: a Saudi geospatial platform with custom algorithms running directly over geographic data, aimed squarely at the manual scanning step. What shipped by the deadline was the prototype behind it rather than the product as it stands now. Map Engine is today owned and developed by <a href="https://geoai.sa/" target="_blank" rel="noopener noreferrer">GeoAI</a>, which describes it as a GPU-based renderer drawing 2D and 3D data at sixty frames per second on a grid system, anchored to the KSA-GRF17 national geodetic reference for centimetre-level accuracy, using an LPS positioning solution rather than a GPS dependency, and doubling as a runtime environment for AI models. <a href="https://geoai.sa/" target="_blank" rel="noopener noreferrer">Learn more about GeoAI</a>.',
        ar: 'بنينا Map Engine لصالح YS Advance International خلال الأيام الثلاثة: منصة جغرافية مكانية سعودية بخوارزميات مخصّصة تعمل مباشرة على البيانات الجغرافية، وتستهدف خطوة الفحص اليدوي تحديدًا. وما سلّمناه قبل الموعد النهائي كان النموذج الأولي الذي يقف خلفها، لا المنتج بصورته الحالية. واليوم تمتلك <a href="https://geoai.sa/" target="_blank" rel="noopener noreferrer">GeoAI</a> منصة Map Engine وتطوّرها، وتصفها بأنها محرّك عرض يعتمد على وحدات معالجة الرسومات (GPU) ويرسم البيانات ثنائية الأبعاد وثلاثية الأبعاد بمعدل ستين إطارًا في الثانية على نظام شبكي، ويرتكز على المرجع الجيوديسي الوطني KSA-GRF17 لدقة تصل إلى مستوى السنتيمتر، ويستخدم حل تموضع LPS بدل الاعتماد على GPS، ويعمل في الوقت ذاته بيئةَ تشغيل لنماذج الذكاء الاصطناعي. <a href="https://geoai.sa/" target="_blank" rel="noopener noreferrer">اعرف المزيد عن GeoAI</a>.'
      }
    },
    {
      label: BEAT.challenge,
      text: {
        en: 'The hardest part was that there was nothing to copy. Nothing on the market did this, and the practice we were replacing was manual work done with basic tooling, so there was no reference implementation to benchmark against and no established pattern to borrow from. We had to settle what the thing should even do before we could build it, and still get it working inside three days.',
        ar: 'كان أصعب ما في الأمر أنه لا يوجد ما يمكن نسخه. لم يكن في السوق ما يؤدي هذه المهمة، وكانت الممارسة التي نستبدلها عملًا يدويًا بأدوات بسيطة، فلم يكن هناك تطبيق مرجعي نقيس عليه ولا نمط راسخ نستعيره. كان علينا أن نحدّد ما ينبغي أن يفعله المنتج أصلًا قبل أن نتمكّن من بنائه، ثم نجعله يعمل خلال ثلاثة أيام.'
      }
    },
    {
      label: BEAT.result,
      text: {
        en: 'YS Advance International was named <a href="https://www.arabnews.com/node/2626264/saudi-arabia" target="_blank" rel="noopener noreferrer">one of the fifteen finalist teams</a>, selected from more than 2,000 projects and over 4,000 participants, and presented on the final day at the Riyadh Front Exhibition &amp; Convention Centre during the Absher 2025 conference. Guinness World Records recognised the event itself as the <a href="https://www.guinnessworldrecords.com/world-records/781107-largest-digital-solutions-hackathon" target="_blank" rel="noopener noreferrer">largest digital solutions hackathon</a> ever held. The SR 1 million prize pool went to the top three teams; we finished among the last fifteen standing. Map Engine did not stop there: the product is now owned and developed by GeoAI.',
        ar: 'اختير فريق YS Advance International <a href="https://www.arabnews.com/node/2626264/saudi-arabia" target="_blank" rel="noopener noreferrer">ضمن الفرق الخمسة عشر المتأهلة إلى النهائي</a> من بين أكثر من 2,000 مشروع وأكثر من 4,000 مشارك، وقدّم عرضه في اليوم الختامي في مركز واجهة الرياض للمعارض والمؤتمرات خلال مؤتمر أبشر 2025. واعترفت موسوعة غينيس للأرقام القياسية بالحدث نفسه بوصفه <a href="https://www.guinnessworldrecords.com/world-records/781107-largest-digital-solutions-hackathon" target="_blank" rel="noopener noreferrer">أكبر هاكاثون للحلول الرقمية</a> على الإطلاق. ذهبت الجوائز البالغة مليون ريال إلى الفرق الثلاثة الأولى، وكنّا ضمن آخر خمسة عشر فريقًا في المنافسة. ولم تتوقف Map Engine عند ذلك: فالمنتج اليوم مملوك لـ GeoAI وتطوّره.'
      }
    }
  ],

  // Hackathon video and its poster frame.
  video: {
    src: 'assets/video/hackathon-win.mp4',
    poster: 'assets/video/hackathon-win-poster.jpg',
    caption: {
      en: 'Team YS Advance International called to the stage on finals day.',
      ar: 'لحظة إعلان فريق YS Advance International إلى المنصة في يوم النهائي.'
    },
    duration: '0:10'
  },
  photo: {
    src: 'assets/img/hackathon-sign.jpg',
    alt: {
      en: 'Signage outside the Absher Tuwaiq Hackathon venue in Riyadh reading “أكبر هاكاثون في العالم”, Arabic for “the largest hackathon in the world”.',
      ar: 'لافتة خارج مقر هاكاثون أبشر طويق في الرياض كُتب عليها «أكبر هاكاثون في العالم».'
    },
    caption: {
      en: 'Venue signage in Riyadh: “أكبر هاكاثون في العالم”, the largest hackathon in the world.',
      ar: 'لافتة المقر في الرياض: «أكبر هاكاثون في العالم».'
    }
  }
};

/* --------------------------------------------------------------------------
   2. PROJECTS — details are drawn from the public GitHub repositories.
   `kinds` are filter keys; their on-screen labels live in i18n.js.
   -------------------------------------------------------------------------- */
const PSAU = { en: 'Prince Sattam bin Abdulaziz University', ar: 'جامعة الأمير سطام بن عبدالعزيز' };
const GARAGE = { en: 'The Garage', ar: 'الكراج' };

const PROJECTS = [
  {
    id: 'university-chatbot',
    name: { en: 'University AI Chatbot', ar: 'المساعد الجامعي الذكي' },
    kind: 'AI',
    kinds: ['AI', 'Web App', 'Academic'],
    year: '2025',
    context: {
      en: 'Academic project · Prince Sattam bin Abdulaziz University',
      ar: 'مشروع أكاديمي · جامعة الأمير سطام بن عبدالعزيز'
    },
    logo: {
      src: 'assets/img/logos/psau.svg',
      alt: PSAU,
      label: PSAU,
      href: 'https://www.psau.edu.sa/'
    },
    summary: {
      en: 'A conversational assistant that puts a university’s academic and administrative services one question away.',
      ar: 'مساعد محادثة يجعل الخدمات الأكاديمية والإدارية للجامعة على بُعد سؤال واحد.'
    },
    blurb: {
      en: 'Students lose hours hunting for registration deadlines and advising contacts across scattered pages. This assistant answers them in one place, in plain language.',
      ar: 'يقضي الطلاب ساعات في البحث عن مواعيد التسجيل وجهات الإرشاد بين صفحات متفرقة. هذا المساعد يجيبهم في مكان واحد وبلغة واضحة.'
    },
    tech: ['HTML', 'CSS', 'JavaScript', 'Botpress Cloud', 'Flask', 'Python'],
    repo: 'https://github.com/SaadAlkhater/University-AIchatbot',
    demo: '#ai-demo',
    demoLabel: { en: 'Try the live demo', ar: 'جرّب العرض الحي' },
    preview: 'chat',
    story: [
      {
        label: BEAT.problem,
        text: {
          en: 'University services are spread across dozens of pages, PDFs and office numbers. A student who just wants to know how to register for courses ends up navigating a sitemap instead of getting an answer.',
          ar: 'تتوزّع خدمات الجامعة على عشرات الصفحات وملفات PDF وأرقام المكاتب. والطالب الذي يريد فقط معرفة طريقة التسجيل في المواد يجد نفسه يتنقّل في خريطة الموقع بدل أن يحصل على إجابة.'
        }
      },
      {
        label: BEAT.idea,
        text: {
          en: 'Put a single conversational front door in front of all of it. A student asks a question the way they would ask a friend, and the assistant answers with the specific, actionable step, not a link to a page that might contain it.',
          ar: 'ضع بوابة محادثة واحدة أمام كل ذلك. يطرح الطالب سؤاله كما يسأل صديقًا، فيجيب المساعد بالخطوة المحددة القابلة للتنفيذ، لا برابط إلى صفحة قد تحتويها.'
        }
      },
      {
        label: BEAT.build,
        text: {
          en: 'A lightweight web front end (a login page and a chat interface) built in plain HTML, CSS and JavaScript, with conversation handling delegated to Botpress Cloud. A small Flask server sits behind it and generates the client configuration at runtime rather than shipping it in the repository.',
          ar: 'واجهة ويب خفيفة (صفحة تسجيل دخول وواجهة محادثة) مبنية بـ HTML وCSS وJavaScript، مع إسناد إدارة المحادثة إلى Botpress Cloud. ويقف خلفها خادم Flask صغير يولّد إعدادات العميل وقت التشغيل بدل تضمينها في المستودع.'
        }
      },
      {
        label: BEAT.challenge,
        text: {
          en: 'The chat widget needs configuration to reach its backend, and the obvious approach, committing a config.js, puts that configuration into a public repository forever. Generating config.js from the Flask server at request time keeps the repo clean and the credentials out of version control.',
          ar: 'تحتاج أداة المحادثة إلى إعدادات للوصول إلى خادمها الخلفي، والطريقة البديهية، أي إيداع ملف config.js، تضع تلك الإعدادات في مستودع عام إلى الأبد. أما توليد config.js من خادم Flask عند الطلب فيُبقي المستودع نظيفًا وبيانات الاعتماد خارج نظام إدارة الإصدارات.'
        }
      },
      {
        label: BEAT.result,
        text: 'EDIT: What happened once it was in front of students? Add real numbers only if you have them: questions handled, students onboarded, feedback from the department.'
      }
    ],
    decisions: [
      {
        en: 'Flask generates <code>config.js</code> at runtime so no client configuration is ever committed to the public repository.',
        ar: 'يولّد Flask ملف <code>config.js</code> وقت التشغيل، فلا تُودَع أي إعدادات للعميل في المستودع العام.'
      },
      {
        en: 'Conversation state is delegated to Botpress Cloud, keeping the front end to three static files.',
        ar: 'أُسندت حالة المحادثة إلى Botpress Cloud، فاقتصرت الواجهة الأمامية على ثلاثة ملفات ثابتة.'
      },
      {
        en: 'The interface is separated into a login page and a chat page so the assistant can be gated per-student without touching the chat logic.',
        ar: 'فُصلت الواجهة إلى صفحة تسجيل دخول وصفحة محادثة، ليمكن تقييد الوصول إلى المساعد لكل طالب دون المساس بمنطق المحادثة.'
      }
    ],
    note: {
      en: 'The demo on this site runs entirely on local mock data. It makes no network calls and holds no credentials.',
      ar: 'يعمل العرض في هذا الموقع بالكامل على بيانات تجريبية محلية. لا يُجري أي اتصالات شبكية ولا يحتفظ بأي بيانات اعتماد.'
    }
  },

  {
    id: 'population-forecast',
    name: { en: 'Population Growth Disturbance Forecasting', ar: 'التنبؤ باضطراب النمو السكاني' },
    kind: 'Data',
    kinds: ['Data', 'ML', 'Academic'],
    year: '2025',
    context: {
      en: 'Academic project · Data Mining course · Prince Sattam bin Abdulaziz University',
      ar: 'مشروع أكاديمي · مقرر التنقيب في البيانات · جامعة الأمير سطام بن عبدالعزيز'
    },
    logo: {
      src: 'assets/img/logos/psau.svg',
      alt: PSAU,
      label: PSAU,
      href: 'https://www.psau.edu.sa/'
    },
    summary: {
      en: 'An ARIMA forecast of Saudi Arabia’s demographic transition to 2070, used to fact-check a viral chart.',
      ar: 'تنبؤ بنموذج ARIMA للتحوّل الديموغرافي في المملكة العربية السعودية حتى عام 2070، استُخدم للتحقق من رسم بياني انتشر على نطاق واسع.'
    },
    blurb: {
      en: 'A population chart was circulating widely with no methodology attached. This project rebuilt the forecast from World Bank and GASTAT data to find out whether it held up.',
      ar: 'كان رسم بياني عن السكان يُتداول على نطاق واسع دون أي منهجية مرفقة. أعاد هذا المشروع بناء التنبؤ من بيانات البنك الدولي والهيئة العامة للإحصاء لمعرفة ما إذا كان يصمد.'
    },
    tech: ['Python', 'pandas', 'NumPy', 'statsmodels', 'ARIMA', 'Matplotlib', 'seaborn'],
    repo: 'https://github.com/SaadAlkhater/population-growth-disturnance',
    demo: null,
    preview: 'forecast',
    metrics: [
      { value: '0.99', label: { en: 'R² · total population model', ar: 'R² · نموذج إجمالي السكان' } },
      { value: '0.69', label: { en: 'R² · births per 1,000 model', ar: 'R² · نموذج المواليد لكل 1,000' } },
      { value: '2035–40', label: { en: 'Forecast population peak', ar: 'ذروة السكان المتوقعة' } }
    ],
    story: [
      {
        label: BEAT.problem,
        text: {
          en: 'Built for the Data Mining course at Prince Sattam bin Abdulaziz University. An unofficial chart projecting Saudi Arabia’s population decline was being shared widely on social media with no visible methodology. Nobody sharing it could say whether it was right.',
          ar: 'أُنجز لمقرر التنقيب في البيانات في جامعة الأمير سطام بن عبدالعزيز. كان رسم بياني غير رسمي يتوقّع تراجع عدد سكان المملكة العربية السعودية يُتداول على نطاق واسع في وسائل التواصل الاجتماعي دون أي منهجية ظاهرة، ولم يكن أحد ممن يتداولونه قادرًا على القول إن كان صحيحًا.'
        }
      },
      {
        label: BEAT.idea,
        text: {
          en: 'Rebuild the forecast properly from primary sources (World Bank Open Data and the Saudi General Authority for Statistics) and see whether an honest model agrees with the chart or contradicts it.',
          ar: 'إعادة بناء التنبؤ بطريقة سليمة من المصادر الأولية (البيانات المفتوحة للبنك الدولي والهيئة العامة للإحصاء)، ومعرفة ما إذا كان نموذج نزيه يتّفق مع الرسم البياني أم يناقضه.'
        }
      },
      {
        label: BEAT.build,
        text: {
          en: 'Birth rate, death rate, fertility, unemployment and total population were cleaned, cast to numeric types and aligned on a common year index. Exploratory analysis surfaced the transition: births fell from 51 to under 20 per 1,000, deaths from 20.9 to 3, fertility from 3.79 to 2.8, while population grew from 4 million to 35 million. ARIMA models then projected 50 years forward.',
          ar: 'نُظّفت بيانات معدل المواليد ومعدل الوفيات والخصوبة والبطالة وإجمالي السكان، وحُوّلت إلى أنواع رقمية، ووُحّدت على فهرس سنوي مشترك. وكشف التحليل الاستكشافي ملامح التحوّل: انخفضت المواليد من 51 إلى أقل من 20 لكل 1,000، والوفيات من 20.9 إلى 3، والخصوبة من 3.79 إلى 2.8، بينما نما السكان من 4 ملايين إلى 35 مليونًا. ثم توقّعت نماذج ARIMA الخمسين عامًا التالية.'
        }
      },
      {
        label: BEAT.challenge,
        text: {
          en: 'The two target series behave nothing alike. Total population is smooth and highly autocorrelated, so ARIMA fits it almost perfectly. Births per 1,000 is noisier and driven by social factors the model cannot see, so its fit is materially weaker, and reporting both honestly matters more than reporting the good one.',
          ar: 'السلسلتان المستهدفتان لا تتشابهان في سلوكهما إطلاقًا. فإجمالي السكان سلسلة منتظمة شديدة الارتباط الذاتي، لذا يلائمها ARIMA بشكل شبه تام. أما المواليد لكل 1,000 فسلسلة أكثر تذبذبًا تحرّكها عوامل اجتماعية لا يراها النموذج، فيضعف التوافق بشكل ملموس، والإبلاغ عن النتيجتين بأمانة أهم من الإبلاغ عن الجيدة وحدها.'
        }
      },
      {
        label: BEAT.result,
        text: {
          en: 'The models reached R² = 0.99 on total population and R² = 0.69 on births per 1,000. Correlation analysis confirmed the mechanism: fertility to birth rate at 0.92, and year to fertility at −0.96. The forecast puts the population peak at 2035–2040, followed by gradual decline, the same direction as the viral chart, but roughly five to ten years later than it claimed.',
          ar: 'بلغت النماذج R² = 0.99 لإجمالي السكان وR² = 0.69 للمواليد لكل 1,000. وأكّد تحليل الارتباط الآلية: 0.92 بين الخصوبة ومعدل المواليد، و−0.96 بين السنة والخصوبة. ويضع التنبؤ ذروة السكان بين 2035 و2040، يعقبها تراجع تدريجي، وهو الاتجاه نفسه الذي أظهره الرسم المتداول، لكن بعد ما ادّعاه بنحو خمس إلى عشر سنوات.'
        }
      }
    ],
    decisions: [
      {
        en: 'Both model fits are reported, including the weaker one: a 0.69 R² on a noisy social series is the honest number, not a failure to hide.',
        ar: 'يُبلَّغ عن توافق النموذجين كليهما، بما فيهما الأضعف: فمعامل R² بقيمة 0.69 لسلسلة اجتماعية متذبذبة هو الرقم الصادق، وليس إخفاقًا يُخفى.'
      },
      {
        en: 'Primary sources only: World Bank Open Data and the Saudi General Authority for Statistics.',
        ar: 'مصادر أولية فقط: البيانات المفتوحة للبنك الدولي والهيئة العامة للإحصاء.'
      },
      {
        en: 'The correlation matrix was built before forecasting, so the model’s conclusions could be checked against a mechanism rather than taken on trust.',
        ar: 'بُنيت مصفوفة الارتباط قبل التنبؤ، ليمكن التحقق من استنتاجات النموذج مقابل آلية واضحة بدل قبولها على الثقة.'
      }
    ]
  },

  {
    id: 'internal-systems',
    name: { en: 'Internal Business Systems & CRM', ar: 'أنظمة الأعمال الداخلية وإدارة علاقات العملاء' },
    kind: 'Web App',
    kinds: ['Web App', 'Professional'],
    year: '2026',
    context: { en: 'Professional project · The Garage', ar: 'مشروع مهني · الكراج' },
    logo: {
      src: 'assets/img/logos/garage.png',
      alt: GARAGE,
      label: GARAGE,
      href: 'https://thegarage.sa/'
    },
    summary: {
      en: 'Internal systems and CRM built to manage employees, clients and daily operations.',
      ar: 'أنظمة داخلية وحلول لإدارة علاقات العملاء بُنيت لإدارة الموظفين والعملاء والعمليات اليومية.'
    },
    blurb: {
      en: 'Built at The Garage as a full-stack engineer: internal business systems and CRM solutions supporting company operations and workflows.',
      ar: 'بُنيت في الكراج بصفتي مهندسًا متكاملًا: أنظمة أعمال داخلية وحلول لإدارة علاقات العملاء (CRM) تدعم عمليات الشركة وسير عملها.'
    },
    tech: ['EDIT: Technologies used on this project'],
    repo: null,
    // Opens the frontend-only interface demo, not the real system.
    demo: '#geoai-demo',
    demoLabel: { en: 'Open the interface demo', ar: 'افتح عرض الواجهة' },
    preview: 'systems',
    story: [
      {
        label: BEAT.problem,
        text: 'EDIT: What was the company doing before these systems existed, and what was it costing them?'
      },
      {
        label: BEAT.idea,
        text: {
          en: 'Turn ideas and business needs into practical technical solutions, developed in-house for the company’s own operations.',
          ar: 'تحويل الأفكار واحتياجات الأعمال إلى حلول تقنية عملية، طُوّرت داخليًا لعمليات الشركة نفسها.'
        }
      },
      {
        label: BEAT.build,
        text: {
          en: 'Internal business systems and CRM solutions to manage employees, clients and daily operations, developed as a full-stack engineer supporting company operations and workflows.',
          ar: 'أنظمة أعمال داخلية وحلول لإدارة علاقات العملاء لإدارة الموظفين والعملاء والعمليات اليومية، طوّرتها بصفتي مهندسًا متكاملًا دعمًا لعمليات الشركة وسير عملها.'
        }
      },
      {
        label: BEAT.challenge,
        text: 'EDIT: What was the hardest part to get right: the data model, the permissions, the migration, the adoption?'
      },
      {
        label: BEAT.result,
        text: 'EDIT: What changed once it was in use? Add real numbers only if you have them: hours saved, users onboarded, processes moved off spreadsheets.'
      }
    ],
    note: {
      en: 'This is internal company work, so there is no public repository or live demo to link.',
      ar: 'هذا عمل داخلي للشركة، لذا لا يوجد مستودع عام أو عرض حي للربط به.'
    }
  },

  {
    id: 'patient-satisfaction',
    name: { en: 'Patient Satisfaction Analysis', ar: 'تحليل رضا المرضى' },
    kind: 'Data',
    kinds: ['Data', 'AI'],
    year: '2025',
    // Self-directed work with no institutional association, so it carries the
    // personal mark rather than an organisation's: the genuine Doto "YS"
    // wordmark on a transparent background (same asset as About → Affiliations).
    logo: {
      src: 'assets/img/logos/ys-wordmark.png',
      alt: { en: 'Saad Alkhater, personal project', ar: 'سعد الخاطر، مشروع شخصي' },
      label: { en: 'Saad Alkhater', ar: 'سعد الخاطر' }
    },
    summary: {
      en: 'A four-stage pipeline that turns public hospital reviews into a weighted picture of where care is failing.',
      ar: 'مسار معالجة من أربع مراحل يحوّل تقييمات المستشفيات العامة إلى صورة مرجّحة تبيّن مواضع إخفاق الرعاية.'
    },
    blurb: {
      en: 'Star ratings flatten everything into an average. This pipeline reads what patients actually wrote, and deliberately weights complaints more heavily than praise.',
      ar: 'التقييم بالنجوم يختزل كل شيء في متوسط. أما هذا المسار فيقرأ ما كتبه المرضى فعلًا، ويمنح الشكاوى وزنًا أكبر من الثناء عن قصد.'
    },
    tech: ['Python', 'Selenium', 'TextBlob', 'pandas', 'Matplotlib'],
    repo: 'https://github.com/SaadAlkhater/patient-satisfaction-analysis',
    demo: null,
    preview: 'sentiment',
    story: [
      {
        label: BEAT.problem,
        text: {
          en: 'A hospital’s public rating is a single number. It hides which parts of the service are failing, and an average pulls a serious complaint and a mild compliment towards the same middle.',
          ar: 'التقييم العام للمستشفى رقم واحد. يُخفي أي أجزاء الخدمة تُخفق، والمتوسط يسحب الشكوى الجادة والمديح البسيط نحو المنتصف نفسه.'
        }
      },
      {
        label: BEAT.idea,
        text: {
          en: 'Read the review text rather than the star count, classify its sentiment, and weight negative reviews more heavily, because a complaint carries more operational information than praise does. Then cross-reference against treatment outcome data to separate service problems from clinical ones.',
          ar: 'قراءة نص التقييم بدل عدد النجوم، وتصنيف المشاعر فيه، ومنح التقييمات السلبية وزنًا أكبر، لأن الشكوى تحمل معلومات تشغيلية أكثر مما يحمله الثناء. ثم مقارنة النتائج ببيانات نتائج العلاج للتمييز بين مشكلات الخدمة والمشكلات السريرية.'
        }
      },
      {
        label: BEAT.build,
        text: {
          en: 'Four stages, one per module. Selenium collects reviews and ratings from Google Maps; TextBlob classifies each comment as positive, negative or neutral by polarity; a pandas pivot computes per-diagnosis treatment success rates; and Matplotlib renders the satisfaction distribution.',
          ar: 'أربع مراحل، لكلٍّ منها وحدة مستقلة. يجمع Selenium التقييمات والدرجات من خرائط Google، ويصنّف TextBlob كل تعليق إلى إيجابي أو سلبي أو محايد بحسب القطبية، ويحسب جدول محوري في pandas معدلات نجاح العلاج لكل تشخيص، ويرسم Matplotlib توزيع الرضا.'
        }
      },
      {
        label: BEAT.challenge,
        text: {
          en: 'Google Maps renders reviews client-side behind generated class names, so the scraper has to drive a real browser and wait for content rather than requesting a page. That makes the collection stage the fragile one, and the reason it is isolated in its own module.',
          ar: 'تعرض خرائط Google التقييمات في المتصفح خلف أسماء أصناف مولّدة تلقائيًا، لذا يتعيّن على أداة الجمع تشغيل متصفح حقيقي وانتظار المحتوى بدل طلب الصفحة مباشرة. وهذا ما يجعل مرحلة الجمع الأكثر هشاشة، وهو سبب عزلها في وحدة مستقلة.'
        }
      },
      {
        label: BEAT.result,
        text: 'EDIT: What did the analysis actually surface? Add the real findings: the themes that came out of the negative reviews, or the diagnoses with the lowest success rates.'
      }
    ],
    decisions: [
      {
        en: 'Negative reviews are weighted above positive ones on purpose: the goal is to surface service failures, not to produce a flattering average.',
        ar: 'تُمنح التقييمات السلبية وزنًا أعلى من الإيجابية عن قصد: فالهدف كشف إخفاقات الخدمة، لا إنتاج متوسط مُجامِل.'
      },
      {
        en: 'Each stage is its own module, so the brittle scraping step can be re-run without touching the analysis.',
        ar: 'لكل مرحلة وحدتها المستقلة، ليمكن إعادة تشغيل خطوة الجمع الهشّة دون المساس بالتحليل.'
      },
      {
        en: 'Sentiment is derived from comment text rather than the star rating, because the two frequently disagree.',
        ar: 'تُستخلص المشاعر من نص التعليق بدل عدد النجوم، لأن الاثنين كثيرًا ما يختلفان.'
      }
    ]
  }
];

/* --------------------------------------------------------------------------
   3. UNIVERSITY AI CHATBOT — DEMO MODE
   Local mock answers only. No network calls, no credentials, no backend.
   Add a new entry by copying any block below; `k` is the keyword list the
   matcher scores against (English and Arabic together, so either language
   finds the entry), `a` is the answer and `chips` are follow-up questions.
   An Arabic chip must contain at least one of its target's Arabic keywords.
   -------------------------------------------------------------------------- */
const Q = {
  register:   { en: 'How do I register for courses?',         ar: 'كيف أسجّل في المواد؟' },
  admission:  { en: 'What are the admission requirements?',   ar: 'ما شروط القبول؟' },
  schedule:   { en: 'Where can I find my class schedule?',    ar: 'أين أجد جدولي الدراسي؟' },
  advising:   { en: 'How do I contact academic advising?',    ar: 'كيف أتواصل مع الإرشاد الأكاديمي؟' },
  hours:      { en: 'What are the university office hours?',  ar: 'ما ساعات الدوام في الجامعة؟' },
  full:       { en: 'What if a course is full?',              ar: 'ماذا لو كانت الشعبة مكتملة؟' },
  deadline:   { en: 'When is the application deadline?',      ar: 'متى آخر موعد للتقديم؟' },
  library:    { en: 'Where is the library?',                  ar: 'أين تقع المكتبة؟' },
  transcript: { en: 'How do I get my transcript?',            ar: 'كيف أحصل على سجلي الأكاديمي؟' },
  graduation: { en: 'What are the graduation requirements?',  ar: 'ما متطلبات التخرج؟' }
};

const DEMO_SUGGESTIONS = [Q.register, Q.admission, Q.schedule, Q.advising, Q.hours];

const DEMO_KB = [
  {
    id: 'register',
    k: ['register', 'registration', 'enroll', 'enrol', 'sign up', 'add course', 'course registration',
        'تسجيل', 'التسجيل', 'اسجل', 'أسجل', 'سجل', 'المواد'],
    a: {
      en: 'Course registration runs through the student portal during your assigned registration window.\n\n**1.** Sign in to the student portal with your university ID.\n**2.** Open **Registration → Add / Drop Courses**.\n**3.** Check that no holds are on your account: an unpaid balance or a missing document will block you.\n**4.** Add courses by code, then confirm. Your schedule updates immediately.\n\nYour window opens based on completed credit hours, so seniors register first. Add/drop stays open for the first two weeks of the semester.',
      ar: 'يتم التسجيل في المواد عبر بوابة الطالب خلال فترة التسجيل المخصّصة لك.\n\n**1.** سجّل الدخول إلى بوابة الطالب برقمك الجامعي.\n**2.** افتح **التسجيل ← إضافة / حذف المواد**.\n**3.** تأكّد من عدم وجود أي إيقاف على حسابك: فالرصيد غير المسدَّد أو المستند الناقص سيمنعك من التسجيل.\n**4.** أضف المواد برموزها ثم أكّد. يتحدّث جدولك فورًا.\n\nتُفتح فترتك بحسب الساعات المعتمدة المنجزة، لذا يسجّل طلاب المستويات الأعلى أولًا. وتبقى فترة الحذف والإضافة مفتوحة خلال أول أسبوعين من الفصل الدراسي.'
    },
    chips: [Q.full, Q.advising]
  },
  {
    id: 'full-course',
    k: ['full', 'closed', 'waitlist', 'wait list', 'no seats', 'section full', 'مكتملة', 'مغلقة', 'الشعبة'],
    a: {
      en: 'If a section is full you have three options:\n\n• **Join the waitlist** from the same Add/Drop screen; you are notified automatically if a seat opens.\n• **Check other sections** of the same course; a different time slot often has space.\n• **Request an override** from the department offering the course, with your advisor’s support.\n\nWaitlist movement is heaviest in the first week of the semester, so keep checking.',
      ar: 'إذا كانت الشعبة مكتملة فلديك ثلاثة خيارات:\n\n• **انضم إلى قائمة الانتظار** من شاشة الحذف والإضافة نفسها، وسيصلك إشعار تلقائيًا إذا شغر مقعد.\n• **تحقّق من الشعب الأخرى** للمادة نفسها، فغالبًا ما يتوفر مكان في وقت مختلف.\n• **اطلب استثناءً** من القسم الذي يطرح المادة، بدعم من مرشدك الأكاديمي.\n\nتبلغ حركة قوائم الانتظار ذروتها في الأسبوع الأول من الفصل، فواصل المتابعة.'
    },
    chips: [Q.register, Q.advising]
  },
  {
    id: 'admission',
    k: ['admission', 'admissions', 'apply', 'application', 'requirements', 'entry', 'get in',
        'قبول', 'القبول', 'التقديم', 'شروط'],
    a: {
      en: 'Undergraduate admission is assessed on four things:\n\n• **Secondary school certificate** with a qualifying overall average.\n• **Standardised test scores**: the General Aptitude Test and the Achievement Test.\n• **English proficiency**, required for English-taught programmes.\n• **A complete application**: national ID or passport, photo, and certified transcripts.\n\nCompetitive programmes set their own minimums above the university floor, so check the requirements on the programme page before applying. Applications open once per academic year.',
      ar: 'يُقيَّم القبول في مرحلة البكالوريوس بناءً على أربعة أمور:\n\n• **شهادة الثانوية العامة** بمعدل عام مؤهِّل.\n• **درجات الاختبارات المعيارية**: اختبار القدرات العامة والاختبار التحصيلي.\n• **إتقان اللغة الإنجليزية**، وهو مطلوب للبرامج التي تُدرَّس بالإنجليزية.\n• **طلب مكتمل**: الهوية الوطنية أو جواز السفر، وصورة شخصية، وسجلات أكاديمية مصدَّقة.\n\nتضع البرامج التنافسية حدودًا دنيا أعلى من الحد الأدنى للجامعة، لذا راجع متطلبات البرنامج في صفحته قبل التقديم. ويُفتح باب التقديم مرة واحدة في كل عام أكاديمي.'
    },
    chips: [Q.deadline, Q.register]
  },
  {
    id: 'deadline',
    k: ['deadline', 'last day', 'when does', 'closing date', 'apply by', 'cut off', 'cutoff',
        'موعد', 'آخر موعد', 'الموعد النهائي', 'مواعيد', 'متى'],
    a: {
      en: 'Key dates for the academic year:\n\n• **Admission applications**: open in the spring for the following autumn intake.\n• **Course registration**: the two weeks before each semester begins.\n• **Add / drop**: the first two weeks of the semester.\n• **Withdrawal with a W**: up to the end of week ten.\n\nThe academic calendar on the registrar’s page is the authoritative version, and it is the one to check before relying on any of these.',
      ar: 'أبرز مواعيد العام الأكاديمي:\n\n• **طلبات القبول**: تُفتح في الربيع للالتحاق في الخريف التالي.\n• **التسجيل في المواد**: خلال الأسبوعين السابقين لبداية كل فصل دراسي.\n• **الحذف والإضافة**: خلال أول أسبوعين من الفصل.\n• **الانسحاب بتقدير (W)**: حتى نهاية الأسبوع العاشر.\n\nالتقويم الأكاديمي في صفحة عمادة القبول والتسجيل هو المرجع المعتمد، وهو ما ينبغي الرجوع إليه قبل الاعتماد على أيٍّ من هذه المواعيد.'
    },
    chips: [Q.register, Q.admission]
  },
  {
    id: 'schedule',
    k: ['schedule', 'timetable', 'classes', 'class time', 'where is my class', 'room',
        'جدول', 'الجدول', 'جدولي', 'محاضرات', 'القاعة'],
    a: {
      en: 'Your schedule lives in the student portal under **Academics → My Schedule**.\n\nIt shows each course with its section, meeting days and times, building and room number, and the instructor. You can switch between a weekly grid and a list view, and export it to your calendar app so it syncs to your phone.\n\nIf a room looks wrong in the first week, it usually is; room changes are common early on, so re-check the portal rather than the printout.',
      ar: 'جدولك موجود في بوابة الطالب ضمن **الشؤون الأكاديمية ← جدولي**.\n\nيعرض كل مادة مع شعبتها وأيام المحاضرات وأوقاتها، والمبنى ورقم القاعة، واسم عضو هيئة التدريس. يمكنك التبديل بين العرض الأسبوعي وعرض القائمة، وتصديره إلى تطبيق التقويم ليتزامن مع هاتفك.\n\nإذا بدت لك القاعة خاطئة في الأسبوع الأول فغالبًا هي كذلك، إذ تكثر تغييرات القاعات في البداية، لذا راجع البوابة بدل النسخة المطبوعة.'
    },
    chips: [Q.register, Q.library]
  },
  {
    id: 'advising',
    k: ['advising', 'advisor', 'adviser', 'academic advisor', 'counsel', 'guidance', 'mentor',
        'إرشاد', 'الإرشاد', 'ارشاد', 'المرشد', 'مرشدي'],
    a: {
      en: 'Every student is assigned an academic advisor in their department.\n\n• Find yours under **Academics → My Advisor** in the student portal; the entry includes their name, office and email.\n• **Book an appointment** through the same page; walk-in slots are usually available during office hours.\n• Bring your degree plan if the meeting is about course selection or graduation requirements.\n\nSee your advisor before dropping a course. A drop can affect your expected graduation date in ways the portal will not warn you about.',
      ar: 'لكل طالب مرشد أكاديمي في قسمه.\n\n• اعثر على مرشدك ضمن **الشؤون الأكاديمية ← مرشدي** في بوابة الطالب، وتتضمن الصفحة اسمه ومكتبه وبريده الإلكتروني.\n• **احجز موعدًا** من الصفحة نفسها، وغالبًا ما تتوفر زيارات دون موعد خلال الساعات المكتبية.\n• أحضر خطتك الدراسية إذا كان اللقاء بشأن اختيار المواد أو متطلبات التخرج.\n\nقابل مرشدك قبل حذف أي مادة، فقد يؤثر الحذف في موعد تخرجك المتوقع بطرق لن تنبّهك إليها البوابة.'
    },
    chips: [Q.hours, Q.register]
  },
  {
    id: 'hours',
    k: ['office hours', 'open', 'opening', 'hours', 'when open', 'timing', 'working hours',
        'دوام', 'الدوام', 'ساعات'],
    a: {
      en: 'Standard administrative hours:\n\n• **Sunday – Thursday:** 8:00 AM – 4:00 PM\n• **Friday & Saturday:** closed\n• **During Ramadan:** reduced hours, announced each year\n\nThe library and study spaces stay open later than the offices, and extend further during exam periods. Individual faculty hold their own office hours, which are listed on the course syllabus.',
      ar: 'ساعات العمل الإدارية المعتادة:\n\n• **الأحد – الخميس:** 8:00 صباحًا – 4:00 مساءً\n• **الجمعة والسبت:** مغلق\n• **خلال رمضان:** ساعات مخفّضة يُعلن عنها كل عام\n\nتبقى المكتبة وأماكن المذاكرة مفتوحة لوقت أطول من المكاتب، وتمتد ساعاتها أكثر خلال فترات الاختبارات. ولكل عضو هيئة تدريس ساعاته المكتبية الخاصة المدرجة في توصيف المادة.'
    },
    chips: [Q.advising, Q.library]
  },
  {
    id: 'library',
    k: ['library', 'book', 'books', 'study', 'borrow', 'study room', 'مكتبة', 'المكتبة', 'كتب', 'استعارة'],
    a: {
      en: 'The main library is open beyond administrative hours and extends further during exams.\n\n• **Borrowing**: up to five titles at a time on your student ID, for two weeks, renewable online.\n• **Study rooms**: bookable in two-hour blocks through the library portal.\n• **Databases and journals**: available off campus once you sign in with your university account.\n\nThe help desk on the ground floor handles research support and anything that will not check out.',
      ar: 'تفتح المكتبة الرئيسية بعد انتهاء ساعات العمل الإدارية، وتمتد ساعاتها أكثر خلال الاختبارات.\n\n• **الاستعارة**: حتى خمسة عناوين في المرة الواحدة ببطاقتك الجامعية، لمدة أسبوعين، مع إمكانية التجديد إلكترونيًا.\n• **غرف المذاكرة**: يمكن حجزها لفترات مدتها ساعتان عبر بوابة المكتبة.\n• **قواعد البيانات والدوريات**: متاحة من خارج الحرم بعد تسجيل الدخول بحسابك الجامعي.\n\nيتولى مكتب المساعدة في الطابق الأرضي دعم البحث العلمي وأي مشكلة في الاستعارة.'
    },
    chips: [Q.hours, Q.schedule]
  },
  {
    id: 'fees',
    k: ['fee', 'fees', 'tuition', 'payment', 'pay', 'cost', 'scholarship', 'financial',
        'رسوم', 'الرسوم', 'دفع', 'سداد', 'منحة'],
    a: {
      en: 'Billing and payment are handled under **Finance → My Account** in the student portal.\n\n• Your statement lists tuition and any additional programme fees for the semester.\n• Payment is made through the online banking channels listed on that page.\n• **An unpaid balance places a hold on your account**, which blocks registration and the release of transcripts.\n• Scholarship and financial aid applications are submitted through the student affairs office.\n\nClear any balance before your registration window opens, not after.',
      ar: 'تُدار الفواتير والمدفوعات ضمن **الشؤون المالية ← حسابي** في بوابة الطالب.\n\n• يعرض كشف حسابك الرسوم الدراسية وأي رسوم إضافية للبرنامج خلال الفصل.\n• يتم الدفع عبر القنوات المصرفية الإلكترونية المدرجة في تلك الصفحة.\n• **الرصيد غير المسدَّد يضع إيقافًا على حسابك**، فيمنع التسجيل وإصدار السجلات الأكاديمية.\n• تُقدَّم طلبات المنح والمساعدات المالية عبر عمادة شؤون الطلاب.\n\nسدّد أي رصيد قبل أن تُفتح فترة تسجيلك، لا بعدها.'
    },
    chips: [Q.register, Q.transcript]
  },
  {
    id: 'transcript',
    k: ['transcript', 'certificate', 'document', 'record', 'grades', 'gpa', 'letter',
        'سجلي', 'السجل الأكاديمي', 'كشف الدرجات', 'الدرجات', 'وثيقة', 'خطاب'],
    a: {
      en: 'Transcripts and enrolment letters are requested from the registrar.\n\n• **Unofficial transcript**: download it yourself from the portal, immediately and free.\n• **Official transcript**: request it under **Records → Transcript Request**; it is sealed and takes a few working days.\n• **Enrolment letters** for employers, embassies or scholarship bodies come from the same page.\n\nRequests are held if there is an outstanding balance on your account.',
      ar: 'تُطلب السجلات الأكاديمية وخطابات القيد من عمادة القبول والتسجيل.\n\n• **السجل الأكاديمي غير الرسمي**: نزّله بنفسك من البوابة فورًا ومجانًا.\n• **السجل الأكاديمي الرسمي**: اطلبه من **السجلات ← طلب سجل أكاديمي**، ويصدر مختومًا خلال بضعة أيام عمل.\n• **خطابات القيد** لجهات العمل أو السفارات أو جهات الابتعاث تُطلب من الصفحة نفسها.\n\nتُعلَّق الطلبات إذا كان على حسابك رصيد مستحق.'
    },
    chips: [Q.graduation, Q.advising]
  },
  {
    id: 'graduation',
    k: ['graduate', 'graduation', 'degree plan', 'credits', 'finish', 'convocation',
        'تخرج', 'التخرج', 'خطة'],
    a: {
      en: 'Graduation is checked against three things:\n\n• **Total credit hours** completed for your programme.\n• **Every required course** in your degree plan, including the general education set.\n• **A cumulative GPA** at or above the programme minimum.\n\nRun the degree audit in the portal at the start of your final year; it lists exactly what is outstanding. Then submit the graduation application in your final semester; it is not automatic, and missing it delays your certificate by a term.',
      ar: 'يُتحقَّق من استيفاء شروط التخرج وفق ثلاثة أمور:\n\n• **إجمالي الساعات المعتمدة** المنجزة لبرنامجك.\n• **جميع المواد الإلزامية** في خطتك الدراسية، بما فيها مواد المتطلبات العامة.\n• **معدل تراكمي** يساوي الحد الأدنى للبرنامج أو يزيد عليه.\n\nشغّل التدقيق الأكاديمي في البوابة مع بداية سنتك الأخيرة، فهو يحدد بدقة ما تبقّى عليك. ثم قدّم طلب التخرج في فصلك الأخير، فهو لا يتم تلقائيًا، وتفويته يؤخر وثيقة تخرجك فصلًا دراسيًا كاملًا.'
    },
    chips: [Q.advising, Q.transcript]
  },
  {
    id: 'it',
    k: ['wifi', 'wi-fi', 'password', 'email', 'login', 'account', 'it support', 'portal', 'reset', 'vpn',
        'واي فاي', 'الواي فاي', 'كلمة المرور', 'البريد', 'الشبكة', 'حسابي', 'البوابة', 'الدعم التقني'],
    a: {
      en: 'IT support covers your university account, campus network and portal access.\n\n• **Password reset**: self-service through the account recovery page, using your registered mobile number.\n• **Campus Wi-Fi**: connect to the university network and sign in with your university credentials.\n• **Email**: your university address is the official channel; notices about registration and holds go there, so check it.\n• **Off-campus access** to library databases works through the same sign-in.\n\nIf you are locked out entirely, the IT help desk can verify your identity in person with your student ID.',
      ar: 'يغطي الدعم التقني حسابك الجامعي وشبكة الحرم والوصول إلى البوابة.\n\n• **إعادة تعيين كلمة المرور**: ذاتيًا عبر صفحة استعادة الحساب باستخدام رقم جوالك المسجّل.\n• **شبكة Wi-Fi في الحرم**: اتصل بشبكة الجامعة وسجّل الدخول ببيانات حسابك الجامعي.\n• **البريد الإلكتروني**: بريدك الجامعي هو القناة الرسمية، وتصل إليه الإشعارات المتعلقة بالتسجيل وإيقاف الحساب، فاحرص على متابعته.\n• **الوصول من خارج الحرم** إلى قواعد بيانات المكتبة يتم بتسجيل الدخول نفسه.\n\nإذا أُغلق حسابك تمامًا، يمكن لمكتب الدعم التقني التحقق من هويتك حضوريًا ببطاقتك الجامعية.'
    },
    chips: [Q.schedule, Q.register]
  },
  {
    id: 'exams',
    k: ['exam', 'exams', 'final', 'finals', 'midterm', 'midterms', 'test', 'assessment',
        'اختبار', 'اختبارات', 'الاختبارات'],
    a: {
      en: 'The exam schedule is published on the registrar’s page and mirrored in your portal about a month before finals.\n\n• **Midterms** are scheduled by each instructor and appear on the course syllabus.\n• **Finals** are centrally scheduled; check for clashes as soon as the timetable is published.\n• **Conflicts or medical absences** must be reported to your department before the exam, not after.\n\nBring your student ID; you will not be seated without it.',
      ar: 'يُنشر جدول الاختبارات في صفحة عمادة القبول والتسجيل ويظهر في بوابتك قبل الاختبارات النهائية بنحو شهر.\n\n• **الاختبارات الفصلية** يحددها كل عضو هيئة تدريس، وتظهر في توصيف المادة.\n• **الاختبارات النهائية** تُجدوَل مركزيًا، فتحقّق من وجود أي تعارض فور نشر الجدول.\n• **التعارضات أو الغياب بعذر طبي** يجب إبلاغ القسم بها قبل الاختبار، لا بعده.\n\nأحضر بطاقتك الجامعية، فلن يُسمح لك بدخول الاختبار دونها.'
    },
    chips: [Q.schedule, Q.graduation]
  }
];

/* Answer used when nothing matches. */
const DEMO_FALLBACK = {
  en: 'I don’t have an answer for that in this demo.\n\nThis is a **local demonstration** running on a small offline dataset, so it only covers a handful of common student questions. Try one of these:\n\n• Registration and add/drop\n• Admission requirements and deadlines\n• Class schedules and exam timetables\n• Academic advising and office hours\n• Fees, transcripts and graduation\n• Library, Wi-Fi and IT support',
  ar: 'ليست لديّ إجابة عن ذلك في هذا العرض.\n\nهذا **عرض محلي** يعمل على مجموعة بيانات صغيرة غير متصلة بالإنترنت، لذا يغطي عددًا محدودًا من أسئلة الطلاب الشائعة. جرّب أحد هذه المواضيع:\n\n• التسجيل والحذف والإضافة\n• شروط القبول ومواعيده\n• الجداول الدراسية وجداول الاختبارات\n• الإرشاد الأكاديمي والساعات المكتبية\n• الرسوم والسجلات الأكاديمية والتخرج\n• المكتبة وشبكة Wi-Fi والدعم التقني'
};

const DEMO_GREETING = {
  en: 'Hi, I’m the university assistant. Ask me about registration, admissions, your schedule, advising, fees or campus services.\n\nThis is a **demo running on local data**, so nothing you type leaves your browser.',
  ar: 'مرحبًا، أنا المساعد الجامعي. اسألني عن التسجيل، أو القبول، أو جدولك، أو الإرشاد، أو الرسوم، أو خدمات الحرم الجامعي.\n\nهذا **عرض يعمل على بيانات محلية**، لذا لا يغادر متصفحك أي شيء تكتبه.'
};
