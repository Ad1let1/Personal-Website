/* ==========================================================================
   Factual Portfolio Content (Single Source of Truth: profile-data.md)
   - Strictly 3 clean ICPC entries (2026-27, 2025-26 NERC, 2024-25)
   - Strictly 2 real coursework projects (zero invented projects)
   - Optional `previewMedia` ({ type: "image" | "video", src, alt }) hook
     on projects, ICPC entries, and hobbies for effortless media drop-in
   - `experience: []` reserved empty & unrendered in v1 (SCP-OUT-01 / NFR-07)
   ========================================================================== */

export const PROFILE = {
  identity: {
    firstName: {
      kz: "Әділет",
      ru: "Адилет",
      en: "Adilet",
    },
    lastName: {
      kz: "Серғазыұлы",
      ru: "Сергазыулы",
      en: "Sergazyuly",
    },
    role: {
      kz: "Болашақ AI/ML инженері, ҚБТУ 2028",
      ru: "Будущий AI/ML-инженер, КБТУ 2028",
      en: "Future AI/ML Engineer, KBTU 2028",
    },
    bio: {
      kz: "Жасанды интеллект (AI), ICPC спорттық бағдарламалау және математика бағыттарына қызығатын информатика студенті.",
      ru: "Студент Computer Science, интересующийся искусственным интеллектом (AI), олимпиадным программированием ICPC и математикой.",
      en: "Aspiring CS student interested in AI, ICPC, and Math.",
    },
  },

  education: [
    {
      period: "2024 – 2028",
      institution: {
        kz: "Қазақ-Британ Техникалық Университеті (ҚБТУ)",
        ru: "Казахстанско-Британский Технический Университет (КБТУ)",
        en: "Kazakh-British Technical University (KBTU)",
      },
      program: {
        kz: "«Ақпараттық жүйелер» мамандығы бойынша компьютерлік ғылымдар бакалавры",
        ru: "Бакалавр компьютерных наук по специальности «Информационные системы»",
        en: "Bachelor of Computer Science in Information Systems",
      },
      location: {
        kz: "Алматы, Қазақстан",
        ru: "Алматы, Казахстан",
        en: "Almaty, Kazakhstan",
      },
    },
    {
      period: "2021 – 2024",
      institution: {
        kz: "Шалтай Смағұлов атындағы мамандандырылған лицей-интернат",
        ru: "Специализированный лицей имени Шалтая Смагулова",
        en: "Shaltay Smagulov Specialized Lyceum",
      },
      program: {
        kz: "Орта білім (физика-математика бағыты)",
        ru: "Среднее образование",
        en: "High School",
      },
      location: {
        kz: "Алматы, Қазақстан",
        ru: "Алматы, Казахстан",
        en: "Almaty, Kazakhstan",
      },
    },
  ],

  /* Exactly 3 curated ICPC entries */
  icpc: [
    {
      id: "icpc-2026",
      season: "2026–2027",
      team: "O(DA^2)",
      contest: {
        kz: "The 2026 ICPC Kazakhstan Regional Contest",
        ru: "The 2026 ICPC Kazakhstan Regional Contest",
        en: "The 2026 ICPC Kazakhstan Regional Contest",
      },
      result: {
        kz: "7-орын (173 команда арасынан үздік 7) · I дәрежелі диплом",
        ru: "7-е место (топ-7 в Казахстане из 173 команд) · Диплом I степени",
        en: "Rank 7 (Top 7 in Kazakhstan across 173 teams) · First Degree Diploma",
      },
      previewKind: "icpc-regional-top7",
      previewTag: "ICPC · RANK 07 / 173",
      previewCaption: {
        kz: "O(DA^2) · I дәрежелі диплом · 2026–2027",
        ru: "O(DA^2) · Диплом I степени · 2026–2027",
        en: "O(DA^2) · First Degree Diploma · 2026–2027",
      },
      previewMedia: null,
    },
    {
      id: "icpc-2025",
      season: "2025–2026",
      team: "TORNADO++",
      contest: {
        kz: "The 2025 ICPC Northern Eurasia Finals",
        ru: "The 2025 ICPC Northern Eurasia Finals",
        en: "The 2025 ICPC Northern Eurasia Finals",
      },
      result: {
        kz: "Орталық Азия бойынша 20/68 орын · Жалпы есеп (Солтүстік Еуразия финалы): 317 команда ішінен 166-орын",
        ru: "20-е место из 68 в Центральной Азии · Общий зачёт (Финал Северной Евразии): 166 из 317 команд",
        en: "20 of 68 in Central Asia · Overall (Northern Eurasia Finals): 166 of 317 teams",
      },
      previewKind: "icpc-nerc",
      previewTag: "NERC · 20/68 CA · 166/317",
      previewCaption: {
        kz: "TORNADO++ · Солтүстік Еуразия финалы · 2025–2026",
        ru: "TORNADO++ · Финал Северной Евразии · 2025–2026",
        en: "TORNADO++ · Northern Eurasia Finals · 2025–2026",
      },
      previewMedia: null,
    },
    {
      id: "icpc-2024",
      season: "2024–2025",
      team: "KAY",
      contest: {
        kz: "The 2024 ICPC Kazakhstan Regional Contest",
        ru: "The 2024 ICPC Kazakhstan Regional Contest",
        en: "The 2024 ICPC Kazakhstan Regional Contest",
      },
      result: {
        kz: "47-орын · III дәрежелі диплом",
        ru: "47-е место · Диплом III степени",
        en: "Rank 47 · Third Degree Diploma",
      },
      previewKind: "icpc-regional-47",
      previewTag: "ICPC · RANK 47 · 3RD DEG",
      previewCaption: {
        kz: "KAY · III дәрежелі диплом · 2024–2025",
        ru: "KAY · Диплом III степени · 2024–2025",
        en: "KAY · Third Degree Diploma · 2024–2025",
      },
      previewMedia: null,
    },
  ],

  subjectCategories: [
    {
      id: "math",
      title: {
        kz: "Математика",
        ru: "Математика",
        en: "Math",
      },
      items: {
        kz: [
          "Сызықтық алгебра",
          "Математикалық талдау 1, 2",
          "Дискретті математика",
          "Статистика",
        ],
        ru: [
          "Линейная алгебра",
          "Математический анализ 1, 2",
          "Дискретная математика",
          "Статистика",
        ],
        en: [
          "Linear Algebra",
          "Calculus 1, 2",
          "Discrete Math",
          "Statistics",
        ],
      },
    },
    {
      id: "cs-basics",
      title: {
        kz: "Компьютерлік ғылымдар негіздері",
        ru: "Основы Computer Science",
        en: "Computer Science Basics",
      },
      items: {
        kz: [
          "Компьютерлік желілер",
          "Киберқауіпсіздік",
          "Компьютер архитектурасы",
          "Алгоритмдер және деректер құрылымы",
          "АКТ (ICT)",
          "Ақпараттық жүйелер негіздері",
          "Ақпараттық жүйелердегі бизнес",
        ],
        ru: [
          "Компьютерные сети",
          "Кибербезопасность",
          "Архитектура компьютера",
          "Алгоритмы и структуры данных",
          "ИКТ (ICT)",
          "Основы информационных систем",
          "Бизнес в информационных системах",
        ],
        en: [
          "Computer Networks",
          "Cybersecurity",
          "Computer Architecture",
          "Algorithms and Data Structures",
          "ICT",
          "Basics of Information System",
          "Business in Information System",
        ],
      },
    },
    {
      id: "programming",
      title: {
        kz: "Бағдарламалау және деректер",
        ru: "Программирование",
        en: "Programming",
      },
      items: {
        kz: [
          "C++",
          "Python",
          "Веб-әзірлеу (Web Development)",
          "Бэкенд-әзірлеу (Backend Development)",
          "Java тіліндегі ООП",
          "Машиналық оқытуға кіріспе (Intro to ML)",
          "PostgreSQL дерекқорлары",
        ],
        ru: [
          "C++",
          "Python",
          "Веб-разработка (Web Development)",
          "Бэкенд-разработка (Backend Development)",
          "Объектно-ориентированное программирование на Java",
          "Введение в машинное обучение (Intro to ML)",
          "Базы данных в Postgres",
        ],
        en: [
          "C++",
          "Python",
          "Web Development",
          "Backend Development",
          "Object-Oriented Programming in Java",
          "Intro to Machine Learning",
          "Database in Postgres",
        ],
      },
    },
  ],

  languages: [
    { name: { kz: "Қазақ тілі", ru: "Казахский", en: "Kazakh" }, level: "C2" },
    { name: { kz: "Орыс тілі", ru: "Русский", en: "Russian" }, level: "B2" },
    { name: { kz: "Ағылшын тілі", ru: "Английский", en: "English" }, level: "B1" },
    { name: { kz: "Қытай тілі", ru: "Китайский", en: "Chinese" }, level: "A1" },
  ],

  nextYearFocus: {
    kz: ["Deep Learning", "Machine Learning", "Reinforcement Learning", "Computer Vision"],
    ru: ["Deep Learning", "Machine Learning", "Reinforcement Learning", "Computer Vision"],
    en: ["Deep Learning", "Machine Learning", "Reinforcement Learning", "Computer Vision"],
  },

  /* Strictly the 2 real projects from profile-data.md — zero invented projects */
  projects: [
    {
      id: "telco-churn",
      subjectId: "intro-ml",
      subjectLabel: {
        kz: "Intro to Machine Learning",
        ru: "Intro to Machine Learning",
        en: "Intro to Machine Learning",
      },
      title: {
        kz: "Telco Customer Churn Prediction",
        ru: "Telco Customer Churn Prediction",
        en: "Telco Customer Churn Prediction",
      },
      summary: {
        kz: "Машиналық оқытуға кіріспе пәні аясында телеком клиенттерінің кетуін (churn) болжауға арналған оқу жобасы.",
        ru: "Учебный проект по курсу «Введение в машинное обучение», посвящённый прогнозированию оттока клиентов телеком-оператора.",
        en: "Coursework project for Intro to Machine Learning focused on predicting telecommunications customer churn.",
      },
      tools: ["Python", "Intro to ML"],
      status: {
        kz: "Оқу жобасы",
        ru: "Учебный проект",
        en: "Coursework Project",
      },
      url: null,
      previewKind: "ml-churn",
      previewTag: {
        kz: "ML · КЛАССИФИКАЦИЯ ҚИСЫҒЫ",
        ru: "ML · КРИВАЯ КЛАССИФИКАЦИИ",
        en: "ML · CLASSIFICATION CURVE",
      },
      previewCaption: {
        kz: "Telco Churn · Ықтималдық және ROC шегі",
        ru: "Telco Churn · Кривая классификации",
        en: "Telco Churn · Binary Classification Curve",
      },
      previewMedia: null,
    },
    {
      id: "university-registration",
      subjectId: "oop-java",
      subjectLabel: {
        kz: "Java тіліндегі ООП",
        ru: "ООП на Java",
        en: "OOP in Java",
      },
      title: {
        kz: "University Subject Registration System",
        ru: "University Subject Registration System",
        en: "University Subject Registration System",
      },
      summary: {
        kz: "Java тіліндегі объектіге бағытталған бағдарламалау (OOP) пәні аясында жасалған университет пәндеріне тіркелу жүйесі.",
        ru: "Система регистрации студентов на университетские дисциплины, разработанная в рамках курса ООП на Java.",
        en: "University course registration system designed and implemented for Object-Oriented Programming in Java.",
      },
      tools: ["Java", "OOP"],
      status: {
        kz: "Оқу жобасы",
        ru: "Учебный проект",
        en: "Coursework Project",
      },
      url: null,
      previewKind: "oop-uml",
      previewTag: {
        kz: "JAVA · ООП АРХИТЕКТУРАСЫ",
        ru: "JAVA · АРХИТЕКТУРА ООП",
        en: "JAVA · OOP ARCHITECTURE",
      },
      previewCaption: {
        kz: "Пәндерге тіркелу · Класс диаграммасы",
        ru: "Регистрация на курсы · Схема классов",
        en: "Course Registration · Class Relationship Graph",
      },
      previewMedia: null,
    },
  ],

  futurePlans: {
    goal: {
      kz: "Мақсат — білікті AI/ML инженері болу",
      ru: "Цель — стать AI/ML-инженером",
      en: "Future Plan — Become an AI/ML Engineer",
    },
    description: {
      kz: "Академиялық математика, ICPC алгоритмдік ойлау және терең оқыту (Deep Learning, Reinforcement Learning, Computer Vision) бағыттарын ұштастыра отырып, қолданбалы AI/ML жүйелерін құру.",
      ru: "Сочетать математическую базу, алгоритмическую подготовку ICPC и современные методы глубокого обучения (Deep Learning, Reinforcement Learning, Computer Vision) для создания прикладных AI/ML-систем.",
      en: "Combining a strong mathematical foundation, ICPC algorithmic problem solving, and modern deep learning (DL, ML, RL, Computer Vision) to build practical AI/ML systems.",
    },
  },

  hobbies: [
    {
      id: "hobby-problems",
      label: {
        kz: "Есептер шығару (алгоритмдік және логикалық есептер)",
        ru: "Решение задач (алгоритмических и олимпиадных)",
        en: "Solving problems",
      },
      previewKind: "hobby-problems",
      previewTag: {
        kz: "ХОББИ · АЛГОРИТМДЕР",
        ru: "ХОББИ · АЛГОРИТМЫ",
        en: "HOBBY · ALGORITHMS",
      },
      previewCaption: {
        kz: "Графтар, DP және олимпиадалық есептер",
        ru: "Графы, ДП и олимпиадные задачи",
        en: "Graphs, DP & Algorithmic Problem Solving",
      },
      previewMedia: null,
    },
    {
      id: "hobby-languages",
      label: {
        kz: "Шет тілдерін үйрену",
        ru: "Изучение языков",
        en: "Learning languages",
      },
      previewKind: "hobby-languages",
      previewTag: {
        kz: "ХОББИ · ҚАЗ · ОРЫС · АҒЫЛ · ҚЫТАЙ",
        ru: "ХОББИ · КАЗ · РУС · АНГЛ · КИТ",
        en: "HOBBY · KZ · RU · EN · ZH",
      },
      previewCaption: {
        kz: "Қазақ C2 · Орыс B2 · Ағылшын B1 · Қытай A1",
        ru: "Казахский C2 · Русский B2 · Английский B1 · Китайский A1",
        en: "Kazakh C2 · Russian B2 · English B1 · Chinese A1",
      },
      previewMedia: null,
    },
    {
      id: "hobby-hiking",
      label: {
        kz: "Тауға серуендеу (Hiking)",
        ru: "Горный туризм и походы (Hiking)",
        en: "Hiking",
      },
      previewKind: "hobby-hiking",
      previewTag: {
        kz: "ХОББИ · АЛМАТЫ ШЫҢДАРЫ",
        ru: "ХОББИ · ГОРЫ АЛМАТЫ",
        en: "HOBBY · ALMATY PEAKS",
      },
      previewCaption: {
        kz: "Іле Алатауы · Алматы таулары",
        ru: "Заилийский Алатау · Горы Алматы",
        en: "Zailiyskiy Alatau · Almaty Mountain Trails",
      },
      previewMedia: null,
    },
  ],

  contacts: [
    {
      id: "email",
      icon: "mail",
      label: { kz: "Электронды пошта", ru: "Почта", en: "Email" },
      display: "4d1let0@gmail.com",
      copyValue: "4d1let0@gmail.com",
      href: "mailto:4d1let0@gmail.com",
      external: false,
    },
    {
      id: "github",
      icon: "github",
      label: { kz: "GitHub", ru: "GitHub", en: "GitHub" },
      display: "github.com/Ad1let1",
      href: "https://github.com/Ad1let1",
      external: true,
    },
    {
      id: "linkedin",
      icon: "linkedin",
      label: { kz: "LinkedIn", ru: "LinkedIn", en: "LinkedIn" },
      display: "linkedin.com/in/adilet-sergazyuly",
      href: "https://www.linkedin.com/in/adilet-sergazyuly/",
      external: true,
    },
    {
      id: "codeforces",
      icon: "codeforces",
      label: { kz: "Codeforces", ru: "Codeforces", en: "Codeforces" },
      display: "codeforces.com/profile/adl",
      href: "https://codeforces.com/profile/adl",
      external: true,
    },
  ],

  /* Deferred v2+ Extension Point (SCP-OUT-01 / NFR-07):
     Keep empty and unrendered in v1 since no prior job experience exists. */
  experience: [],
};
