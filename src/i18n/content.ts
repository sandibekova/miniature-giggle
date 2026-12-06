export type Lang = 'kk' | 'ru' | 'en' | 'tr';

export const LANGS: { code: Lang; label: string }[] = [
  { code: 'kk', label: 'KK' },
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
  { code: 'tr', label: 'TR' },
];

export interface AchievementCard {
  title: string;
  detail: string;
  icon: 'trophy' | 'blocks' | 'leaf' | 'languages' | 'music';
  image?: string;
  cert?: string;
}

export interface Content {
  nav: {
    home: string;
    education: string;
    achievements: string;
    journey: string;
    noilence: string;
    skills: string;
    contact: string;
  };
  hero: {
    greeting: string;
    name: string;
    role: string;
    tagline: string;
    ctaContact: string;
    ctaProjects: string;
    portraitAlt: string;
  };
  education: {
    title: string;
    subtitle: string;
    items: { school: string; period: string; degree: string; desc: string }[];
  };
  achievements: {
    title: string;
    subtitle: string;
    hint: string;
    cards: AchievementCard[];
  };
  noilence: {
    title: string;
    subtitle: string;
    problem: { title: string; text: string };
    solution: { title: string; text: string };
    impact: { title: string; text: string };
    feats: { title: string; items: string[] };
  };
  skills: {
    title: string;
    subtitle: string;
    languagesTitle: string;
    languages: { name: string; level: string; pct: number }[];
    rolesTitle: string;
    roles: { title: string; desc: string }[];
  };
  contact: {
    title: string;
    subtitle: string;
    telegramLabel: string;
    emailLabel: string;
    privacy: string;
    footer: string;
  };
  journey: {
    title: string;
    subtitle: string;
    subjectsTitle: string;
    subjects: { name: string; desc: string }[];
    currentTitle: string;
    current: string[];
    plansTitle: string;
    plans: string[];
    hobbiesTitle: string;
    hobbies: string[];
  };
  ui: {
    skip: string;
    mainNav: string;
    mobileNav: string;
    langSwitcher: string;
    toggleNav: string;
    metaTitle: string;
    metaDesc: string;
    aquabotAlt: string;
  };
}

