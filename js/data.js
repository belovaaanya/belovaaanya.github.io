// ─────────────────────────────────────────────────────────────────────────
//  Portfolio content — EDIT HERE to swap copy, links, images.
//
//  title:       plain string; wrap the accent fragment in **double asterisks**.
//  summary:     array of paragraph strings shown under the image (one <p> each).
//  links:       optional [{ label, href }] under the summary (live demo, journal, Figma);
//               they open in a new tab. The first one also opens on a click on the image.
//  facts:       optional [{ value, unit?, text }] — stat cards under the links: caption on top, big number, unit beside it.
//  img.note:    optional caption under the image.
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
  role: "Продуктовый дизайнер",
  photo: "assets/bio/photo.webp",
  contactTitle: "Связаться со мной",
  actions: [
    { label: "Смотреть CV", href: "cv.html", variant: "ghost", inHeader: true },
    { label: "Написать по почте", href: "mailto:belova.annya@gmail.com", variant: "ghost" },
    { label: "Написать в tg", href: "https://t.me/belovannaaa", variant: "primary", inHeader: true },
  ],
  text:
    "Исследую, проектирую и сама собираю работающую фичу с ИИ-агентами, без передачи по цепочке",
  proof: "Умею проверить, что агент сделал правильно: прикладная математика в базе, автотесты и правила для агентов",
};

