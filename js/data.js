// ─────────────────────────────────────────────────────────────────────────
//  Portfolio content — EDIT HERE to swap copy, links, images.
//
//  tiles[] — the home grid, 4 columns on desktop and 2 on a phone, in reading order:
//    span:    columns, 1 | 2 | 4. Keep single-column tiles in pairs, a phone shows two in a row.
//    height:  "s" | "m" | "l" | "xl" | "hero". Four single "m" tiles after an "xl" one make a square beside it;
//             the "xl" stands on the right, side: "left" puts it on the left.
//    tint:    the case colour of the glow that follows the pointer; solid: true fills the tile with it,
//             tone: "light" makes a pale tile of that colour. Mix dark, filled and pale tiles in every case.
//    title, text, note, number are optional. href opens the case from the whole tile,
//    lead: true also shows the «Смотреть кейс» label on touch screens, where there is no hover.
//    hang:    true hangs the phone from the top edge and puts the texts under it.
//    media[]: { as, src?, light?, part?, focus?, alt };
//             as: "window" | "card" | "screen" | "phone" | "part" | "cover" | "art",
//             light = the picture for the light theme, focus = object-position of a cropped drawing,
//             part = a component drawn in js/parts.js instead of a picture.
//
//  bio.actions:      contact buttons { label, href, variant: "ghost" | "primary", inHeader? }.
//                    inHeader:true also shows the button in the top-right header row;
//                    the footer shows all of them under bio.contactTitle.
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

