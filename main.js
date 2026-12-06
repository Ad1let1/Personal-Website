(() => {
  'use strict';

  /* ==========================================================================
     0. MEDIA_REGISTRY — single config for hover previews + detail modals
     --------------------------------------------------------------------------
     HOW TO ADD YOUR OWN PHOTOS / VIDEOS
       1) Put files next to index.html, e.g. ./assets/icpc-2026.jpg or
          ./assets/churn-demo.mp4 (same-origin only: the CSP blocks external
          media, and only relative paths are accepted by safeMediaSrc()).
       2) Preview (viewfinder):  mediaType: 'image' | 'video' | 'svg', src: './assets/...'
       3) Modal gallery slides:  gallery: [{ type: 'image', src: './assets/...', alt: {...} }]
          An empty src (or a missing file) automatically falls back to the SVG chart.
       4) Privacy: publish only photos you have the right to share. Do NOT add
          teammates' faces/names without their written consent, and do not use
          official ICPC/KBTU logos.
     All user-facing strings support { kz, ru, en }.
     ========================================================================== */

  const MEDIA_REGISTRY = {
    /* ------------------------------ PROJECTS ------------------------------ */
    'telco-churn': {
      kind: 'project',
      accent: 'teal', // 'teal' for ML projects, 'red' for ICPC / systems
      badge: 'ML · CLASSIFICATION CURVE',
      counter: '01 / 02',
      mediaType: 'svg', // e.g. 'video' with src: './assets/churn-demo.mp4'
      src: '',
      poster: '', // optional video poster, e.g. './assets/churn-poster.jpg'
      svgKind: 'roc',
      gallery: [
        // { type: 'image', src: './assets/churn-roc.png', alt: { kz: '', ru: '', en: '' } },
        // { type: 'video', src: './assets/churn-demo.mp4', poster: './assets/churn-poster.jpg', alt: { ... } },
        {
          type: 'svg',
          svgKind: 'roc',
          src: '',
          alt: {
            kz: 'ROC қисығы (тест нәтижелері қосылғанша сызба)',
            ru: 'ROC-кривая (схема до добавления тестовых результатов)',
            en: 'ROC curve (schematic until test results are added)',
          },
        },
        {
          type: 'svg',
          svgKind: 'pipeline',
          svgOpts: { labels: ['IMPUTE', 'ENCODE', 'SCALE', 'LGBM'], footer: 'STRATIFIED K-FOLD · NO LEAKAGE' },
          src: '',
          alt: {
            kz: 'Өңдеу пайплайны: толтыру → кодтау → масштабтау → LightGBM',
            ru: 'Пайплайн: заполнение → кодирование → масштабирование → LightGBM',
            en: 'Pipeline: impute → encode → scale → LightGBM',
          },
        },
      ],
      caption: {
        kz: 'Telco Churn · ROC қисығы және шешім табалдырығы',
        ru: 'Telco Churn · ROC-кривая и порог решения',
        en: 'Telco Churn · ROC curve & decision threshold',
      },
      details: {
        title: 'Telco Customer Churn Prediction',
        meta: {
          kz: 'Оқу жобасы · Intro to Machine Learning · Python',
          ru: 'Учебный проект · Intro to Machine Learning · Python',
          en: 'Coursework · Intro to Machine Learning · Python',
        },
        sections: [
          {
            label: 'secProblem',
            body: {
              kz: 'Қай абоненттер операторды тастап кететінін болжау. Кететін клиенттер — аз класс, сондықтан әрдайым «қалады» деп жауап беретін модель дәл көрінгенімен, бірде-бір кететін клиентті таппайды.',
              ru: 'Предсказать, какие абоненты телеком-оператора уйдут. Ушедшие клиенты — миноритарный класс, поэтому модель, которая всегда отвечает «останется», выглядит точной, но не находит ни одного уходящего.',
              en: 'Predict which telecom subscribers are likely to leave. Churners are the minority class, so a model that always answers “stays” looks accurate while catching no churners at all.',
            },
          },
          {
            label: 'secArchitecture',
            body: {
              kz: 'Scikit-learn пайплайны: бос мәндерді толтыру → категорияларды кодтау → масштабтау, әр стратификацияланған кросс-валидация фолдының ішінде үйретіледі; кейін LightGBM және логистикалық регрессия базалық моделі.',
              ru: 'Пайплайн Scikit-learn: заполнение пропусков → кодирование категорий → масштабирование, обучаемые внутри каждого фолда стратифицированной кросс-валидации; далее LightGBM и базовая логистическая регрессия.',
              en: 'Scikit-learn Pipeline: imputation → categorical encoding → scaling, fitted inside every stratified cross-validation fold, followed by LightGBM and a logistic-regression baseline.',
            },
          },
          {
            label: 'secDecisions',
            body: {
              kz: 'Инженерлік белгілер: абоненттік мерзім когорталары және төлемнің мерзімге қатынасы; accuracy орнына ROC-AUC және PR-AUC; ықтималдық табалдырығы кету класының recall көрсеткішіне бапталған.',
              ru: 'Инженерные признаки: когорты стажа и отношение платежей к сроку; ROC-AUC и PR-AUC вместо accuracy; порог вероятности подобран под recall класса оттока.',
              en: 'Tenure cohorts and charge-to-tenure ratios as engineered features; ROC-AUC and PR-AUC instead of accuracy; probability threshold tuned for churn-class recall.',
            },
          },
          {
            label: 'secMetrics',
            highlight: true,
            body: {
              kz: 'ROC-AUC: 0.XX (TBD) · F1-Score: 0.XX (TBD). Ноутбуктағы тест жиынының нәтижелерімен ауыстырыңыз.',
              ru: 'ROC-AUC: 0.XX (TBD) · F1-Score: 0.XX (TBD). Замените результатами на отложенной выборке из ноутбука.',
              en: 'ROC-AUC: 0.XX (TBD) · F1-Score: 0.XX (TBD). Replace with held-out test results from the notebook.',
            },
          },
        ],
        stack: ['Python', 'Pandas', 'Scikit-learn', 'LightGBM', 'Feature Engineering'],
        links: [
          { label: 'GitHub ↗', href: 'https://github.com/Ad1let1' },
          { label: { kz: 'Демо · TBD', ru: 'Демо · TBD', en: 'Demo · TBD' }, href: '' }, // add https://... when live
        ],
      },
    },

    'university-registration': {
      kind: 'project',
      accent: 'red',
      badge: 'JAVA · OOP ARCHITECTURE',
      counter: '02 / 02',
      mediaType: 'svg', // e.g. 'image' with src: './assets/registration-ui.png'
      src: '',
      poster: '',
      svgKind: 'uml',
      gallery: [
        {
          type: 'svg',
          svgKind: 'uml',
          src: '',
          alt: {
            kz: 'Домендік кластар диаграммасы',
            ru: 'Диаграмма доменных классов',
            en: 'Domain class diagram',
          },
        },
        {
          type: 'svg',
          svgKind: 'pipeline',
          svgOpts: { labels: ['REQUEST', 'PREREQ', 'LOCK SEAT', 'COMMIT'], footer: 'BEGIN … COMMIT · ACID TRANSACTION' },
          src: '',
          alt: {
            kz: 'Тіркелу транзакциясының ағыны',
            ru: 'Поток транзакции записи на курс',
            en: 'Enrollment transaction flow',
          },
        },
      ],
      caption: {
        kz: 'Пәндерге тіркелу · Кластар байланысы',
        ru: 'Запись на курсы · Схема классов',
        en: 'Course Registration · Class relationship graph',
      },
      details: {
        title: 'University Subject Registration System',
        meta: {
          kz: 'Оқу жобасы · Java тіліндегі ООП · PostgreSQL',
          ru: 'Учебный проект · ООП на Java · PostgreSQL',
          en: 'Coursework · OOP in Java · PostgreSQL',
        },
        sections: [
          {
            label: 'secProblem',
            body: {
              kz: 'Студенттер бір уақытта тіркеледі, әр сұраныс пререквизиттерді, кредит шегін, кесте қақтығыстарын және топ сыйымдылығын сақтауы керек — соңғы орынды екі студент қатар ала алмауы тиіс.',
              ru: 'Студенты записываются одновременно, и каждый запрос должен учитывать пререквизиты, лимит кредитов, конфликты расписания и вместимость группы — так, чтобы последнее место не заняли двое.',
              en: 'Students enroll concurrently, and every request must respect prerequisites, credit caps, schedule conflicts and section capacity — without two students taking the last seat.',
            },
          },
          {
            label: 'secArchitecture',
            body: {
              kz: 'Қабатты Java архитектурасы: домендік кластар (Student, Course, Section, Enrollment), сервистік қабат (EnrollmentService) және нормализацияланған PostgreSQL схемасының үстіндегі репозиторийлер.',
              ru: 'Слоистая архитектура на Java: доменные классы (Student, Course, Section, Enrollment), сервисный слой (EnrollmentService) и репозитории поверх нормализованной схемы PostgreSQL.',
              en: 'Layered Java design: domain classes (Student, Course, Section, Enrollment), a service layer (EnrollmentService) and repositories over a normalized PostgreSQL schema.',
            },
          },
          {
            label: 'secDecisions',
            body: {
              kz: 'Валидация ережелері домендік модельде инкапсуляцияланған; орын бөлу дерекқор транзакциясына оралған, сондықтан сыйымдылықты тексеру мен жазу атомарлы орындалады.',
              ru: 'Правила валидации инкапсулированы в доменной модели; выделение места обёрнуто в транзакцию БД, поэтому проверка вместимости и запись выполняются атомарно.',
              en: 'Validation rules encapsulated in the domain model; seat allocation wrapped in a database transaction so capacity checks and inserts happen atomically.',
            },
          },
          {
            label: 'secMetrics',
            highlight: true,
            body: {
              kz: 'Оқу жобасы · Java ООП. Инвариант: қос брондау жоқ. Өнімділік / кідіріс бенчмарктары: TBD.',
              ru: 'Учебный проект · ООП на Java. Инвариант: ноль двойных записей. Бенчмарки пропускной способности / задержки: TBD.',
              en: 'Coursework · OOP in Java. Invariant: zero double-booking. Throughput / latency benchmarks: TBD.',
            },
          },
        ],
        stack: ['Java', 'PostgreSQL', 'SQL', 'OOP', 'Concurrency'],
        links: [
          { label: 'GitHub ↗', href: 'https://github.com/Ad1let1' },
          { label: { kz: 'Демо · TBD', ru: 'Демо · TBD', en: 'Demo · TBD' }, href: '' },
        ],
      },
    },

    /* -------------------------------- ICPC -------------------------------- */
    'icpc-2026': {
      kind: 'icpc',
      accent: 'red',
      badge: 'ICPC · RANK 07 / 173',
      counter: 'SEASON 2026–2027',
      mediaType: 'svg', // e.g. 'image' with src: './assets/icpc-2026.jpg'
      src: '',
      poster: '',
      svgKind: 'rank',
      svgOpts: { rank: 7, total: 173 },
      gallery: [
        // { type: 'image', src: './assets/icpc-2026-diploma.jpg', alt: { kz: 'Диплом', ru: 'Диплом', en: 'Diploma' } },
        {
          type: 'svg',
          svgKind: 'rank',
          svgOpts: { rank: 7, total: 173 },
          src: '',
          alt: {
            kz: '173 команда ішінен 7-орын',
            ru: '7-е место из 173 команд',
            en: 'Rank 7 of 173 teams',
          },
        },
        {
          type: 'svg',
          svgKind: 'seasons',
          svgOpts: { highlight: 2 },
          src: '',
          alt: {
            kz: 'Аймақтық орын динамикасы: 47 → 19 → 7',
            ru: 'Динамика места на региональном этапе: 47 → 19 → 7',
            en: 'Regional rank trajectory: 47 → 19 → 7',
          },
        },
      ],
      caption: {
        kz: 'O(DA^2) · I дәрежелі диплом · 2026–2027',
        ru: 'O(DA^2) · Диплом I степени · 2026–2027',
        en: 'O(DA^2) · First Degree Diploma · 2026–2027',
      },
      details: {
        title: 'The 2026 ICPC Kazakhstan Regional Contest',
        meta: {
          kz: 'O(DA^2) командасы · 173 команда ішінен 7-орын · I дәрежелі диплом · Солтүстік Еуразия финалы',
          ru: 'Команда O(DA^2) · 7-е место из 173 · Диплом I степени · Финал Северной Евразии',
          en: 'Team O(DA^2) · Rank 7 / 173 · First Degree Diploma · Northern Eurasia Finals',
        },
        sections: [
          {
            label: 'secTeam',
            body: {
              kz: 'O(DA^2) — үш адамнан тұратын университет командасы.',
              ru: 'O(DA^2) — университетская команда из трёх человек.',
              en: 'O(DA^2) — a three-person university team.',
            },
          },
          {
            label: 'secResult',
            highlight: true,
            body: {
              kz: 'Қазақстан бойынша 173 команда ішінен 7-орын (Топ-7) · I дәрежелі диплом. Команда 2026 ICPC Northern Eurasia Finals кезеңіне қатысты.',
              ru: '7-е место из 173 команд Казахстана (топ-7) · Диплом I степени. Команда выступила на 2026 ICPC Northern Eurasia Finals.',
              en: 'Rank 7 of 173 teams in Kazakhstan (Top 7) · First Degree Diploma. The team went on to compete at the 2026 ICPC Northern Eurasia Finals.',
            },
          },
          {
            label: 'secContext',
            body: {
              kz: 'ICPC аймақтық кезеңі — 5 сағаттық командалық жарыс: үш студент бір компьютерде алгоритмдік есептер шығарады, рейтинг шешілген есептер саны мен айыппұл уақыты бойынша анықталады.',
              ru: 'Региональный этап ICPC — 5-часовое командное соревнование: трое студентов за одним компьютером решают алгоритмические задачи, рейтинг определяется числом решённых задач и штрафным временем.',
              en: 'An ICPC regional is a 5-hour team contest: three students share one computer to solve algorithmic problems, ranked by problems solved and penalty time.',
            },
          },
          {
            label: 'secReflection',
            body: {
              kz: 'Толтыруға арналған орын: осы маусымның стратегиясы, есептерді таңдау және командадағы рөлдер туралы өз ойыңызды қосыңыз.',
              ru: 'Место для вашей рефлексии: добавьте выводы о стратегии, выборе задач и ролях в команде в этом сезоне.',
              en: 'Reflection slot: add your own notes on strategy, problem selection and team roles for this season.',
            },
          },
        ],
        stack: ['C++', 'Algorithms', 'Data Structures', 'Teamwork'],
        links: [{ label: 'Codeforces ↗', href: 'https://codeforces.com/profile/adl' }],
      },
    },

    'icpc-2025': {
      kind: 'icpc',
      accent: 'red',
      badge: 'NERC · 166 / 317',
      counter: 'SEASON 2025–2026',
      mediaType: 'svg', // e.g. 'image' with src: './assets/icpc-2025-nerc.jpg'
      src: '',
      poster: '',
      svgKind: 'nerc',
      svgOpts: { tracks: [[20, 68, 'CENTRAL ASIA'], [166, 317, 'OVERALL']] },
      gallery: [
        {
          type: 'svg',
          svgKind: 'nerc',
          svgOpts: { tracks: [[20, 68, 'CENTRAL ASIA'], [166, 317, 'OVERALL']] },
          src: '',
          alt: {
            kz: 'Финал: Орталық Азия 20/68 · Жалпы 166/317',
            ru: 'Финал: Центральная Азия 20/68 · Общий зачёт 166/317',
            en: 'Finals: Central Asia 20/68 · Overall 166/317',
          },
        },
        {
          type: 'svg',
          svgKind: 'seasons',
          svgOpts: { highlight: 1 },
          src: '',
          alt: {
            kz: 'Аймақтық орын динамикасы: 47 → 19 → 7',
            ru: 'Динамика места на региональном этапе: 47 → 19 → 7',
            en: 'Regional rank trajectory: 47 → 19 → 7',
          },
        },
      ],
      caption: {
        kz: 'TORNADO++ · Солтүстік Еуразия финалы · 2025–2026',
        ru: 'TORNADO++ · Финал Северной Евразии · 2025–2026',
        en: 'TORNADO++ · Northern Eurasia Finals · 2025–2026',
      },
      details: {
        title: 'The 2025 ICPC Northern Eurasia Finals',
        meta: {
          kz: 'TORNADO++ командасы · Орталық Азия 20 / 68 · Жалпы 166 / 317',
          ru: 'Команда TORNADO++ · Центральная Азия 20 / 68 · Общий зачёт 166 / 317',
          en: 'Team TORNADO++ · Central Asia 20 / 68 · Overall 166 / 317',
        },
        sections: [
          {
            label: 'secTeam',
            body: {
              kz: 'TORNADO++ — үш адамнан тұратын университет командасы.',
              ru: 'TORNADO++ — университетская команда из трёх человек.',
              en: 'TORNADO++ — a three-person university team.',
            },
          },
          {
            label: 'secResult',
            highlight: true,
            body: {
              kz: 'Аймақтық кезең (Қазақстан): 19-орын · II дәрежелі диплом. Финал: Орталық Азия бойынша 20/68 орын · Жалпы есеп (Солтүстік Еуразия финалы): 317 команда ішінен 166-орын.',
              ru: 'Региональный этап (Казахстан): 19-е место · Диплом II степени. Финал: 20-е из 68 в Центральной Азии · Общий зачёт (Финал Северной Евразии): 166 из 317 команд.',
              en: 'Regional (Kazakhstan): Rank 19 · Second Degree Diploma. Finals: 20 of 68 in Central Asia · Overall (Northern Eurasia Finals): 166 of 317 teams.',
            },
          },
          {
            label: 'secContext',
            body: {
              kz: 'Солтүстік Еуразия финалы (NERC) аймақтық кезеңдерден іріктелген ең мықты университет командаларын жинайды.',
              ru: 'Финал Северной Евразии (NERC) собирает сильнейшие университетские команды, прошедшие отбор на региональных этапах.',
              en: 'The Northern Eurasia Finals (NERC) bring together the strongest university teams that qualified through regional contests.',
            },
          },
          {
            label: 'secReflection',
            body: {
              kz: 'Толтыруға арналған орын: финалдан алған тәжірибеңізді және келесі маусымға дайындықты сипаттаңыз.',
              ru: 'Место для вашей рефлексии: опишите опыт финала и то, как он повлиял на подготовку к следующему сезону.',
              en: 'Reflection slot: describe what the finals taught you and how it shaped preparation for the next season.',
            },
          },
        ],
        stack: ['C++', 'Graphs', 'Dynamic Programming', 'Teamwork'],
        links: [{ label: 'Codeforces ↗', href: 'https://codeforces.com/profile/adl' }],
      },
    },

    'icpc-2024': {
      kind: 'icpc',
      accent: 'red',
      badge: 'ICPC · RANK 47 · III',
      counter: 'SEASON 2024–2025',
      mediaType: 'svg', // e.g. 'image' with src: './assets/icpc-2024.jpg'
      src: '',
      poster: '',
      svgKind: 'seasons',
      svgOpts: { highlight: 0 },
      gallery: [
        {
          type: 'svg',
          svgKind: 'seasons',
          svgOpts: { highlight: 0 },
          src: '',
          alt: {
            kz: 'Аймақтық орын динамикасы: 47 → 19 → 7',
            ru: 'Динамика места на региональном этапе: 47 → 19 → 7',
            en: 'Regional rank trajectory: 47 → 19 → 7',
          },
        },
      ],
      caption: {
        kz: 'KAY · III дәрежелі диплом · 2024–2025',
        ru: 'KAY · Диплом III степени · 2024–2025',
        en: 'KAY · Third Degree Diploma · 2024–2025',
      },
      details: {
        title: 'The 2024 ICPC Kazakhstan Regional Contest',
        meta: {
          kz: 'KAY командасы · 47-орын · III дәрежелі диплом',
          ru: 'Команда KAY · 47-е место · Диплом III степени',
          en: 'Team KAY · Rank 47 · Third Degree Diploma',
        },
        sections: [
          {
            label: 'secTeam',
            body: {
              kz: 'KAY — университеттегі бірінші оқу жылындағы команда (2024–2025).',
              ru: 'KAY — команда первого университетского года (2024–2025).',
              en: 'KAY — the team from the first university year (2024–2025).',
            },
          },
          {
            label: 'secResult',
            highlight: true,
            body: {
              kz: '47-орын · III дәрежелі диплом.',
              ru: '47-е место · Диплом III степени.',
              en: 'Rank 47 · Third Degree Diploma.',
            },
          },
          {
            label: 'secContext',
            body: {
              kz: 'Келесі маусымдардағы аймақтық орын динамикасы: 47 → 19 → 7.',
              ru: 'Динамика места на региональном этапе по сезонам: 47 → 19 → 7.',
              en: 'Regional rank trajectory across seasons: 47 → 19 → 7.',
            },
          },
          {
            label: 'secReflection',
            body: {
              kz: 'Толтыруға арналған орын: алғашқы маусымнан алған негізгі сабақтарыңызды қосыңыз.',
              ru: 'Место для вашей рефлексии: добавьте главные выводы первого сезона.',
              en: 'Reflection slot: add the key lessons from your first season.',
            },
          },
        ],
        stack: ['C++', 'Algorithms'],
        links: [{ label: 'Codeforces ↗', href: 'https://codeforces.com/profile/adl' }],
      },
    },
  };

  /* ==========================================================================
     1. TRILINGUAL DICTIONARY (KZ / RU / EN)
     ========================================================================== */

  const LANG_HTML_MAP = { kz: 'kk', ru: 'ru', en: 'en' };

  const I18N = {
    en: {
      pageTitle: 'Adilet Sergazyuly — CS @ KBTU · AI/ML & ICPC',
      skipLink: 'Skip to main content',
      brandName: 'Adilet S.',
      navProjects: 'Projects',
      navAchievements: 'Achievements',
      navNotes: 'Notes',
      navContact: 'Contact',
      themeToggleText: 'Switch Theme (Dark / Light)',
      themeAriaToLight: 'Switch to light mode',
      themeAriaToDark: 'Switch to dark mode',
      heroBadge: "KBTU · CS / IS '28 · OPEN TO ML INTERNSHIPS",
      heroTitle: 'CS @ KBTU — AI/ML Systems & Competitive Programming',
      heroSubtitle:
        'ICPC Kazakhstan Rank 7 / 173 (1st Degree Diploma, Northern Eurasia Finals). Building machine learning pipelines and writing about algorithms & deep learning.',
      heroCtaPrimary: 'Selected Projects',
      heroCtaSecondary: 'Download CV (PDF)',
      metaEduLabel: 'PROGRAM',
      metaEduValue: 'BSc CS in Information Systems (2024–2028)',
      metaFocusLabel: 'FOCUS',
      metaFocusValue: 'ML Pipelines · Algorithms · Systems',
      metaLocLabel: 'BASE',
      metaLocValue: 'Almaty, Kazakhstan (UTC+5)',
      stageNames: ['NEURAL GRAPH', 'LOSS LANDSCAPE', 'ALGORITHMIC LATTICE', 'CALM CONSTELLATION'],
      projectsEyebrow: '01 / SELECTED PROJECTS',
      projectsHeading: 'Selected Engineering & ML Systems',
      projectsLead: 'Structured engineering case studies spanning tabular ML modeling and relational systems design.',
      labelProblem: 'PROBLEM',
      labelSolution: 'ENGINEERING SOLUTION',
      labelResult: 'RESULT / METRICS',
      caseStudyBtn: 'Case Study',
      p1Num: '01 / ML PIPELINE',
      p1Title: 'Telco Customer Churn Prediction',
      p1Problem: 'Imbalanced churn data: raw accuracy hides false negatives, so at-risk subscribers go unnoticed.',
      p1Solution: 'Leak-free Scikit-learn pipeline, tenure and billing-ratio features, stratified CV over LightGBM and baselines.',
      p1Badge: 'Intro to ML',
      p2Num: '02 / SYSTEMS & OOP',
      p2Title: 'University Subject Registration System',
      p2Problem: 'Enrollment must enforce prerequisites, credit caps, schedule conflicts and seat limits without overbooking.',
      p2Solution: 'Modular OOP domain layer in Java backed by normalized PostgreSQL tables and transactional seat checks.',
      p2Metric1: 'Zero Double-Booking',
      p2Metric2: 'OOP in Java',
      achEyebrow: '02 / ACHIEVEMENTS & STACK',
      achHeading: 'Competitive Programming & Technical Stack',
      icpcBadge: 'NORTHERN EURASIA FINALS',
      icpcHeadline: 'Rank 7 / 173 Teams · 1st Degree Diploma · Northern Eurasia Finals',
      icpcHint: 'Hover a season to preview · Click to open details',
      teamLabel: 'Team',
      icpc2026Result: 'Rank 7 / 173 teams · First Degree Diploma',
      icpc2025Result:
        '20 of 68 in Central Asia · Overall (Northern Eurasia Finals): 166 of 317 teams · Regional Rank 19 (2nd Degree Diploma)',
      icpc2024Result: 'Rank 47 · Third Degree Diploma',
      stackCol1: 'ML & Data',
      stackCol2: 'Languages',
      stackCol3: 'Systems & Tools',
      stackNextFocus: 'Next Focus: Deep Learning, RL, Computer Vision',
      courseworkSummary: 'KBTU Core Coursework & Education (2024–2028)',
      courseworkToggle: 'Expand syllabus',
      eduKbtuName: 'Kazakh-British Technical University (KBTU)',
      eduKbtuDesc: 'Bachelor of Computer Science in Information Systems · Almaty, Kazakhstan',
      eduLyceumName: 'Shaltay Smagulov Specialized Lyceum',
      eduLyceumDesc: 'High School · Almaty, Kazakhstan',
      subjMath: 'Mathematics',
      subjCs: 'Computer Science Basics',
      subjProg: 'Programming & Data',
      notesEyebrow: '03 / LATEST NOTES',
      notesHeading: 'Technical Notes & Write-ups',
      notesNotice: 'Technical notes and articles are written in English.',
      readNoteBtn: 'Read note →',
      contactEyebrow: '04 / ABOUT & CONTACT',
      contactHeading: 'Let’s connect on ML internships, systems, or algorithms.',
      contactBio:
        'I am Adilet Sergazyuly, a BSc Computer Science student at KBTU (2024–2028) focused on machine learning pipelines, competitive programming, and mathematical foundations. Combining ICPC problem-solving discipline with applied ML engineering.',
      contactInterests:
        'Interests: Algorithmic problem solving · Learning languages (Kazakh C2 · Russian B2 · English B1 · Chinese A1) · Mountain hiking',
      copyEmailLabel: 'COPY EMAIL',
      copyEmailAction: 'Copy ↗',
      footerCopy: '© 2026 Adilet Sergazyuly · KBTU',
      privacyBtn: 'Privacy Notice',
      vfHint: 'CLICK TO EXPAND ↗',
      mediaPending: 'MEDIA SLOT · SVG FALLBACK',
      modalClose: 'Close',
      slidePrev: 'Previous slide',
      slideNext: 'Next slide',
      slideGoTo: 'Go to slide',
      secProblem: 'Problem',
      secArchitecture: 'Architecture',
      secDecisions: 'Key Decisions',
      secMetrics: 'Metrics',
      secTeam: 'Team',
      secResult: 'Result',
      secContext: 'Contest Context',
      secReflection: 'What I Learned',
      kickerProject: 'CASE STUDY',
      kickerIcpc: 'ICPC RECORD',
      toastCopied: 'Copied!',
      toastCopyFailed: 'Email: 4d1let0@gmail.com',
      toastCvPlaceholder: 'Add cv.pdf next to index.html to enable CV download.',
      toastTelegramPlaceholder: 'Add your Telegram link in index.html when ready.',
      privacyTitle: 'Privacy & Static Architecture Notice',
      privacyMeta: 'ZERO TRACKING · 100% STATIC CLIENT-SIDE',
      privacyParagraphs: [
        'This portfolio runs entirely as a static client-side site with zero backend database, zero analytics trackers, and zero advertising cookies.',
        'Your browser localStorage is used strictly to remember two local UI preferences: selected color theme (portfolio_theme) and interface language (portfolio_lang).',
        'No private personal identifiers or academic records are published on this site.',
      ],
    },

    ru: {
      pageTitle: 'Адилет Сергазыулы — КБТУ · AI/ML и ICPC',
      skipLink: 'Перейти к основному содержанию',
      brandName: 'Adilet S.',
      navProjects: 'Проекты',
      navAchievements: 'Достижения',
      navNotes: 'Заметки',
      navContact: 'Контакты',
      themeToggleText: 'Сменить тему (Тёмная / Светлая)',
      themeAriaToLight: 'Включить светлую тему',
      themeAriaToDark: 'Включить тёмную тему',
      heroBadge: "KBTU · CS / IS '28 · ОТКРЫТ К ML-СТАЖИРОВКАМ",
      heroTitle: 'CS @ KBTU — AI/ML-системы и олимпиадное программирование',
      heroSubtitle:
        '7-е место в Казахстане на ICPC из 173 команд (Диплом I степени, Финал Северной Евразии). Разрабатываю ML-пайплайны и пишу об алгоритмах и глубоком обучении.',
      heroCtaPrimary: 'Избранные проекты',
      heroCtaSecondary: 'Скачать CV (PDF)',
      metaEduLabel: 'ПРОГРАММА',
      metaEduValue: 'Бакалавр CS в ИС (2024–2028)',
      metaFocusLabel: 'ФОКУС',
      metaFocusValue: 'ML-пайплайны · Алгоритмы · Системы',
      metaLocLabel: 'ЛОКАЦИЯ',
      metaLocValue: 'Алматы, Казахстан (UTC+5)',
      stageNames: ['НЕЙРОННЫЙ ГРАФ', 'ЛАНДШАФТ ПОТЕРЬ', 'АЛГОРИТМИЧЕСКАЯ РЕШЁТКА', 'СПОКОЙНОЕ СОЗВЕЗДИЕ'],
      projectsEyebrow: '01 / ИЗБРАННЫЕ ПРОЕКТЫ',
      projectsHeading: 'Инженерные и ML-проекты',
      projectsLead: 'Инженерные кейсы: табличные ML-пайплайны и транзакционные бэкенд-системы.',
      labelProblem: 'ЗАДАЧА',
      labelSolution: 'ИНЖЕНЕРНОЕ РЕШЕНИЕ',
      labelResult: 'РЕЗУЛЬТАТ / МЕТРИКИ',
      caseStudyBtn: 'Разбор кейса',
      p1Num: '01 / ML-ПАЙПЛАЙН',
      p1Title: 'Telco Customer Churn Prediction',
      p1Problem: 'Дисбаланс классов: обычная accuracy скрывает ложноотрицательные ошибки, и уходящие абоненты остаются незамеченными.',
      p1Solution: 'Пайплайн Scikit-learn без утечек, признаки стажа и платежей, стратифицированная CV на LightGBM и базовых моделях.',
      p1Badge: 'Intro to ML',
      p2Num: '02 / СИСТЕМЫ И ООП',
      p2Title: 'University Subject Registration System',
      p2Problem: 'Запись должна учитывать пререквизиты, лимит кредитов, конфликты расписания и число мест без овербукинга.',
      p2Solution: 'Модульный ООП-слой на Java, нормализованная схема PostgreSQL и транзакционная проверка мест.',
      p2Metric1: 'Защита от овербукинга',
      p2Metric2: 'ООП на Java',
      achEyebrow: '02 / ДОСТИЖЕНИЯ И СТЕК',
      achHeading: 'Олимпиадное программирование и технический стек',
      icpcBadge: 'ФИНАЛ СЕВЕРНОЙ ЕВРАЗИИ',
      icpcHeadline: '7-е место из 173 команд · Диплом I степени · Финал Северной Евразии',
      icpcHint: 'Наведите на сезон для превью · Нажмите, чтобы открыть детали',
      teamLabel: 'Команда',
      icpc2026Result: '7-е место из 173 команд · Диплом I степени',
      icpc2025Result:
        '20-е из 68 в Центральной Азии · Общий зачёт (Финал Северной Евразии): 166 из 317 команд · 19-е в регионе (Диплом II степени)',
      icpc2024Result: '47-е место · Диплом III степени',
      stackCol1: 'ML и данные',
      stackCol2: 'Языки программирования',
      stackCol3: 'Системы и инструменты',
      stackNextFocus: 'Следующий фокус: Deep Learning, RL, Computer Vision',
      courseworkSummary: 'Ключевые курсы КБТУ и образование (2024–2028)',
      courseworkToggle: 'Раскрыть список',
      eduKbtuName: 'Казахстанско-Британский Технический Университет (КБТУ)',
      eduKbtuDesc: 'Бакалавр CS по специальности «Информационные системы» · Алматы, Казахстан',
      eduLyceumName: 'Специализированный лицей имени Шалтая Смагулова',
      eduLyceumDesc: 'Среднее образование · Алматы, Казахстан',
      subjMath: 'Математика',
      subjCs: 'Основы Computer Science',
      subjProg: 'Программирование и данные',
      notesEyebrow: '03 / ПОСЛЕДНИЕ ЗАМЕТКИ',
      notesHeading: 'Технические заметки и разборы',
      notesNotice: 'Технические заметки и статьи пишутся на английском языке.',
      readNoteBtn: 'Читать заметку →',
      contactEyebrow: '04 / О СЕБЕ И КОНТАКТЫ',
      contactHeading: 'Открыт к общению по ML-стажировкам, системам и алгоритмам.',
      contactBio:
        'Меня зовут Адилет Сергазыулы, я студент Computer Science в КБТУ (2024–2028). Совмещаю алгоритмическую подготовку ICPC и математическую базу с разработкой прикладных ML-пайплайнов.',
      contactInterests:
        'Интересы: решение алгоритмических задач · изучение языков (казахский C2 · русский B2 · английский B1 · китайский A1) · горный туризм',
      copyEmailLabel: 'СКОПИРОВАТЬ EMAIL',
      copyEmailAction: 'Копировать ↗',
      footerCopy: '© 2026 Адилет Сергазыулы · КБТУ',
      privacyBtn: 'Конфиденциальность',
      vfHint: 'НАЖМИТЕ, ЧТОБЫ РАСКРЫТЬ ↗',
      mediaPending: 'СЛОТ МЕДИА · SVG-ЗАГЛУШКА',
      modalClose: 'Закрыть',
      slidePrev: 'Предыдущий слайд',
      slideNext: 'Следующий слайд',
      slideGoTo: 'Перейти к слайду',
      secProblem: 'Задача',
      secArchitecture: 'Архитектура',
      secDecisions: 'Ключевые решения',
      secMetrics: 'Метрики',
      secTeam: 'Команда',
      secResult: 'Результат',
      secContext: 'Контекст соревнования',
      secReflection: 'Чему научился',
      kickerProject: 'РАЗБОР КЕЙСА',
      kickerIcpc: 'ICPC · ЗАПИСЬ',
      toastCopied: 'Copied!',
      toastCopyFailed: 'Email: 4d1let0@gmail.com',
      toastCvPlaceholder: 'Добавьте файл cv.pdf рядом с index.html для скачивания резюме.',
      toastTelegramPlaceholder: 'Укажите свою ссылку Telegram в index.html, когда будете готовы.',
      privacyTitle: 'Уведомление о конфиденциальности',
      privacyMeta: 'БЕЗ ТРЕКИНГА · 100% СТАТИЧЕСКИЙ САЙТ',
      privacyParagraphs: [
        'Этот сайт-портфолио работает полностью на стороне клиента без бэкенда, баз данных, систем аналитики и рекламных cookie.',
        'Хранилище localStorage используется исключительно для сохранения выбранной темы оформления (portfolio_theme) и языка интерфейса (portfolio_lang).',
        'На сайте не публикуются закрытые персональные идентификаторы или учебные ведомости.',
      ],
    },

    kz: {
      pageTitle: 'Әділет Серғазыұлы — ҚБТУ · AI/ML және ICPC',
      skipLink: 'Негізгі мазмұнға өту',
      brandName: 'Adilet S.',
      navProjects: 'Жобалар',
      navAchievements: 'Жетістіктер',
      navNotes: 'Жазбалар',
      navContact: 'Байланыс',
      themeToggleText: 'Тақырыпты ауыстыру (Қараңғы / Жарық)',
      themeAriaToLight: 'Жарық режимге ауыстыру',
      themeAriaToDark: 'Қараңғы режимге ауыстыру',
      heroBadge: "ҚБТУ · CS / IS '28 · ML-ТАҒЫЛЫМДАМАҒА АШЫҚ",
      heroTitle: 'ҚБТУ CS — AI/ML жүйелері және спорттық бағдарламалау',
      heroSubtitle:
        'ICPC Қазақстан бойынша 173 команда арасынан 7-орын (I дәрежелі диплом, Солтүстік Еуразия финалы). Машиналық оқыту жүйелерін құрып, алгоритмдер мен терең оқыту туралы жазамын.',
      heroCtaPrimary: 'Таңдаулы жобалар',
      heroCtaSecondary: 'CV жүктеу (PDF)',
      metaEduLabel: 'БАҒДАРЛАМА',
      metaEduValue: 'Ақпараттық жүйелер бакалавры (2024–2028)',
      metaFocusLabel: 'БАҒЫТ',
      metaFocusValue: 'ML-пайплайндар · Алгоритмдер · Жүйелер',
      metaLocLabel: 'ОРНАЛАСУЫ',
      metaLocValue: 'Алматы, Қазақстан (UTC+5)',
      stageNames: ['НЕЙРОНДЫҚ ГРАФ', 'ШЫҒЫН ЛАНДШАФТЫ', 'АЛГОРИТМДІК ТОР', 'ТЫНЫШ ШОҚЖҰЛДЫЗ'],
      projectsEyebrow: '01 / ТАҢДАУЛЫ ЖОБАЛАР',
      projectsHeading: 'Инженерлік және ML жобалар',
      projectsLead: 'Кестелік ML модельдеу және реляциялық жүйелер архитектурасы бойынша инженерлік кейстер.',
      labelProblem: 'МӘСЕЛЕ',
      labelSolution: 'ИНЖЕНЕРЛІК ШЕШІМ',
      labelResult: 'НӘТИЖЕ / МЕТРИКАЛАР',
      caseStudyBtn: 'Толық талдау',
      p1Num: '01 / ML-ПАЙПЛАЙН',
      p1Title: 'Telco Customer Churn Prediction',
      p1Problem: 'Кластар теңгерімсіз: жай accuracy жалған теріс қателерді жасырады, кететін абоненттер байқалмай қалады.',
      p1Solution: 'Деректер ағып кетпейтін Scikit-learn пайплайны, мерзім мен төлем белгілері, LightGBM-де стратификацияланған CV.',
      p1Badge: 'Intro to ML',
      p2Num: '02 / ЖҮЙЕЛЕР ЖӘНЕ ООП',
      p2Title: 'University Subject Registration System',
      p2Problem: 'Тіркелу пререквизиттерді, кредит шегін, кесте қақтығысын және орын санын қос брондаусыз тексеруі тиіс.',
      p2Solution: 'Java-дағы модульдік ООП қабаты, нормализацияланған PostgreSQL схемасы және транзакциялық орын тексерісі.',
      p2Metric1: 'Қос брондауға жол жоқ',
      p2Metric2: 'Java ООП',
      achEyebrow: '02 / ЖЕТІСТІКТЕР ЖӘНЕ СТЕК',
      achHeading: 'Спорттық бағдарламалау және техникалық стек',
      icpcBadge: 'СОЛТҮСТІК ЕУРАЗИЯ ФИНАЛЫ',
      icpcHeadline: '173 команда арасынан 7-орын · I дәрежелі диплом · Солтүстік Еуразия финалы',
      icpcHint: 'Алдын ала қарау үшін маусымға меңзерді апарыңыз · Толығырақ ашу үшін басыңыз',
      teamLabel: 'Команда',
      icpc2026Result: '173 команда арасынан 7-орын · I дәрежелі диплом',
      icpc2025Result:
        'Орталық Азия бойынша 20/68 орын · Жалпы есеп (Солтүстік Еуразия финалы): 317 команда ішінен 166-орын · Аймақтық 19-орын (II дәрежелі диплом)',
      icpc2024Result: '47-орын · III дәрежелі диплом',
      stackCol1: 'ML және деректер',
      stackCol2: 'Бағдарламалау тілдері',
      stackCol3: 'Жүйелер және құралдар',
      stackNextFocus: 'Келесі бағыт: Deep Learning, RL, Computer Vision',
      courseworkSummary: 'ҚБТУ негізгі пәндері және білім (2024–2028)',
      courseworkToggle: 'Тізімді ашу',
      eduKbtuName: 'Қазақ-Британ Техникалық Университеті (ҚБТУ)',
      eduKbtuDesc: 'Ақпараттық жүйелер бойынша компьютерлік ғылымдар бакалавры · Алматы, Қазақстан',
      eduLyceumName: 'Шалтай Смағұлов атындағы мамандандырылған лицей-интернат',
      eduLyceumDesc: 'Орта білім · Алматы, Қазақстан',
      subjMath: 'Математика',
      subjCs: 'Компьютерлік ғылымдар негіздері',
      subjProg: 'Бағдарламалау және деректер',
      notesEyebrow: '03 / СОҢҒЫ ЖАЗБАЛАР',
      notesHeading: 'Техникалық жазбалар мен талдаулар',
      notesNotice: 'Техникалық жазбалар мен мақалалар ағылшын тілінде жазылады.',
      readNoteBtn: 'Жазбаны оқу →',
      contactEyebrow: '04 / ӨЗІМ ТУРАЛЫ ЖӘНЕ БАЙЛАНЫС',
      contactHeading: 'ML тағылымдама, жүйелер немесе алгоритмдер бойынша байланысайық.',
      contactBio:
        'Мен Әділет Серғазыұлы, ҚБТУ-дың Computer Science студентімін (2024–2028). ICPC алгоритмдік тәртібі мен математикалық негізді қолданбалы ML инженериясымен ұштастырамын.',
      contactInterests:
        'Қызығушылықтар: алгоритмдік есептер шығару · тіл үйрену (қазақ C2 · орыс B2 · ағылшын B1 · қытай A1) · тауға серуендеу',
      copyEmailLabel: 'EMAIL КӨШІРУ',
      copyEmailAction: 'Көшіру ↗',
      footerCopy: '© 2026 Әділет Серғазыұлы · ҚБТУ',
      privacyBtn: 'Құпиялылық',
      vfHint: 'АШУ ҮШІН БАСЫҢЫЗ ↗',
      mediaPending: 'МЕДИА ОРНЫ · SVG СЫЗБАСЫ',
      modalClose: 'Жабу',
      slidePrev: 'Алдыңғы слайд',
      slideNext: 'Келесі слайд',
      slideGoTo: 'Слайдқа өту',
      secProblem: 'Мәселе',
      secArchitecture: 'Архитектура',
      secDecisions: 'Негізгі шешімдер',
      secMetrics: 'Метрикалар',
      secTeam: 'Команда',
      secResult: 'Нәтиже',
      secContext: 'Жарыс контексті',
      secReflection: 'Не үйрендім',
      kickerProject: 'КЕЙС ТАЛДАУЫ',
      kickerIcpc: 'ICPC · ЖАЗБА',
      toastCopied: 'Copied!',
      toastCopyFailed: 'Email: 4d1let0@gmail.com',
      toastCvPlaceholder: 'Резюмені жүктеу үшін index.html жанына cv.pdf файлын қосыңыз.',
      toastTelegramPlaceholder: 'Дайын болған кезде index.html ішіне Telegram сілтемесін қосыңыз.',
      privacyTitle: 'Құпиялылық туралы хабарлама',
      privacyMeta: 'ТРЕКИНГСІЗ · 100% СТАТИКАЛЫҚ САЙТ',
      privacyParagraphs: [
        'Бұл портфолио серверлік дерекқорсыз, аналитикалық трекерлерсіз және жарнамалық cookie файлдарынсыз толықтай клиент жағында жұмыс істейді.',
        'Браузердің localStorage жады тек екі баптауды сақтау үшін қолданылады: түстік тақырып (portfolio_theme) және интерфейс тілі (portfolio_lang).',
        'Сайтта жеке сәйкестендіру нөмірлері немесе академиялық бағалар жарияланбайды.',
      ],
    },
  };

  /* English-only technical notes (WCAG 3.1.2: rendered with lang="en") */
  const NOTES_DATA = {
    'icpc-2026-breakdown': {
      kicker: 'SAMPLE NOTE · ICPC · 5 MIN READ',
      title: 'ICPC 2026 Problem Breakdown: Reading Constraints Before Coding',
      meta: '2026-12-06 · Competitive Programming · C++',
      sections: [
        {
          heading: 'Operation Budget First',
          paragraphs: [
            'During a five-hour ICPC regional contest, translating input limits into a rough 10^8 operations-per-second budget prevents spending twenty minutes implementing an algorithm whose asymptotic class cannot pass.',
          ],
        },
        {
          heading: 'Constraint-to-Complexity Map',
          paragraphs: [
            'When N <= 20, exponential state compression (O(2^N * N) bitmask DP or meet-in-the-middle) is viable. When N <= 2000 to 5000, quadratic DP or all-pairs transitions usually fit comfortably within 1–2 seconds.',
            'Once N reaches 10^5 or 2 * 10^5, the intended solution almost always lives in O(N log N) or O(N): sorting with two pointers, prefix sums, Fenwick/segment trees, binary search on the answer, or linear graph traversals.',
          ],
        },
        {
          heading: 'Sample Note Disclaimer',
          paragraphs: [
            'This is a starter Sample Note prepared for the portfolio blog foundation and ready to be expanded with full contest problem walkthroughs.',
          ],
        },
      ],
    },
    'tabular-feature-engineering': {
      kicker: 'SAMPLE NOTE · ML · 6 MIN READ',
      title: 'Feature Engineering for Tabular Data & Imbalanced Churn',
      meta: '2026-11-28 · Machine Learning · Python & LightGBM',
      sections: [
        {
          heading: 'Why Ratios Beat Raw Columns',
          paragraphs: [
            'Gradient boosted trees split orthogonally along individual axes, which makes diagonal relationships—such as MonthlyCharges divided by tenure—harder to approximate cleanly with shallow trees.',
            'Explicitly materializing domain ratios and tenure buckets often improves both convergence speed and calibration stability across cross-validation folds.',
          ],
        },
        {
          heading: 'Avoiding Preprocessing Leakage',
          paragraphs: [
            'Computing target encodings, scalers, or missing-value medians before splitting train and validation folds leaks validation statistics into training. Always wrap transformers inside fold-scoped pipelines.',
          ],
        },
        {
          heading: 'Sample Note Disclaimer',
          paragraphs: [
            'This is a starter Sample Note created for the ML notes section and ready for experimental charts and code snippets.',
          ],
        },
      ],
    },
    'linear-algebra-gd': {
      kicker: 'SAMPLE NOTE · MATH · 4 MIN READ',
      title: 'Linear Algebra & Conditioning Behind Gradient Descent',
      meta: '2026-11-15 · Mathematics · Optimization',
      sections: [
        {
          heading: 'Curvature and Condition Number',
          paragraphs: [
            'For a smooth convex quadratic objective, the Hessian matrix encodes curvature along each principal eigenvector. When the ratio between largest and smallest eigenvalues (the condition number) is large, level sets stretch into narrow valleys.',
            'A step size small enough to remain stable along the steepest eigenvector crawls slowly along the flattest direction—producing classic zig-zag oscillations.',
          ],
        },
        {
          heading: 'Why Feature Scaling Matters',
          paragraphs: [
            'Standardizing input features rescales the columns of the design matrix so singular values cluster more tightly, directly shrinking the Hessian condition number and allowing larger, steadier gradient steps.',
          ],
        },
        {
          heading: 'Sample Note Disclaimer',
          paragraphs: ['This is a starter Sample Note ready to be extended with proofs and visual matrix plots.'],
        },
      ],
    },
  };

  /* ==========================================================================
     2. STATE, SAFE STORAGE & SECURITY HELPERS
     ========================================================================== */

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  let currentLang = 'kz';
  let currentTheme = 'dark';
  let toastTimer = null;
  let lenis = null;
  let stage = null; // Three.js plexus controller
  let currentStageIndex = 0;

  function readStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_) {
      /* Storage may be blocked (private mode / file://) — ignore */
    }
  }

  function dict() {
    return I18N[currentLang] || I18N.en;
  }

  /* Resolve { kz, ru, en } objects (or plain strings) for the active language */
  function tr(value) {
    if (value == null) return '';
    if (typeof value === 'string') return value;
    return value[currentLang] || value.en || '';
  }

  /* Allowlist for links rendered from data: only https: and mailto: */
  function safeHref(url) {
    if (typeof url !== 'string' || !url.trim()) return '';
    try {
      const parsed = new URL(url, window.location.href);
      return parsed.protocol === 'https:' || parsed.protocol === 'mailto:' ? parsed.href : '';
    } catch (_) {
      return '';
    }
  }

  /* Allowlist for media: same-origin relative paths with known extensions only */
  function safeMediaSrc(src) {
    if (typeof src !== 'string') return '';
    const value = src.trim();
    if (!value || value.indexOf('..') !== -1) return '';
    return /^(\.\/|\/)?[A-Za-z0-9_\-./]+\.(jpe?g|png|webp|avif|gif|mp4|webm)$/i.test(value) ? value : '';
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function clearNode(node) {
    while (node && node.firstChild) node.removeChild(node.firstChild);
  }

  /* ==========================================================================
     3. SVG FALLBACK CHARTS (built with createElementNS — no HTML strings)
     ========================================================================== */

  const SVG_NS = 'http://www.w3.org/2000/svg';

  function svgEl(tag, attrs, parent) {
    const node = document.createElementNS(SVG_NS, tag);
    Object.keys(attrs || {}).forEach((key) => node.setAttribute(key, String(attrs[key])));
    if (parent) parent.appendChild(node);
    return node;
  }

  function svgText(parent, x, y, text, cls, anchor) {
    const node = svgEl('text', { x, y, class: cls || 'msvg-text', 'text-anchor': anchor || 'start' }, parent);
    node.textContent = text;
    return node;
  }

  const FALLBACK_DRAWERS = {
    roc(svg) {
      svgEl('line', { x1: 40, y1: 170, x2: 290, y2: 170, class: 'msvg-axis' }, svg);
      svgEl('line', { x1: 40, y1: 170, x2: 40, y2: 20, class: 'msvg-axis' }, svg);
      svgEl('line', { x1: 40, y1: 170, x2: 290, y2: 20, class: 'msvg-dash' }, svg);
      svgEl('path', { d: 'M40 170 C 52 92, 104 44, 290 24', class: 'msvg-accent', fill: 'none' }, svg);
      svgEl('circle', { cx: 86, cy: 66, r: 3.5, class: 'msvg-fill-accent' }, svg);
      svgEl('circle', { cx: 86, cy: 66, r: 8, class: 'msvg-accent', fill: 'none', 'stroke-opacity': 0.5 }, svg);
      svgText(svg, 98, 62, 'τ*', 'msvg-text msvg-text--accent');
      svgText(svg, 50, 34, 'ROC', 'msvg-text');
      svgText(svg, 286, 186, 'FPR', 'msvg-text', 'end');
      svgText(svg, 34, 26, 'TPR', 'msvg-text', 'end');
      svgText(svg, 284, 156, 'AUC = 0.XX (TBD)', 'msvg-text msvg-text--accent', 'end');
    },

    pipeline(svg, opts) {
      const labels = (opts && opts.labels) || ['STEP 1', 'STEP 2', 'STEP 3', 'STEP 4'];
      const w = 60;
      const gap = 18;
      const total = labels.length * w + (labels.length - 1) * gap;
      let x = (320 - total) / 2;
      labels.forEach((label, i) => {
        const last = i === labels.length - 1;
        svgEl('rect', { x, y: 80, width: w, height: 36, class: last ? 'msvg-box msvg-box--accent' : 'msvg-box' }, svg);
        svgText(svg, x + w / 2, 101, label, last ? 'msvg-text msvg-text--accent' : 'msvg-text', 'middle');
        svgText(svg, x + 4, 76, `0${i + 1}`, 'msvg-text');
        if (!last) {
          svgEl('line', { x1: x + w + 2, y1: 98, x2: x + w + gap - 3, y2: 98, class: 'msvg-line' }, svg);
          svgEl('path', { d: `M${x + w + gap - 7} 94 L${x + w + gap - 2} 98 L${x + w + gap - 7} 102`, class: 'msvg-line', fill: 'none' }, svg);
        }
        x += w + gap;
      });
      const start = (320 - total) / 2;
      svgEl('path', { d: `M${start} 136 L${start} 142 L${start + total} 142 L${start + total} 136`, class: 'msvg-dash', fill: 'none' }, svg);
      svgText(svg, 160, 158, (opts && opts.footer) || '', 'msvg-text', 'middle');
    },

    uml(svg) {
      const boxes = [
        { x: 30, y: 28, name: 'Student', field: '+ enroll()' },
        { x: 200, y: 28, name: 'Course', field: '+ prereqs[]' },
        { x: 200, y: 124, name: 'Section', field: '+ capacity' },
        { x: 30, y: 124, name: 'Enrollment', field: '+ commit()', accent: true },
      ];
      svgEl('line', { x1: 75, y1: 76, x2: 75, y2: 124, class: 'msvg-line' }, svg);
      svgEl('line', { x1: 120, y1: 148, x2: 200, y2: 148, class: 'msvg-accent' }, svg);
      svgEl('line', { x1: 245, y1: 76, x2: 245, y2: 124, class: 'msvg-line' }, svg);
      svgEl('line', { x1: 120, y1: 52, x2: 200, y2: 52, class: 'msvg-dash' }, svg);
      svgText(svg, 80, 100, '1..*', 'msvg-text');
      svgText(svg, 250, 100, '1..*', 'msvg-text');
      svgText(svg, 160, 142, 'TX', 'msvg-text msvg-text--accent', 'middle');
      boxes.forEach((b) => {
        svgEl('rect', { x: b.x, y: b.y, width: 90, height: 48, class: b.accent ? 'msvg-box msvg-box--accent' : 'msvg-box' }, svg);
        svgEl('line', { x1: b.x, y1: b.y + 18, x2: b.x + 90, y2: b.y + 18, class: 'msvg-line' }, svg);
        svgText(svg, b.x + 45, b.y + 12, b.name, b.accent ? 'msvg-text msvg-text--accent' : 'msvg-text', 'middle');
        svgText(svg, b.x + 8, b.y + 34, b.field, 'msvg-text');
      });
    },

    rank(svg, opts) {
      const rank = (opts && opts.rank) || 1;
      const total = (opts && opts.total) || 100;
      const bars = 28;
      const bw = 7;
      const startX = 36;
      const hit = Math.min(bars - 1, Math.floor(((rank - 1) / total) * bars));
      svgEl('line', { x1: 30, y1: 170, x2: 296, y2: 170, class: 'msvg-axis' }, svg);
      for (let i = 0; i < bars; i += 1) {
        const h = 120 * Math.pow(1 - i / bars, 1.35) + 8;
        const x = startX + i * (bw + 2.3);
        svgEl('rect', { x, y: 170 - h, width: bw, height: h, class: i === hit ? 'msvg-fill-accent' : 'msvg-bar' }, svg);
      }
      const hx = startX + hit * (bw + 2.3) + bw / 2;
      svgEl('line', { x1: hx, y1: 30, x2: hx, y2: 44, class: 'msvg-accent' }, svg);
      svgText(svg, hx + 6, 34, `RANK ${String(rank).padStart(2, '0')} / ${total}`, 'msvg-text msvg-text--accent');
      svgText(svg, hx + 6, 46, `TOP ${((rank / total) * 100).toFixed(1)}%`, 'msvg-text');
      svgText(svg, 30, 186, 'TEAMS →', 'msvg-text');
    },

    nerc(svg, opts) {
      const tracks = (opts && opts.tracks) || [];
      tracks.forEach((track, i) => {
        const y = 70 + i * 60;
        const pos = 40 + (track[0] / track[1]) * 250;
        svgText(svg, 40, y - 14, `${track[2]} · ${track[0]} / ${track[1]}`, 'msvg-text');
        svgEl('line', { x1: 40, y1: y, x2: 290, y2: y, class: 'msvg-axis' }, svg);
        svgEl('line', { x1: 40, y1: y, x2: pos, y2: y, class: 'msvg-accent' }, svg);
        svgEl('circle', { cx: pos, cy: y, r: 4, class: 'msvg-fill-accent' }, svg);
        svgText(svg, 290, y + 14, String(track[1]), 'msvg-text', 'end');
        svgText(svg, 40, y + 14, '1', 'msvg-text');
      });
      svgText(svg, 160, 186, 'NORTHERN EURASIA FINALS', 'msvg-text', 'middle');
    },

    seasons(svg, opts) {
      const points = [
        { label: '2024', rank: 47 },
        { label: '2025', rank: 19 },
        { label: '2026', rank: 7 },
      ];
      const hi = opts && typeof opts.highlight === 'number' ? opts.highlight : 2;
      const xy = points.map((p, i) => ({ x: 70 + i * 95, y: 34 + (p.rank / 50) * 124, p }));
      svgEl('line', { x1: 40, y1: 170, x2: 290, y2: 170, class: 'msvg-axis' }, svg);
      svgEl('path', { d: `M${xy.map((q) => `${q.x} ${q.y}`).join(' L')}`, class: 'msvg-accent', fill: 'none' }, svg);
      xy.forEach((q, i) => {
        svgEl('line', { x1: q.x, y1: q.y, x2: q.x, y2: 170, class: 'msvg-dash' }, svg);
        svgEl('circle', { cx: q.x, cy: q.y, r: i === hi ? 5 : 3, class: i === hi ? 'msvg-fill-accent' : 'msvg-bar' }, svg);
        svgText(svg, q.x, q.y - 10, `#${q.p.rank}`, i === hi ? 'msvg-text msvg-text--accent' : 'msvg-text', 'middle');
        svgText(svg, q.x, 184, q.p.label, 'msvg-text', 'middle');
      });
      svgText(svg, 44, 26, 'REGIONAL RANK ↑', 'msvg-text');
    },
  };

  function buildFallbackSVG(kind, opts) {
    const svg = svgEl('svg', { viewBox: '0 0 320 200', class: 'media-svg', fill: 'none', 'aria-hidden': 'true', preserveAspectRatio: 'xMidYMid meet' });
    for (let x = 0; x <= 320; x += 40) svgEl('line', { x1: x, y1: 0, x2: x, y2: 200, class: 'msvg-grid' }, svg);
    for (let y = 0; y <= 200; y += 40) svgEl('line', { x1: 0, y1: y, x2: 320, y2: y, class: 'msvg-grid' }, svg);
    (FALLBACK_DRAWERS[kind] || FALLBACK_DRAWERS.rank)(svg, opts || {});
    return svg;
  }

  /* Build a media node: <img> | <video> | inline SVG fallback (if src empty or fails) */
  function buildMediaNode(item, context) {
    const type = item.type || 'svg';
    const src = safeMediaSrc(item.src);
    const wantsFile = type === 'image' || type === 'video';

    const fallback = () => {
      const wrap = el('div');
      wrap.style.width = '100%';
      wrap.style.height = '100%';
      wrap.appendChild(buildFallbackSVG(item.svgKind, item.svgOpts));
      if (wantsFile) wrap.appendChild(el('span', 'media-pending', dict().mediaPending));
      return wrap;
    };

    if (type === 'image' && src) {
      const img = document.createElement('img');
      img.alt = tr(item.alt);
      img.decoding = 'async';
      img.loading = context === 'preview' ? 'eager' : 'lazy';
      img.addEventListener('error', () => img.replaceWith(fallback()), { once: true });
      img.src = src;
      return img;
    }

    if (type === 'video' && src) {
      const video = document.createElement('video');
      video.playsInline = true;
      video.setAttribute('playsinline', '');
      const poster = safeMediaSrc(item.poster);
      if (poster) video.poster = poster;
      if (context === 'preview') {
        video.muted = true;
        video.defaultMuted = true;
        video.setAttribute('muted', '');
        video.loop = true;
        video.autoplay = true;
        video.preload = 'auto';
      } else {
        video.controls = true;
        video.preload = 'metadata';
      }
      video.setAttribute('aria-label', tr(item.alt));
      video.addEventListener('error', () => video.replaceWith(fallback()), { once: true });
      video.src = src;
      if (context === 'preview') {
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === 'function') playPromise.catch(() => {});
      }
      return video;
    }

    return fallback();
  }

  function pauseMediaIn(container) {
    if (!container) return;
    container.querySelectorAll('video').forEach((v) => {
      try {
        v.pause();
      } catch (_) {
        /* ignore */
      }
    });
  }

  /* ==========================================================================
     4. THEME & LANGUAGE ENGINE
     ========================================================================== */

  function detectInitialLang() {
    const saved = readStorage('portfolio_lang');
    if (saved && I18N[saved]) return saved;
    const navLang = (navigator.language || '').toLowerCase();
    if (navLang.startsWith('kk') || navLang.startsWith('kz')) return 'kz';
    if (navLang.startsWith('ru')) return 'ru';
    if (navLang.startsWith('en')) return 'en';
    return 'kz'; // project rule: Kazakh fallback
  }

  function detectInitialTheme() {
    const saved = readStorage('portfolio_theme');
    return saved === 'light' ? 'light' : 'dark';
  }

  function applyTheme(theme) {
    currentTheme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);

    const toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-pressed', String(currentTheme === 'light'));
      toggleBtn.setAttribute('aria-label', currentTheme === 'light' ? dict().themeAriaToDark : dict().themeAriaToLight);
    }

    if (stage) stage.setTheme(currentTheme);
    writeStorage('portfolio_theme', currentTheme);
  }

  function updateHud(index) {
    currentStageIndex = index;
    const num = document.getElementById('hud-stage-num');
    const name = document.getElementById('hud-stage-name');
    if (num) num.textContent = String(index + 1).padStart(2, '0');
    if (name) name.textContent = dict().stageNames[index] || '';
    document.querySelectorAll('.stage-hud__tick').forEach((tick, i) => {
      tick.classList.toggle('is-active', i <= index);
    });
  }

  function applyLanguage(lang) {
    currentLang = I18N[lang] ? lang : 'kz';
    const d = dict();

    document.documentElement.lang = LANG_HTML_MAP[currentLang];
    document.title = d.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (key && typeof d[key] === 'string') node.textContent = d[key];
    });

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const active = btn.getAttribute('data-lang-btn') === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    const notesNotice = document.getElementById('notes-lang-notice');
    if (notesNotice) notesNotice.hidden = currentLang === 'en';

    const vfHint = document.getElementById('vf-hint');
    if (vfHint) vfHint.textContent = d.vfHint;

    const closeBtn = document.getElementById('detail-close');
    if (closeBtn) closeBtn.setAttribute('aria-label', d.modalClose);
    const prevBtn = document.getElementById('detail-prev');
    if (prevBtn) prevBtn.setAttribute('aria-label', d.slidePrev);
    const nextBtn = document.getElementById('detail-next');
    if (nextBtn) nextBtn.setAttribute('aria-label', d.slideNext);

    updateHud(currentStageIndex);
    applyTheme(currentTheme);
    writeStorage('portfolio_lang', currentLang);
  }

  /* ==========================================================================
     5. TOAST
     ========================================================================== */

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  }

  /* ==========================================================================
     6. DETAIL MODAL / LIGHTBOX
     - lenis.stop() while open, lenis.start() on close (×, backdrop, Escape)
     - Gallery slides: image / video (controls) / SVG fallback
     ========================================================================== */

  const modal = {
    backdrop: null,
    dialog: null,
    open: false,
    slides: [],
    index: 0,
    returnFocus: null,
    closeTimer: null,
  };

  function renderSlide(i) {
    const stageEl = document.getElementById('detail-media-stage');
    const caption = document.getElementById('detail-slide-caption');
    const dots = document.getElementById('detail-dots');
    if (!stageEl || !modal.slides.length) return;

    modal.index = (i + modal.slides.length) % modal.slides.length;
    const slide = modal.slides[modal.index];

    pauseMediaIn(stageEl);
    clearNode(stageEl);
    stageEl.appendChild(buildMediaNode(slide, 'modal'));

    const count = `${String(modal.index + 1).padStart(2, '0')} / ${String(modal.slides.length).padStart(2, '0')}`;
    if (caption) caption.textContent = `${count} · ${tr(slide.alt)}`;

    if (dots) {
      dots.querySelectorAll('.detail-dot-btn').forEach((dot, k) => {
        dot.classList.toggle('is-active', k === modal.index);
        dot.setAttribute('aria-current', k === modal.index ? 'true' : 'false');
      });
    }
  }

  function buildDots() {
    const dots = document.getElementById('detail-dots');
    if (!dots) return;
    clearNode(dots);
    if (modal.slides.length < 2) return;
    modal.slides.forEach((_, k) => {
      const dot = el('button', 'detail-dot-btn');
      dot.type = 'button';
      dot.setAttribute('aria-label', `${dict().slideGoTo} ${k + 1}`);
      dot.addEventListener('click', () => renderSlide(k));
      dots.appendChild(dot);
    });
  }

  /* payload: { accent, kicker, counter, title, meta, sections, gridSections, stack, links, slides, lang } */
  function openDetail(payload, returnFocusEl) {
    if (!modal.backdrop || !modal.dialog) return;
    if (modal.closeTimer) {
      window.clearTimeout(modal.closeTimer);
      modal.closeTimer = null;
    }

    hideViewfinder();
    modal.returnFocus = returnFocusEl || document.activeElement;
    modal.dialog.setAttribute('data-accent', payload.accent === 'teal' ? 'teal' : 'red');
    modal.dialog.setAttribute('lang', payload.lang || LANG_HTML_MAP[currentLang]);

    document.getElementById('detail-kicker').textContent = payload.kicker || '';
    document.getElementById('detail-counter').textContent = payload.counter || '';
    document.getElementById('detail-title').textContent = payload.title || '';
    document.getElementById('detail-meta').textContent = payload.meta || '';

    // Structured sections
    const sectionsEl = document.getElementById('detail-sections');
    clearNode(sectionsEl);
    sectionsEl.classList.toggle('is-grid', Boolean(payload.gridSections));
    (payload.sections || []).forEach((sec) => {
      const block = el('section', sec.highlight ? 'detail-section detail-section--highlight' : 'detail-section');
      if (sec.heading) block.appendChild(el('h3', 'detail-section__heading', sec.heading));
      const paragraphs = Array.isArray(sec.text) ? sec.text : [sec.text];
      paragraphs.forEach((txt) => {
        if (txt) block.appendChild(el('p', 'detail-section__text', txt));
      });
      sectionsEl.appendChild(block);
    });

    // Stack chips
    const stackEl = document.getElementById('detail-stack');
    clearNode(stackEl);
    (payload.stack || []).forEach((item) => stackEl.appendChild(el('span', 'tag', item)));

    // Links (https / mailto only; empty href renders a disabled TBD pill)
    const linksEl = document.getElementById('detail-links');
    clearNode(linksEl);
    (payload.links || []).forEach((link) => {
      const href = safeHref(link.href);
      const label = tr(link.label);
      if (href) {
        const a = el('a', 'btn btn--secondary btn--sm', label);
        a.href = href;
        if (href.startsWith('https:')) {
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
        }
        linksEl.appendChild(a);
      } else {
        const span = el('span', 'btn btn--secondary btn--sm', label);
        span.setAttribute('aria-disabled', 'true');
        linksEl.appendChild(span);
      }
    });

    // Media / gallery
    const mediaEl = document.getElementById('detail-media');
    const prev = document.getElementById('detail-prev');
    const next = document.getElementById('detail-next');
    modal.slides = Array.isArray(payload.slides) ? payload.slides : [];
    mediaEl.hidden = modal.slides.length === 0;
    if (prev) prev.hidden = modal.slides.length < 2;
    if (next) next.hidden = modal.slides.length < 2;
    buildDots();
    if (modal.slides.length) renderSlide(0);

    const scroller = document.getElementById('detail-scroll');
    if (scroller) scroller.scrollTop = 0;

    modal.backdrop.hidden = false;
    modal.open = true;
    if (lenis) lenis.stop();
    void modal.backdrop.offsetWidth; // commit the closed state so the open transition runs
    modal.backdrop.classList.add('is-open');

    const closeBtn = document.getElementById('detail-close');
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  function closeDetail() {
    if (!modal.open) return;
    modal.open = false;
    modal.backdrop.classList.remove('is-open');
    if (lenis) lenis.start();

    const finish = () => {
      modal.backdrop.hidden = true;
      const stageEl = document.getElementById('detail-media-stage');
      pauseMediaIn(stageEl);
      clearNode(stageEl);
      modal.closeTimer = null;
    };
    modal.closeTimer = window.setTimeout(finish, prefersReducedMotion ? 0 : 300);

    if (modal.returnFocus && typeof modal.returnFocus.focus === 'function') {
      modal.returnFocus.focus({ preventScroll: true });
    }
  }

  function registryPayload(id) {
    const entry = MEDIA_REGISTRY[id];
    if (!entry) return null;
    const d = dict();
    const details = entry.details || {};
    const slides = entry.gallery && entry.gallery.length
      ? entry.gallery
      : [{ type: entry.mediaType, src: entry.src, poster: entry.poster, svgKind: entry.svgKind, svgOpts: entry.svgOpts, alt: entry.caption }];

    return {
      accent: entry.accent,
      kicker: `${entry.kind === 'icpc' ? d.kickerIcpc : d.kickerProject} · ${entry.badge}`,
      counter: entry.counter || '',
      title: tr(details.title),
      meta: tr(details.meta),
      gridSections: true,
      sections: (details.sections || []).map((sec) => ({
        heading: d[sec.label] || sec.label,
        text: tr(sec.body),
        highlight: Boolean(sec.highlight),
      })),
      stack: details.stack || [],
      links: details.links || [],
      slides,
      lang: LANG_HTML_MAP[currentLang],
    };
  }

  function openRegistryDetail(id, trigger) {
    const payload = registryPayload(id);
    if (!payload) return;
    let focusTarget = document.activeElement;
    if (!focusTarget || focusTarget === document.body) {
      focusTarget = (trigger && trigger.querySelector('button')) || trigger;
    }
    openDetail(payload, focusTarget);
  }

  function openNote(id, trigger) {
    const note = NOTES_DATA[id];
    if (!note) return;
    openDetail(
      {
        accent: 'red',
        kicker: note.kicker,
        counter: '',
        title: note.title,
        meta: note.meta,
        sections: note.sections.map((s) => ({ heading: s.heading, text: s.paragraphs })),
        slides: null,
        lang: 'en',
      },
      trigger
    );
  }

  function openPrivacy(trigger) {
    const d = dict();
    openDetail(
      {
        accent: 'red',
        kicker: d.privacyMeta,
        title: d.privacyTitle,
        meta: d.footerCopy,
        sections: [{ text: d.privacyParagraphs }],
        slides: null,
      },
      trigger
    );
  }

  function trapFocus(e) {
    if (!modal.open || e.key !== 'Tab') return;
    const focusables = Array.from(
      modal.dialog.querySelectorAll('button:not([hidden]), a[href], video[controls], [tabindex]:not([tabindex="-1"])')
    ).filter((n) => n.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function initDetailModal() {
    modal.backdrop = document.getElementById('detail-modal');
    modal.dialog = document.getElementById('detail-dialog');
    if (!modal.backdrop || !modal.dialog) return;

    document.getElementById('detail-close').addEventListener('click', closeDetail);
    document.getElementById('detail-prev').addEventListener('click', () => renderSlide(modal.index - 1));
    document.getElementById('detail-next').addEventListener('click', () => renderSlide(modal.index + 1));
    modal.backdrop.addEventListener('click', (e) => {
      if (e.target === modal.backdrop) closeDetail();
    });

    document.addEventListener('keydown', (e) => {
      if (!modal.open) return;
      trapFocus(e);
      if (modal.slides.length > 1 && e.key === 'ArrowRight') renderSlide(modal.index + 1);
      if (modal.slides.length > 1 && e.key === 'ArrowLeft') renderSlide(modal.index - 1);
    });

    // Projects: whole card (and its Case Study button) opens the case; GitHub link navigates normally
    document.querySelectorAll('.project-card[data-media-id]').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        openRegistryDetail(card.getAttribute('data-media-id'), card);
      });
    });

    // ICPC rows are native <button>s → keyboard accessible by default
    document.querySelectorAll('.icpc-row[data-media-id]').forEach((row) => {
      row.addEventListener('click', () => openRegistryDetail(row.getAttribute('data-media-id'), row));
    });

    document.querySelectorAll('[data-note-id]').forEach((btn) => {
      btn.addEventListener('click', () => openNote(btn.getAttribute('data-note-id'), btn));
    });

    const privacyBtn = document.getElementById('privacy-btn');
    if (privacyBtn) privacyBtn.addEventListener('click', () => openPrivacy(privacyBtn));
  }

  /* ==========================================================================
     7. VIEWFINDER HOVER PREVIEW
     - Follows the cursor with lerp (VF_LERP); fine pointers only
     - On touch / coarse pointers it is disabled and a tap opens the modal
     ========================================================================== */

  const VF_LERP = 0.16; // higher = snappier follow, lower = floatier
  const vf = {
    el: null,
    media: null,
    active: false,
    raf: 0,
    tx: 0,
    ty: 0,
    x: 0,
    y: 0,
    w: 300,
    h: 260,
  };

  function vfFill(id) {
    const entry = MEDIA_REGISTRY[id];
    if (!entry) return false;
    vf.el.setAttribute('data-accent', entry.accent === 'teal' ? 'teal' : 'red');
    document.getElementById('vf-badge').textContent = entry.badge;
    document.getElementById('vf-caption').textContent = tr(entry.caption);
    pauseMediaIn(vf.media);
    clearNode(vf.media);
    vf.media.appendChild(
      buildMediaNode(
        { type: entry.mediaType, src: entry.src, poster: entry.poster, svgKind: entry.svgKind, svgOpts: entry.svgOpts, alt: entry.caption },
        'preview'
      )
    );
    return true;
  }

  function vfPlace() {
    const margin = 12;
    const offset = 26;
    let px = vf.x + offset;
    let py = vf.y + offset;
    if (px + vf.w > window.innerWidth - margin) px = vf.x - vf.w - offset;
    if (py + vf.h > window.innerHeight - margin) py = window.innerHeight - vf.h - margin;
    px = Math.max(margin, px);
    py = Math.max(margin, py);
    vf.el.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0)`;
  }

  function vfLoop() {
    vf.x += (vf.tx - vf.x) * VF_LERP;
    vf.y += (vf.ty - vf.y) * VF_LERP;
    vfPlace();
    if (vf.active) {
      vf.raf = window.requestAnimationFrame(vfLoop);
    } else {
      vf.raf = 0;
    }
  }

  function showViewfinder(id, e) {
    if (!vf.el || modal.open || !vfFill(id)) return;
    vf.tx = e.clientX;
    vf.ty = e.clientY;
    if (!vf.active) {
      vf.x = vf.tx;
      vf.y = vf.ty;
    }
    vf.active = true;
    vf.w = vf.el.offsetWidth || 300;
    vf.h = vf.el.offsetHeight || 260;
    vf.el.classList.add('is-visible');
    if (!vf.raf) vf.raf = window.requestAnimationFrame(vfLoop);
  }

  function hideViewfinder() {
    if (!vf.el) return;
    vf.active = false;
    vf.el.classList.remove('is-visible');
    pauseMediaIn(vf.media);
  }

  function initViewfinder() {
    vf.el = document.getElementById('viewfinder');
    vf.media = document.getElementById('vf-media');
    if (!vf.el || !vf.media || !finePointer) return;

    document.querySelectorAll('[data-media-id]').forEach((target) => {
      const id = target.getAttribute('data-media-id');
      target.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'mouse' || e.pointerType === 'pen') showViewfinder(id, e);
      });
      target.addEventListener('pointermove', (e) => {
        vf.tx = e.clientX;
        vf.ty = e.clientY;
      });
      target.addEventListener('pointerleave', hideViewfinder);
    });

    window.addEventListener('blur', hideViewfinder);
  }

  /* ==========================================================================
     8. UI CONTROLS (theme, language, drawer, copy email, placeholders)
     ========================================================================== */

  const drawer = document.getElementById('mobile-drawer');
  const menuToggle = document.getElementById('menu-toggle');
  const drawerClose = document.getElementById('drawer-close');
  let drawerReturnFocus = null;

  function openDrawer() {
    if (!drawer) return;
    drawerReturnFocus = document.activeElement;
    drawer.hidden = false;
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'true');
    if (lenis) lenis.stop();
    if (drawerClose) drawerClose.focus();
  }

  function closeDrawer() {
    if (!drawer || drawer.hidden) return;
    drawer.hidden = true;
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
    if (lenis && !modal.open) lenis.start();
    if (drawerReturnFocus && typeof drawerReturnFocus.focus === 'function') drawerReturnFocus.focus();
  }

  function initUIControls() {
    const toggleTheme = () => applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) themeToggle.addEventListener('click', toggleTheme);
    document.querySelectorAll('[data-theme-mirror]').forEach((btn) => btn.addEventListener('click', toggleTheme));

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.addEventListener('click', () => applyLanguage(btn.getAttribute('data-lang-btn')));
    });

    if (menuToggle) menuToggle.addEventListener('click', openDrawer);
    if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
    if (drawer) {
      drawer.addEventListener('click', (e) => {
        if (e.target === drawer) closeDrawer();
      });
    }

    const copyBtn = document.getElementById('copy-email-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const email = copyBtn.getAttribute('data-email') || '4d1let0@gmail.com';
        try {
          if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(email);
            showToast(dict().toastCopied);
            return;
          }
        } catch (_) {
          /* fall back below */
        }
        const helper = document.createElement('textarea');
        helper.value = email;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        let copied = false;
        try {
          copied = document.execCommand('copy');
        } catch (_) {
          copied = false;
        }
        document.body.removeChild(helper);
        showToast(copied ? dict().toastCopied : dict().toastCopyFailed);
      });
    }

    const cvBtn = document.getElementById('cv-download-btn');
    if (cvBtn) {
      cvBtn.addEventListener('click', (e) => {
        if (cvBtn.getAttribute('data-cv-placeholder') === 'true') {
          e.preventDefault();
          showToast(dict().toastCvPlaceholder);
        }
      });
    }

    document.querySelectorAll('[data-placeholder-link]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        showToast(dict().toastTelegramPlaceholder);
      });
    });

    document.querySelectorAll('.coursework-details').forEach((detailsEl) => {
      detailsEl.addEventListener('toggle', () => {
        if (window.ScrollTrigger) window.ScrollTrigger.refresh();
        else if (stage) stage.measure();
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (modal.open) closeDetail();
      else closeDrawer();
    });
  }

  /* ==========================================================================
     9. MOTION ENGINE (Lenis, once-only reveals, stacking cards)
     ========================================================================== */

  function initMotion() {
    const hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
    if (hasGSAP) window.gsap.registerPlugin(window.ScrollTrigger);

    /* ----------------------------------------------------------------------
       MECHANIC 1 — Smooth inertia scroll (Lenis ↔ GSAP ScrollTrigger)
       Tuning: lerp 0.06 (heavier) … 0.12 (lighter).
       ---------------------------------------------------------------------- */
    if (!prefersReducedMotion && typeof window.Lenis !== 'undefined') {
      lenis = new window.Lenis({ lerp: 0.08, smoothWheel: true });
      if (hasGSAP) {
        lenis.on('scroll', window.ScrollTrigger.update);
        window.gsap.ticker.add((time) => lenis.raf(time * 1000));
        window.gsap.ticker.lagSmoothing(0);
      } else {
        const raf = (time) => {
          lenis.raf(time);
          window.requestAnimationFrame(raf);
        };
        window.requestAnimationFrame(raf);
      }
    }

    // Anchor links → lenis.scrollTo(...)
    document.querySelectorAll('[data-scroll-to]').forEach((link) => {
      link.addEventListener('click', (e) => {
        const selector = link.getAttribute('data-scroll-to');
        const target = selector ? document.querySelector(selector) : null;
        if (!target) return;
        e.preventDefault();
        closeDrawer();
        if (lenis) lenis.scrollTo(target, { offset: -76, duration: 1.15 });
        else target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
      });
    });

    // Header scroll-spy
    const navLinks = document.querySelectorAll('.header-nav .nav-link');
    const tracked = document.querySelectorAll('#projects, #achievements, #notes, #contact');
    if ('IntersectionObserver' in window && tracked.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => link.classList.toggle('is-active', link.getAttribute('href') === id));
          });
        },
        { rootMargin: '-35% 0px -55% 0px' }
      );
      tracked.forEach((sec) => spy.observe(sec));
    }

    // Reduced motion / no GSAP: everything stays visible, no scroll-linked motion
    if (prefersReducedMotion || !hasGSAP) return;

    const { gsap, ScrollTrigger } = window;

    /* ----------------------------------------------------------------------
       MECHANIC 2 — Once-only reveals (once: true → never rewinds on scroll-up)
       Tuning: y offset, duration, start position.
       ---------------------------------------------------------------------- */
    gsap.from('.hero-stagger', {
      opacity: 0,
      y: 22,
      duration: 0.75,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform',
    });

    document.querySelectorAll('.reveal').forEach((node) => {
      gsap.set(node, { opacity: 0, y: 24 });
      ScrollTrigger.create({
        trigger: node,
        start: 'top 88%',
        once: true,
        onEnter: () => gsap.to(node, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', clearProps: 'transform' }),
      });
    });

    /* ----------------------------------------------------------------------
       MECHANIC 4 — Curtain reveal / stacking cards (desktop ≥ 768px)
       CSS sticky does the stacking; GSAP scales the previous card's inner
       surface to 0.96 and fades its dim overlay. Mobile = plain vertical feed.
       ---------------------------------------------------------------------- */
    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px)', () => {
      const cards = gsap.utils.toArray('.projects-stack .project-card');
      cards.forEach((card, idx) => {
        const nextCard = cards[idx + 1];
        if (!nextCard) return;
        const inner = card.querySelector('.project-card__inner');
        const dim = card.querySelector('.project-card__dim');
        if (!inner) return;
        const stickTop = 96 + (idx + 1) * 24;
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: nextCard,
            start: 'top 80%',
            end: `top ${stickTop}px`,
            scrub: true,
          },
        });
        tl.to(inner, { scale: 0.96, ease: 'none' }, 0);
        if (dim) tl.to(dim, { opacity: 0.38, ease: 'none' }, 0);
      });
    });

    // Re-measure 3D stage anchors whenever ScrollTrigger recalculates layout
    ScrollTrigger.addEventListener('refresh', () => {
      if (stage) stage.measure();
    });
  }

  /* ==========================================================================
     10. LIVE FIG. 01 — THREE.JS PLEXUS STAGE (scroll-driven, 4 states)
     --------------------------------------------------------------------------
     Architecture (all morphing runs on the GPU):
       • One fixed particle set. Every particle stores 4 target layouts as
         attributes (p0 sphere, p1 terrain, p2 lattice, p3 constellation) plus
         a scatter position (pS) for the hero assembly.
       • Vertex shaders blend layouts with uniform weights uW (vec4).
       • Lines = union of per-stage edge lists; each edge has a stage mask so
         it fades in/out with its layout. Lattice edges carry red pulses.
       • Scroll → stage target (0..3); camera + weights follow with damping:
         current += (target - current) * 0.06  (frame-rate normalised).
       • Hero assembly uses maxProgress: assemble = max(intro, maxScroll),
         so the sphere never scatters again when scrolling back up.
     ========================================================================== */

  const STAGE_DAMPING = 0.06; // camera + morph damping (requested 0.06)
  const ASSEMBLE_DAMPING = 0.08; // hero sphere assembly damping

  const THEME_LOOK = {
    dark: {
      color: [0.957, 0.957, 0.965],
      accent: [0.902, 0.224, 0.275],
      pointOpacity: 0.78,
      lineOpacity: 0.2,
      accentOpacity: 1.0,
      pulseOpacity: 0.95,
      fog: 0.042,
      fogColor: 0x0a0a0c,
      additive: true,
    },
    light: {
      color: [0.17, 0.17, 0.2], // muted graphite
      accent: [0.902, 0.224, 0.275],
      pointOpacity: 0.18,
      lineOpacity: 0.13,
      accentOpacity: 0.42,
      pulseOpacity: 0.4,
      fog: 0.03,
      fogColor: 0xf7f7f5,
      additive: false,
    },
  };

  const GLSL_COMMON = `
    uniform float uTime;
    uniform vec4 uW;
    uniform float uAssemble;
    uniform float uFlow;
    uniform vec2 uMouse;
    uniform float uMouseStrength;
    uniform float uAspect;
    uniform float uFogDensity;
    attribute vec3 p0;
    attribute vec3 p1;
    attribute vec3 p2;
    attribute vec3 p3;
    attribute vec3 pS;
    attribute float aSeed;

    vec2 rot2(vec2 v, float a) {
      float c = cos(a);
      float s = sin(a);
      return vec2(c * v.x - s * v.y, s * v.x + c * v.y);
    }

    vec3 stagePosition() {
      // Stage 0 — neural sphere (assembles from scatter, slow spin)
      vec3 a = mix(pS, p0, uAssemble);
      a.xz = rot2(a.xz, uTime * 0.07);
      a.xy = rot2(a.xy, 0.18);

      // Stage 1 — loss landscape (breathing relief, flows with scroll)
      vec3 b = p1;
      b.y += 0.34 * sin(b.x * 0.55 + uTime * 0.55 + uFlow) * cos(b.z * 0.7 + uTime * 0.4 + uFlow * 0.6);

      // Stage 2 — algorithmic lattice (tilted, slow rotation)
      vec3 c = p2;
      c.xz = rot2(c.xz, uTime * 0.045 + 0.65);
      c.yz = rot2(c.yz, 0.38);

      // Stage 3 — calm constellation (very slow drift)
      vec3 d = p3;
      d.xy = rot2(d.xy, uTime * 0.012);

      vec3 pos = a * uW.x + b * uW.y + c * uW.z + d * uW.w;
      float drift = 0.045 + 0.1 * uW.w + 0.35 * (1.0 - uAssemble) * uW.x;
      pos += vec3(
        sin(uTime * 0.41 + aSeed * 6.2831),
        cos(uTime * 0.37 + aSeed * 4.17),
        sin(uTime * 0.29 + aSeed * 5.31)
      ) * drift;
      return pos;
    }

    // Soft cursor repulsion in screen space (same for points + lines)
    vec4 projectWithMouse(vec3 pos, out float depth) {
      vec4 mv = modelViewMatrix * vec4(pos, 1.0);
      vec4 clip = projectionMatrix * mv;
      vec2 ndc = clip.xy / max(clip.w, 0.0001);
      vec2 d = (ndc - uMouse) * vec2(uAspect, 1.0);
      float dist2 = dot(d, d);
      float f = exp(-dist2 * 7.0) * uMouseStrength;
      vec2 dir = d / sqrt(dist2 + 0.0004);
      mv.xy += dir * f * 0.035 * (-mv.z);
      depth = -mv.z;
      return projectionMatrix * mv;
    }
  `;

  const POINTS_VERT = `
    ${GLSL_COMMON}
    attribute float aAccent;
    uniform float uSize;
    uniform float uPixelRatio;
    varying float vAccent;
    varying float vFog;
    void main() {
      vec3 pos = stagePosition();
      float depth;
      gl_Position = projectWithMouse(pos, depth);
      vAccent = aAccent;
      vFog = exp(-uFogDensity * uFogDensity * depth * depth);
      gl_PointSize = uSize * (1.0 + aAccent * 1.7) * uPixelRatio * (12.0 / max(depth, 1.0));
    }
  `;

  const POINTS_FRAG = `
    uniform vec3 uColor;
    uniform vec3 uAccent;
    uniform float uOpacity;
    uniform float uAccentOpacity;
    uniform float uGlobalAlpha;
    varying float vAccent;
    varying float vFog;
    void main() {
      vec2 c = gl_PointCoord - vec2(0.5);
      float r = length(c);
      if (r > 0.5) discard;
      float soft = smoothstep(0.5, 0.18, r);
      vec3 col = mix(uColor, uAccent, vAccent);
      float a = soft * mix(uOpacity, uAccentOpacity, vAccent) * vFog * uGlobalAlpha;
      gl_FragColor = vec4(col, a);
    }
  `;

  const LINES_VERT = `
    ${GLSL_COMMON}
    attribute vec4 aMask;
    attribute float aT;
    attribute vec3 aPulse;
    attribute float aHot;
    varying float vAlpha;
    varying float vT;
    varying vec3 vPulse;
    varying float vHot;
    varying float vFog;
    void main() {
      vec3 pos = stagePosition();
      float depth;
      gl_Position = projectWithMouse(pos, depth);
      vAlpha = aMask.x * uW.x * uAssemble * uAssemble + aMask.y * uW.y + aMask.z * uW.z + aMask.w * uW.w;
      vT = aT;
      vPulse = vec3(aPulse.x * uW.z, aPulse.y, aPulse.z);
      vHot = aHot * (aMask.x * uW.x + aMask.z * uW.z);
      vFog = exp(-uFogDensity * uFogDensity * depth * depth);
    }
  `;

  const LINES_FRAG = `
    uniform vec3 uColor;
    uniform vec3 uAccent;
    uniform float uOpacity;
    uniform float uPulseOpacity;
    uniform float uTime;
    uniform float uGlobalAlpha;
    varying float vAlpha;
    varying float vT;
    varying vec3 vPulse;
    varying float vHot;
    varying float vFog;
    void main() {
      // Short red comet travelling along lattice edges (shortest-path allusion)
      float head = fract(uTime * vPulse.z + vPulse.y);
      float tail = smoothstep(head - 0.22, head, vT) * step(vT, head);
      float pulse = vPulse.x * tail;
      vec3 col = mix(uColor, uAccent, clamp(pulse * 1.5 + vHot * 0.65, 0.0, 1.0));
      float a = (uOpacity * vAlpha * (1.0 + vHot * 0.8) + pulse * uPulseOpacity) * vFog * uGlobalAlpha;
      if (a < 0.002) discard;
      gl_FragColor = vec4(col, a);
    }
  `;

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function rand() {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function clamp01(v) {
    return v < 0 ? 0 : v > 1 ? 1 : v;
  }

  function createPlexusStage() {
    const THREE = window.THREE;
    const canvas = document.getElementById('bg-stage');
    const hud = document.getElementById('stage-hud');
    const disable = () => {
      if (canvas) canvas.hidden = true;
      if (hud) hud.hidden = true;
      return null;
    };
    if (!THREE || !canvas) return disable();

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (_) {
      return disable();
    }

    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    let pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(THEME_LOOK.dark.fogColor, THEME_LOOK.dark.fog);
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);

    /* ---------------- Layout generation (fewer points on < 768px) ---------------- */
    const L = isMobile ? 6 : 8; // lattice edge → N = L³ (216 mobile / 512 desktop)
    const N = L * L * L;
    const COLS = isMobile ? 18 : 32;
    const ROWS = N / COLS; // 12 / 16
    const rand = mulberry32(20262027);

    const P0 = new Float32Array(N * 3);
    const P1 = new Float32Array(N * 3);
    const P2 = new Float32Array(N * 3);
    const P3 = new Float32Array(N * 3);
    const PS = new Float32Array(N * 3);
    const seeds = new Float32Array(N);
    const accent = new Float32Array(N);

    const set3 = (arr, i, x, y, z) => {
      arr[i * 3] = x;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = z;
    };

    // Stage 0 — neural sphere: outer Fibonacci shell + inner shell for volume
    const surfaceCount = Math.round(N * 0.72);
    const innerCount = N - surfaceCount;
    const R = 3.0;
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i += 1) {
      const onSurface = i < surfaceCount;
      const k = onSurface ? i : i - surfaceCount;
      const count = onSurface ? surfaceCount : innerCount;
      const radius = onSurface ? R : 1.35 + rand() * 0.35;
      const y = 1 - (2 * (k + 0.5)) / count;
      const r = Math.sqrt(1 - y * y);
      const theta = k * golden + (onSurface ? 0 : 1.3);
      set3(P0, i, Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius);
      set3(PS, i, (rand() * 2 - 1) * 12, (rand() * 2 - 1) * 7.5, -10 + rand() * 16);
      seeds[i] = rand();
    }

    // Stage 1 — loss landscape terrain (grid)
    const terrainW = isMobile ? 12 : 18;
    const terrainD = isMobile ? 9 : 10;
    const lossY = (x, z) =>
      -1.6 +
      1.0 * Math.exp(-((x - 2.6) ** 2 + (z + 0.6) ** 2) / 5) -
      1.15 * Math.exp(-((x + 3.1) ** 2 + (z - 1.2) ** 2) / 4) +
      0.35 * Math.sin(x * 0.7) * Math.cos(z * 0.9);
    for (let i = 0; i < N; i += 1) {
      const c = i % COLS;
      const r = Math.floor(i / COLS);
      const x = (c / (COLS - 1) - 0.5) * terrainW;
      const z = (r / (ROWS - 1) - 0.5) * terrainD;
      set3(P1, i, x, lossY(x, z), z);
    }

    // Stage 2 — cubic lattice
    const spacing = isMobile ? 1.2 : 1.05;
    const half = (L - 1) / 2;
    for (let i = 0; i < N; i += 1) {
      const ix = i % L;
      const iy = Math.floor(i / L) % L;
      const iz = Math.floor(i / (L * L));
      set3(P2, i, (ix - half) * spacing, (iy - half) * spacing, (iz - half) * spacing);
    }

    // Stage 3 — deep calm constellation
    for (let i = 0; i < N; i += 1) {
      set3(P3, i, (rand() * 2 - 1) * 15, (rand() * 2 - 1) * 9, -20 + rand() * 20);
    }

    // Engineering-red accent nodes
    const accentCount = isMobile ? 6 : 12;
    for (let a = 0; a < accentCount; a += 1) accent[Math.floor(rand() * N)] = 1;

    /* ---------------- Edge lists per stage ---------------- */
    const edges = []; // [i, j, stage, hasPulse, phase, speed]
    const addEdge = (i, j, stageIdx, pulse) => edges.push([i, j, stageIdx, pulse ? 1 : 0, rand(), 0.25 + rand() * 0.45]);
    const dist2 = (arr, i, j) => {
      const dx = arr[i * 3] - arr[j * 3];
      const dy = arr[i * 3 + 1] - arr[j * 3 + 1];
      const dz = arr[i * 3 + 2] - arr[j * 3 + 2];
      return dx * dx + dy * dy + dz * dz;
    };

    // Sphere: k-nearest neighbours → triangulated mesh look
    const seen = new Set();
    const K = 3;
    for (let i = 0; i < N; i += 1) {
      const best = [];
      for (let j = 0; j < N; j += 1) {
        if (j === i) continue;
        const d = dist2(P0, i, j);
        if (best.length < K) {
          best.push([d, j]);
          best.sort((m, n) => m[0] - n[0]);
        } else if (d < best[K - 1][0]) {
          best[K - 1] = [d, j];
          best.sort((m, n) => m[0] - n[0]);
        }
      }
      best.forEach(([, j]) => {
        const key = i < j ? `${i}-${j}` : `${j}-${i}`;
        if (!seen.has(key)) {
          seen.add(key);
          addEdge(i, j, 0, false);
        }
      });
    }

    // Terrain: grid + diagonal → polygonal surface
    for (let r = 0; r < ROWS; r += 1) {
      for (let c = 0; c < COLS; c += 1) {
        const i = r * COLS + c;
        if (c + 1 < COLS) addEdge(i, i + 1, 1, false);
        if (r + 1 < ROWS) addEdge(i, i + COLS, 1, false);
        if (c + 1 < COLS && r + 1 < ROWS) addEdge(i, i + COLS + 1, 1, false);
      }
    }

    // Lattice: axis neighbours (sparse) with travelling red pulses
    for (let i = 0; i < N; i += 1) {
      const ix = i % L;
      const iy = Math.floor(i / L) % L;
      const iz = Math.floor(i / (L * L));
      if (ix + 1 < L && rand() < 0.7) addEdge(i, i + 1, 2, rand() < 0.2);
      if (iy + 1 < L && rand() < 0.7) addEdge(i, i + L, 2, rand() < 0.2);
      if (iz + 1 < L && rand() < 0.7) addEdge(i, i + L * L, 2, rand() < 0.2);
    }

    // Constellation: rare nearest-neighbour links
    for (let i = 0; i < N; i += 1) {
      let bestJ = -1;
      let bestD = Infinity;
      for (let j = 0; j < N; j += 1) {
        if (j === i) continue;
        const d = dist2(P3, i, j);
        if (d < bestD) {
          bestD = d;
          bestJ = j;
        }
      }
      if (bestJ >= 0 && bestD < 3.4 * 3.4 && rand() < 0.5) addEdge(i, bestJ, 3, false);
    }

    /* ---------------- Geometries (BufferGeometry) ---------------- */
    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute('position', new THREE.BufferAttribute(P0.slice(), 3));
    pointsGeo.setAttribute('p0', new THREE.BufferAttribute(P0, 3));
    pointsGeo.setAttribute('p1', new THREE.BufferAttribute(P1, 3));
    pointsGeo.setAttribute('p2', new THREE.BufferAttribute(P2, 3));
    pointsGeo.setAttribute('p3', new THREE.BufferAttribute(P3, 3));
    pointsGeo.setAttribute('pS', new THREE.BufferAttribute(PS, 3));
    pointsGeo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
    pointsGeo.setAttribute('aAccent', new THREE.BufferAttribute(accent, 1));

    const E = edges.length;
    const V = E * 2;
    const lp = [new Float32Array(V * 3), new Float32Array(V * 3), new Float32Array(V * 3), new Float32Array(V * 3)];
    const lS = new Float32Array(V * 3);
    const lSeed = new Float32Array(V);
    const lMask = new Float32Array(V * 4);
    const lT = new Float32Array(V);
    const lPulse = new Float32Array(V * 3);
    const lHot = new Float32Array(V);
    const srcLayouts = [P0, P1, P2, P3];

    edges.forEach((edge, e) => {
      const [i, j, stageIdx, hasPulse, phase, speed] = edge;
      const hot = accent[i] || accent[j] ? 1 : 0;
      [i, j].forEach((p, end) => {
        const v = e * 2 + end;
        for (let s = 0; s < 4; s += 1) {
          lp[s][v * 3] = srcLayouts[s][p * 3];
          lp[s][v * 3 + 1] = srcLayouts[s][p * 3 + 1];
          lp[s][v * 3 + 2] = srcLayouts[s][p * 3 + 2];
        }
        lS[v * 3] = PS[p * 3];
        lS[v * 3 + 1] = PS[p * 3 + 1];
        lS[v * 3 + 2] = PS[p * 3 + 2];
        lSeed[v] = seeds[p];
        lMask[v * 4 + stageIdx] = 1;
        lT[v] = end;
        lPulse[v * 3] = hasPulse;
        lPulse[v * 3 + 1] = phase;
        lPulse[v * 3 + 2] = speed;
        lHot[v] = hot;
      });
    });

    const linesGeo = new THREE.BufferGeometry();
    linesGeo.setAttribute('position', new THREE.BufferAttribute(lp[0].slice(), 3));
    linesGeo.setAttribute('p0', new THREE.BufferAttribute(lp[0], 3));
    linesGeo.setAttribute('p1', new THREE.BufferAttribute(lp[1], 3));
    linesGeo.setAttribute('p2', new THREE.BufferAttribute(lp[2], 3));
    linesGeo.setAttribute('p3', new THREE.BufferAttribute(lp[3], 3));
    linesGeo.setAttribute('pS', new THREE.BufferAttribute(lS, 3));
    linesGeo.setAttribute('aSeed', new THREE.BufferAttribute(lSeed, 1));
    linesGeo.setAttribute('aMask', new THREE.BufferAttribute(lMask, 4));
    linesGeo.setAttribute('aT', new THREE.BufferAttribute(lT, 1));
    linesGeo.setAttribute('aPulse', new THREE.BufferAttribute(lPulse, 3));
    linesGeo.setAttribute('aHot', new THREE.BufferAttribute(lHot, 1));

    /* ---------------- Materials (shared uniforms) ---------------- */
    const shared = {
      uTime: { value: 0 },
      uW: { value: new THREE.Vector4(1, 0, 0, 0) },
      uAssemble: { value: prefersReducedMotion ? 1 : 0 },
      uFlow: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uMouseStrength: { value: 0 },
      uAspect: { value: window.innerWidth / window.innerHeight },
      uFogDensity: { value: THEME_LOOK.dark.fog },
      uGlobalAlpha: { value: 1 },
      uColor: { value: new THREE.Vector3(...THEME_LOOK.dark.color) },
      uAccent: { value: new THREE.Vector3(...THEME_LOOK.dark.accent) },
    };

    const pointsMat = new THREE.ShaderMaterial({
      uniforms: Object.assign({}, shared, {
        uSize: { value: isMobile ? 2.5 : 2.2 },
        uPixelRatio: { value: pixelRatio },
        uOpacity: { value: THEME_LOOK.dark.pointOpacity },
        uAccentOpacity: { value: THEME_LOOK.dark.accentOpacity },
      }),
      vertexShader: POINTS_VERT,
      fragmentShader: POINTS_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const linesMat = new THREE.ShaderMaterial({
      uniforms: Object.assign({}, shared, {
        uOpacity: { value: THEME_LOOK.dark.lineOpacity },
        uPulseOpacity: { value: THEME_LOOK.dark.pulseOpacity },
      }),
      vertexShader: LINES_VERT,
      fragmentShader: LINES_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const lines = new THREE.LineSegments(linesGeo, linesMat);
    const points = new THREE.Points(pointsGeo, pointsMat);
    lines.frustumCulled = false;
    points.frustumCulled = false;
    scene.add(lines);
    scene.add(points);

    /* ---------------- Camera rigs per stage ---------------- */
    let rigs = [];
    let narrow = false;
    function buildRigs() {
      const aspect = window.innerWidth / window.innerHeight;
      narrow = window.innerWidth < 960;
      if (aspect < 1.05) {
        rigs = [
          { pos: [0, 1.8, 14.5], look: [0, 1.8, 0] }, // sphere sits low, behind CTA area
          { pos: [0, 4.4, 13], look: [0, -1.3, 0] },
          { pos: [6.4, 5, 12.5], look: [0, 0, 0] },
          { pos: [0, 0.5, 19], look: [0, 0, -6] },
        ];
      } else {
        const halfW = 11 * Math.tan((22.5 * Math.PI) / 180) * aspect;
        const off = Math.max(2.2, Math.min(4.2, halfW * 0.48)); // push sphere into right column
        rigs = [
          { pos: [-off, 0.2, 11], look: [-off, 0.1, 0] },
          { pos: [0, 3.4, 10], look: [0, -1.3, -0.5] },
          { pos: [7, 4.8, 9.6], look: [0, -0.2, 0] },
          { pos: [0, 0.6, 17], look: [0, 0, -6] },
        ];
      }
    }
    buildRigs();

    /* ---------------- Scroll anchors ---------------- */
    const stageEls = ['#hero', '#projects', '#achievements', '#notes'].map((q) => document.querySelector(q));
    let anchors = [0, 0, 0, 0];
    let heroH = window.innerHeight;
    function measure() {
      anchors = stageEls.map((node) => (node ? node.getBoundingClientRect().top + window.scrollY : 0));
      heroH = stageEls[0] ? stageEls[0].offsetHeight : window.innerHeight;
    }
    measure();

    function stageTargetFromScroll() {
      const y = window.scrollY;
      const vh = window.innerHeight;
      let s = 0;
      for (let k = 1; k < 4; k += 1) {
        const start = anchors[k] - vh * 0.75;
        s += clamp01((y - start) / (vh * 0.6));
      }
      return s; // 0..3
    }

    /* ---------------- Live state ---------------- */
    const state = {
      t: 0,
      stageCur: stageTargetFromScroll(),
      flow: 0,
      assemble: prefersReducedMotion ? 1 : 0,
      heroMax: 0, // maxProgress lock for the hero sphere
      mouse: { x: 0, y: 0, tx: 0, ty: 0, s: 0, ts: 0 },
      cam: { x: 0, y: 0, z: 12, lx: 0, ly: 0, lz: 0 },
      alpha: 1,
      hudIndex: -1,
    };

    function weightsFor(s) {
      const base = Math.min(2, Math.floor(s));
      let f = s - base;
      f = f * f * (3 - 2 * f); // smoothstep easing between neighbouring stages
      const w = [0, 0, 0, 0];
      w[base] = 1 - f;
      w[base + 1] = f;
      return w;
    }

    function rigTarget(w) {
      const out = { x: 0, y: 0, z: 0, lx: 0, ly: 0, lz: 0 };
      for (let k = 0; k < 4; k += 1) {
        out.x += rigs[k].pos[0] * w[k];
        out.y += rigs[k].pos[1] * w[k];
        out.z += rigs[k].pos[2] * w[k];
        out.lx += rigs[k].look[0] * w[k];
        out.ly += rigs[k].look[1] * w[k];
        out.lz += rigs[k].look[2] * w[k];
      }
      return out;
    }

    // Snap camera to the initial rig (no fly-in jump on load)
    (function snapCamera() {
      const t0 = rigTarget(weightsFor(state.stageCur));
      Object.assign(state.cam, t0);
    })();

    function update(dt, snap) {
      // Frame-rate independent version of: current += (target - current) * 0.06
      const k = snap ? 1 : 1 - Math.pow(1 - STAGE_DAMPING, dt * 60);
      const kA = snap ? 1 : 1 - Math.pow(1 - ASSEMBLE_DAMPING, dt * 60);
      const kM = snap ? 1 : 1 - Math.pow(1 - 0.08, dt * 60);

      const target = stageTargetFromScroll();
      state.stageCur += (target - state.stageCur) * k;
      const w = weightsFor(state.stageCur);

      // Hero assembly: intro timeline OR first scroll, whichever is further — never decreases
      const intro = prefersReducedMotion ? 1 : clamp01((state.t - 0.25) / 2.6);
      const introEased = intro * intro * (3 - 2 * intro);
      state.heroMax = Math.max(state.heroMax, clamp01(window.scrollY / Math.max(1, heroH * 0.5)));
      const assembleTarget = Math.max(introEased, state.heroMax);
      state.assemble += (assembleTarget - state.assemble) * kA;

      // Terrain flow follows scroll through the projects section
      const flowTarget = ((window.scrollY - anchors[1]) / window.innerHeight) * 1.8;
      state.flow += (flowTarget - state.flow) * k;

      // Cursor
      state.mouse.x += (state.mouse.tx - state.mouse.x) * kM;
      state.mouse.y += (state.mouse.ty - state.mouse.y) * kM;
      state.mouse.s += (state.mouse.ts - state.mouse.s) * kM;

      // Camera (damped) + subtle cursor parallax
      const rt = rigTarget(w);
      const par = prefersReducedMotion ? 0 : 1;
      rt.x += state.mouse.x * 0.45 * par;
      rt.y += state.mouse.y * 0.3 * par;
      const c = state.cam;
      c.x += (rt.x - c.x) * k;
      c.y += (rt.y - c.y) * k;
      c.z += (rt.z - c.z) * k;
      c.lx += (rt.lx - c.lx) * k;
      c.ly += (rt.ly - c.ly) * k;
      c.lz += (rt.lz - c.lz) * k;
      camera.position.set(c.x, c.y, c.z);
      camera.lookAt(c.lx, c.ly, c.lz);

      // Keep hero text readable when the sphere sits behind it (narrow screens)
      const alphaTarget = narrow ? 1 - 0.45 * w[0] : 1;
      state.alpha += (alphaTarget - state.alpha) * k;

      shared.uTime.value = state.t;
      shared.uW.value.set(w[0], w[1], w[2], w[3]);
      shared.uAssemble.value = state.assemble;
      shared.uFlow.value = state.flow;
      shared.uMouse.value.set(state.mouse.x, state.mouse.y);
      shared.uMouseStrength.value = state.mouse.s;
      shared.uGlobalAlpha.value = state.alpha;

      const idx = Math.round(state.stageCur);
      if (idx !== state.hudIndex) {
        state.hudIndex = idx;
        updateHud(idx);
      }
    }

    function render() {
      renderer.render(scene, camera);
    }

    /* ---------------- Loop / reduced-motion static mode ---------------- */
    let running = true;
    let rafId = 0;
    let last = performance.now();

    function frame(now) {
      rafId = window.requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!running) return;
      state.t += dt;
      update(dt, false);
      render();
    }

    let staticQueued = false;
    function renderStatic() {
      if (staticQueued) return;
      staticQueued = true;
      window.requestAnimationFrame(() => {
        staticQueued = false;
        update(0, true);
        render();
      });
    }

    if (prefersReducedMotion) {
      // No continuous motion: snap to the stage of the current section on scroll
      window.addEventListener('scroll', renderStatic, { passive: true });
      renderStatic();
    } else {
      rafId = window.requestAnimationFrame(frame);
      window.addEventListener(
        'pointermove',
        (e) => {
          if (e.pointerType !== 'mouse') return;
          state.mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
          state.mouse.ty = -((e.clientY / window.innerHeight) * 2 - 1);
          state.mouse.ts = 1;
        },
        { passive: true }
      );
      document.documentElement.addEventListener('mouseleave', () => {
        state.mouse.ts = 0;
      });
      document.addEventListener('visibilitychange', () => {
        running = !document.hidden;
        last = performance.now();
      });
    }

    function onResize() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(pixelRatio);
      renderer.setSize(w, h, false);
      pointsMat.uniforms.uPixelRatio.value = pixelRatio;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      shared.uAspect.value = w / h;
      buildRigs();
      measure();
      if (prefersReducedMotion) renderStatic();
    }
    window.addEventListener('resize', onResize);
    window.addEventListener('load', measure);

    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      running = false;
      window.cancelAnimationFrame(rafId);
      disable();
    });

    /* ---------------- Theme bridge ---------------- */
    function setTheme(theme) {
      const look = THEME_LOOK[theme] || THEME_LOOK.dark;
      shared.uColor.value.set(...look.color);
      shared.uAccent.value.set(...look.accent);
      scene.fog.color.setHex(look.fogColor);
      scene.fog.density = look.fog;
      shared.uFogDensity.value = scene.fog.density; // FogExp2 density drives the custom shaders
      pointsMat.uniforms.uOpacity.value = look.pointOpacity;
      pointsMat.uniforms.uAccentOpacity.value = look.accentOpacity;
      linesMat.uniforms.uOpacity.value = look.lineOpacity;
      linesMat.uniforms.uPulseOpacity.value = look.pulseOpacity;
      const blending = look.additive ? THREE.AdditiveBlending : THREE.NormalBlending;
      if (pointsMat.blending !== blending) {
        pointsMat.blending = blending;
        linesMat.blending = blending;
        pointsMat.needsUpdate = true;
        linesMat.needsUpdate = true;
      }
      if (prefersReducedMotion) renderStatic();
    }

    return { setTheme, measure };
  }

  /* ==========================================================================
     11. BOOTSTRAP
     ========================================================================== */

  document.addEventListener('DOMContentLoaded', () => {
    currentTheme = detectInitialTheme();
    currentLang = detectInitialLang();

    applyLanguage(currentLang);
    initUIControls();
    initDetailModal();
    initViewfinder();
    initMotion();

    stage = createPlexusStage();
    if (stage) stage.setTheme(currentTheme);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (window.ScrollTrigger) window.ScrollTrigger.refresh();
        if (stage) stage.measure();
      });
    }
  });
})();
