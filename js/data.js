// ─────────────────────────────────────────────────────────────────────────
//  Portfolio content — EDIT HERE to swap copy, links, images.
//
//  size:        "wide" | "half" | "strip" — how much of the grid the card takes.
//  title:       plain string; wrap the accent fragment in **double asterisks**.
//  text:        optional one-line fact under the title.
//  link:        optional { label, href }; the whole card opens it. Details belong on the case page.
//  img.note:    optional caption next to the link.
//  tiles:       image paths shown as a row of squares instead of img.
//
//  bio.actions:      contact buttons { label, href, variant: "ghost" | "primary", inHeader? }.
//                    inHeader:true also shows the button in the top-right header row;
//                    the footer shows all of them under bio.contactTitle.
//
//  img.layers use raw Figma design-pixel coordinates inside the img box
//  (img.w × img.h). Each layer:
//    box:    [left, top, width, height]  (design px, origin = box top-left)
//    radius: corner radius (design px)
//    crop:   inner <img> position [left%, top%, width%, height%], or
//            null => object-fit:cover filling the layer box.
// ─────────────────────────────────────────────────────────────────────────

export const bio = {
  name: "Анна Белова",
  role: ["Продуктовый", "дизайнер"], // one line of the first screen each
  photo: "assets/bio/photo.webp",
  contactTitle: "Связаться со мной",
  actions: [
    { label: "Смотреть CV", href: "cv.html", variant: "ghost", inHeader: true },
    { label: "Написать по почте", href: "mailto:belova.annya@gmail.com", variant: "ghost" },
    { label: "Написать в tg", href: "https://t.me/belovannaaa", variant: "primary", inHeader: true },
  ],
  text: "Почти 6 лет в UX, больше 4 из них в B2B-финтехе Альфа-Банка. Веду продукт от интервью до релиза",
};

export const cases = [
  {
    id: "alfa",
    size: "wide",
    title: "Дашборд клиентского опыта **для Альфа-Банка**",
    text: "Ответ за день вместо недели, 8+ отчётов в одном окне",
    link: { label: "Читать кейс", href: "voc-dashboard/" },
    img: {
      w: 970, h: 540, bg: "#050506",
      alt: "VoC-дашборд: оценка канала и сегментов к плану, главный вывод и динамика по неделям",
      note: "Данные на картинке синтетические",
      layers: [
        { src: "assets/alfa/dashboard.webp", box: [0, 0, 970, 788], radius: 0, crop: null },
      ],
    },
  },
  {
    id: "cash-qr",
    size: "half",
    title: "Снятие наличных **по QR**",
    text: "Тестовое задание за 2 рабочих дня, есть живой прототип",
    link: { label: "Смотреть кейс и прототип", href: "cash-qr/" },
    img: {
      w: 970, h: 600, bg: "#0d0d0e",
      alt: "Экраны снятия по QR: QR на $1,000 в приложении, банкомат просит поднести QR к сканеру, подтверждение по Face ID на телефоне",
      layers: [
        { src: "assets/cash-qr/qr.webp", box: [32, 48, 270, 587], radius: 40, crop: null },
        { src: "assets/cash-qr/atm-scan.webp", box: [332, 187, 306, 227], radius: 24, crop: [0, -139.97, 100, 240] },
        { src: "assets/cash-qr/confirm.webp", box: [668, 48, 270, 587], radius: 40, crop: null },
      ],
    },
  },
  {
    id: "iontrack",
    size: "half",
    title: "Приложение **для теста здоровья**",
    text: "Стартап IonTrack, с нуля: от пробы слюны до отчёта и рациона",
    img: {
      w: 970, h: 600, bg: "#233cd7",
      alt: "Экраны IonTrack: проба слюны, рацион и отчёт о показателях здоровья",
      layers: [
        { src: "assets/iontrack/main.webp", box: [0, 0, 970, 600], radius: 0, crop: [-13, 0, 113, 100] },
      ],
    },
  },
  {
    id: "illustrations",
    size: "strip",
    title: "Некоммерческие **иллюстрации**",
    tiles: ["p258", "p259", "p254", "p257", "p256", "p255"].map((name) => `assets/illustrations/${name}.webp`),
  },
];