export const cases = [
  {
    id: "alfa",
    title: "Сократила путь от обратной связи **до продуктового решения**",
    img: {
      w: 970, h: 788, bg: "#050506", radius: 32,
      alt: "VoC-дашборд: оценка канала и сегментов к плану, главный вывод, динамика по неделям и календарь событий",
      note: "Актуальная версия дашборда. Данные на картинке и в демо синтетические",
      layers: [
        { src: "assets/alfa/dashboard.webp", box: [0, 0, 970, 788], radius: 0, crop: null },
      ],
    },
    links: [
      { label: "Читать кейс", href: "voc-dashboard/" },
      { label: "Открыть живое демо", href: "https://belovaaanya.github.io/voc-dashboard-releases/dashboard/" },
      { label: "Итоги 2026: от интервью до релиза", href: "https://belovaaanya.github.io/itogi-2026/" },
      { label: "Журнал проекта", href: "https://belovaaanya.github.io/voc-dashboard-releases/journal/" },
    ],
    summary: [
      "Спроектировала VoC-дашборд для продуктовых команд и C-level: обратная связь клиентов, продуктовые и UX-метрики в одном окне вместо 8+ разрозненных отчётов",
      "Довела его от макета до рабочего приложения в паре с ИИ-агентами",
    ],
    facts: [
      { value: "7", unit: "нед", text: "от реальных данных до релиза" },
      { value: "1", unit: "день", text: "вместо недели ожидания ответа о VOC" },
      { value: "1635", text: "автотестов на каждое слияние" },
      { value: "19", text: "продактов в исследовании, плюс 5 интервью" },
    ],
  },
  {
    id: "cash-qr",
    title: "Спроектировала снятие наличных **без карты**",
    img: {
      w: 970, h: 667, bg: "#0d0d0e", radius: 32,
      note: "Тестовое задание, 2 рабочих дня вместе с ИИ-агентами",
      alt: "Экраны снятия по QR: QR на $1,000 в приложении, банкомат просит поднести QR к сканеру, подтверждение по Face ID на телефоне",
      layers: [
        { src: "assets/cash-qr/qr.webp", box: [32, 40, 270, 587], radius: 40, crop: null },
        { src: "assets/cash-qr/atm-scan.webp", box: [332, 220, 306, 227], radius: 24, crop: [0, -139.97, 100, 240] },
        { src: "assets/cash-qr/confirm.webp", box: [668, 40, 270, 587], radius: 40, crop: null },
      ],
    },
    links: [
      { label: "Смотреть кейс и прототип", href: "cash-qr/" },
      { label: "Макеты в Figma", href: "https://www.figma.com/design/naQSvf5odornyTaLYG9TxJ/Payments.-Test-Task.-Anna-Belova--Copy-?node-id=2112-27" },
    ],
    summary: [
      "QR на сумму → банкомат сканирует → подтверждение на телефоне",
    ],
    facts: [
      { value: "7", text: "аналогов в ресёрче" },
      { value: "25", text: "путей клиента" },
      { value: "62", text: "крайних случая" },
      { value: "50", text: "компонентов в Figma" },
    ],
  },
  {
    id: "iontrack",
    title: "Превратила **медицинскую технологию** в цифровой продукт",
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
      { value: "4", unit: "млн ₽", text: "инвестиций на разработку пластин и реагентов после подтверждённого ROI" },
      { value: "Канада", text: "Защитили бизнес-план выхода на рынок в институте YEDI и получили письмо поддержки" },
      { value: "+40%", text: "успешно пройденных сценариев за 3 раунда юзабилити-тестов" },
      { value: "50+", text: "компонентов в дизайн-системе, собранной с нуля" },
    ],
  },
  {
    id: "illustrations",
    title: "Некоммерческие **иллюстрации**",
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
  "Смотреть кейс и прототип": "View the case and prototype",
  "Экраны снятия по QR: QR на $1,000 в приложении, банкомат просит поднести QR к сканеру, подтверждение по Face ID на телефоне": "Cash QR screens: a $1,000 QR in the app, the ATM asking to show it to the scanner, Face ID confirmation on the phone",
  "QR на сумму → банкомат сканирует → подтверждение на телефоне": "A QR for the amount → the ATM scans it → the owner confirms on the phone",
  "Тестовое задание, 2 рабочих дня вместе с ИИ-агентами": "A test task, 2 working days with AI agents",
  "аналогов в ресёрче": "products reviewed",
  "путей клиента": "customer paths",
  "крайних случая": "corner cases",
  "компонентов в Figma": "components in Figma",
  "Макеты в Figma": "Mockups in Figma",
  "Открыть живое демо": "Open the live demo (in Russian)",
  "VoC-дашборд: оценка канала и сегментов к плану, главный вывод, динамика по неделям и календарь событий": "VoC dashboard: channel and segment scores against targets, key takeaway, weekly trend and event calendar",
  "Актуальная версия дашборда. Данные на картинке и в демо синтетические": "Current version of the dashboard. The data in the image and the demo is synthetic",
  "Довела его от макета до рабочего приложения в паре с ИИ-агентами": "Took it from mockup to a working app, pairing with AI agents",
  "Читать кейс": "Read the case study",
  "Итоги 2026: от интервью до релиза": "2026 results: from interviews to release (in Russian)",
  "Журнал проекта": "Project journal (in Russian)",
  "нед": "wks",
  "день": "day",
  "от реальных данных до релиза": "from real data to release",
  "вместо недели ожидания ответа о VOC": "instead of a week's wait for a VOC answer",
  "автотестов на каждое слияние": "automated tests on every merge",
  "продактов в исследовании, плюс 5 интервью": "product managers in the research, plus 5 interviews",
  "Анна Белова": "Anna Belova",
  "Продуктовый дизайнер": "Product Designer",
  "Связаться со мной": "Get in touch",
  "Смотреть CV": "View CV",
  "Написать по почте": "Email me",
  "Написать в tg": "Message on tg",
  [bio.text]: "I research, design and ship working features with AI agents, with no hand-offs down a chain",
  [bio.proof]: "I can verify what the agent built: an applied-maths background, automated tests and written rules for agents",
  "Сократила путь от обратной связи **до продуктового решения**": "Shortened the path from feedback **to product decisions**",
  "Спроектировала VoC-дашборд для продуктовых команд и C-level: обратная связь клиентов, продуктовые и UX-метрики в одном окне вместо 8+ разрозненных отчётов": "Designed a VoC dashboard for product teams and C-level: customer feedback, product and UX metrics in one view instead of 8+ scattered reports",
  "Превратила **медицинскую технологию** в цифровой продукт": "Turned **medical technology** into a digital product",
  "Спроектировала с нуля мобильное приложение для стартапа с запатентованным тестом здоровья: от пробы слюны до отчёта и рациона": "Designed a mobile app from scratch for a startup with a patented health test, from the saliva sample to the report and diet plan",
  "млн ₽": "M ₽",
  "инвестиций на разработку пластин и реагентов после подтверждённого ROI": "in funding to develop test plates and reagents, backed by a confirmed ROI",
  "Канада": "Canada",
  "Защитили бизнес-план выхода на рынок в институте YEDI и получили письмо поддержки": "Defended the market-entry plan at YEDI and received a letter of support",
  "успешно пройденных сценариев за 3 раунда юзабилити-тестов": "completed scenarios over 3 rounds of usability testing",
  "компонентов в дизайн-системе, собранной с нуля": "components in a design system built from scratch",
  "Некоммерческие **иллюстрации**": "Non-commercial **illustrations**",
  "Помимо продуктового дизайна рисую иллюстрации и стикерпаки": "Alongside product design, I draw illustrations and sticker packs",
  "Выпустила работы вместе с No Kids Stickers (NKS) — у бренда 400 000+ подписчиков": "Released work with No Kids Stickers (NKS), a brand with 400,000+ followers",
};

