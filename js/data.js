// ─────────────────────────────────────────────────────────────────────────
//  Portfolio content — EDIT HERE to swap copy, tags, links, images.
//
//  title:       plain string; wrap the accent fragment in **double asterisks**.
//  client:      pill above the title; null = the first tag takes its place.
//  tags:        array of short labels under the summary; [] to omit the row.
//  summary:     array of paragraph strings shown under the title (one <p> each).
//  links:       optional [{ label, href }] under the summary (live demo, journal, Figma);
//               they open in a new tab. The first one also opens on a click on the image.
//  facts:       optional [{ value, text }] — cards under the links.
//  steps:       optional { title, items: [{ value, text }] } — the process, cards joined by arrows.
//  img.note:    optional caption under the image.
//
//  bio.credentials:  plain-text pills (e.g. "6 лет в UX").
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
  role: "Продуктовый дизайнер",
  photo: "assets/bio/photo.webp",
  credentials: ["6 лет в UX", "4 года в Enterprise Fintech"],
  contactTitle: "Связаться со мной",
  actions: [
    { label: "Смотреть CV", href: "cv.html", variant: "ghost", inHeader: true },
    { label: "Написать по почте", href: "mailto:belova.annya@gmail.com", variant: "ghost" },
    { label: "Написать в tg", href: "https://t.me/belovannaaa", variant: "primary", inHeader: true },
  ],
  text:
    "Продуктовый дизайнер, 6 лет в UX. Проектирую B2B-продукты на основе исследований " +
    "и данных: перевожу обратную связь клиентов в решения для бэклога",
};

