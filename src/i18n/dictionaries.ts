export type Lang = 'en' | 'ru' | 'kz';

export const LANGS: Lang[] = ['en', 'ru', 'kz'];

export const LANG_NAMES: Record<Lang, string> = {
  en: 'English',
  ru: 'Русский',
  kz: 'Қазақша',
};

const en = {
  meta: {
    title: 'Aibek Doskeyev — Software Engineering Portfolio',
    skipToContent: 'Skip to main content',
  },
  contactNotYet: 'Not provided yet',
  nav: {
    home: 'Home',
    about: 'About Me',
    education: 'Education',
    achievements: 'Achievements',
    skills: 'Technical Skills',
    subjects: 'Academic Subjects',
    projects: 'Projects',
    activities: 'Sports & Activities',
    future: 'Future Plans',
    contact: 'Contact',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    language: 'Language',
    switchTo: 'Switch language to {lang}',
  },
  hero: {
    initials: 'AD',
    greeting: 'Hello, I am',
    name: 'Aibek Doskeyev',
    role: 'Software Engineering Student',
    tagline: 'Information Systems major at KBTU, building toward a career in artificial intelligence and machine learning.',
    ctaProjects: 'View my project',
    ctaContact: 'Contact me',
    scroll: 'Scroll down',
  },
  about: {
    label: 'About Me',
    title: 'Who I am',
    p1: 'I am Aibek Doskeyev, a Software Engineering student majoring in Information Systems at Kazakh-British Technical University (KBTU). I graduated from School-Gymnasium No. 38 with honors and have maintained excellent academic performance throughout my studies.',
    p2: 'Before university, I was a professional football player. Years of training and competition taught me discipline, teamwork and resilience — qualities I now apply to software engineering.',
    p3: 'My goal is to become an AI/ML Engineer. I am passionate about software engineering, artificial intelligence, machine learning and technology, and I follow sports as both a former athlete and a fan.',
    facts: {
      title: 'At a glance',
      university: 'University',
      universityValue: 'KBTU',
      major: 'Major',
      majorValue: 'Information Systems',
      goal: 'Career goal',
      goalValue: 'AI/ML Engineer',
      background: 'Background',
      backgroundValue: 'Former professional football player',
      school: 'High school',
      schoolValue: 'School-Gymnasium No. 38, graduated with honors',
      performance: 'Academic performance',
      performanceValue: 'Excellent, with honors graduation',
    },
  },
  education: {
    label: 'Education',
    title: 'My academic path',
    university: 'Kazakh-British Technical University (KBTU)',
    universityDegree: 'Bachelor — Information Systems',
    universityStatus: 'Currently studying Software Engineering',
    universityDetail:
      'Studying the theory and practice of information systems: programming, databases, networks and the engineering discipline behind reliable software.',
    school: 'School-Gymnasium No. 38',
    schoolDegree: 'Graduated with honors',
    schoolStatus: 'Secondary education',
    schoolDetail:
      'Completed secondary school with distinction, building a strong foundation in mathematics and the natural sciences.',
  },
  achievements: {
    label: 'Achievements',
    title: 'Milestones I am proud of',
    items: [
      {
        title: 'Graduated high school with honors',
        text: 'Awarded for consistent academic excellence at School-Gymnasium No. 38.',
      },
      {
        title: 'Excellent university performance',
        text: 'Maintaining excellent results in my Information Systems program at KBTU.',
      },
      {
        title: 'Professional football career',
        text: 'Competed as a professional football player before choosing my academic path.',
      },
    ],
  },
  skills: {
    label: 'Technical Skills',
    title: 'Technologies I study and use',
    groups: [
      {
        name: 'Programming languages',
        items: ['Java', 'C++', 'Python'],
      },
      {
        name: 'Data & queries',
        items: ['SQL'],
      },
      {
        name: 'Web development',
        items: ['HTML', 'CSS', 'JavaScript'],
      },
      {
        name: 'Operating systems & tools',
        items: ['Linux'],
      },
    ],
  },
  subjects: {
    label: 'Academic Subjects',
    title: 'What I study',
    note: 'Listed as topics studied as part of my university program.',
    items: [
      {
        name: 'Programming (Java, C++, Python)',
        text: 'Algorithms, data structures and object-oriented design across the languages I study.',
      },
      {
        name: 'Databases & SQL',
        text: 'Relational data modelling, querying and the fundamentals of data management.',
      },
      {
        name: 'Web technologies',
        text: 'HTML, CSS and JavaScript — structure, presentation and interactivity of the web.',
      },
      {
        name: 'Operating systems & Linux',
        text: 'Working with the command line, processes and the Linux environment.',
      },
      {
        name: 'Information systems',
        text: 'How organisations design, build and operate the systems people rely on.',
      },
      {
        name: 'Mathematics for engineering',
        text: 'The mathematical foundations behind computing and, increasingly, machine learning.',
      },
    ],
  },
  projects: {
    label: 'Projects',
    title: 'Academic work',
    smartCampus: {
      name: 'Smart Campus Room Availability Checker',
      subtitle: 'University course project',
      text: 'A system that helps students find which campus rooms are free right now. I designed the room-availability logic, the data model and the query layer that answers "where can I study or meet?" as students move between classes.',
      points: [
        'Checks and displays current room availability across campus',
        'Designed around schedule and room data structures',
        'Built with the programming and SQL skills from my studies',
      ],
      tags: ['Software design', 'Data modelling', 'SQL', 'Problem solving'],
    },
    more: 'More projects are in progress as I continue my studies.',
  },
  activities: {
    label: 'Sports & Activities',
    title: 'Beyond the classroom',
    footballTitle: 'Professional football',
    footballText:
      'I played football professionally before university. Training taught me discipline, focus and how to perform under pressure; competing taught me teamwork and how to lose and win as a group.',
    footballLessons: ['Discipline & routine', 'Teamwork', 'Resilience under pressure'],
    interestTitle: 'Interests',
    interestText:
      'Software engineering, artificial intelligence, machine learning, technology and sports. I follow how technology changes both the game and the industry I am preparing to enter.',
  },
  future: {
    label: 'Future Plans',
    title: 'Where I am heading',
    items: [
      {
        title: 'Deepen AI/ML expertise',
        text: 'Move from foundations to applied machine learning: model training, evaluation and responsible deployment.',
      },
      {
        title: 'Build real ML projects',
        text: 'Apply what I learn to practical systems that solve problems for real users, starting on campus.',
      },
      {
        title: 'Grow as an engineer',
        text: 'Strengthen my engineering habits — clean code, testing and systems thinking — alongside my AI focus.',
      },
    ],
  },
  contact: {
    label: 'Contact',
    title: 'Get in touch',
    notice:
      'Contact details have not yet been provided. Public contact information will appear here once it is added.',
    instagramLabel: 'Instagram',
    instagramDescription: 'Follow my updates and daily life',
    telegramLabel: 'Telegram',
    telegramDescription: 'Message me directly in Telegram',
    formTitle: 'Send a message',
    formNote:
      'Messages are sent securely through Formspree. Your details are used only to process this message.',
    name: 'Name',
    namePlaceholder: 'Your name',
    email: 'Email',
    emailPlaceholder: 'Your email address',
    message: 'Message',
    messagePlaceholder: 'Your message',
    send: 'Send message',
    errorRequired: 'Please fill in this field.',
    errorEmail: 'Please enter a valid email address.',
    notDelivered:
      'Not delivered: public contact details are not configured yet. This form does not send messages.',
    nameLabel: 'Name field',
    emailLabel: 'Email field',
    messageLabel: 'Message field',
    required: 'required',
    loading: 'Sending…',
    success: 'Your message was sent successfully.',
    submitError: 'The message could not be sent. Please try again later.',
    spam: 'Please wait a few seconds before trying again.',
    honeypotLabel: 'Leave this field empty',
  },
  footer: {
    madeWith: 'Designed and built as a Software Engineering portfolio project.',
    langLabel: 'Site language',
    noPhoto: 'No personal photograph is used — by design, for privacy.',
  },
};