export const content: Record<Lang, Content> = {
  kk: {
    nav: {
      home: 'Басты',
      education: 'Білім',
      achievements: 'Жетістіктер',
      journey: "Жоспарлар",
      noilence: 'Noilence',
      skills: 'Дағдылар',
      contact: 'Байланыс',
    },
    hero: {
      greeting: 'Сәлем, мен —',
      name: 'Саида Сандибекова',
      role: 'КБТУ-дың «Компьютерлік инженерия және жүйелер» мамандығының 2-курс студенті',
      tagline:
        'Технология, көшбасшылық және шығармашылықты ұштастырып, қоғамға нақты пайдасы тиетін шешімдер жасаймын.',
      ctaContact: 'Хабарласу',
      ctaProjects: 'Жобам',
      portraitAlt: 'Саида Сандибекованың суреті',
    },
    education: {
      title: 'Білім',
      subtitle: 'Менің оқу жолым',
      items: [
        {
          school: 'Қазақстан-Британ техникалық университеті (КБТУ)',
          period: '2024 — қазіргі уақыт',
          degree: 'Компьютерлік инженерия және жүйелер, 2-курс',
          desc: 'Бағдарламалау, жүйелер архитектурасы және заманауи технологияларды тереңдете меңгеруде.',
        },
        {
          school: '«Білім-Инновация» лицейі (Атырау)',
          period: '2024 жылы бітірді',
          degree: 'Жалпы орта білім',
          desc: 'Жаратылыстану-математика пәндері мен ағылшын тіліне баса назар аударылған білім берді.',
        },
      ],
    },
    achievements: {
      title: 'Жетістіктер',
      subtitle: 'Мойындалған нәтижелерім',
      hint: 'Толығырақ ақпарат алу үшін карточкаға тиіңіз',
      cards: [
        {
          title: 'AWARDX 2024 — Жас кәсіпкерлер үздік 10 финалисі',
          detail:
            'Халықаралық AWARDX байқауының үздік ондығына іліктім. Жоба тұжырымдамасын сарапшы алқасының алдында таныстырып, қорғадым.',
          icon: 'trophy',
          image: '/awardxsft.jpeg',
          cert: undefined,
        },
        {
          title: 'FIRST LEGO League Орталық Азия 2024 — Motivate Award',
          detail:
            'Команда көшбасшысы ретінде робототехника байқауында ерекше жетістік үшін Motivate Award жүлдесіне ие болдым — команданы шабыттандырғаным үшін.',
          icon: 'blocks',
          cert: '/Diplomas-7.pdf',
        },
        {
          title: 'ECOHACK Алматы — 2-орын',
          detail:
            'Noilence командасымен Алматыдағы экологиялық хакатонда 2-орынды жеңіп алдым. ХАТУ ЖОО ұйымдастырған халықаралық деңгейдегі байқау.',
          icon: 'leaf',
          cert: '/INTERNATIONAL.pdf',
        },
        {
          title: 'Шығыс тілдері халықаралық олимпиадасы — III дәреже',
          detail:
            'Қытай тілінен халықаралық олимпиадада III дәрежелі дипломмен марапатталдым (2021–2022 оқу жылы, Уфа).',
          icon: 'languages',
          cert: '/chinese-diploma.pdf',
        },
        {
          title: '10 жыл би өнері — халықаралық фестиваль дипломы',
          detail:
            'Он жыл бойы би өнерімен шұғылданамын. Qazaq Star Dance Music Festival халықаралық байқауының жүлдегері (Тараз, 2021).',
          icon: 'music',
          cert: '/dance-diploma.pdf',
        },
      ],
    },
    noilence: {
      title: 'Noilence жобасы',
      subtitle: 'Таза судың болашағы — технологияда',
      problem: {
        title: 'Мәселе',
        text: 'Су ластануы — аймақтың ең маңызды экологиялық мәселелерінің бірі. Бақылау жүйелері ескірген, тексерістер сирек жүргізіледі, деректер жетіспейді.',
      },
      solution: {
        title: 'Шешім — AquaBot',
        text: 'AquaBot — су сапасын автоматты бақылайтын робот. Датчиктер арқылы нақты уақыт режимінде деректер жинап, ластануды алдын ала анықтайды.',
      },
      impact: {
        title: 'Нәтиже',
        text: 'AquaBot бақылауды арзандатады, жиілетеді және экологиялық шешімдер қабылдауға сенімді деректер береді.',
      },
      feats: {
        title: 'Жобаның жетістіктері',
        items: [
          'ECOHACK Алматы — 2-орын',
          'Almaty Creativity Step — жеңімпаз',
          'Enactus — жоба қатысушысы',
        ],
      },
    },
    skills: {
      title: 'Дағдылар мен тілдер',
      subtitle: 'Жұмыс стилім және қарым-қатынас мүмкіндіктерім',
      languagesTitle: 'Тілдер',
      languages: [
        { name: 'Қазақша', level: 'Ана тілі', pct: 100 },
        { name: 'Орысша', level: 'Еркін', pct: 90 },
        { name: 'Ағылшынша', level: 'C1 · IELTS 7.5', pct: 88 },
        { name: 'Түрікше', level: 'Жоғары деңгей', pct: 72 },
        { name: 'Қытайша', level: 'Бастапқы деңгей', pct: 35 },
      ],
      rolesTitle: 'Ағымдағы рөлдер',
      roles: [
        {
          title: 'Noilence — жоба менеджері',
          desc: 'Команда жұмысын үйлестіру, міндеттер жоспарлау және жобаның стратегиялық дамуы.',
        },
        {
          title: 'OneBilim — ағылшын тілі кураторы',
          desc: 'Студенттерге ағылшын тілін тәжірибеде қолдануға және дамытуға көмектесу.',
        },
        {
          title: 'IELTS 7.5',
          desc: 'Академиялық модуль бойынша халықаралық сертификат.',
        },
      ],
    },
    contact: {
      title: 'Байланыс',
      subtitle: 'Ынтымақтастыққа әзірмін — хабарласыңыз',
      telegramLabel: 'Telegram',
      emailLabel: 'Электрондық пошта',
      privacy:
        'Бұл сайт деректер жинамайды: сервер де, авторизация да жоқ, cookie қолданылмайды және жеке ақпарат сақталмайды.',
      footer: '© 2026 Саида Сандибекова. Барлық құқықтар қорғалған.',
    },
    journey: {
      title: "Оқу және болашақ",
      subtitle: "Меңгерген пәндерім, жоспарларым және хоббиім",
      subjectsTitle: "Меңгерген пәндер — 1-курс (КБТУ)",
      subjects: [
        { name: "Linear Algebra", desc: "1-семестр · Матрицалар, векторлар, сызықтық теңдеулер жүйелері" },
        { name: "Calculus I", desc: "1-семестр · Шектер, туындылар және интегралдар" },
        { name: "Programming Principles I", desc: "1-семестр · Алгоритмдер және бағдарламалау негіздері" },
        { name: "Philosophy", desc: "1-семестр · Ойлау, логика және дүниетаным" },
        { name: "ICT", desc: "1-семестр · Ақпараттық-коммуникациялық технологиялар" },
        { name: "Sociology", desc: "1-семестр · Қоғам және әлеуметтік процестер" },
        { name: "Discrete Structures", desc: "2-семестр · Логика, жиындар, графтар, комбинаторика" },
        { name: "Programming Principles II", desc: "2-семестр · Бағдарламалауды тереңдету, ООП негіздері" },
        { name: "Calculus II", desc: "2-семестр · Қатарлар, көп айнымалы функциялар" },
        { name: "Chinese Language (A1)", desc: "2-семестр · Қытай тілі, бастапқы деңгей" },
        { name: "History of Kazakhstan", desc: "2-семестр · Қазақстанның тарихы мен мемлекеттілігі" },
      ],
      currentTitle: "Қазір оқып жатырмын (3-семестр)",
      current: ["Software Engineering", "Algorithms and Data Structures", "Databases", "Statistics", "Physics", "Дене шынықтыру"],
      plansTitle: "Болашақ жоспарлар",
      plans: ["Жоба менеджменті саласында тереңірек дамып, технологиялық командаларды басқару.", "Деректер аналитикасын меңгеріп, шешімдерді деректерге сүйеніп қабылдау.", "Noilence жобасын пилоттық тестілеуге дейін жеткізу."],
      hobbiesTitle: "Хоббиім",
      hobbies: ["Би — 10 жыл (хип-хоп)", "Шет тілдерін үйрену: қытай, түрік", "Ағылшын тілін үйрету және тәлімгерлік"],
    },
    ui: {
      skip: "Мазмұнға өту",
      mainNav: "Негізгі навигация",
      mobileNav: "Мобильді навигация",
      langSwitcher: "Тілді ауыстыру",
      toggleNav: "Мәзірді ашу/жабу",
      metaTitle: "Саида Сандибекова — Портфолио",
      metaDesc: "Саида Сандибекова — КБТУ «Компьютерлік инженерия және жүйелер» студенті. Жетістіктер, Noilence жобасы, дағдылар және байланыс.",
      aquabotAlt: "AquaBot — Noilence жобасының су сапасын бақылайтын роботы",
    },
  },

  ru: {
    nav: {
      home: 'Главная',
      education: 'Образование',
      achievements: 'Достижения',
      journey: "Планы",
      noilence: 'Noilence',
      skills: 'Навыки',
      contact: 'Контакты',
    },
    hero: {
      greeting: 'Привет, я —',
      name: 'Саида Сандибекова',
      role: 'Студентка 2-го курса КБТУ, специальность «Computer Engineering and Systems»',
      tagline:
        'Соединяю технологии, лидерство и творчество, чтобы создавать решения с реальным влиянием на жизнь людей.',
      ctaContact: 'Написать мне',
      ctaProjects: 'Мой проект',
      portraitAlt: 'Портрет Саиды Сандибековой',
    },
    education: {
      title: 'Образование',
      subtitle: 'Мой академический путь',
      items: [
        {
          school: 'Казахстанско-Британский технический университет (КБТУ)',
          period: '2024 — по настоящее время',
          degree: 'Computer Engineering and Systems, 2-й курс',
          desc: 'Углублённо изучаю программирование, архитектуру систем и современные технологии.',
        },
        {
          school: 'Лицей «Білім-Инновация» (Атырау)',
          period: 'Окончила в 2024 году',
          degree: 'Среднее общее образование',
          desc: 'Обучение с акцентом на точные науки и английский язык.',
        },
      ],
    },
    achievements: {
      title: 'Достижения',
      subtitle: 'Награды и признание',
      hint: 'Нажмите на карточку, чтобы узнать подробнее',
      cards: [
        {
          title: 'AWARDX 2024 — Финалист, Топ-10 молодых предпринимателей',
          detail:
            'Вошла в топ-10 международного конкурса AWARDX: представила и защитила проект перед экспертным жюри.',
          icon: 'trophy',
          image: '/awardxsft.jpeg',
        },
        {
          title: 'FIRST LEGO League Центральная Азия 2024 — Motivate Award',
          detail:
            'Как лидер команды «Seventeen» получила награду Motivate Award за командный дух и мотивацию на чемпионате по робототехнике.',
          icon: 'blocks',
          cert: '/Diplomas-7.pdf',
        },
        {
          title: 'ECOHACK Алматы — 2-е место',
          detail:
            'Завоевала 2-е место в международном экологическом хакатоне в составе команды проекта Noilence. Организатор — Международный университет ИТУ.',
          icon: 'leaf',
          cert: '/INTERNATIONAL.pdf',
        },
        {
          title: 'Международная олимпиада по восточным языкам — III степень',
          detail:
            'Диплом III степени на Международной олимпиаде по китайскому языку (2021–2022 уч. год, Уфа).',
          icon: 'languages',
          cert: '/chinese-diploma.pdf',
        },
        {
          title: '10 лет танцев — диплом международного фестиваля',
          detail:
            'Занимаюсь танцами 10 лет. Лауреат Международного конкурса Qazaq Star Dance Music Festival (Тараз, 2021), направление Hip-hop.',
          icon: 'music',
          cert: '/dance-diploma.pdf',
        },
      ],
    },
    noilence: {
      title: 'Проект Noilence',
      subtitle: 'Технология на службе чистой воды',
      problem: {
        title: 'Проблема',
        text: 'Загрязнение воды — одна из острейших экологических проблем региона. Существующий мониторинг неэффективен: оборудование устарело, проверки редки, данных не хватает.',
      },
      solution: {
        title: 'Решение — AquaBot',
        text: 'AquaBot — робот для автоматического мониторинга качества воды в режиме реального времени: собирает данные с датчиков и своевременно выявляет загрязнение.',
      },
      impact: {
        title: 'Результат',
        text: 'AquaBot делает мониторинг дешевле и регулярнее, обеспечивая достоверные данные для экологических решений.',
      },
      feats: {
        title: 'Достижения проекта',
        items: [
          'ECOHACK Алматы — 2-е место',
          'Almaty Creativity Step — победитель',
          'Enactus — участник',
        ],
      },
    },
    skills: {
      title: 'Навыки и языки',
      subtitle: 'Как я работаю и общаюсь',
      languagesTitle: 'Языки',
      languages: [
        { name: 'Казахский', level: 'Родной', pct: 100 },
        { name: 'Русский', level: 'Свободно', pct: 90 },
        { name: 'Английский', level: 'C1 · IELTS 7.5', pct: 88 },
        { name: 'Турецкий', level: 'Уверенный', pct: 72 },
        { name: 'Китайский', level: 'Начальный', pct: 35 },
      ],
      rolesTitle: 'Текущие роли',
      roles: [
        {
          title: 'Noilence — проджект-менеджер',
          desc: 'Координация команды, планирование задач, стратегическое развитие проекта.',
        },
        {
          title: 'OneBilim — куратор по английскому языку',
          desc: 'Помогаю студентам практиковать и совершенствовать английский.',
        },
        {
          title: 'IELTS 7.5',
          desc: 'Международный сертификат, академический модуль.',
        },
      ],
    },
    contact: {
      title: 'Контакты',
      subtitle: 'Открыта к сотрудничеству — пишите в любое время',
      telegramLabel: 'Telegram',
      emailLabel: 'Электронная почта',
      privacy:
        'Сайт не собирает личные данные: нет сервера, авторизации, cookies и хранения информации.',
      footer: '© 2026 Саида Сандибекова. Все права защищены.',
    },
    journey: {
      title: "Учёба и будущее",
      subtitle: "Пройденные предметы, планы и увлечения",
      subjectsTitle: "Пройденные предметы — 1 курс (КБТУ)",
      subjects: [
        { name: "Linear Algebra", desc: "1 семестр · Матрицы, векторы, системы линейных уравнений" },
        { name: "Calculus I", desc: "1 семестр · Пределы, производные и интегралы" },
        { name: "Programming Principles I", desc: "1 семестр · Основы алгоритмов и программирования" },
        { name: "Philosophy", desc: "1 семестр · Мышление, логика и мировоззрение" },
        { name: "ICT", desc: "1 семестр · Информационно-коммуникационные технологии" },
        { name: "Sociology", desc: "1 семестр · Общество и социальные процессы" },
        { name: "Discrete Structures", desc: "2 семестр · Логика, множества, графы, комбинаторика" },
        { name: "Programming Principles II", desc: "2 семестр · Углублённое программирование, основы ООП" },
        { name: "Calculus II", desc: "2 семестр · Ряды, функции нескольких переменных" },
        { name: "Chinese Language (A1)", desc: "2 семестр · Китайский язык, начальный уровень" },
        { name: "History of Kazakhstan", desc: "2 семестр · История и государственность Казахстана" },
      ],
      currentTitle: "Изучаю сейчас (3 семестр)",
      current: ["Software Engineering", "Algorithms and Data Structures", "Databases", "Statistics", "Physics", "Физическая культура"],
      plansTitle: "Планы на будущее",
      plans: ["Развиваться в управлении проектами и руководить технологическими командами.", "Освоить анализ данных и принимать решения на основе данных.", "Довести проект Noilence до пилотного тестирования."],
      hobbiesTitle: "Увлечения",
      hobbies: ["Танцы — 10 лет (хип-хоп)", "Изучение языков: китайский, турецкий", "Преподавание английского и наставничество"],
    },
    ui: {
      skip: "Перейти к содержимому",
      mainNav: "Основная навигация",
      mobileNav: "Мобильная навигация",
      langSwitcher: "Выбор языка",
      toggleNav: "Открыть/закрыть меню",
      metaTitle: "Саида Сандибекова — Портфолио",
      metaDesc: "Саида Сандибекова — студентка КБТУ, «Компьютерная инженерия и системы». Достижения, проект Noilence, навыки и контакты.",
      aquabotAlt: "AquaBot — робот проекта Noilence для мониторинга качества воды",
    },
  },

  en: {
    nav: {
      home: 'Home',
      education: 'Education',
      achievements: 'Achievements',
      journey: "Plans",
      noilence: 'Noilence',
      skills: 'Skills',
      contact: 'Contact',
    },
    hero: {
      greeting: "Hi, I'm",
      name: 'Saida Sandibekova',
      role: '2nd-year Computer Engineering & Systems student at KBTU',
      tagline:
        'I combine technology, leadership and creativity to build solutions with real impact for society.',
      ctaContact: 'Get in touch',
      ctaProjects: 'My project',
      portraitAlt: 'Portrait of Saida Sandibekova',
    },
    education: {
      title: 'Education',
      subtitle: 'My academic path',
      items: [
        {
          school: 'Kazakh-British Technical University (KBTU)',
          period: '2024 — present',
          degree: 'Computer Engineering and Systems, 2nd year',
          desc: 'Deep-diving into programming, system architecture and modern technologies.',
        },
        {
          school: 'Bilim Innovational Lyceum (Atyrau)',
          period: 'Graduated 2024',
          degree: 'Secondary education',
          desc: 'Strong focus on STEM subjects and English.',
        },
      ],
    },
    achievements: {
      title: 'Achievements',
      subtitle: 'Recognition & awards',
      hint: 'Tap a card to reveal more',
      cards: [
        {
          title: 'AWARDX 2024 — Top 10 Young Entrepreneurs Finalist',
          detail:
            'Made the top 10 of the international AWARDX competition: pitched and defended the project concept before an expert jury.',
          icon: 'trophy',
          image: '/awardxsft.jpeg',
        },
        {
          title: 'FIRST LEGO League Central Asia 2024 — Motivate Award',
          detail:
            'As team leader of "Seventeen", earned the Motivate Award for team spirit and motivation at the Central Asia Championship.',
          icon: 'blocks',
          cert: '/Diplomas-7.pdf',
        },
        {
          title: 'ECOHACK Almaty — 2nd place',
          detail:
            'Won 2nd place at the international ecology hackathon as part of the Noilence team. Organized by International IT University.',
          icon: 'leaf',
          cert: '/INTERNATIONAL.pdf',
        },
        {
          title: 'International Oriental Languages Olympiad — 3rd degree',
          detail:
            'Awarded a 3rd-degree diploma at the International Olympiad in Chinese language (2021–2022, Ufa).',
          icon: 'languages',
          cert: '/chinese-diploma.pdf',
        },
        {
          title: '10 years of dancing — international festival diploma',
          detail:
            'Dancing for 10 years. Laureate of the Qazaq Star Dance Music Festival (Taraz, 2021), Hip-hop category.',
          icon: 'music',
          cert: '/dance-diploma.pdf',
        },
      ],
    },
    noilence: {
      title: 'Noilence Project',
      subtitle: 'Technology for cleaner water',
      problem: {
        title: 'Problem',
        text: 'Water pollution is one of the most pressing environmental issues in the region. Monitoring is inadequate — outdated equipment, infrequent checks and a critical lack of data.',
      },
      solution: {
        title: 'Solution — AquaBot',
        text: 'AquaBot is a robot for real-time automated water-quality monitoring: it gathers sensor data continuously and flags pollution before it spreads.',
      },
      impact: {
        title: 'Impact',
        text: 'AquaBot makes monitoring cheaper and more frequent, providing reliable data for environmental decision-making.',
      },
      feats: {
        title: 'Project achievements',
        items: [
          'ECOHACK Almaty — 2nd place',
          'Almaty Creativity Step — winner',
          'Enactus — project participant',
        ],
      },
    },
    skills: {
      title: 'Skills & Languages',
      subtitle: 'How I work and communicate',
      languagesTitle: 'Languages',
      languages: [
        { name: 'Kazakh', level: 'Native', pct: 100 },
        { name: 'Russian', level: 'Fluent', pct: 90 },
        { name: 'English', level: 'C1 · IELTS 7.5', pct: 88 },
        { name: 'Turkish', level: 'Confident', pct: 72 },
        { name: 'Chinese', level: 'Beginner', pct: 35 },
      ],
      rolesTitle: 'Current roles',
      roles: [
        {
          title: 'Noilence — Project Manager',
          desc: 'Coordinating the team, planning deliverables and driving the project forward.',
        },
        {
          title: 'OneBilim — English curator',
          desc: 'Helping students practise and improve their English.',
        },
        {
          title: 'IELTS 7.5',
          desc: 'International certificate, academic module.',
        },
      ],
    },
    contact: {
      title: 'Contact',
      subtitle: "I'd love to collaborate — reach out any time",
      telegramLabel: 'Telegram',
      emailLabel: 'Email',
      privacy:
        'No personal data is collected: this site runs without a server or sign-in, uses no cookies and stores no personal information.',
      footer: '© 2026 Saida Sandibekova. All rights reserved.',
    },
    journey: {
      title: "Studies & Future",
      subtitle: "Completed subjects, plans and hobbies",
      subjectsTitle: "Completed subjects — 1st year (KBTU)",
      subjects: [
        { name: "Linear Algebra", desc: "Semester 1 · Matrices, vectors, systems of linear equations" },
        { name: "Calculus I", desc: "Semester 1 · Limits, derivatives and integrals" },
        { name: "Programming Principles I", desc: "Semester 1 · Fundamentals of algorithms and programming" },
        { name: "Philosophy", desc: "Semester 1 · Critical thinking, logic and worldview" },
        { name: "ICT", desc: "Semester 1 · Information and communication technologies" },
        { name: "Sociology", desc: "Semester 1 · Society and social processes" },
        { name: "Discrete Structures", desc: "Semester 2 · Logic, sets, graphs, combinatorics" },
        { name: "Programming Principles II", desc: "Semester 2 · Advanced programming, OOP basics" },
        { name: "Calculus II", desc: "Semester 2 · Series and multivariable functions" },
        { name: "Chinese Language (A1)", desc: "Semester 2 · Chinese language, beginner level" },
        { name: "History of Kazakhstan", desc: "Semester 2 · History and statehood of Kazakhstan" },
      ],
      currentTitle: "Currently studying (Semester 3)",
      current: ["Software Engineering", "Algorithms and Data Structures", "Databases", "Statistics", "Physics", "Physical Education"],
      plansTitle: "Future plans",
      plans: ["Grow in project management and lead technology teams.", "Master data analytics to make data-driven decisions.", "Take the Noilence project to pilot testing."],
      hobbiesTitle: "Hobbies",
      hobbies: ["Dancing — 10 years (hip-hop)", "Learning languages: Chinese, Turkish", "Teaching English and mentoring"],
    },
    ui: {
      skip: "Skip to content",
      mainNav: "Main navigation",
      mobileNav: "Mobile navigation",
      langSwitcher: "Language switcher",
      toggleNav: "Toggle navigation",
      metaTitle: "Saida Sandibekova — Portfolio",
      metaDesc: "Saida Sandibekova — Computer Engineering and Systems student at KBTU. Achievements, Noilence AquaBot project, skills and contacts.",
      aquabotAlt: "AquaBot — Noilence water quality monitoring robot",
    },
  },

  tr: {
    nav: {
      home: 'Ana Sayfa',
      education: 'Eğitim',
      achievements: 'Başarılar',
      journey: "Planlar",
      noilence: 'Noilence',
      skills: 'Yetenekler',
      contact: 'İletişim',
    },
    hero: {
      greeting: 'Merhaba, ben',
      name: 'Saida Sandibekova',
      role: "KBTU'de Bilgisayar Mühendisliği ve Sistemleri bölümü 2. sınıf öğrencisi",
      tagline:
        'Teknolojiyi, liderliği ve yaratıcılığı bir araya getirerek toplum için gerçek fark yaratan çözümler üretiyorum.',
      ctaContact: 'İletişime geç',
      ctaProjects: 'Projem',
      portraitAlt: "Saida Sandibekova'nın portresi",
    },
    education: {
      title: 'Eğitim',
      subtitle: 'Akademik yolculuğum',
      items: [
        {
          school: 'Kazak-British Teknik Üniversitesi (KBTU)',
          period: '2024 — devam ediyor',
          degree: 'Bilgisayar Mühendisliği ve Sistemleri, 2. sınıf',
          desc: 'Programlama, sistem mimarisi ve modern teknolojileri derinlemesine öğreniyorum.',
        },
        {
          school: 'Bilim İnovasyon Lisesi (Atırau)',
          period: '2024 mezunu',
          degree: 'Lise eğitimi',
          desc: 'Fen bilimleri ve İngilizce ağırlıklı eğitim.',
        },
      ],
    },
    achievements: {
      title: 'Başarılar',
      subtitle: 'Ödüller ve tanınma',
      hint: 'Daha fazlası için karta dokunun',
      cards: [
        {
          title: 'AWARDX 2024 — Genç Girişimciler İlk 10 Finalisti',
          detail:
            "Uluslararası AWARDX yarışmasında ilk 10'a girdim: proje konseptimi uzman jüri önünde sundum ve savundum.",
          icon: 'trophy',
          image: '/awardxsft.jpeg',
        },
        {
          title: 'FIRST LEGO League Orta Asya 2024 — Motivate Award',
          detail:
            '"Seventeen" takımının lideri olarak Orta Asya Şampiyonasında takım ruhu ve motivasyon için Motivate Award ödülünü kazandım.',
          icon: 'blocks',
          cert: '/Diplomas-7.pdf',
        },
        {
          title: 'ECOHACK Almatı — 2. yer',
          detail:
            'Noilence ekibiyle uluslararası ekoloji hackathonunda 2. olduk. Organizatör: Uluslararası IT Üniversitesi.',
          icon: 'leaf',
          cert: '/INTERNATIONAL.pdf',
        },
        {
          title: 'Uluslararası Doğu Dilleri Olimpiyatı — 3. derece',
          detail:
            'Uluslararası Çince Dil Olimpiyatında 3. derece diploma aldım (2021–2022 öğretim yılı, Ufa).',
          icon: 'languages',
          cert: '/chinese-diploma.pdf',
        },
        {
          title: '10 yıllık dans — uluslararası festival diploması',
          detail:
            '10 yıldır dans ediyorum. Qazaq Star Dance Music Festival uluslararası yarışmasının ödüllüsüyüm (Taraz, 2021), Hip-hop dalı.',
          icon: 'music',
          cert: '/dance-diploma.pdf',
        },
      ],
    },
    noilence: {
      title: 'Noilence Projesi',
      subtitle: 'Daha temiz su için teknoloji',
      problem: {
        title: 'Sorun',
        text: 'Su kirliliği bölgenin en acil çevre sorunlarından biri. Mevcut izleme yetersiz: ekipmanlar eski, denetimler seyrek, veri kritik düzeyde eksik.',
      },
      solution: {
        title: 'Çözüm — AquaBot',
        text: 'AquaBot, gerçek zamanlı otomatik su kalitesi izleme robotu: sensörlerden sürekli veri toplayarak kirliliği yayılmadan tespit eder.',
      },
      impact: {
        title: 'Etki',
        text: 'AquaBot izlemeyi daha uygun maliyetli ve düzenli hale getirerek çevresel kararlar için güvenilir veri sağlar.',
      },
      feats: {
        title: 'Proje başarıları',
        items: [
          'ECOHACK Almatı — 2. yer',
          'Almaty Creativity Step — kazanan',
          'Enactus — katılımcı',
        ],
      },
    },
    skills: {
      title: 'Yetenekler ve Diller',
      subtitle: 'Nasıl çalışıyorum ve iletişim kuruyorum',
      languagesTitle: 'Diller',
      languages: [
        { name: 'Kazakça', level: 'Ana dil', pct: 100 },
        { name: 'Rusça', level: 'Akıcı', pct: 90 },
        { name: 'İngilizce', level: 'C1 · IELTS 7.5', pct: 88 },
        { name: 'Türkçe', level: 'İyi düzey', pct: 72 },
        { name: 'Çince', level: 'Başlangıç', pct: 35 },
      ],
      rolesTitle: 'Mevcut roller',
      roles: [
        {
          title: 'Noilence — Proje Yöneticisi (PM)',
          desc: 'Ekip koordinasyonu, görev planlaması ve projenin stratejik gelişimi.',
        },
        {
          title: "OneBilim — İngilizce küratörü",
          desc: "Öğrencilerin İngilizce pratiğini geliştirmelerine destek oluyorum.",
        },
        {
          title: 'IELTS 7.5',
          desc: 'Akademik modül uluslararası sertifikası.',
        },
      ],
    },
    contact: {
      title: 'İletişim',
      subtitle: 'İş birliğine açığım — istediğiniz zaman yazın',
      telegramLabel: 'Telegram',
      emailLabel: 'E-posta',
      privacy:
        'Kişisel veri toplanmaz: site sunucu ve giriş sistemi olmadan çalışır, çerez kullanmaz, bilgi saklamaz.',
      footer: '© 2026 Saida Sandibekova. Tüm hakları saklıdır.',
    },
    journey: {
      title: "Eğitim ve Gelecek",
      subtitle: "Tamamladığım dersler, planlarım ve hobilerim",
      subjectsTitle: "Tamamlanan dersler — 1. sınıf (KBTU)",
      subjects: [
        { name: "Linear Algebra", desc: "1. dönem · Matrisler, vektörler, doğrusal denklem sistemleri" },
        { name: "Calculus I", desc: "1. dönem · Limitler, türevler ve integraller" },
        { name: "Programming Principles I", desc: "1. dönem · Algoritma ve programlamanın temelleri" },
        { name: "Philosophy", desc: "1. dönem · Düşünme, mantık ve dünya görüşü" },
        { name: "ICT", desc: "1. dönem · Bilgi ve iletişim teknolojileri" },
        { name: "Sociology", desc: "1. dönem · Toplum ve sosyal süreçler" },
        { name: "Discrete Structures", desc: "2. dönem · Mantık, kümeler, graflar, kombinatorik" },
        { name: "Programming Principles II", desc: "2. dönem · İleri programlama, OOP temelleri" },
        { name: "Calculus II", desc: "2. dönem · Seriler ve çok değişkenli fonksiyonlar" },
        { name: "Chinese Language (A1)", desc: "2. dönem · Çince, başlangıç seviyesi" },
        { name: "History of Kazakhstan", desc: "2. dönem · Kazakistan tarihi ve devletçiliği" },
      ],
      currentTitle: "Şu an aldığım dersler (3. dönem)",
      current: ["Software Engineering", "Algorithms and Data Structures", "Databases", "Statistics", "Physics", "Beden Eğitimi"],
      plansTitle: "Gelecek planları",
      plans: ["Proje yönetiminde gelişmek ve teknoloji ekiplerini yönetmek.", "Veri analitiğinde uzmanlaşıp veriye dayalı kararlar almak.", "Noilence projesini pilot teste taşımak."],
      hobbiesTitle: "Hobiler",
      hobbies: ["Dans — 10 yıl (hip-hop)", "Dil öğrenmek: Çince, Türkçe", "İngilizce öğretmek ve mentorluk"],
    },
    ui: {
      skip: "İçeriğe geç",
      mainNav: "Ana menü",
      mobileNav: "Mobil menü",
      langSwitcher: "Dil seçimi",
      toggleNav: "Menüyü aç/kapat",
      metaTitle: "Saida Sandibekova — Portfolyo",
      metaDesc: "Saida Sandibekova — KBTU Bilgisayar Mühendisliği ve Sistemleri öğrencisi. Başarılar, Noilence projesi, beceriler ve iletişim.",
      aquabotAlt: "AquaBot — Noilence su kalitesi izleme robotu",
    },
  },
};