export const cases = [
  {
    id: "alfa",
    tags: ["Enterprise B2B", "Data Visualization"],
    title: "Сократила путь от клиентской обратной связи до **продуктового решения**",
    client: "Альфа-Банк",
    img: {
      w: 970, h: 788, bg: "#050506", radius: 32,
      alt: "VoC-дашборд: оценка канала и сегментов к плану, главный вывод, динамика по неделям и календарь событий",
      note: "Актуальная версия дашборда. Данные на картинке и в демо синтетические",
      layers: [
        { src: "assets/alfa/dashboard.webp", box: [0, 0, 970, 788], radius: 0, crop: null },
      ],
    },
    links: [
      { label: "Открыть живое демо", href: "https://belovaaanya.github.io/voc-dashboard-releases/dashboard/" },
      { label: "Итоги 2026: от интервью до релиза", href: "https://belovaaanya.github.io/itogi-2026/" },
      { label: "Журнал проекта", href: "https://belovaaanya.github.io/voc-dashboard-releases/journal/" },
    ],
    summary: [
      "Спроектировала VoC-дашборд для продуктовых команд и C-level: обратная связь клиентов, продуктовые и UX-метрики в одном окне вместо 8+ разрозненных отчётов",
      "Довела его от макета до рабочего приложения в паре с ИИ-агентами",
    ],
    facts: [
      { value: "End-to-end", text: "Интервью, макет, код и релиз: один дизайнер и ИИ-агенты" },
      { value: "1 600+", text: "автотестов проходят перед каждым обновлением" },
      { value: "8 слоёв", text: "в архитектуре кода, их порядок проверяет отдельный тест" },
      { value: "565", text: "записей со встреч, из них собран бэклог на 252 задачи" },
    ],
  },
  {
    id: "cash-qr",
    tags: ["Fintech", "Mobile & ATM", "Test Task"],
    title: "Спроектировала снятие наличных **без карты**",
    client: "Banco Plata",
    img: {
      w: 970, h: 716, bg: "#0d0d0e", radius: 32,
      alt: "Экраны приложения и банкомата: QR на $1,000, подтверждение, карта банкоматов, возврат и чек",
      layers: [
        { src: "assets/cash-qr/cover.webp", box: [0, 0, 970, 716], radius: 0, crop: null },
      ],
    },
    links: [
      { label: "Смотреть кейс и прототип", href: "cash-qr/" },
      { label: "Макеты в Figma", href: "https://www.figma.com/design/naQSvf5odornyTaLYG9TxJ/Payments.-Test-Task.-Anna-Belova--Copy-?node-id=2112-27" },
    ],
    steps: {
      title: "2 рабочих дня суммарно: от брифа до прототипа, вместе с ИИ-агентами",
      items: [
        { value: "Ресёрч", text: "Разобрала 7 аналогов: банки Мексики и России, Revolut, Drinkit" },
        { value: "Сценарии", text: "25 путей клиента, 5 точек входа в приложении и 62 крайних случая" },
        { value: "Прототип", text: "Макеты и кликабельный прототип телефона и банкомата" },
        { value: "Figma", text: "50 компонентов с описанием состояний" },
      ],
    },
    summary: [
      "Приложение создаёт QR на нужную сумму, банкомат его сканирует, а владелец подтверждает выдачу на телефоне. Одной копии QR мало, чтобы получить деньги",
      "Собрала кликабельный прототип телефона и банкомата с ветками сбоев: нет связи, чужой запрос, деньги выданы не полностью",
    ],
  },
  {
    id: "iontrack",
    tags: ["Health-Tech", "Built from Scratch", "Design System"],
    title: "Превратила **медицинскую технологию** в цифровой продукт",
    client: "IonTrack",
    img: {
      w: 970, h: 539, bg: null, radius: 0,
      layers: [
        { src: "assets/iontrack/main.webp", box: [0, -1, 691, 532], radius: 40, crop: [-0.3, -0.04, 150.09, 106.66] },
        { src: "assets/iontrack/main.webp", box: [714, 7, 246, 524], radius: 34, crop: [-290.82, -5.53, 431.56, 110.93] },
        { src: "assets/iontrack/phone.webp", box: [704, 0, 265.545, 540.862], radius: 0, crop: null },
      ],
    },
    summary: [
      "Спроектировала с нуля мобильное приложение для стартапа с запатентованным тестом здоровья: от пробы слюны до отчёта и рациона",
    ],
    facts: [
      { value: "4 млн ₽", text: "инвестиций на разработку пластин и реагентов после подтверждённого ROI" },
      { value: "Канада", text: "Защитили бизнес-план выхода на рынок в институте YEDI и получили письмо поддержки" },
      { value: "+40%", text: "успешно пройденных сценариев за 3 раунда юзабилити-тестов" },
      { value: "50+", text: "компонентов в дизайн-системе, собранной с нуля" },
    ],
  },
  {
    id: "corgi",
    tags: ["InsurTech", "B2B SaaS", "Redesign"],
    title: "Разделила страховые процессы **по ролям**",
    client: "Corgi Insurance Services",
    img: {
      w: 970, h: 539, bg: "#ff6b48", radius: 32,
      layers: [
        { src: "assets/corgi/main.webp", box: [0, 8, 955, 523], radius: 0, crop: null },
      ],
    },
    summary: [
      "Перестроила информационную архитектуру платформы для брокеров и андеррайтеров: каждая роль видит только свои сценарии — новичкам проще разобраться, опытным быстрее работать",
    ],
  },
  {
    id: "drinkit",
    tags: ["FoodTech", "UX Research", "UI Concept"],
    title: "**Снизила барьер входа** без потери данных для персонализации",
    client: "Drinkit",
    img: {
      w: 970, h: 539, bg: "#ff6b48", radius: 32,
      layers: [
        { src: "assets/drinkit/main.webp", box: [0, 0, 970, 656], radius: 0, crop: [0, -4.14, 100, 109.2] },
      ],
    },
    summary: [
      "Исследовала, как выбирают первый напиток, и спроектировала онбординг, который ускоряет этот выбор и заодно собирает данные для персональных рекомендаций",
    ],
  },
  {
    id: "streaming",
    tags: ["UI Concept", "Entertainment"],
    title: "Ускорила **старт просмотра**",
    client: null,
    img: {
      w: 970, h: 539, bg: null, radius: 32,
      layers: [
        { src: "assets/streaming/main.webp", box: [-13, -3, 997, 546], radius: 0, crop: null },
      ],
    },
    summary: [
      "Изучила стриминговые сервисы и спроектировала интерфейс, который сокращает путь от выбора до начала просмотра",
    ],
  },
  {
    id: "ecommerce",
    tags: ["UI Concept", "Retail"],
    title: "Сократила путь **от поиска до покупки**",
    client: null,
    img: {
      w: 970, h: 539, bg: "#171719", radius: 32,
      layers: [
        { src: "assets/ecommerce/main.webp", box: [122, -2, 726, 541], radius: 32, crop: [-19.54, -0.04, 135.47, 100.08] },
      ],
    },
    summary: [
      "Спроектировала визуальный поиск и поиск по штрихкоду, которые ускоряют выбор товара и оформление заказа",
    ],
  },
  {
    id: "illustrations",
    tags: [],
    title: "Некоммерческие **иллюстрации**",
    client: null,
    img: {
      w: 970, h: 657, bg: null, radius: 0,
      layers: [
        { src: "assets/illustrations/p259.webp", box: [342.33, 0, 285.343, 329.826], radius: 32, crop: [-1.66, 0, 103.29, 118.77] },
        { src: "assets/illustrations/p254.webp", box: [639.92, 0, 330.081, 330.081], radius: 32, crop: null },
        { src: "assets/illustrations/p255.webp", box: [641, 342, 329, 307], radius: 32, crop: [0, 0, 100, 107.34] },
        { src: "assets/illustrations/p256.webp", box: [343, 342, 286, 307], radius: 32, crop: [-5.43, -3.82, 115.99, 103.68] },
        { src: "assets/illustrations/p257.webp", box: [0, 342, 331, 307], radius: 32, crop: [0, -2.15, 100.05, 107.87] },
        { src: "assets/illustrations/p258.webp", box: [0, 0, 330.081, 330.081], radius: 32, crop: null },
      ],
    },
    summary: [
      "Помимо продуктового дизайна рисую иллюстрации и стикерпаки",
      "Выпустила работы вместе с No Kids Stickers (NKS) — у бренда 400 000+ подписчиков",
    ],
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
  "Спроектировала снятие наличных **без карты**": "Designed cash withdrawal **without a card**",
  "Экраны приложения и банкомата: QR на $1,000, подтверждение, карта банкоматов, возврат и чек": "App and ATM screens: a QR for $1,000, confirmation, ATM map, refund and receipt",
  "Смотреть кейс и прототип": "View the case and prototype",
  "Макеты в Figma": "Mockups in Figma",
  "Приложение создаёт QR на нужную сумму, банкомат его сканирует, а владелец подтверждает выдачу на телефоне. Одной копии QR мало, чтобы получить деньги": "The app creates a QR for the amount, the ATM scans it, and the owner confirms on the phone. A copy of the QR isn't enough to get cash",
  "Собрала кликабельный прототип телефона и банкомата с ветками сбоев: нет связи, чужой запрос, деньги выданы не полностью": "Built a clickable prototype of the phone and the ATM with failure branches: no connection, someone else's request, partial cash-out",
  "Открыть живое демо": "Open the live demo (in Russian)",
  "VoC-дашборд: оценка канала и сегментов к плану, главный вывод, динамика по неделям и календарь событий": "VoC dashboard: channel and segment scores against targets, key takeaway, weekly trend and event calendar",
  "Актуальная версия дашборда. Данные на картинке и в демо синтетические": "Current version of the dashboard. The data in the image and the demo is synthetic",
  "Довела его от макета до рабочего приложения в паре с ИИ-агентами": "Took it from mockup to a working app, pairing with AI agents",
  "Итоги 2026: от интервью до релиза": "2026 results: from interviews to release (in Russian)",
  "Журнал проекта": "Project journal (in Russian)",
  "Интервью, макет, код и релиз: один дизайнер и ИИ-агенты": "Interviews, design, code and release by one designer with AI agents",
  "1 600+": "1,600+",
  "автотестов проходят перед каждым обновлением": "automated tests run before every update",
  "8 слоёв": "8 layers",
  "в архитектуре кода, их порядок проверяет отдельный тест": "in the code architecture, with a test that guards their order",
  "записей со встреч, из них собран бэклог на 252 задачи": "meeting notes turned into a backlog of 252 tasks",
  "2 рабочих дня суммарно: от брифа до прототипа, вместе с ИИ-агентами": "2 working days in total, from brief to prototype, together with AI agents",
  "Ресёрч": "Research",
  "Разобрала 7 аналогов: банки Мексики и России, Revolut, Drinkit": "Reviewed 7 products: Mexican and Russian banks, Revolut, Drinkit",
  "Сценарии": "Scenarios",
  "25 путей клиента, 5 точек входа в приложении и 62 крайних случая": "25 customer paths, 5 entry points in the app and 62 corner cases",
  "Прототип": "Prototype",
  "Макеты и кликабельный прототип телефона и банкомата": "Mockups and a clickable phone and ATM prototype",
  "50 компонентов с описанием состояний": "50 components with documented states",
  "Анна Белова": "Anna Belova",
  "Продуктовый дизайнер": "Product Designer",
  "6 лет в UX": "6 years in UX",
  "4 года в Enterprise Fintech": "4 years in Enterprise Fintech",
  "Связаться со мной": "Get in touch",
  "Смотреть CV": "View CV",
  "Написать по почте": "Email me",
  "Написать в tg": "Message on tg",
  [bio.text]: "Product designer with 6 years in UX. I design B2B products grounded in research and data, turning customer feedback into backlog decisions",
  "Сократила путь от клиентской обратной связи до **продуктового решения**": "Shortened the path from customer feedback to **product decisions**",
  "Альфа-Банк": "Alfa-Bank",
  "Спроектировала VoC-дашборд для продуктовых команд и C-level: обратная связь клиентов, продуктовые и UX-метрики в одном окне вместо 8+ разрозненных отчётов": "Designed a VoC dashboard for product teams and C-level: customer feedback, product and UX metrics in one view instead of 8+ scattered reports",
  "Превратила **медицинскую технологию** в цифровой продукт": "Turned **medical technology** into a digital product",
  "Спроектировала с нуля мобильное приложение для стартапа с запатентованным тестом здоровья: от пробы слюны до отчёта и рациона": "Designed a mobile app from scratch for a startup with a patented health test, from the saliva sample to the report and diet plan",
  "4 млн ₽": "₽4M",
  "инвестиций на разработку пластин и реагентов после подтверждённого ROI": "in funding to develop test plates and reagents, backed by a confirmed ROI",
  "Канада": "Canada",
  "Защитили бизнес-план выхода на рынок в институте YEDI и получили письмо поддержки": "Defended the market-entry plan at YEDI and received a letter of support",
  "успешно пройденных сценариев за 3 раунда юзабилити-тестов": "completed scenarios over 3 rounds of usability testing",
  "компонентов в дизайн-системе, собранной с нуля": "components in a design system built from scratch",
  "Разделила страховые процессы **по ролям**": "Split insurance workflows **by role**",
  "Перестроила информационную архитектуру платформы для брокеров и андеррайтеров: каждая роль видит только свои сценарии — новичкам проще разобраться, опытным быстрее работать": "Rebuilt the information architecture of a platform for brokers and underwriters so each role sees only its own workflows, making it easier for newcomers and faster for experienced users",
  "**Снизила барьер входа** без потери данных для персонализации": "**Lowered the entry barrier** without losing personalization data",
  "Исследовала, как выбирают первый напиток, и спроектировала онбординг, который ускоряет этот выбор и заодно собирает данные для персональных рекомендаций": "Studied how people choose their first drink and designed an onboarding flow that speeds up that choice while collecting data for personal recommendations",
  "Ускорила **старт просмотра**": "Got viewers **watching sooner**",
  "Изучила стриминговые сервисы и спроектировала интерфейс, который сокращает путь от выбора до начала просмотра": "Studied streaming services and designed an interface that shortens the path from choosing to watching",
  "Сократила путь **от поиска до покупки**": "Shortened the path **from search to purchase**",
  "Спроектировала визуальный поиск и поиск по штрихкоду, которые ускоряют выбор товара и оформление заказа": "Designed visual and barcode search that speeds up product selection and checkout",
  "Некоммерческие **иллюстрации**": "Non-commercial **illustrations**",
  "Помимо продуктового дизайна рисую иллюстрации и стикерпаки": "Alongside product design, I draw illustrations and sticker packs",
  "Выпустила работы вместе с No Kids Stickers (NKS) — у бренда 400 000+ подписчиков": "Released work with No Kids Stickers (NKS), a brand with 400,000+ followers",
};

// ─────────────────────────────────────────────────────────────────────────
//  CV page (cv.html, rendered by js/cv.js).
//  pdf:          the downloadable file behind «Скачать PDF». It is a static file
//                generated from this page — rebuild both after editing:
//                `node tools/build-cv-pdf.mjs` (see README).
//  experience[].points: { title, text } — title is the bold lead-in (may be null).
//  Two languages: cv.ru and cv.en (cv.html?lang=en). Write each natively — not a
//  literal translation (RU: perfective verb + result; EN: past-tense verb, "…, raising X").
// ─────────────────────────────────────────────────────────────────────────

const cvRu = {
  lang: "ru",
  ui: { back: "Портфолио", download: "Скачать PDF", about: "О себе", experience: "Опыт", artifacts: "Проекты онлайн", skills: "Навыки", education: "Образование", courses: "Курсы", languages: "Языки" },
  name: "Анна Белова",
  role: "Продуктовый дизайнер",
  focus: "Design engineer · исследование, дизайн и код с ИИ-агентами",
  location: "Санкт-Петербург · удалённо, гибрид, командировки, релокация",
  pdf: "assets/cv/anna-belova-cv-ru.pdf",
  pdfName: "Anna_Belova_CV_RU.pdf",
  contacts: [
    { label: "belova.annya@gmail.com", href: "mailto:belova.annya@gmail.com" },
    { label: "Telegram: @belovannaaa", href: "https://t.me/belovannaaa" },
    { label: "belovaaanya.github.io", href: "https://belovaaanya.github.io/" },
  ],
  summary: [
    "Исследую, проектирую и сама собираю работающую фичу с ИИ-агентами, без передачи по цепочке. 6 лет в UX, больше 4 из них в B2B-финтехе Альфа-Банка (2M+ бизнес-клиентов): платежи, выписки, авторизация, навигация, визуализация данных.",
    "Перевожу обратную связь и данные в решения для бэклога, а после релиза проверяю эффект сравнением до и после. Бэкграунд в прикладной математике и системном анализе помогает проектировать логику продукта вместе с интерфейсом.",
  ],
  experience: [
    {
      role: "Product Designer & Senior UX Analyst",
      company: "Альфа-Банк",
      period: "янв 2026 — сейчас",
      about: "B2B-экосистема банка: 2M+ бизнес-клиентов, 500+ пользовательских сценариев, четыре цифровых канала",
      points: [
        { title: "VoC-дашборд", text: "Собрала метрики к плану, причины падения, события и отзывы в одно окно вместо 8+ разрозненных отчётов. Вывела сценарии и информационную архитектуру из опросов и интервью с 20+ стейкхолдерами и защитила концепт перед C-level." },
        { title: "От макета до продукта", text: "Довела дашборд до рабочего приложения, которое разворачивают в контуре банка: одна, при загрузке 30%, в паре с ИИ-агентами. Стек: Python для данных, JS (ES-модули, свои SVG-графики) для расчётов и интерфейса, десктоп на pywebview + PyInstaller. Закрыла 52 замечания руководителей, покрыла код 1 600+ автотестами и передала его команде." },
        { title: "Объяснимые цифры", text: "Вынесла методику в интерфейс («Как считается») и спроектировала «Главный вывод» — причину роста или падения VoC одной фразой. Сейчас вывод считается математически, следующий шаг — подключить внутреннюю LLM банка." },
        { title: "UX-аудит и приоритизация", text: "Свела конкурентный анализ, 3 500+ обращений и 170+ находок экспертного аудита мобильного приложения в один бэклог. Построила модель «тяжесть × охват × уверенность» и сузила 117 проблем до 18 приоритетных." },
        { title: "Работа с руководством", text: "Превратила VoC, продуктовые метрики и UX-находки в материалы для эскалаций уровня CEO-1. Презентацию, подготовленную в соавторстве, руководитель департамента назвал одной из лучших за время своей работы." },
      ],
    },
    {
      role: "Senior UX Analyst",
      company: "Альфа-Банк",
      period: "май 2022 — дек 2025",
      about: null,
      points: [
        { title: "Автоматизация аналитики", text: "Доработала анализ 5 000+ обращений в месяц на Python и LLM, ввела метрики качества разметки и сократила обработку с 14 до 2 дней — экономия 2M+ ₽ в год. В августе 2025 передала его команде." },
        { title: "Миграция с легаси", text: "Выявила 50+ доработок нового интернет-банка для МСБ и корпоративных клиентов и довела их до бэклогов команд — VoC вернулся к прежним значениям за 8 недель." },
        { title: "Единая приоритизация", text: "Свела 300+ проблем из колл-центра, чата, бизнес-поддержки и VoC в общий фреймворк для 100+ продуктовых команд." },
        { title: "Data storytelling", text: "Связала релизы с динамикой удовлетворённости клиентов и защитила выводы перед C-level." },
      ],
    },
    {
      role: "Product Designer",
      company: "IonTrack",
      period: "апр 2021 — дек 2023 · частичная занятость",
      about: "Стартап с собственными патентами: железо и софт для анализа макро- и микроэлементов",
      points: [
        { title: "Продукт с нуля", text: "Спроектировала мобильное приложение от информационной архитектуры до high-fidelity интерфейсов и прототипов." },
        { title: "Рост метрики", text: "Провела 3 раунда юзабилити-тестов в Maze и внедрила 20+ улучшений — доля успешно пройденных сценариев выросла на 40%." },
        { title: "Дизайн-система", text: "Собрала библиотеку из 50+ компонентов Figma с токенами, чтобы дизайн и разработка шли параллельно." },
        { title: "Стратегия", text: "Подготовила бизнес-план выхода в Канаду (unit-экономика, TAM/SAM/SOM), с которым стартап получил партнёрство с институтом YEDI и 4M ₽ инвестиций." },
      ],
    },
    {
      role: "UX/UI Designer & CX/UX Researcher",
      company: "CrowdTesting",
      period: "авг 2021 — май 2022",
      about: "Агентство UX-исследований и дизайна: Philip Morris, М.Видео, МегаФон, Yota, Касперский",
      points: [
        { title: "Исследования", text: "Провела 20+ исследований и выявила 100+ UX-проблем. Разобрала 50+ сценариев B2B-кабинетов телеком-операторов и нашла 10+ продуктовых возможностей. Обновила CJM для 15M клиентов Philip Morris." },
        { title: "Прототипы", text: "Собрала 20+ интерактивных прототипов в Figma с состояниями и edge-кейсами." },
        { title: "Менторство", text: "Ввела в работу junior-дизайнеров и исследователей." },
      ],
    },
    {
      role: "Product Designer, проектно",
      company: "ModumLab",
      period: "мар 2022 — апр 2022",
      about: null,
      points: [
        { title: null, text: "Пересобрала интерфейсы и сценарии iOS-платформы для обучения: от user stories и CJM до макетов и прототипов для тестов и разработки." },
      ],
    },
    {
      role: "UX/UI Designer, фриланс",
      company: "EvilUnion",
      period: "окт 2020 — авг 2021",
      about: null,
      points: [
        { title: null, text: "Спроектировала web- и mobile-интерфейсы для e-commerce, доставки еды и образовательной платформы, собрала 30+ компонентов Figma и нашла 40+ инсайтов на юзабилити-тестах." },
      ],
    },
    {
      role: "Системный аналитик",
      company: "TaskData",
      period: "окт 2019 — апр 2021",
      about: null,
      points: [
        { title: null, text: "Перевела бизнес-требования РусГидро и Рослесхоза в user stories, use cases, UML/BPMN-модели и спецификации для разработки, спроектировала часть интерфейсов." },
      ],
    },
  ],
  artifacts: [
    { label: "VoC-дашборд", href: "https://belovaaanya.github.io/voc-dashboard-releases/dashboard/", text: "живое демо на синтетических данных" },
    { label: "Журнал проекта", href: "https://belovaaanya.github.io/voc-dashboard-releases/journal/", text: "путь дашборда от макета до продукта: решения, метрики, архитектура" },
    { label: "Снятие наличных по QR", href: "https://belovaaanya.github.io/cash-qr/", text: "кликабельный прототип приложения и банкомата" },
  ],
  skills: [
    { group: "Продуктовый дизайн", items: "User flows, информационная архитектура, service blueprint, wireframes, high-fidelity UI, iOS HIG, Material Design, дизайн-системы и токены, дизайн-ревью, handoff" },
    { group: "Исследования", items: "Юзабилити-тесты, CustDev, интервью, дневники, CJM / UJM, JTBD, конкурентный анализ, UX-аудит" },
    { group: "Аналитика", items: "Root cause analysis, сегментация, pre/post-анализ, A/B-тесты (p-value, sample size), доверительные интервалы, статистические критерии для связанных и независимых выборок, VoC, NPS, CES, Usage, Claim Rate, Contact Rate, Bounce Rate" },
    { group: "ИИ", items: "ИИ-агенты в разработке, собственные скиллы для Claude с правилами UX/UI и редактуры, ИИ-прототипы, LLM-классификация и саммари, промптинг" },
    { group: "Инструменты", items: "Figma (Auto Layout, Variants, Variables, прототипы), FigJam, Maze, Python, R, Excel, Jira, Confluence, UML / BPMN" },
  ],
  education: [
    { title: "Университет ИТМО, магистратура", text: "Мультимедиа-технологии, дизайн и юзабилити · Дизайн человеко-компьютерных систем", period: "2020 — 2022" },
    { title: "СПбГУ, бакалавриат", text: "Матмех · Прикладная математика и информатика", period: "2016 — 2020" },
  ],
  courses: [
    "UPROCK: Product Researcher & Designer",
    "Bang Bang Education: UX-дизайн, поведенческий UX, Figma",
    "Евгений Иванов (ex-Сбер): UI-дизайн мобильных интерфейсов",
    "Альфа-Банк: CJM, количественные методы, UX-редактура, Data Driven подход в управлении CX, генеративный ИИ и промптинг, курс для преподавателей",
  ],
  languages: "Русский — родной · Английский — Upper-Intermediate (B2)",
};

const cvEn = {
  lang: "en",
  ui: { back: "Portfolio", download: "Download PDF", about: "Summary", experience: "Experience", artifacts: "Live projects", skills: "Skills", education: "Education", courses: "Courses", languages: "Languages" },
  name: "Anna Belova",
  role: "Product Designer",
  focus: "Design engineer · Research, design and code with AI agents",
  location: "Saint Petersburg, Russia · open to remote, hybrid, travel and relocation",
  pdf: "assets/cv/anna-belova-cv-en.pdf",
  pdfName: "Anna_Belova_CV_EN.pdf",
  contacts: [
    { label: "belova.annya@gmail.com", href: "mailto:belova.annya@gmail.com" },
    { label: "Telegram: @belovannaaa", href: "https://t.me/belovannaaa" },
    { label: "belovaaanya.github.io", href: "https://belovaaanya.github.io/" },
  ],
  summary: [
    "Product designer who researches, designs and ships working features with AI agents, with no hand-offs down a chain. 6 years in UX, 4+ of them in B2B fintech at Alfa-Bank (2M+ business customers): payments, statements, authentication, navigation and data visualization.",
    "Turns customer feedback and product data into backlog-ready decisions, then checks their impact with pre/post analysis. A background in applied mathematics and systems analysis helps design product logic along with the interface.",
  ],
  experience: [
    {
      role: "Product Designer & Senior UX Analyst",
      company: "Alfa-Bank",
      period: "Jan 2026 — present",
      about: "B2B banking ecosystem: 2M+ business customers, 500+ user journeys, four digital channels",
      points: [
        { title: "Voice of Customer dashboard", text: "Led discovery and UX/UI for a single dashboard replacing 8+ disconnected reports, bringing targets, root causes, incidents and customer comments into one view. Interviewed and surveyed 20+ stakeholders to define use cases and information architecture, and successfully defended the concept before C-level." },
        { title: "From mockup to product", text: "Took the dashboard from mockup to a working app deployed inside the bank's environment, as a solo designer at ~30% capacity pairing with AI agents. Python handles the data, JavaScript (ES modules, custom SVG charts) the calculations and UI, pywebview + PyInstaller the desktop build. Resolved all 52 leadership review comments, covered the code with 1,600+ automated tests and handed it over to the team." },
        { title: "Explainable numbers", text: "Exposed the methodology in the UI and designed a one-line key takeaway that names the reason behind each rise or drop. Today it is calculated statistically; connecting the bank's internal LLM is the next step." },
        { title: "UX audit & prioritization", text: "Combined competitor analysis, 3,500+ feedback items and 170+ expert audit findings on the B2B mobile app into one backlog, then built a severity × reach × confidence model, narrowing 117 issues down to 18 priorities." },
        { title: "Executive communication", text: "Turned VoC, product metrics and UX findings into briefs for CEO-1 escalations. The department head called a presentation I co-authored one of the best of their tenure." },
      ],
    },
    {
      role: "Senior UX Analyst",
      company: "Alfa-Bank",
      period: "May 2022 — Dec 2025",
      about: null,
      points: [
        { title: "Feedback automation", text: "Refined a Python + LLM pipeline analyzing 5,000+ customer tickets a month and set up labeling quality metrics, cutting processing time from 14 to 2 days and saving ₽2M+ a year. Handed it over to the team in August 2025." },
        { title: "Legacy migration", text: "Identified 50+ fixes for the new SME and corporate internet bank and got them into product backlogs, helping customer satisfaction return to benchmark within 8 weeks." },
        { title: "Shared prioritization", text: "Consolidated 300+ friction points from the call center, chat, business support and VoC into one framework for 100+ product teams." },
        { title: "Data storytelling", text: "Linked releases to changes in customer satisfaction and presented the findings to C-level." },
      ],
    },
    {
      role: "Product Designer",
      company: "IonTrack",
      period: "Apr 2021 — Dec 2023 · part-time",
      about: "Startup with patented hardware and software for macro- and micronutrient analysis",
      points: [
        { title: "0 to 1", text: "Designed a mobile product from scratch, from information architecture and core flows to high-fidelity UI and prototypes." },
        { title: "Iterative testing", text: "Ran 3 rounds of usability testing in Maze and shipped 20+ improvements, raising task completion by 40%." },
        { title: "Design system", text: "Built and documented 50+ Figma components with design tokens, letting design and development run in parallel." },
        { title: "Go-to-market", text: "Prepared the Canada market-entry plan (unit economics, TAM/SAM/SOM) that helped secure a partnership with the YEDI institute and ₽4M in funding." },
      ],
    },
    {
      role: "UX/UI Designer & CX/UX Researcher",
      company: "CrowdTesting",
      period: "Aug 2021 — May 2022",
      about: "UX research and design agency: Philip Morris, M.Video, MegaFon, Yota, Kaspersky",
      points: [
        { title: "Research", text: "Delivered 20+ studies, uncovering 100+ UX issues. Benchmarked 50+ B2B account flows of telecom operators, surfacing 10+ product opportunities, and updated the journey map for Philip Morris's 15M customers." },
        { title: "Prototyping", text: "Built 20+ high-fidelity interactive prototypes in Figma with full states and edge cases." },
        { title: "Mentoring", text: "Onboarded and mentored junior designers and researchers." },
      ],
    },
    {
      role: "Product Designer, project-based",
      company: "ModumLab",
      period: "Mar 2022 — Apr 2022",
      about: null,
      points: [
        { title: null, text: "Redesigned an iOS learning platform, from user stories and journey maps to high-fidelity UI and prototypes ready for testing and handoff." },
      ],
    },
    {
      role: "UX/UI Designer, freelance",
      company: "EvilUnion",
      period: "Oct 2020 — Aug 2021",
      about: null,
      points: [
        { title: null, text: "Designed web and mobile experiences for e-commerce, food delivery and education products, building 30+ reusable Figma components and surfacing 40+ insights through usability testing." },
      ],
    },
    {
      role: "Systems Analyst",
      company: "TaskData",
      period: "Oct 2019 — Apr 2021",
      about: null,
      points: [
        { title: null, text: "Translated business needs of RusHydro and Rosleskhoz into user stories, use cases, UML/BPMN models and specs for developers, and designed UI for selected tasks." },
      ],
    },
  ],
  artifacts: [
    { label: "VoC dashboard", href: "https://belovaaanya.github.io/voc-dashboard-releases/dashboard/", text: "live demo on synthetic data (in Russian)" },
    { label: "Project journal", href: "https://belovaaanya.github.io/voc-dashboard-releases/journal/", text: "how the dashboard went from mockup to product: decisions, metrics, architecture (in Russian)" },
    { label: "Cardless cash withdrawal", href: "https://belovaaanya.github.io/cash-qr/", text: "clickable prototype of the app and the ATM" },
  ],
  skills: [
    { group: "Product design", items: "User flows, information architecture, service blueprints, wireframing, high-fidelity UI, iOS HIG, Material Design, design systems & tokens, design reviews, developer handoff" },
    { group: "Research", items: "Usability testing, customer interviews, diary studies, CJM / UJM, JTBD, competitive analysis, UX audits" },
    { group: "Analytics", items: "Root cause analysis, segmentation, pre/post analysis, A/B testing (p-value, sample size), confidence intervals, paired and independent-sample tests, VoC, NPS, CES, Usage, Claim Rate, Contact Rate, Bounce Rate" },
    { group: "AI", items: "AI agents in development, custom Claude skills encoding UX, UI and UX writing rules, AI prototyping, LLM classification & summaries, prompting" },
    { group: "Tools", items: "Figma (Auto Layout, Variants, Variables, prototyping), FigJam, Maze, Python, R, Excel, Jira, Confluence, UML / BPMN" },
  ],
  education: [
    { title: "ITMO University, Master's degree", text: "Multimedia Technologies, Design & Usability · Human-Computer Systems Design", period: "2020 — 2022" },
    { title: "Saint Petersburg State University, Bachelor's degree", text: "Applied Mathematics and Computer Science", period: "2016 — 2020" },
  ],
  courses: [
    "UPROCK: Product Researcher & Designer",
    "Bang Bang Education: UX Design, Behavioral UX Design, Figma",
    "Evgeny Ivanov (ex-Sber): UI Design for Mobile Interfaces",
    "Alfa-Bank: Customer Journey Mapping, Quantitative Research Methods, UX Writing, Data-Driven CX Management, Generative AI & Prompt Engineering, Teaching Intensive",
  ],
  languages: "English — Upper-Intermediate (B2) · Russian — native",
};

export const cv = { ru: cvRu, en: cvEn };