export type Dict = typeof en;

const ru: Dict = {
  meta: {
    title: 'Айбек Доскейев — портфолио инженера-программиста',
    skipToContent: 'Перейти к основному содержанию',
  },
  contactNotYet: 'Пока не указано',
  nav: {
    home: 'Главная',
    about: 'Обо мне',
    education: 'Образование',
    achievements: 'Достижения',
    skills: 'Навыки',
    subjects: 'Учебные дисциплины',
    projects: 'Проекты',
    activities: 'Спорт и активность',
    future: 'Планы',
    contact: 'Контакты',
    openMenu: 'Открыть меню навигации',
    closeMenu: 'Закрыть меню навигации',
    language: 'Язык',
    switchTo: 'Переключить язык на {lang}',
  },
  hero: {
    initials: 'AD',
    greeting: 'Здравствуйте, я',
    name: 'Айбек Доскейев',
    role: 'Студент-программист',
    tagline: 'Студент КБТУ по специальности «Информационные системы». Готовлюсь к карьере в области искусственного интеллекта и машинного обучения.',
    ctaProjects: 'Мой проект',
    ctaContact: 'Связаться',
    scroll: 'Прокрутить вниз',
  },
  about: {
    label: 'Обо мне',
    title: 'Кто я',
    p1: 'Я Айбек Доскейев, студент по специальности «Программная инженерия» (Информационные системы) в Казахстанско-Британском техническом университете (КБТУ). Окончил школу-гимназию № 38 с отличием и учусь на отлично.',
    p2: 'До университета я был профессиональным футболистом. Годы тренировок и соревнований научили меня дисциплине, командной работе и стойкости — качествам, которые я теперь применяю в программной инженерии.',
    p3: 'Моя цель — стать инженером в области ИИ и машинного обучения. Мне интересны программная инженерия, искусственный интеллект, машинное обучение, технологии и спорт.',
    facts: {
      title: 'Кратко',
      university: 'Университет',
      universityValue: 'КБТУ',
      major: 'Специальность',
      majorValue: 'Информационные системы',
      goal: 'Цель',
      goalValue: 'Инженер по ИИ/ML',
      background: 'Прошлое',
      backgroundValue: 'Бывший профессиональный футболист',
      school: 'Школа',
      schoolValue: 'Школа-гимназия № 38, окончена с отличием',
      performance: 'Успеваемость',
      performanceValue: 'Отличная, с отличием окончил школу',
    },
  },
  education: {
    label: 'Образование',
    title: 'Мой путь в учёбе',
    university: 'Казахстанско-Британский технический университет (КБТУ)',
    universityDegree: 'Бакалавриат — Информационные системы',
    universityStatus: 'Учусь сейчас',
    universityDetail:
      'Изучаю теорию и практику информационных систем: программирование, базы данных, сети и инженерные подходы к надёжному ПО.',
    school: 'Школа-гимназия № 38',
    schoolDegree: 'Окончена с отличием',
    schoolStatus: 'Среднее образование',
    schoolDetail:
      'Окончил школу с отличием, получив прочную базу по математике и естественным наукам.',
  },
  achievements: {
    label: 'Достижения',
    title: 'Чем я горжусь',
    items: [
      {
        title: 'Школа с отличием',
        text: 'Награда за стабильную успеваемость в школе-гимназии № 38.',
      },
      {
        title: 'Отличная учёба в университете',
        text: 'Поддерживаю отличные результаты по программе «Информационные системы» в КБТУ.',
      },
      {
        title: 'Профессиональный футбол',
        text: 'Соревновался как профессиональный футболист до выбора академического пути.',
      },
    ],
  },
  skills: {
    label: 'Навыки',
    title: 'Технологии, которые я изучаю',
    groups: [
      { name: 'Языки программирования', items: ['Java', 'C++', 'Python'] },
      { name: 'Данные и запросы', items: ['SQL'] },
      { name: 'Веб-разработка', items: ['HTML', 'CSS', 'JavaScript'] },
      { name: 'Системы и инструменты', items: ['Linux'] },
    ],
  },
  subjects: {
    label: 'Дисциплины',
    title: 'Что я изучаю',
    note: 'Перечислены как темы, изучаемые в рамках университетской программы.',
    items: [
      { name: 'Программирование (Java, C++, Python)', text: 'Алгоритмы, структуры данных и объектно-ориентированный дизайн.' },
      { name: 'Базы данных и SQL', text: 'Моделирование реляционных данных, запросы и основы управления данными.' },
      { name: 'Веб-технологии', text: 'HTML, CSS и JavaScript — структура, оформление и интерактивность веба.' },
      { name: 'Операционные системы и Linux', text: 'Работа с командной строкой, процессами и окружением Linux.' },
      { name: 'Информационные системы', text: 'Как организации проектируют, создают и сопровождают системы.' },
      { name: 'Математика для инженерии', text: 'Математические основы вычислений и машинного обучения.' },
    ],
  },
  projects: {
    label: 'Проекты',
    title: 'Учебные работы',
    smartCampus: {
      name: 'Smart Campus Room Availability Checker',
      subtitle: 'Университетский учебный проект',
      text: 'Система, помогающая студентам находить свободные аудитории кампуса. Я разработал логику проверки занятости, модель данных и слой запросов, отвечающий на вопрос «где можно заниматься или встретиться?» между парами.',
      points: [
        'Проверяет и показывает текущую занятость аудиторий',
        'Построен на структурах данных расписания и аудиторий',
        'Использует навыки программирования и SQL из учёбы',
      ],
      tags: ['Проектирование', 'Моделирование данных', 'SQL', 'Анализ задач'],
    },
    more: 'Новые проекты появляются по мере учёбы.',
  },
  activities: {
    label: 'Спорт и активность',
    title: 'Вне аудиторий',
    footballTitle: 'Профессиональный футбол',
    footballText:
      'До университета я играл в футбол профессионально. Тренировки дали мне дисциплину и умение работать под давлением, а соревнования — командный дух и опыт побед и поражений в группе.',
    footballLessons: ['Дисциплина и режим', 'Командная работа', 'Стойкость под давлением'],
    interestTitle: 'Интересы',
    interestText:
      'Программная инженерия, искусственный интеллект, машинное обучение, технологии и спорт. Я наблюдаю, как технологии меняют и игру, и индустрию, в которую иду.',
  },
  future: {
    label: 'Планы',
    title: 'К чему я иду',
    items: [
      { title: 'Углубить экспертизу в ИИ/ML', text: 'От основ к прикладному машинному обучению: обучение моделей, оценка качества и ответственная эксплуатация.' },
      { title: 'Создавать реальные ML-проекты', text: 'Применять знания в практических системах для реальных пользователей, начиная с кампуса.' },
      { title: 'Расти как инженер', text: 'Развивать инженерные привычки — чистый код, тестирование и системное мышление — вместе с фокусом на ИИ.' },
    ],
  },
  contact: {
    label: 'Контакты',
    title: 'Связаться со мной',
    notice:
      'Контактные данные пока не предоставлены. Публичная контактная информация появится здесь после добавления.',
    instagramLabel: 'Instagram',
    instagramDescription: 'Обновления и повседневная жизнь',
    telegramLabel: 'Telegram',
    telegramDescription: 'Напишите мне напрямую в Telegram',
    formTitle: 'Отправить сообщение',
    formNote:
      'Сообщения безопасно отправляются через Formspree. Данные используются только для обработки сообщения.',
    name: 'Имя',
    namePlaceholder: 'Ваше имя',
    email: 'Email',
    emailPlaceholder: 'Ваш email',
    message: 'Сообщение',
    messagePlaceholder: 'Ваше сообщение',
    send: 'Отправить',
    errorRequired: 'Пожалуйста, заполните это поле.',
    errorEmail: 'Пожалуйста, введите корректный email.',
    notDelivered:
      'Не отправлено: публичные контактные данные ещё не настроены. Форма не отправляет сообщения.',
    nameLabel: 'Поле имени',
    emailLabel: 'Поле email',
    messageLabel: 'Поле сообщения',
    required: 'обязательно',
    loading: 'Отправка…',
    success: 'Сообщение успешно отправлено.',
    submitError: 'Не удалось отправить сообщение. Попробуйте позже.',
    spam: 'Подождите несколько секунд перед повторной отправкой.',
    honeypotLabel: 'Оставьте это поле пустым',
  },
  footer: {
    madeWith: 'Разработано как учебный проект-портфолио по программной инженерии.',
    langLabel: 'Язык сайта',
    noPhoto: 'Личная фотография не используется — из соображений приватности.',
  },
};