// ─────────────────────────────────────────────────────────────────────────
//  English version of the portfolio page (RU/EN toggle in the header).
//  Keys are the exact Russian strings from bio / cases above, values are their
//  English versions (written natively, not translated word-for-word). Any string
//  without an entry stays Russian — so after editing Russian copy above, update
//  the matching key here too. Titles keep the **accent** markers.
// ─────────────────────────────────────────────────────────────────────────
export const en = {
  "Смотреть кейс и прототип": "View the case and prototype",
  "Экраны снятия по QR: QR на $1,000 в приложении, банкомат просит поднести QR к сканеру, подтверждение по Face ID на телефоне": "Cash QR screens: a $1,000 QR in the app, the ATM asking to show it to the scanner, Face ID confirmation on the phone",
  "Читать кейс": "Read the case study",
  "Анна Белова": "Anna Belova",
  "Продуктовый": "Product", "дизайнер": "Designer",
  "Связаться со мной": "Get in touch",
  "Смотреть CV": "View CV",
  "Написать по почте": "Email me",
  "Написать в tg": "Message on tg",
  "Некоммерческие **иллюстрации**": "Non-commercial **illustrations**",
  [bio.text]: "Almost 6 years in UX, 4+ of them in B2B fintech at Alfa-Bank. I take products from interviews to release",
  "Дашборд клиентского опыта **для Альфа-Банка**": "Customer experience dashboard **for Alfa-Bank**",
  "Ответ за день вместо недели, 8+ отчётов в одном окне": "Answers in a day instead of a week, 8+ reports in one view",
  "VoC-дашборд: оценка канала и сегментов к плану, главный вывод и динамика по неделям": "VoC dashboard: channel and segment scores against targets, key takeaway and weekly trend",
  "Данные на картинке синтетические": "The data in the image is synthetic",
  "Снятие наличных **по QR**": "Cash withdrawal **by QR**",
  "Тестовое задание за 2 рабочих дня, есть живой прототип": "A test task done in 2 working days, with a live prototype",
  "Приложение **для теста здоровья**": "An app **for a health test**",
  "Стартап IonTrack, с нуля: от пробы слюны до отчёта и рациона": "IonTrack startup, from scratch: from the saliva sample to the report and diet plan",
  "Экраны IonTrack: проба слюны, рацион и отчёт о показателях здоровья": "IonTrack screens: saliva sample, diet plan and health report",
};

// ─────────────────────────────────────────────────────────────────────────
//  CV page (cv.html, rendered by js/cv.js).
//  pdf:          the downloadable file behind «Скачать PDF». It is a static file
//                generated from this page — rebuild both after editing:
//                `node tools/build-cv-pdf.mjs` (see README).
//  artifacts: shown on the page, left out of the PDF.
//  experience[].points: { title, text } — title is the bold lead-in (may be null).
//  Two languages: cv.ru and cv.en (cv.html?lang=en). Write each natively — not a
//  literal translation (RU: perfective verb + result; EN: past-tense verb, "…, raising X").
// ─────────────────────────────────────────────────────────────────────────