export const tiles = [
  {
    id: "voc", span: 4, height: "hero", tint: "#c22a55",
    title: "Дашборд клиентского опыта **для Альфа-Банка**",
    text: "Продакт получает ответ за день вместо недели",
    note: "Данные на картинке синтетические",
    href: "voc-dashboard/", lead: true,
    media: [{ as: "window", src: "assets/alfa/dashboard.webp", light: "assets/alfa/dashboard-light.webp", alt: "VoC-дашборд: оценка канала и сегментов к плану, главный вывод и динамика по неделям" }],
  },
  {
    id: "voc-reports", span: 1, height: "m", tint: "#c22a55",
    title: "Одно окно",
    number: "8+ → 1",
    text: "вместо разрозненных отчётов",
    href: "voc-dashboard/",
  },
  {
    id: "voc-states", span: 1, height: "m", tint: "#c22a55", tone: "light",
    title: "Цвет говорит, выполнен ли план",
    href: "voc-dashboard/",
    media: [{ as: "card", src: "assets/alfa/states/below-light.webp", alt: "Карточка метрики ниже плана, красный бейдж и снижение" }],
  },
  {
    id: "voc-research", span: 1, height: "m", tint: "#c22a55",
    title: "Исследование",
    number: "19",
    text: "продактов опросила, прежде чем проектировать",
    href: "voc-dashboard/",
  },
  {
    id: "voc-reason", span: 1, height: "m", tint: "#c22a55", solid: true,
    title: "Причина видна сразу",
    href: "voc-dashboard/",
    media: [{ as: "card", src: "assets/alfa/reason.webp", alt: "Карточка «Главный вывод» называет причину снижения" }],
  },
  {
    id: "qr-phone", span: 2, height: "xl", tint: "#e0701f",
    title: "Снятие наличных по QR",
    text: "Без карты, код на сумму в приложении",
    href: "cash-qr/", lead: true,
    media: [{ as: "phone", src: "assets/cash-qr/qr.webp", alt: "QR на $1,000 в приложении" }],
  },
  {
    id: "qr-atm", span: 1, height: "m", tint: "#e0701f", solid: true,
    title: "Экран банкомата",
    href: "cash-qr/",
    media: [{ as: "screen", src: "assets/cash-qr/atm-scan.webp", alt: "Банкомат просит поднести QR к сканеру" }],
  },
  {
    id: "qr-time", span: 1, height: "m", tint: "#e0701f",
    title: "Тестовое задание",
    number: "2 дня",
    text: "от исследования до прототипа",
    href: "cash-qr/",
  },
  {
    id: "qr-paths", span: 1, height: "m", tint: "#e0701f",
    title: "Прототип",
    number: "25",
    text: "путей клиента можно прокликать",
    href: "cash-qr/",
  },
  {
    id: "qr-confirm", span: 1, height: "m", tint: "#e0701f", tone: "light",
    title: "Выдачу подтверждает владелец",
    href: "cash-qr/",
    media: [{ as: "part", part: "pay", alt: "Подтверждение снятия $1,000 по Face ID, на него 51 секунда" }],
  },
  {
    id: "iontrack", span: 2, height: "xl", side: "left", tint: "#2f55ff",
    title: "IonTrack, приложение для теста здоровья",
    text: "От пробы слюны до отчёта и рациона",
    media: [{ as: "phone", src: "assets/iontrack/report-summary.webp", alt: "Отчёт IonTrack, индекс здоровья и четыре показателя" }],
  },
  {
    id: "iontrack-ion", span: 1, height: "m", tint: "#2f55ff", tone: "light",
    title: "Показатели",
    media: [{ as: "part", part: "ion", alt: "Карточка натрия, показатель выше нормы" }],
  },
  {
    id: "iontrack-scan", span: 1, height: "m", tint: "#2f55ff",
    media: [{ as: "art", src: "assets/iontrack/plate-scan.webp", focus: "50% 40%", alt: "Камера IonTrack наведена на пластину с пробой" }],
  },
  {
    id: "iontrack-grant", span: 1, height: "m", tint: "#2f55ff",
    title: "Гранты",
    number: "4 млн ₽",
    text: "на научную разработку теста",
  },
  {
    id: "iontrack-meal", span: 1, height: "m", tint: "#2f55ff", solid: true,
    title: "Рацион по результату",
    media: [{ as: "card", src: "assets/iontrack/meal.webp", alt: "Карточка завтрака из рациона IonTrack" }],
  },
  {
    id: "kefir", span: 2, height: "xl", tint: "#6a4df5", hang: true,
    title: "Комментарии в приложении для сотрудников Kefir",
    text: "Написать, исправить, удалить и передумать",
    media: [{ as: "phone", src: "assets/kefir/comments-light.webp", alt: "Комментарии с ответами, реакциями и полем ввода" }],
  },
  {
    id: "kefir-reactions", span: 1, height: "m", tint: "#6a4df5", tone: "light",
    title: "Пять реакций",
    media: [{ as: "part", part: "reactions", alt: "Пять реакций и счётчики под комментарием" }],
  },
  {
    id: "kefir-menu", span: 1, height: "m", tint: "#6a4df5", solid: true,
    title: "Правка и удаление",
    media: [{ as: "part", part: "menu", alt: "Меню комментария, ответить, редактировать, удалить" }],
  },
  {
    id: "kefir-undo", span: 1, height: "m", tint: "#6a4df5",
    title: "Можно передумать",
    media: [{ as: "part", part: "undo", alt: "Уведомление об удалённом комментарии с обратным отсчётом и кнопкой отмены" }],
  },
  {
    id: "kefir-field", span: 1, height: "m", tint: "#6a4df5", tone: "light",
    title: "Ответ с обращением",
    media: [{ as: "part", part: "field", alt: "Поле ответа с именем собеседника и кнопкой отправки" }],
  },
  {
    id: "stickers", span: 1, height: "m", tint: "#b04fd0",
    title: "No Kids Stickers",
    number: "с 2020",
    text: "продаётся мой стикерпак, у бренда 400 000+ подписчиков",
  },
  {
    id: "p254", span: 1, height: "m",
    media: [{ as: "art", src: "assets/illustrations/p254.webp", focus: "78% 50%", alt: "Портрет в профиль, белое каре на розовом фоне" }],
  },
  {
    id: "p258", span: 1, height: "m",
    media: [{ as: "art", src: "assets/illustrations/p258.webp", focus: "62% 50%", alt: "Портрет в оранжевых тонах с блёстками на коже" }],
  },
  {
    id: "followers", span: 1, height: "m", tint: "#b04fd0",
    title: "Иллюстрации",
    number: "18 000",
    text: "подписчиков ВКонтакте следили за моими рисунками в 2022 году",
  },
  {
    id: "p259", span: 1, height: "m",
    media: [{ as: "art", src: "assets/illustrations/p259.webp", focus: "40% 12%", alt: "Девушка в чёрном платье на синем фоне" }],
  },
  {
    id: "p256", span: 1, height: "m",
    media: [{ as: "art", src: "assets/illustrations/p256.webp", focus: "50% 50%", alt: "Портрет в жёлтых тонах на салатовом фоне" }],
  },
  {
    id: "p257", span: 1, height: "m",
    media: [{ as: "art", src: "assets/illustrations/p257.webp", focus: "30% 50%", alt: "Портрет в синих тонах с мокрыми волосами" }],
  },
  {
    id: "p255", span: 1, height: "m",
    media: [{ as: "art", src: "assets/illustrations/p255.webp", focus: "75% 50%", alt: "Портрет в профиль в фиолетовых тонах" }],
  },
];