// ─────────────────────────────────────────────────────────────────────────
//  CV page (cv.html, rendered by js/cv.js).
//  pdf:          the downloadable file behind «Скачать PDF». It is a static file
//                generated from this page — rebuild both after editing:
//                `node tools/build-cv-pdf.mjs` (see README).
//  role / focus: header lines 1–2 (role, then domains · city); contacts follow.
//  summary: paragraphs; proofs: the best results, one line each with a number.
//  experience[].about: one context line (team, scale, who she worked with).
//  experience[].points: { title, text } — past-tense verb + object + detail,
//                ending with the status (deployed, handed over). title may be null.
//  skills: [{ group, items }] with bold labels; keywords: the ATS line under them.
//  education[].text: the programme and what it is the base for.
//  Two languages: cv.ru and cv.en (cv.html?lang=en). Write each natively — not a
//  literal translation (RU: perfective verb + result; EN: past-tense verb, "…, raising X").
// ─────────────────────────────────────────────────────────────────────────

const cvRu = {
  lang: "ru",
  ui: { back: "Портфолио", download: "Скачать PDF", about: "О себе", experience: "Опыт", artifacts: "Проекты онлайн", skills: "Навыки", education: "Образование", courses: "Курсы", languages: "Языки" },
  name: "Анна Белова",
  role: "Продуктовый дизайнер\u00a0· design engineer",
  focus: "Финтех, enterprise-аналитика, ИИ-агенты · Санкт-Петербург",
  pdf: "assets/cv/anna-belova-cv-ru.pdf",
  pdfName: "Anna_Belova_CV_RU.pdf",
  contacts: [
    { label: "belova.annya@gmail.com", href: "mailto:belova.annya@gmail.com" },
    { label: "Telegram: @belovannaaa", href: "https://t.me/belovannaaa" },
    { label: "belovaaanya.github.io", href: "https://belovaaanya.github.io/" },
  ],
  summary: [
    "6 лет в UX, больше 4 из них в B2B-финтехе Альфа-Банка. Исследую, проектирую и сама собираю работающую фичу с ИИ-агентами, без передачи по цепочке: работаю и в Figma, и в коде, с Claude Code и Figma MCP. Умею проверить, что агент сделал правильно: прикладная математика в базе, автотесты и правила для агентов.",
  ],
  proofs: [
    "VoC-дашборд: заменила 8+ разрозненных отчётов одним окном и собрала рабочее приложение с 1 600+ автотестами, его разворачивают в контуре банка",
    "CX-Suggest: на расчётах дашборда собрала прототип карточек-советов продакту к страт-сессии VOC 2027, сайт сессии сделали с руководителем за 2 дня",
    "Снятие наличных по QR: за 2 рабочих дня с ИИ-агентами прошла от брифа до кликабельного прототипа телефона и банкомата, 25 путей клиента и 62 крайних случая",
  ],
  experience: [
    {
      role: "Product Designer & Senior UX Analyst",
      company: "Альфа-Банк",
      period: "янв 2026 — сейчас",
      about: "B2B-экосистема банка: 2M+ бизнес-клиентов, четыре цифровых канала. Работала с продактами, аналитиками и руководителями: опросила 19 продактов, провела 5 интервью",
      points: [
        { title: null, text: "Спроектировала VoC-дашборд: метрики к плану, причины падения, события и отзывы в одном окне вместо 8+ отчётов. Концепт защитила перед C-level." },
        { title: null, text: "Собрала дашборд в рабочее приложение одна, при загрузке 30%, с ИИ-агентами: Python, JS со своими SVG-графиками, pywebview + PyInstaller. Закрыла 52 замечания руководителей, покрыла код 1 600+ автотестами и передала команде; работает в контуре банка." },
        { title: null, text: "Спроектировала «Главный вывод» (причина роста или падения VoC одной фразой) и вынесла методику в интерфейс. Сейчас вывод считается математически, следующий шаг: внутренняя LLM банка." },
        { title: null, text: "Собрала на расчётах дашборда прототип CX-Suggest: карточку-совет продакту с проблемой, охватом и потерей VOC. UI и расчёты ушли в саджест в почте." },
        { title: null, text: "Провела UX-аудит мобильного приложения: свела 3 500+ обращений и 170+ находок в один бэклог и по модели «тяжесть × охват × уверенность» сузила 117 проблем до 18." },
        { title: null, text: "Подготовила материалы для эскалаций уровня CEO-1. Презентацию, сделанную в соавторстве, руководитель департамента назвал одной из лучших за время своей работы." },
      ],
    },
    {
      role: "Senior UX Analyst",
      company: "Альфа-Банк",
      period: "май 2022 — дек 2025",
      about: "Аналитика клиентского опыта B2B: колл-центр, чат, бизнес-поддержка и VoC для 100+ продуктовых команд",
      points: [
        { title: null, text: "Доработала анализ 5 000+ обращений в месяц на Python и LLM, ввела метрики качества разметки и сократила обработку с 14 до 2 дней, экономия 2M+ ₽ в год. В августе 2025 передала команде." },
        { title: null, text: "Выявила 50+ доработок нового интернет-банка для МСБ и корпоративных клиентов и довела их до бэклогов команд: VoC вернулся к прежним значениям за 8 недель." },
        { title: null, text: "Свела 300+ проблем из всех каналов поддержки и VoC в общий фреймворк приоритизации для 100+ продуктовых команд." },
        { title: null, text: "Связала релизы с динамикой удовлетворённости клиентов и защитила выводы перед C-level." },
      ],
    },
    {
      role: "Product Designer",
      company: "IonTrack",
      period: "апр 2021 — дек 2023 · частичная занятость",
      about: "Стартап с собственными патентами: железо и софт для анализа макро- и микроэлементов",
      points: [
        { title: null, text: "Собрала с нуля дизайн-систему: 50+ компонентов Figma с токенами; дизайн и разработка шли параллельно." },
        { title: null, text: "Спроектировала мобильное приложение с нуля: от информационной архитектуры до high-fidelity интерфейсов и прототипов." },
        { title: null, text: "Провела 3 раунда юзабилити-тестов в Maze и внедрила 20+ улучшений: доля успешно пройденных сценариев выросла на 40%." },
        { title: null, text: "Подготовила бизнес-план выхода в Канаду (unit-экономика, TAM/SAM/SOM), с которым стартап получил партнёрство с институтом YEDI и 4M ₽ инвестиций." },
      ],
    },
    {
      role: "UX/UI Designer & CX/UX Researcher",
      company: "CrowdTesting",
      period: "авг 2021 — май 2022",
      about: "Агентство UX-исследований и дизайна: Philip Morris, М.Видео, МегаФон, Yota, Касперский",
      points: [
        { title: null, text: "Провела 20+ исследований и выявила 100+ UX-проблем, обновила CJM для 15M клиентов Philip Morris." },
        { title: null, text: "Собрала 20+ интерактивных прототипов в Figma с состояниями и edge-кейсами." },
        { title: null, text: "Обучила junior-дизайнеров и исследователей." },
      ],
    },
    {
      role: "Product Designer, проектно",
      company: "ModumLab",
      period: "мар 2022 — апр 2022",
      about: "Платформа для обучения на iOS",
      points: [
        { title: null, text: "Переделала интерфейсы и сценарии платформы: от user stories и CJM до макетов и прототипов для тестов и разработки." },
      ],
    },
    {
      role: "UX/UI Designer, фриланс",
      company: "EvilUnion",
      period: "окт 2020 — авг 2021",
      about: "Заказы в e-commerce, доставке еды и образовании",
      points: [
        { title: null, text: "Спроектировала web- и mobile-интерфейсы, собрала 30+ компонентов Figma и нашла 40+ инсайтов на юзабилити-тестах." },
      ],
    },
    {
      role: "Системный аналитик",
      company: "TaskData",
      period: "окт 2019 — апр 2021",
      about: "Госзаказчики: РусГидро и Рослесхоз",
      points: [
        { title: null, text: "Перевела бизнес-требования в user stories, use cases, UML/BPMN-модели и спецификации для разработки, спроектировала часть интерфейсов." },
      ],
    },
  ],
  artifacts: [
    { label: "VoC-дашборд", href: "https://belovaaanya.github.io/voc-dashboard-releases/dashboard/", text: "живое демо на синтетических данных" },
    { label: "Журнал проекта", href: "https://belovaaanya.github.io/voc-dashboard-releases/journal/", text: "путь дашборда от макета до продукта: решения, метрики, архитектура" },
    { label: "Снятие наличных по QR", href: "https://belovaaanya.github.io/cash-qr/", text: "кликабельный прототип приложения и банкомата" },
  ],
  skills: [
    { group: "Исследование", items: "Интервью, опросы, юзабилити-тесты, CustDev, дневники, CJM / UJM, JTBD, конкурентный анализ, UX-аудит" },
    { group: "Продуктовый дизайн", items: "User flows, информационная архитектура, service blueprint, high-fidelity UI, iOS HIG, Material Design" },
    { group: "Дизайн-системы", items: "Библиотека 50+ компонентов Figma с токенами с нуля (IonTrack), 50 компонентов в кейсе QR, 30+ компонентов (EvilUnion), работа с дизайн-системой в CrowdTesting; Auto Layout, Variants, Variables" },
    { group: "Аналитика и статистика", items: "Root cause analysis, сегментация, pre/post-анализ, A/B-тесты, доверительные интервалы, критерии для связанных и независимых выборок, VoC, NPS, CES, Python, R" },
    { group: "Дизайн в коде", items: "JS (ES-модули, свои SVG-графики), Python, pywebview + PyInstaller, автотесты" },
    { group: "ИИ-процесс", items: "Claude Code, Figma MCP, собственные скиллы для Claude с правилами UX/UI и редактуры, правила для агентов, LLM-классификация и саммари" },
  ],
  keywords: "Ключевые слова: Product Designer, Design Engineer, AI-native, Fintech, Data-dense UI, Dashboards, UX Research",
  education: [
    { title: "Университет ИТМО, магистратура", text: "Дизайн человеко-компьютерных систем (HCI): база для исследований и юзабилити-тестов", period: "2020 — 2022" },
    { title: "СПбГУ, бакалавриат", text: "Матмех, прикладная математика и информатика: база для методики расчётов и проверки статистики", period: "2016 — 2020" },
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
  role: "Product Designer\u00a0· Design Engineer",
  focus: "Fintech, enterprise analytics, AI agents · Saint Petersburg, Russia",
  pdf: "assets/cv/anna-belova-cv-en.pdf",
  pdfName: "Anna_Belova_CV_EN.pdf",
  contacts: [
    { label: "belova.annya@gmail.com", href: "mailto:belova.annya@gmail.com" },
    { label: "Telegram: @belovannaaa", href: "https://t.me/belovannaaa" },
    { label: "belovaaanya.github.io", href: "https://belovaaanya.github.io/" },
  ],
  summary: [
    "6 years in UX, 4+ of them in B2B fintech at Alfa-Bank. I research, design and ship working features with AI agents, with no hand-offs down a chain, working in both Figma and code with Claude Code and Figma MCP. I can verify what the agent built: an applied-maths background, automated tests and written rules for agents.",
  ],
  proofs: [
    "VoC dashboard: replaced 8+ disconnected reports with one view and built a working app with 1,600+ automated tests, now deployed inside the bank's environment",
    "CX-Suggest: built a prototype of advice cards for product managers on top of the dashboard's calculations for the VOC 2027 strategy session; the session site was built with my manager in 2 days",
    "Cardless cash withdrawal: went from brief to a clickable phone and ATM prototype in 2 working days with AI agents, covering 25 customer paths and 62 edge cases",
  ],
  experience: [
    {
      role: "Product Designer & Senior UX Analyst",
      company: "Alfa-Bank",
      period: "Jan 2026 — present",
      about: "B2B banking ecosystem: 2M+ business customers, four digital channels. Worked with product managers, analysts and leadership: surveyed 19 product managers and ran 5 interviews",
      points: [
        { title: null, text: "Designed a VoC dashboard that brings targets, root causes, incidents and customer comments into one view, replacing 8+ reports. Defended the concept before C-level." },
        { title: null, text: "Built the dashboard into a working app solo at ~30% capacity with AI agents: Python, JavaScript with custom SVG charts, pywebview + PyInstaller. Resolved all 52 leadership comments, covered the code with 1,600+ automated tests and handed it over to the team; deployed inside the bank." },
        { title: null, text: "Designed a one-line key takeaway naming the reason behind each rise or drop, and exposed the methodology in the UI. It is calculated statistically today; the bank's internal LLM is next." },
        { title: null, text: "Built a CX-Suggest prototype on the dashboard's calculations: an advice card for product managers with the problem, its reach and the VOC loss. Its UI and calculations went into the email digest." },
        { title: null, text: "Ran a UX audit of the B2B mobile app: combined 3,500+ feedback items and 170+ findings into one backlog and narrowed 117 issues to 18 with a severity × reach × confidence model." },
        { title: null, text: "Prepared briefs for CEO-1 escalations. The department head called a presentation I co-authored one of the best of their tenure." },
      ],
    },
    {
      role: "Senior UX Analyst",
      company: "Alfa-Bank",
      period: "May 2022 — Dec 2025",
      about: "B2B customer experience analytics: call center, chat, business support and VoC for 100+ product teams",
      points: [
        { title: null, text: "Refined a Python + LLM pipeline analyzing 5,000+ customer tickets a month and set up labeling quality metrics, cutting processing time from 14 to 2 days and saving ₽2M+ a year. Handed it over to the team in August 2025." },
        { title: null, text: "Identified 50+ fixes for the new SME and corporate internet bank and got them into product backlogs, helping customer satisfaction return to benchmark within 8 weeks." },
        { title: null, text: "Consolidated 300+ friction points from every support channel and VoC into one prioritization framework for 100+ product teams." },
        { title: null, text: "Linked releases to changes in customer satisfaction and presented the findings to C-level." },
      ],
    },
    {
      role: "Product Designer",
      company: "IonTrack",
      period: "Apr 2021 — Dec 2023 · part-time",
      about: "Startup with patented hardware and software for macro- and micronutrient analysis",
      points: [
        { title: null, text: "Built a design system from scratch: 50+ Figma components with design tokens, so design and development ran in parallel." },
        { title: null, text: "Designed a mobile product from scratch, from information architecture to high-fidelity UI and prototypes." },
        { title: null, text: "Ran 3 rounds of usability testing in Maze and shipped 20+ improvements, raising task completion by 40%." },
        { title: null, text: "Prepared the Canada market-entry plan (unit economics, TAM/SAM/SOM) that helped secure a partnership with the YEDI institute and ₽4M in funding." },
      ],
    },
    {
      role: "UX/UI Designer & CX/UX Researcher",
      company: "CrowdTesting",
      period: "Aug 2021 — May 2022",
      about: "UX research and design agency: Philip Morris, M.Video, MegaFon, Yota, Kaspersky",
      points: [
        { title: null, text: "Ran 20+ studies uncovering 100+ UX issues and updated the journey map for Philip Morris's 15M customers." },
        { title: null, text: "Built 20+ interactive Figma prototypes with full states and edge cases." },
        { title: null, text: "Trained junior designers and researchers." },
      ],
    },
    {
      role: "Product Designer, project-based",
      company: "ModumLab",
      period: "Mar 2022 — Apr 2022",
      about: "iOS learning platform",
      points: [
        { title: null, text: "Redesigned the platform's UI and flows, from user stories and journey maps to mockups and prototypes for testing and handoff." },
      ],
    },
    {
      role: "UX/UI Designer, freelance",
      company: "EvilUnion",
      period: "Oct 2020 — Aug 2021",
      about: "Client work in e-commerce, food delivery and education",
      points: [
        { title: null, text: "Designed web and mobile interfaces, built 30+ Figma components and surfaced 40+ insights through usability testing." },
      ],
    },
    {
      role: "Systems Analyst",
      company: "TaskData",
      period: "Oct 2019 — Apr 2021",
      about: "Government clients: RusHydro and Rosleskhoz",
      points: [
        { title: null, text: "Translated business needs into user stories, use cases, UML/BPMN models and specs for developers, and designed UI for selected tasks." },
      ],
    },
  ],
  artifacts: [
    { label: "VoC dashboard", href: "https://belovaaanya.github.io/voc-dashboard-releases/dashboard/", text: "live demo on synthetic data (in Russian)" },
    { label: "Project journal", href: "https://belovaaanya.github.io/voc-dashboard-releases/journal/", text: "how the dashboard went from mockup to product: decisions, metrics, architecture (in Russian)" },
    { label: "Cardless cash withdrawal", href: "https://belovaaanya.github.io/cash-qr/", text: "clickable prototype of the app and the ATM" },
  ],
  skills: [
    { group: "Research", items: "Interviews, surveys, usability testing, customer development, diary studies, CJM / UJM, JTBD, competitive analysis, UX audits" },
    { group: "Product design", items: "User flows, information architecture, service blueprints, high-fidelity UI, iOS HIG, Material Design" },
    { group: "Design systems", items: "A 50+ component Figma library with tokens built from scratch (IonTrack), 50 components in the cash QR case, 30+ components (EvilUnion), design-system work at CrowdTesting; Auto Layout, Variants, Variables" },
    { group: "Analytics & statistics", items: "Root cause analysis, segmentation, pre/post analysis, A/B testing, confidence intervals, paired and independent-sample tests, VoC, NPS, CES, Python, R" },
    { group: "Design in code", items: "JavaScript (ES modules, custom SVG charts), Python, pywebview + PyInstaller, automated tests" },
    { group: "AI workflow", items: "Claude Code, Figma MCP, custom Claude skills encoding UX, UI and UX writing rules, written rules for agents, LLM classification & summaries" },
  ],
  keywords: "Keywords: Product Designer, Design Engineer, AI-native, Fintech, Data-dense UI, Dashboards, UX Research",
  education: [
    { title: "ITMO University, Master's degree", text: "Human-Computer Systems Design (HCI): the base for my research and usability testing", period: "2020 — 2022" },
    { title: "Saint Petersburg State University, Bachelor's degree", text: "Applied Mathematics and Computer Science: the base for calculation methodology and checking statistics", period: "2016 — 2020" },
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