const cvRu = {
  lang: "ru",
  ui: { back: "Портфолио", download: "Скачать PDF", about: "О себе", experience: "Опыт", artifacts: "Проекты онлайн", skills: "Навыки", education: "Образование", courses: "Курсы", languages: "Языки" },
  name: "Анна Белова",
  role: "Продуктовый дизайнер",
  location: "Санкт-Петербург · удалённо, гибрид, командировки, релокация",
  pdf: "assets/cv/anna-belova-cv-ru.pdf",
  pdfName: "Anna_Belova_CV_RU.pdf",
  contacts: [
    { label: "belova.annya@gmail.com", href: "mailto:belova.annya@gmail.com" },
    { label: "Telegram: @belovannaaa", href: "https://t.me/belovannaaa" },
    { label: "belovaaanya.github.io", href: "https://belovaaanya.github.io/" },
  ],
  summary: [
    "Веду продукт от интервью до релиза: исследую, проектирую и собираю код с ИИ-агентами. Почти 6 лет в UX, больше 4 из них в B2B-финтехе Альфа-Банка (2M+ бизнес-клиентов)",
    "Проектирую на стыке интересов: бизнесу нужно продавать, командам укладываться в планы, а клиенту быстро решить свою задачу. Матмех и системный анализ помогают продумать логику раньше экранов и проверить то, что собрал ИИ",
  ],
  experience: [
    {
      role: "Продуктовый дизайнер внутреннего продукта (VoC-дашборд)",
      company: "Альфа-Банк",
      period: "янв 2026 – сейчас",
      about: "Перешла к дизайну из UX-аналитики внутри своей команды: веду задачу от проблемы в данных до решения в интерфейсе",
      points: [
        { title: "VoC-дашборд (голос клиента) end-to-end", text: "Начала с CustDev: опросила 19 продактов, взяла 5 интервью и провела около 30 встреч со всеми, кто работает с VoC, от аналитиков до руководителей. Спроектировала интерфейс и собрала инструмент на JavaScript и Python с ИИ-агентами. От реальных данных до релиза 7 недель" },
        { title: "Итерации по обратной связи", text: "Согласовала с руководителем состав первой версии: главная и страницы по ролям. На регулярных показах собрала отзывы продактов и по ним доработала дашборд до релиза" },
        { title: "Ответ за день вместо недели", text: "Свела 8+ разрозненных отчётов в один дашборд с единой картиной клиентского опыта. Руководитель сразу видит динамику и то, что давит на метрику, продакт доходит до причин и отзывов по своему продукту. Инструмент рассчитан на 40+ команд, после релиза продакты назвали его удобнее прошлого" },
        { title: "Календарь событий", text: "Вместе с техническими командами добавила в дашборд календарь релизов, раскаток и доступности сервисов. Рядом с динамикой VoC он показывает, где на оценку давит сам продукт, а где внешние факторы" },
        { title: "Поиск аномалий в метриках", text: "Научила дашборд отличать реальную просадку от обычных колебаний: описала алгоритмы и критерии по скользящему среднему и стандартному отклонению. Добавила в интерфейс пояснения к расчётам, чтобы данным доверяли" },
        { title: "Дизайн-система, 40+ компонентов", text: "Задала дашборду единый язык: токены, правила, загрузка, пустые экраны, ошибки и случаи, когда данных мало для вывода" },
        { title: "Экспорт выписки в мобильном приложении", text: "Выдвинула 10+ гипотез, почему клиентам неудобно работать с выпиской, проверила их по обратной связи и сценариям 4 других банков. Нашла три главных барьера и собрала целевой сценарий: от заметной точки входа до предпросмотра и отправки" },
        { title: "Приоритизация проблем Android-приложения", text: "Разобрала 9 разделов и 70+ пользовательских сценариев, от платежей и выписки до программы лояльности. Собрала 117 проблем: классифицировала обратную связь, провела анализ 4 конкурентов (Т-Банк, Точка, Озон, Сбер) и добавила UX-аудит коллеги. Выделила 18 приоритетных по тяжести, охвату и числу источников" },
        { title: "Единая система координат для VoC (уровень CEO-1)", text: "Подготовила аналитику и слайды вместе со своими руководителями, выступал глава департамента. Весь департамент согласовал новую методику расчёта, которая даёт объективную картину клиентского опыта" },
      ],
    },
    {
      role: "UX-исследователь и аналитик",
      company: "Альфа-Банк",
      period: "май 2022 – дек 2025",
      about: null,
      points: [
        { title: "Анализ поэтапных раскаток", text: "На каждом этапе сравнила метрики пользователей с новой версией и без неё и разобрала жалобы. Раскатка показала то, чего не увидело исследование: фича прошла тесты, но потянула вниз VoC всего канала. Наш отдел предложил откат, и команда выбрала другое решение" },
        { title: "Анализ обращений с LLM", text: "Ускорила путь от жалобы до вывода: сократила обработку 5 000+ обращений в месяц с 14 до 2 дней. Написала скрипты, промпт и алгоритм, затем усилила их и передала команде" },
        { title: "UX-аудит", text: "Нашла 20+ критичных нарушений в 10+ областях мобильного приложения и инициировала исправления" },
        { title: "Единая база сигналов о клиентском опыте", text: "Вместе с командой создала доску в Jira, где сходятся VoC, колл-центр, чат, поддержка и исследования. Вручную сопоставила формулировки из разных источников и объединила 300+ проблем, чтобы 100+ команд выбирали приоритеты по одним правилам" },
        { title: "Data storytelling для руководства", text: "Перевела метрики на язык решений: в квартальных отчётах для PO, CPO и CJO показала, что изменилось, почему и насколько это важно. Вместе с руководителем определила поручения другим отделам" },
        { title: "Обмен опытом", text: "Провела митапы по аналитике, подготовила структуру и материалы встреч «CX Здоровье»" },
      ],
    },
    {
      role: "Product Designer",
      company: "IonTrack",
      period: "апр 2021 – дек 2023 · частичная занятость",
      about: "Стартап с запатентованным тестом здоровья",
      points: [
        { title: "Продукт с нуля", text: "Превратила тест здоровья в мобильное приложение: от пробы слюны до отчёта и рациона. Собрала дизайн-систему с токенами, улучшила интерфейс после нескольких раундов тестов в Maze. Передала макеты в разработку и сверила сборку с дизайном" },
        { title: "CustDev и проверка гипотез", text: "Проверила спрос до разработки: провела CustDev-интервью и опросы потенциальных пользователей, протестировала концепции с оценкой намерения купить и разобрала возражения. Вместе с командой проработала партнёрский канал: стоматологии и фитнес-клубы" },
        { title: "Стратегия", text: "Подготовила бизнес-план выхода в Канаду с unit-экономикой и оценкой рынка. Институт YEDI одобрил его и дал проекту письмо поддержки" },
      ],
    },
    {
      role: "UX/UI Designer & CX/UX Researcher",
      company: "CrowdTesting",
      period: "авг 2021 – май 2022",
      about: "Агентство UX-исследований и дизайна: Philip Morris, М.Видео, МегаФон, Yota, Касперский",
      points: [
        { title: "Прототипы", text: "Собрала 20+ реалистичных прототипов, в сложных до нескольких сотен связей и переходов. Каждый покрывал все задания для респондентов" },
        { title: "Дизайн под исследования", text: "Спроектировала сценарии и механики, которые заказчики хотели проверить. Для МегаФона встроила макеты в существующую дизайн-систему" },
        { title: "Лендинги", text: "Спроектировала лендинги для инвесторов и для набора тестировщиков: собрала требования, проверила понятность в коридорных тестах, передала в разработку и сверила готовые страницы с макетами" },
        { title: "Исследования", text: "Провела 20+ исследований и выявила 100+ проблем. Разобрала 50+ сценариев B2B-кабинетов операторов связи и нашла 10+ продуктовых возможностей. Обновила CJM Philip Morris" },
        { title: "Менторство", text: "Ввела в работу 3 младших дизайнеров и исследователей" },
      ],
    },
    {
      role: "Product Designer, проектно",
      company: "ModumLab",
      period: "мар 2022 – апр 2022",
      about: null,
      points: [
        { title: null, text: "Обновила B2B-приложение на iOS для обучения сотрудников, в том числе с видео 360 и VR-симуляциями. Проанализировала 13 сервисов, провела 5 интервью и разложила user stories в story map по релизам. Спроектировала информационную архитектуру, user flow и макеты, подготовила прототип и сценарий коридорного теста. Продумала настройку под бренд заказчика: логотип и стиль меняются без переделки экранов" },
      ],
    },
    {
      role: "UX/UI Designer, фриланс",
      company: "EvilUnion",
      period: "апр 2021 – авг 2021",
      about: null,
      points: [
        { title: null, text: "Спроектировала два внутренних десктопных продукта, мобильный конструктор еды и адаптивный лендинг" },
      ],
    },
    {
      role: "Системный и бизнес-аналитик",
      company: "TaskData",
      period: "окт 2019 – апр 2021",
      about: null,
      points: [
        { title: null, text: "Описала требования, API-методы и маппинг полей баз данных, построила UML- и BPMN-схемы для проектов РусГидро и Рослесхоза" },
      ],
    },
  ],
  artifacts: [
    { label: "VoC-дашборд", href: "https://belovaaanya.github.io/voc-dashboard-releases/dashboard/", text: "живое демо на синтетических данных" },
    { label: "Журнал проекта", href: "https://belovaaanya.github.io/voc-dashboard-releases/journal/", text: "путь дашборда от макета до продукта: решения, метрики, архитектура" },
    { label: "Снятие наличных по QR", href: "https://belovaaanya.github.io/cash-qr/", text: "кликабельный прототип приложения и банкомата" },
  ],
  skills: [
    { group: "Продуктовый дизайн", items: "User flows, информационная архитектура, service blueprint, wireframes, интерактивные прототипы, high-fidelity UI, визуализация данных, дизайн-системы, токены, документация компонентов, iOS HIG, Material Design, дизайн-ревью, передача макетов в разработку (handoff)" },
    { group: "Исследования", items: "Юзабилити-тесты, CustDev, интервью, дневники, CJM / UJM, JTBD, конкурентный анализ, UX-аудит" },
    { group: "Аналитика", items: "Root cause analysis, сегментация, pre/post-анализ, поэтапные раскатки и сравнение групп (подход A/B-тестов), статистическая значимость, VoC, NPS, CES, Usage, Claim Rate, Contact Rate, Bounce Rate" },
    { group: "ИИ", items: "ИИ-агенты в разработке, собственные скиллы для Claude с правилами UX/UI и редактуры, ИИ-прототипы, LLM-классификация, промптинг" },
    { group: "Инструменты", items: "Figma (Auto Layout, компоненты, Variants, Variables, библиотеки, прототипы), FigJam, Maze, Python, R, Excel, Jira, Confluence, UML / BPMN" },
  ],
  education: [
    { title: "Университет ИТМО, магистратура", text: "Мультимедиа-технологии, дизайн и юзабилити · Дизайн человеко-компьютерных систем", period: "2020 – 2022" },
    { title: "СПбГУ, бакалавриат", text: "Матмех · Прикладная математика и информатика", period: "2016 – 2020" },
  ],
  courses: [
    "UPROCK: Product Researcher & Designer",
    "Bang Bang Education: UX-дизайн, поведенческий UX, Figma",
    "Евгений Иванов (ex-Сбер): UI-дизайн мобильных интерфейсов",
    "Альфа-Банк: CJM, количественные методы, UX-редактура, генеративный ИИ",
  ],
  languages: "Русский: родной · Английский: Upper-Intermediate (B2)",
};