// ─────────────────────────────────────────────────────────────────────────
//  English version of the portfolio page (RU/EN toggle in the header).
//  Keys are the exact Russian strings from bio / tiles above, values are their
//  English versions (written natively, not translated word-for-word). Any string
//  without an entry stays Russian — so after editing Russian copy above, update
//  the matching key here too. Titles keep the **accent** markers.
// ─────────────────────────────────────────────────────────────────────────
export const en = {
  "Анна Белова": "Anna Belova",
  "Продуктовый": "Product", "дизайнер": "Designer",
  "Связаться со мной": "Get in touch",
  "Смотреть CV": "View CV",
  "Написать по почте": "Email me",
  "Написать в tg": "Message on tg",
  [bio.text]: "Almost 6 years in UX, 4+ of them in B2B fintech at Alfa-Bank. I take products from interviews to release",
  "Дашборд клиентского опыта **для Альфа-Банка**": "Customer experience dashboard **for Alfa-Bank**",
  "Продакт получает ответ за день вместо недели": "Product managers get answers in a day instead of a week",
  "Данные на картинке синтетические": "The data in the image is synthetic",
  "VoC-дашборд: оценка канала и сегментов к плану, главный вывод и динамика по неделям": "VoC dashboard: channel and segment scores against targets, key takeaway and weekly trend",
  "Без карты, код на сумму в приложении": "No card, a code for the amount in the app",
  "Снятие наличных по QR": "Cash withdrawal by QR",
  "IonTrack, приложение для теста здоровья": "IonTrack, an app for a health test",
  "4 млн ₽": "₽4M",
  "Смотреть кейс": "View the case",
  "с 2020": "2020",
  "Одно окно": "One view",
  "вместо разрозненных отчётов": "instead of scattered reports",
  "Цвет говорит, выполнен ли план": "Colour shows if the plan is met",
  "Причина видна сразу": "The reason is right there",
  "Карточка «Главный вывод» называет причину снижения": "The key takeaway card names the reason for the drop",
  "Тестовое задание": "Test task",
  "2 дня": "2 days",
  "от исследования до прототипа": "from research to a prototype",
  "Прототип": "Prototype",
  "путей клиента можно прокликать": "customer paths you can click through",
  "Выдачу подтверждает владелец": "The owner confirms the cash",
  "Подтверждение снятия $1,000 по Face ID, на него 51 секунда": "Confirming a $1,000 withdrawal with Face ID, 51 seconds left",
  "Показатели": "Readings",
  "Камера IonTrack наведена на пластину с пробой": "IonTrack camera pointed at the plate with the sample",
  "Гранты": "Grants",
  "на научную разработку теста": "for the test’s scientific development",
  "Рацион по результату": "A diet based on the result",
  "Карточка завтрака из рациона IonTrack": "A breakfast card from the IonTrack diet plan",
  "Пять реакций": "Five reactions",
  "Правка и удаление": "Edit and delete",
  "Меню комментария, ответить, редактировать, удалить": "Comment menu with reply, edit and delete",
  "Можно передумать": "Change your mind",
  "Ответ с обращением": "Reply by name",
  "Поле ответа с именем собеседника и кнопкой отправки": "Reply field with the person’s name and a send button",
  "продаётся мой стикерпак, у бренда 400 000+ подписчиков": "my sticker pack on sale ever since, the brand has 400,000+ followers",
  "Иллюстрации": "Illustrations",
  "18 000": "18,000",
  "подписчиков ВКонтакте следили за моими рисунками в 2022 году": "people followed my drawings on VK in 2022",
  "Карточка метрики ниже плана, красный бейдж и снижение": "Metric card below plan with a red badge and a drop",
  "QR на $1,000 в приложении": "A $1,000 QR in the app",
  "Экран банкомата": "ATM screen",
  "Банкомат просит поднести QR к сканеру": "The ATM asks to show the QR to the scanner",
  "Отчёт IonTrack, индекс здоровья и четыре показателя": "IonTrack report with a health index and four readings",
  "Карточка натрия, показатель выше нормы": "Sodium card, the reading is above normal",
  "Комментарии с ответами, реакциями и полем ввода": "Comments with replies, reactions and an input field",
  "Пять реакций и счётчики под комментарием": "Five reactions and the counters under a comment",
  "Исследование": "Research",
  "продактов опросила, прежде чем проектировать": "product managers surveyed before I started designing",
  "От пробы слюны до отчёта и рациона": "From a saliva sample to a report and a diet plan",
  "Комментарии в приложении для сотрудников Kefir": "Comments in the Kefir employee app",
  "Написать, исправить, удалить и передумать": "Write, edit, delete and change your mind",
  "Уведомление об удалённом комментарии с обратным отсчётом и кнопкой отмены": "A notice about a deleted comment with a countdown and an undo button",
  "Портрет в профиль, белое каре на розовом фоне": "Profile portrait, a white bob on a pink background",
  "Портрет в оранжевых тонах с блёстками на коже": "Portrait in orange tones with glitter on the skin",
  "Девушка в чёрном платье на синем фоне": "A girl in a black dress on a blue background",
  "Портрет в жёлтых тонах на салатовом фоне": "Portrait in yellow tones on a light green background",
  "Портрет в синих тонах с мокрыми волосами": "Portrait in blue tones with wet hair",
  "Портрет в профиль в фиолетовых тонах": "Profile portrait in violet tones",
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
  pdfName: "Anna_Belova_Product_Designer_CV_RU.pdf",
  contacts: [
    { label: "belova.annya@gmail.com", href: "mailto:belova.annya@gmail.com" },
    { label: "Telegram: @belovannaaa", href: "https://t.me/belovannaaa" },
    { label: "Портфолио: belovaaanya.github.io", href: "https://belovaaanya.github.io/" },
  ],
  summary: [
    "Веду продукт от интервью до релиза. Исследую, проектирую интерфейсы и собираю код с помощью ИИ. Почти 6 лет в UX, из них больше 4 в B2B-финтехе Альфа-Банка (2M+ бизнес-клиентов)",
    "Проектирую с учётом целей бизнеса, планов команд и задач клиента. По образованию прикладной математик (СПбГУ), начинала системным аналитиком. Этот опыт помогает ещё до макетов продумать, как должен работать продукт, и проверить код, написанный с помощью ИИ",
  ],
  experience: [
    {
      role: "Продуктовый дизайнер внутреннего продукта (VoC-дашборд)",
      company: "Альфа-Банк",
      period: "янв 2026 – сейчас",
      about: "Перешла из UX-аналитики внутри своей команды. Веду задачу от проблемы в данных до решения в интерфейсе",
      points: [
        { title: "VoC-дашборд (голос клиента) end-to-end", text: "На этапе CustDev опросила 19 продактов, взяла 5 интервью и провела около 30 встреч со всеми, кто работает с VoC, от аналитиков до руководителей. Затем спроектировала интерфейс и с помощью ИИ собрала дашборд на JavaScript и Python. Путь от первых реальных данных до релиза занял 7 недель" },
        { title: "Итерации по обратной связи", text: "Согласовала с руководителем, что в первую версию войдут главная и страницы по ролям. Регулярно показывала дашборд продактам и дорабатывала его по их отзывам до релиза" },
        { title: "Ответ за день вместо недели", text: "Свела 8+ разрозненных отчётов в один дашборд. Руководитель сразу видит динамику и факторы, которые снижают метрику, а продакт находит причины и отзывы по своему продукту. Инструмент рассчитан на 40+ команд, после релиза продакты назвали его удобнее прежнего" },
        { title: "Календарь событий", text: "Вместе с техническими командами добавила рядом с динамикой VoC календарь релизов, раскаток и доступности сервисов. Он помогает понять, связано ли изменение оценки с самим продуктом или с внешними факторами" },
        { title: "Поиск аномалий в метриках", text: "Описала алгоритмы на основе скользящего среднего и стандартного отклонения, по которым дашборд отличает реальную просадку от обычных колебаний. Добавила в интерфейс пояснения к расчётам, чтобы данным доверяли" },
        { title: "Дизайн-система, 40+ компонентов", text: "Задала токены и правила. Продумала загрузку, ошибки, пустые экраны и случаи, когда данных мало для вывода" },
        { title: "Экспорт выписки в мобильном приложении", text: "Выдвинула 10+ гипотез, почему клиентам неудобно работать с выпиской, и проверила их по обратной связи и сценариям 4 других банков. Нашла три главных барьера и собрала целевой сценарий с заметной точкой входа, предпросмотром и отправкой" },
        { title: "Приоритизация проблем Android-приложения", text: "Разобрала 70+ пользовательских сценариев в 9 разделах, от платежей и выписки до программы лояльности. Классифицировала обратную связь, проанализировала 4 конкурентов (Т-Банк, Точка, Озон, Сбер) и учла UX-аудит коллеги. Из 117 найденных проблем выделила 18 приоритетных по тяжести, охвату и числу источников" },
        { title: "Новая методика расчёта VoC (уровень CEO-1)", text: "Вместе со своими руководителями подготовила аналитику и слайды для выступления главы департамента. Весь департамент согласовал методику" },
      ],
    },
    {
      role: "UX-исследователь и аналитик",
      company: "Альфа-Банк",
      period: "май 2022 – дек 2025",
      about: null,
      points: [
        { title: "Анализ поэтапных раскаток", text: "На каждом этапе сравнивала метрики пользователей новой и старой версий и разбирала жалобы. Одна фича прошла тесты до запуска, но на раскатке снизила VoC всего канала. Наш отдел инициировал откат. Команда вернула прежнюю версию, а позже выбрала другое решение, и оно сработало" },
        { title: "Анализ обращений с LLM", text: "Сократила срок обработки 5 000+ обращений в месяц с 14 до 2 дней. Разработала алгоритм, написала скрипты и промпт, затем доработала их и передала команде" },
        { title: "UX-аудит", text: "Нашла 20+ критичных нарушений в 10+ областях мобильного приложения и инициировала исправления" },
        { title: "Единая база сигналов о клиентском опыте", text: "Вместе с командой создала доску в Jira, куда попадают проблемы из VoC, колл-центра, чата, поддержки и исследований. Вручную сопоставила формулировки из разных источников и объединила 300+ проблем, чтобы 100+ команд выбирали приоритеты по одним правилам" },
        { title: "Data storytelling для руководства", text: "В квартальных отчётах для PO, CPO и CJO показала, что изменилось в метриках, почему и насколько это важно. Вместе с руководителем определила, какие задачи поручить другим отделам" },
        { title: "Обмен опытом", text: "Провела митапы по аналитике, подготовила структуру и материалы встреч «CX Здоровье»" },
      ],
    },
    {
      role: "Product Designer",
      company: "IonTrack",
      period: "апр 2021 – дек 2023 · частичная занятость",
      about: "Стартап с запатентованным тестом здоровья",
      points: [
        { title: "Продукт с нуля", text: "Спроектировала мобильное приложение, которое ведёт пользователя от пробы слюны до отчёта и рациона. Собрала дизайн-систему с токенами, улучшила интерфейс после нескольких раундов тестов в Maze. Передала макеты в разработку и сверила сборку с дизайном" },
        { title: "CustDev и проверка гипотез", text: "До начала разработки проверила спрос с помощью CustDev-интервью и опросов потенциальных пользователей. Протестировала концепции, оценила намерение купить и разобрала возражения. Вместе с командой проработала партнёрский канал через стоматологии и фитнес-клубы" },
        { title: "Стратегия", text: "Подготовила бизнес-план выхода в Канаду с unit-экономикой и оценкой рынка. Институт YEDI одобрил его и дал проекту письмо поддержки" },
      ],
    },
    {
      role: "UX/UI Designer & CX/UX Researcher",
      company: "CrowdTesting",
      period: "авг 2021 – май 2022",
      about: "Агентство UX-исследований и дизайна. Среди клиентов Philip Morris, М.Видео, МегаФон, Yota и Касперский",
      points: [
        { title: "Прототипы", text: "Собрала 20+ реалистичных прототипов, в каждом были все задания для респондентов. В самых сложных было до нескольких сотен связей и переходов" },
        { title: "Дизайн под исследования", text: "Спроектировала сценарии и механики, которые заказчики хотели проверить. Для МегаФона встроила макеты в существующую дизайн-систему" },
        { title: "Лендинги", text: "Спроектировала лендинги для инвесторов и для набора тестировщиков. Собрала требования, проверила понятность в коридорных тестах, передала макеты в разработку и сверила с ними готовые страницы" },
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
        { title: null, text: "Обновила B2B-приложение на iOS для обучения сотрудников, в том числе с видео 360 и VR-симуляциями. Проанализировала 13 сервисов, провела 5 интервью и распределила user stories по релизам в story map. Спроектировала информационную архитектуру, user flow и макеты, подготовила прототип и сценарий коридорного теста. Продумала настройку под бренд заказчика, чтобы логотип и стиль менялись без переделки экранов" },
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
    { label: "Журнал проекта", href: "https://belovaaanya.github.io/voc-dashboard-releases/journal/", text: "путь дашборда от макета до продукта с решениями, метриками и архитектурой" },
    { label: "Снятие наличных по QR", href: "https://belovaaanya.github.io/cash-qr/", text: "кликабельный прототип приложения и банкомата" },
  ],
  skills: [
    { group: "Продуктовый дизайн", items: "User flows, информационная архитектура, service blueprint, wireframes, интерактивные прототипы, high-fidelity UI, визуализация данных, дизайн-системы, токены, документация компонентов, iOS HIG, Material Design, дизайн-ревью, передача макетов в разработку (handoff)" },
    { group: "Исследования", items: "Юзабилити-тесты, CustDev, интервью, дневники, CJM / UJM, JTBD, конкурентный анализ, UX-аудит" },
    { group: "Аналитика", items: "Root cause analysis, сегментация, pre/post-анализ, поэтапные раскатки и сравнение групп (подход A/B-тестов), статистическая значимость, VoC, NPS, CES, Usage, Claim Rate, Contact Rate, Bounce Rate" },
    { group: "ИИ", items: "Агентская разработка (код с ИИ-агентами), собственные скиллы для Claude с правилами UX/UI и редактуры, ИИ-прототипы, LLM-классификация, промптинг" },
    { group: "Инструменты", items: "Figma (Auto Layout, компоненты, Variants, Variables, библиотеки, прототипы), FigJam, Maze, Python, R, Excel, Jira, Confluence, UML / BPMN" },
  ],
  education: [
    { title: "Университет ИТМО, магистратура", text: "Мультимедиа-технологии, дизайн и юзабилити · Дизайн человеко-компьютерных систем", period: "2020 – 2022" },
    { title: "СПбГУ, бакалавриат", text: "Математико-механический факультет · Прикладная математика и информатика", period: "2016 – 2020" },
  ],
  courses: [
    "UPROCK · Product Researcher & Designer",
    "Bang Bang Education · UX-дизайн, поведенческий UX, Figma",
    "Евгений Иванов (ex-Сбер) · UI-дизайн мобильных интерфейсов",
    "Альфа-Банк · CJM, количественные методы, UX-редактура, генеративный ИИ",
  ],
  languages: "Русский (родной) · Английский (Upper-Intermediate, B2)",
};

const cvEn = {
  lang: "en",
  ui: { back: "Portfolio", download: "Download PDF", about: "Summary", experience: "Experience", artifacts: "Live projects", skills: "Skills", education: "Education", courses: "Courses", languages: "Languages" },
  name: "Anna Belova",
  role: "Product Designer",
  location: "Saint Petersburg, Russia · open to remote, hybrid, travel and relocation",
  pdf: "assets/cv/anna-belova-cv-en.pdf",
  pdfName: "Anna_Belova_Product_Designer_CV_EN.pdf",
  contacts: [
    { label: "belova.annya@gmail.com", href: "mailto:belova.annya@gmail.com" },
    { label: "Telegram: @belovannaaa", href: "https://t.me/belovannaaa" },
    { label: "Portfolio: belovaaanya.github.io", href: "https://belovaaanya.github.io/" },
  ],
  summary: [
    "Product designer who takes a product from interviews to release, covering research, interface design and code built with the help of AI. Almost 6 years in UX, 4+ of them in B2B fintech at Alfa-Bank (2M+ business customers)",
    "Designs with business goals, team plans and customer needs in mind. Trained as an applied mathematician (Saint Petersburg State University) and started out as a systems analyst. That background helps work out how a product should behave before any mockups, and check code written with AI",
  ],
  experience: [
    {
      role: "Product Designer, internal product (VoC dashboard)",
      company: "Alfa-Bank",
      period: "Jan 2026 – present",
      about: "Moved over from UX analytics within my team and take problems from the data to a solution in the interface",
      points: [
        { title: "Voice of Customer dashboard, end to end", text: "During customer development, surveyed 19 product managers, ran 5 interviews and held about 30 meetings with everyone who works with VoC, from analysts to executives. Then designed the interface and, with the help of AI, built the dashboard in JavaScript and Python. Went from the first real data to release in 7 weeks" },
        { title: "Iterations on feedback", text: "Agreed with my manager that the first version would cover the main page and role pages. Showed the dashboard to product managers regularly and refined it based on their feedback up to release" },
        { title: "Answers in a day instead of a week", text: "Brought 8+ scattered reports into one dashboard. Executives see the trend and the factors lowering the metric at once, while product managers find causes and customer comments for their own product. Intended for 40+ teams; after release, product managers called it more convenient than the previous tool" },
        { title: "Event calendar", text: "Worked with technical teams to add a calendar of releases, rollouts and service availability next to the VoC trend. It helps tell whether a change in the score comes from the product itself or from external factors" },
        { title: "Anomaly detection in metrics", text: "Defined algorithms based on a moving average and standard deviation that let the dashboard tell a real drop from normal fluctuation. Added explanations of the calculations to the interface to build trust in the data" },
        { title: "Design system of 40+ components", text: "Set up tokens and guidelines. Designed loading, error and empty states, and states for cases with too little data to draw a conclusion" },
        { title: "Statement export in the mobile app", text: "Put forward 10+ hypotheses about why customers struggle with statements and checked them against feedback and the flows of 4 other banks. Found three main barriers and mapped a target flow with a visible entry point, preview and sharing" },
        { title: "Prioritizing Android app problems", text: "Reviewed 70+ user scenarios across 9 app areas, from payments and statements to the loyalty program. Classified customer feedback, analyzed 4 competitors (T-Bank, Tochka, Ozon, Sber) and took a colleague's UX audit into account. Out of 117 problems found, singled out 18 priorities by severity, reach and number of sources" },
        { title: "New VoC calculation method (CEO-1 level)", text: "Together with my managers, prepared the analytics and slides for the department head's presentation. The whole department approved the method" },
      ],
    },
    {
      role: "UX Researcher & Analyst",
      company: "Alfa-Bank",
      period: "May 2022 – Dec 2025",
      about: null,
      points: [
        { title: "Staged rollout analysis", text: "At each stage, compared metrics for users of the new and old versions and analyzed complaints. One feature passed testing before launch but lowered VoC for the whole channel during rollout. Our department initiated a rollback. The team rolled the feature back and later chose a different solution, which worked" },
        { title: "Feedback analysis with LLMs", text: "Cut processing time for 5,000+ comments a month from 14 days to 2. Developed the algorithm, wrote the scripts and prompt, then refined them and handed them over to the team" },
        { title: "UX audit", text: "Found 20+ critical interface issues across 10+ areas of the mobile app and initiated the fixes" },
        { title: "Shared base of customer experience signals", text: "Together with the team, created a Jira board that collects problems from VoC, the call center, chat, support and research. Manually matched wording across sources and merged 300+ problems so 100+ teams could prioritize by the same rules" },
        { title: "Data storytelling for leadership", text: "In quarterly reports for POs, the CPO and the CJO, showed what had changed in the metrics, why and how much it mattered. Together with my manager, decided which tasks to assign to other departments" },
        { title: "Knowledge sharing", text: "Ran meetups on analytics tools and prepared the structure and materials of CX Health sessions" },
      ],
    },
    {
      role: "Product Designer",
      company: "IonTrack",
      period: "Apr 2021 – Dec 2023 · part-time",
      about: "Startup with a patented health test",
      points: [
        { title: "0 to 1", text: "Designed a mobile app that takes the user from a saliva sample to a report and diet plan. Built a design system with tokens and refined the interface after several rounds of testing in Maze. Handed the designs over to developers and checked the build against them" },
        { title: "Customer development", text: "Validated demand before development through customer interviews and surveys with potential users. Tested concepts, measured purchase intent and analyzed objections. Explored a partner channel through dental clinics and fitness clubs together with the team" },
        { title: "Go-to-market", text: "Prepared a business plan for entering Canada (unit economics, TAM/SAM/SOM). YEDI approved it and issued the project a letter of support" },
      ],
    },
    {
      role: "UX/UI Designer & CX/UX Researcher",
      company: "CrowdTesting",
      period: "Aug 2021 – May 2022",
      about: "UX research and design agency. Clients include Philip Morris, M.Video, MegaFon, Yota and Kaspersky",
      points: [
        { title: "Prototyping", text: "Built 20+ realistic prototypes, each covering every task given to respondents. The most complex ones had up to several hundred links and transitions" },
        { title: "Design for research", text: "Designed the flows and mechanics clients wanted to test. For MegaFon, fitted the mockups into an existing design system" },
        { title: "Landing pages", text: "Designed landing pages for investors and for recruiting testers. Gathered requirements, checked clarity in hallway tests, handed the designs over to developers and compared the live pages with them" },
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
    { label: "Project journal", href: "https://belovaaanya.github.io/voc-dashboard-releases/journal/", text: "how the dashboard went from mockup to product, with decisions, metrics and architecture (in Russian)" },
    { label: "Cardless cash withdrawal", href: "https://belovaaanya.github.io/cash-qr/", text: "clickable prototype of the app and the ATM" },
  ],
  skills: [
    { group: "Product design", items: "User flows, information architecture, service blueprints, wireframing, interactive prototypes, high-fidelity UI, data visualization, design systems, tokens, component documentation, iOS HIG, Material Design, design reviews, developer handoff" },
    { group: "Research", items: "Usability testing, customer interviews, diary studies, CJM / UJM, JTBD, competitive analysis, UX audits" },
    { group: "Analytics", items: "Root cause analysis, segmentation, pre/post analysis, staged rollouts and group comparison (A/B testing approach), statistical significance, VoC, NPS, CES, Usage, Claim Rate, Contact Rate, Bounce Rate" },
    { group: "AI", items: "Agentic development (coding with AI agents), custom Claude skills encoding UX, UI and UX writing rules, AI prototyping, LLM classification, prompt engineering" },
    { group: "Tools", items: "Figma (Auto Layout, components, Variants, Variables, libraries, prototyping), FigJam, Maze, Python, R, Excel, Jira, Confluence, UML / BPMN" },
  ],
  education: [
    { title: "ITMO University, Master's degree", text: "Multimedia Technologies, Design & Usability · Human-Computer Systems Design", period: "2020 – 2022" },
    { title: "Saint Petersburg State University, Bachelor's degree", text: "Faculty of Mathematics and Mechanics · Applied Mathematics and Computer Science", period: "2016 – 2020" },
  ],
  courses: [
    "UPROCK · Product Researcher & Designer",
    "Bang Bang Education · UX Design, Behavioral UX Design, Figma",
    "Evgeny Ivanov (ex-Sber) · UI Design for Mobile Interfaces",
    "Alfa-Bank · Customer Journey Mapping, Quantitative Research Methods, UX Writing, Generative AI",
  ],
  languages: "English (Upper-Intermediate, B2) · Russian (native)",
};

export const cv = { ru: cvRu, en: cvEn };