const kz: Dict = {
  meta: {
    title: 'Айбек Доскейев — бағдарлама инженерінің портфолиосы',
    skipToContent: 'Негізгі мазмұнға өту',
  },
  contactNotYet: 'Әзірге көрсетілмеген',
  nav: {
    home: 'Басты бет',
    about: 'Мен туралы',
    education: 'Білім',
    achievements: 'Жетістіктер',
    skills: 'Дағдылар',
    subjects: 'Оқу пәндері',
    projects: 'Жобалар',
    activities: 'Спорт және белсенділік',
    future: 'Жоспарлар',
    contact: 'Байланыс',
    openMenu: 'Навигация мәзірін ашу',
    closeMenu: 'Навигация мәзірін жабу',
    language: 'Тіл',
    switchTo: 'Тілді {lang} тіліне ауыстыру',
  },
  hero: {
    initials: 'AD',
    greeting: 'Сәлеметсіз бе, мен',
    name: 'Айбек Доскейев',
    role: 'Бағдарлама инженері студенти',
    tagline: 'ҚБТУ «Ақпараттық жүйелер» мамандығының студенді. Жасанды интеллект және машиналық оқыту саласындағы мансапқа бағытталған.',
    ctaProjects: 'Жобамды көру',
    ctaContact: 'Байланысу',
    scroll: 'Төмен скроллдау',
  },
  about: {
    label: 'Мен туралы',
    title: 'Мен кімбін',
    p1: 'Мен — Айбек Доскейев, Қазақстан-Британ техникалық университетінде (ҚБТУ) «Ақпараттық жүйелер» мамандығы бойынша оқитын студент. № 38 мектеп-гимназиясын үлгілі медальмен тәмамдадым және оқуда үздік нәтижелерге қол жеткізіп келемін.',
    p2: 'Университетке дейін кәсіпқой футболшы болдым. Жаттығулар мен жарыстар маған тәртіп, команда мен жанкешті төзімділікті үйретті — енді бұл сапаларды бағдарлама инженериясында қолданамын.',
    p3: 'Мақсатым — ЖИ/ML инженері болу. Бағдарлама инженериясы, жасанды интеллект, машиналық оқыту, технология және спорт маған қызық.',
    facts: {
      title: 'Қысқаша',
      university: 'Университет',
      universityValue: 'ҚБТУ',
      major: 'Мамандық',
      majorValue: 'Ақпараттық жүйелер',
      goal: 'Мақсат',
      goalValue: 'ЖИ/ML инженері',
      background: 'Өткені',
      backgroundValue: 'Кәсіпқой футболшы болдым',
      school: 'Мектеп',
      schoolValue: '№ 38 мектеп-гимназия, үлгілі медальмен',
      performance: 'Үлгерімі',
      performanceValue: 'Үздік, мектепті үлгілі тәмамдадым',
    },
  },
  education: {
    label: 'Білім',
    title: 'Оқу жолым',
    university: 'Қазақстан-Британ техникалық университеті (ҚБТУ)',
    universityDegree: 'Бакалавриат — Ақпараттық жүйелер',
    universityStatus: 'Қазір оқимын',
    universityDetail:
      'Ақпараттық жүйелердің теориясы мен практикасын оқимын: бағдарламалау, дерекқорлар, желілер және сенімді бағдарлама жасау инженериясы.',
    school: '№ 38 мектеп-гимназия',
    schoolDegree: 'Үлгілі медальмен тәмамдадым',
    schoolStatus: 'Орта білім',
    schoolDetail:
      'Орта мектепті үздік тәмамдап, математика мен жаратылыстану ғылымдарының берік негізін алдым.',
  },
  achievements: {
    label: 'Жетістіктер',
    title: 'Мақтанышым',
    items: [
      {
        title: 'Мектепті үлгілі тәмамдау',
        text: '№ 38 мектеп-гимназиядағы қайтарымсыз үздік оқуы үшін марапат.',
      },
      {
        title: 'Университетте үздік оқу',
        text: 'ҚБТУ «Ақпараттық жүйелер» бағдарламасында үздік нәтижелерді сақтап келемін.',
      },
      {
        title: 'Кәсіпқой футбол',
        text: 'Академиялық жолды таңдар алдында кәсіпқой футболшы ретінде жарыстарға қатыстым.',
      },
    ],
  },
  skills: {
    label: 'Дағдылар',
    title: 'Оқып жүрген технологияларым',
    groups: [
      { name: 'Бағдарламалау тілдері', items: ['Java', 'C++', 'Python'] },
      { name: 'Деректер және сұраулар', items: ['SQL'] },
      { name: 'Веб-әзірлеу', items: ['HTML', 'CSS', 'JavaScript'] },
      { name: 'Жүйелер және құралдар', items: ['Linux'] },
    ],
  },
  subjects: {
    label: 'Пәндер',
    title: 'Не оқимын',
    note: 'Университет бағдарламасы аясында оқылатын тақырыптар ретінде келтірілген.',
    items: [
      { name: 'Бағдарламалау (Java, C++, Python)', text: 'Алгоритмдер, деректер құрылымдары және объектіге бағытталған дизайн.' },
      { name: 'Дерекқорлар және SQL', text: 'Реляциялық деректерді модельдеу, сұраулар және деректерді басқару негіздері.' },
      { name: 'Веб-технологиялар', text: 'HTML, CSS және JavaScript — вебтің құрылымы, көрінісі және интерактивтілігі.' },
      { name: 'Операциялық жүйелер және Linux', text: 'Командалық жолмен, процестермен және Linux ортасымен жұмыс.' },
      { name: 'Ақпараттық жүйелер', text: 'Ұйымдар адамдар пайдаланатын жүйелерді қалай жобалап, жасап, ұстайды.' },
      { name: 'Инженерлік математика', text: 'Есептеулер мен машиналық оқытудың математикалық негіздері.' },
    ],
  },
  projects: {
    label: 'Жобалар',
    title: 'Оқу жұмыстарым',
    smartCampus: {
      name: 'Smart Campus Room Availability Checker',
      subtitle: 'Университеттік оқу жобасы',
      text: 'Студенттерге кампуста қазір қай бөлмелер бос екенін табуға көмектесетін жүйе. Мен бөлме босатылуын тексеру логикасын, деректер моделін және «қайда отырып оқи аламын немесе кездесе аламыз?» деген сұраққа жауап беретін сұраулар қабатын жасадым.',
      points: [
        'Кампустағы бөлмелердің қазіргі босатылуын көрсетеді',
        'Кесте мен бөлме деректерінің құрылымдарына негізделген',
        'Оқуда алған бағдарламалау және SQL дағдыларын қолданады',
      ],
      tags: ['Жобалау', 'Деректерді модельдеу', 'SQL', 'Мәселені талдау'],
    },
    more: 'Оқуым жалғасқан сайын жаңа жобалар пайда болады.',
  },
  activities: {
    label: 'Спорт және белсенділік',
    title: 'Сабақтан тыс',
    footballTitle: 'Кәсіпқой футбол',
    footballText:
      'Университетке дейін кәсіпқой деңгейде футбол ойнадым. Жаттығулар тәртіп пен қысымда жұмыс істеуді, жарыстар командаға тәуелді ұтуды да, жеңуді де үйретті.',
    footballLessons: ['Тәртіп пен режим', 'Командалық жұмыс', 'Қысымда төзімділік'],
    interestTitle: 'Қызығушылықтар',
    interestText:
      'Бағдарлама инженериясы, жасанды интеллект, машиналық оқыту, технология және спорт. Технологияның ойын да, дайындалып жатқан саламды да қалай өзгертіп жатқанын бақылап келемін.',
  },
  future: {
    label: 'Жоспарлар',
    title: 'Бағытым',
    items: [
      { title: 'ЖИ/ML терең білім', text: 'Негізден қолданбалы машиналық оқытуға: модельді оқыту, бағалау және жауапкершілікпен қолдану.' },
      { title: 'Нақты ML жобалар', text: 'Оқығанымды кампустан бастап нақты пайдаланушылар үшін жүйелерге айналдыру.' },
      { title: 'Инженер ретінде өсу', text: 'Таза код, тесттеу және жүйелік ойлау — ЖИ фокусымен қатар дамыту.' },
    ],
  },
  contact: {
    label: 'Байланыс',
    title: 'Хабарласыңыз',
    notice:
      'Байланыс деректері әзірге берілген жоқ. Жария байланыс ақпараты қосылғаннан кейін осы жерде пайда болады.',
    instagramLabel: 'Instagram',
    instagramDescription: 'Жаңалықтар мен күнделікті өмірім',
    telegramLabel: 'Telegram',
    telegramDescription: 'Telegram-да тікелей жазыңыз',
    formTitle: 'Хабарлама жіберу',
    formNote:
      'Хабарламалар Formspree арқылы қауіпсіз жіберіледі. Деректер тек хабарламаны өңдеу үшін қолданылады.',
    name: 'Аты',
    namePlaceholder: 'Атыңыз',
    email: 'Email',
    emailPlaceholder: 'Email мекенжайыңыз',
    message: 'Хабарлама',
    messagePlaceholder: 'Хабарламаңыз',
    send: 'Жіберу',
    errorRequired: 'Бұл өрісті толтырыңыз.',
    errorEmail: 'Жарамды email енгізіңіз.',
    notDelivered:
      'Жіберілген жоқ: жария байланыс деректері әзірше теңделмеген. Бұл форма хабарлама жібермейді.',
    nameLabel: 'Аты өрісі',
    emailLabel: 'Email өрісі',
    messageLabel: 'Хабарлама өрісі',
    required: 'міндетті',
    loading: 'Жіберілуде…',
    success: 'Хабарлама сәтті жіберілді.',
    submitError: 'Хабарламаны жіберу мүмкін болмады. Кейінірек қайталап көріңіз.',
    spam: 'Қайта жібермес бұрын бірнеше секунд күтіңіз.',
    honeypotLabel: 'Бұл өрісті бос қалдырыңыз',
  },
  footer: {
    madeWith: 'Бағдарлама инженериясы бойынша оқу портфолиосы ретінде жасалды.',
    langLabel: 'Сайт тілі',
    noPhoto: 'Жеке фотосурет қолданылмайды — құпиялық үшін.',
  },
};

export const dictionaries: Record<Lang, Dict> = { en, ru, kz };

export function isLang(value: unknown): value is Lang {
  return typeof value === 'string' && (LANGS as string[]).includes(value);
}