const cvEn = {
  lang: "en",
  ui: { back: "Portfolio", download: "Download PDF", about: "Summary", experience: "Experience", artifacts: "Live projects", skills: "Skills", education: "Education", courses: "Courses", languages: "Languages" },
  name: "Anna Belova",
  role: "Product Designer",
  location: "Saint Petersburg, Russia · open to remote, hybrid, travel and relocation",
  pdf: "assets/cv/anna-belova-cv-en.pdf",
  pdfName: "Anna_Belova_CV_EN.pdf",
  contacts: [
    { label: "belova.annya@gmail.com", href: "mailto:belova.annya@gmail.com" },
    { label: "Telegram: @belovannaaa", href: "https://t.me/belovannaaa" },
    { label: "belovaaanya.github.io", href: "https://belovaaanya.github.io/" },
  ],
  summary: [
    "Product designer who takes a product from interviews to release: research, design and code built with AI agents. Almost 6 years in UX, 4+ of them in B2B fintech at Alfa-Bank (2M+ business customers)",
    "Works where interests meet: the business needs to sell, teams need to fit their plans, and customers need to get things done quickly. Applied mathematics and systems analysis help work out the logic before the screens and verify what AI has built",
  ],
  experience: [
    {
      role: "Product Designer, internal product (VoC dashboard)",
      company: "Alfa-Bank",
      period: "Jan 2026 – present",
      about: "Moved into design from UX analytics within my team, taking problems from data to interface",
      points: [
        { title: "Voice of Customer dashboard, end to end", text: "Started with customer development: surveyed 19 product managers, ran 5 interviews and held about 30 meetings with everyone who works with VoC, from analysts to executives. Designed the interface and built the tool in JavaScript and Python with AI agents. Released it 7 weeks after the first real data" },
        { title: "Iterations on feedback", text: "Agreed the scope of the first version with my manager: the main page and role pages. Collected feedback from product managers at regular demos and used it to refine the dashboard before release" },
        { title: "Answers in a day instead of a week", text: "Brought 8+ scattered reports into one dashboard with a single picture of customer experience. Executives see trends and what is weighing on the metric at once, while product managers get down to causes and customer comments for their own product. Intended for 40+ teams; after release, product managers called it more convenient than the previous tool" },
        { title: "Event calendar", text: "Worked with technical teams to add a calendar of releases, rollouts and service availability to the dashboard. Next to the VoC trend, it shows where the product itself weighs on the score and where external factors do" },
        { title: "Anomaly detection in metrics", text: "Taught the dashboard to tell a real drop from normal fluctuation: defined the algorithms and criteria based on a moving average and standard deviation. Added explanations of the calculations to the interface to build trust in the data" },
        { title: "Design system of 40+ components", text: "Gave the dashboard a single language: tokens, guidelines, loading, empty and error states, and cases with too little data to draw a conclusion" },
        { title: "Statement export in the mobile app", text: "Put forward 10+ hypotheses about why customers struggle with statements and checked them against feedback and the flows of 4 other banks. Found three main barriers and mapped a target flow, from a visible entry point to preview and sharing" },
        { title: "Prioritizing Android app problems", text: "Covered 9 app areas and 70+ user scenarios, from payments and statements to the loyalty program. Collected 117 problems: classified customer feedback, analyzed 4 competitors (T-Bank, Tochka, Ozon, Sber) and added a colleague's UX audit. Singled out 18 priorities by severity, reach and number of sources" },
        { title: "One frame of reference for VoC (CEO-1 level)", text: "Prepared the analytics and slides together with my managers; the department head presented them one level below the CEO. The whole department approved the new calculation method, which gives an objective picture of customer experience" },
      ],
    },
    {
      role: "UX Researcher & Analyst",
      company: "Alfa-Bank",
      period: "May 2022 – Dec 2025",
      about: null,
      points: [
        { title: "Staged rollout analysis", text: "At each stage, compared metrics for users with and without the new version and analyzed complaints. One rollout revealed what research had missed: the feature tested well but dragged down VoC for the whole channel. Our department proposed a rollback, and the team chose a different solution" },
        { title: "Feedback analysis with LLMs", text: "Shortened the path from complaint to insight: cut processing of 5,000+ comments a month from 14 days to 2. Wrote the scripts, prompt and algorithm, later improved them and handed them over to the team" },
        { title: "UX audit", text: "Found 20+ critical interface issues across 10+ areas of the mobile app and initiated the fixes" },
        { title: "Shared base of customer experience signals", text: "Together with the team, created a Jira board that brings together VoC, the call center, chat, support and research. Manually matched wording across sources and merged 300+ problems so 100+ teams could prioritize by the same rules" },
        { title: "Data storytelling for leadership", text: "Translated metrics into the language of decisions: quarterly reports for POs, the CPO and the CJO showed what had changed, why and how much it mattered. Defined requests to other departments together with my manager" },
        { title: "Knowledge sharing", text: "Ran meetups on analytics tools and prepared the structure and materials of CX Health sessions" },
      ],
    },
    {
      role: "Product Designer",
      company: "IonTrack",
      period: "Apr 2021 – Dec 2023 · part-time",
      about: "Startup with a patented health test",
      points: [
        { title: "0 to 1", text: "Designed a mobile app from saliva sample to report and diet plan. Built a design system with tokens and refined the interface over several rounds of testing in Maze. Handed the designs over to developers and checked the build against them" },
        { title: "Customer development", text: "Validated demand before development: ran customer interviews and surveys with potential users, tested concepts with a purchase intent scale and analyzed objections. Explored a partner channel with dental clinics and fitness clubs together with the team" },
        { title: "Go-to-market", text: "Prepared a business plan for entering Canada (unit economics, TAM/SAM/SOM). YEDI approved it and issued the project a letter of support" },
      ],
    },
    {
      role: "UX/UI Designer & CX/UX Researcher",
      company: "CrowdTesting",
      period: "Aug 2021 – May 2022",
      about: "UX research and design agency: Philip Morris, M.Video, MegaFon, Yota, Kaspersky",
      points: [
        { title: "Prototyping", text: "Built 20+ realistic prototypes, the complex ones with up to several hundred links and transitions. Each covered every task given to respondents" },
        { title: "Design for research", text: "Designed the flows and mechanics clients wanted to test. For MegaFon, fitted the mockups into an existing design system" },
        { title: "Landing pages", text: "Designed landing pages for investors and for recruiting testers: gathered requirements, checked clarity in hallway tests, handed the designs over to developers and compared the live pages with them" },
        { title: "Research", text: "Ran 20+ studies and found 100+ problems. Analyzed 50+ scenarios in telecom B2B accounts and found 10+ product opportunities. Updated the customer journey map for Philip Morris" },
        { title: "Mentoring", text: "Onboarded 3 junior designers and researchers" },
      ],
    },
    {
      role: "Product Designer, project-based",
      company: "ModumLab",
      period: "Mar 2022 – Apr 2022",
      about: null,
      points: [
        { title: null, text: "Redesigned a B2B iOS app for employee training, including 360 video and VR simulations. Analyzed 13 services, ran 5 interviews and arranged user stories into a story map by release. Designed the information architecture, user flow and mockups, and prepared a prototype and a script for hallway testing. Made it white-label, so each client's logo and style can be applied without redesigning the screens" },
      ],
    },
    {
      role: "UX/UI Designer, freelance",
      company: "EvilUnion",
      period: "Apr 2021 – Aug 2021",
      about: null,
      points: [
        { title: null, text: "Designed two internal desktop products, a mobile meal builder and a responsive landing page" },
      ],
    },
    {
      role: "Systems & Business Analyst",
      company: "TaskData",
      period: "Oct 2019 – Apr 2021",
      about: null,
      points: [
        { title: null, text: "Documented requirements, API methods and database field mappings, and built UML and BPMN models for RusHydro and Rosleskhoz projects" },
      ],
    },
  ],
  artifacts: [
    { label: "VoC dashboard", href: "https://belovaaanya.github.io/voc-dashboard-releases/dashboard/", text: "live demo on synthetic data (in Russian)" },
    { label: "Project journal", href: "https://belovaaanya.github.io/voc-dashboard-releases/journal/", text: "how the dashboard went from mockup to product: decisions, metrics, architecture (in Russian)" },
    { label: "Cardless cash withdrawal", href: "https://belovaaanya.github.io/cash-qr/", text: "clickable prototype of the app and the ATM" },
  ],
  skills: [
    { group: "Product design", items: "User flows, information architecture, service blueprints, wireframing, interactive prototypes, high-fidelity UI, data visualization, design systems, tokens, component documentation, iOS HIG, Material Design, design reviews, developer handoff" },
    { group: "Research", items: "Usability testing, customer interviews, diary studies, CJM / UJM, JTBD, competitive analysis, UX audits" },
    { group: "Analytics", items: "Root cause analysis, segmentation, pre/post analysis, staged rollouts and group comparison (A/B testing approach), statistical significance, VoC, NPS, CES, Usage, Claim Rate, Contact Rate, Bounce Rate" },
    { group: "AI", items: "AI agents in development, custom Claude skills encoding UX, UI and UX writing rules, AI prototyping, LLM classification, prompt engineering" },
    { group: "Tools", items: "Figma (Auto Layout, components, Variants, Variables, libraries, prototyping), FigJam, Maze, Python, R, Excel, Jira, Confluence, UML / BPMN" },
  ],
  education: [
    { title: "ITMO University, Master's degree", text: "Multimedia Technologies, Design & Usability · Human-Computer Systems Design", period: "2020 – 2022" },
    { title: "Saint Petersburg State University, Bachelor's degree", text: "Applied Mathematics and Computer Science", period: "2016 – 2020" },
  ],
  courses: [
    "UPROCK: Product Researcher & Designer",
    "Bang Bang Education: UX Design, Behavioral UX Design, Figma",
    "Evgeny Ivanov (ex-Sber): UI Design for Mobile Interfaces",
    "Alfa-Bank: Customer Journey Mapping, Quantitative Research Methods, UX Writing, Generative AI",
  ],
  languages: "English: Upper-Intermediate (B2) · Russian: native",
};

export const cv = { ru: cvRu, en: cvEn };
