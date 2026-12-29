// ─────────────────────────────────────────────────────────────────────────
//  Portfolio content — EDIT HERE to swap copy, links, images.
//
//  cases[] — the home page under the bio, one big card per case: { id, title, text, number, fact, fill, ink?, spot, href?, live?, media[] }.
//    The interface fills the card like an illustration, its words stand under it. Screens are shown whole, only the dashboard melts into a blur.
//    id places the card on the grid and its pictures inside the card (.cover--<id> in css/styles.css).
//    fill is the card colour, ink the text colour (dark without it), spot the glow under the pointer. href opens the case.
//    soon: true (a card without href) puts the disabled «Кейс в процессе» where «Смотреть кейс» stands.
//    mock: true adds the line that the data on the screens is synthetic under the card text.
//    live: true makes the frames and components of the card go through their steps together (js/live.js).
//    media[]: { as, src?, frames?, focus?, alt }; as: "dash" puts the demo dashboard (assets/dash/, js/dash.js) instead of a picture.
//             as: "window" | "phone" | "atm" | "art", focus = object-position of a cropped drawing.
//    extras[]: small cards under the case. { by, quotes[] } is a deck of quotes, the words stay exactly as people said them;
//             { label, states[] } is a metric card redrawn in HTML with the numbers of the dashboard, it goes through its states; tone "reason" answers to the state "down".
//    shots[]: the steps of a live screen, { frame?, lift?, note?, zoom?, tap? } in pixels of `size`. The lifted part flies out of the screen with its note, then the finger taps.
//    model: a .glb character that turns in 3D over the picture on its card's turn (js/model.js); src is the still picture shown before it loads and without motion.
//             frame is the index in frames[], the step number without it. still is the step shown without motion.
//    The card with tiles[] is the column of square drawings: { src | frames, alt, big?, live? } or a number { number, text, fill, ink, spot }.
//    href leads to the work; href: "" keeps the place for a link that is not there yet and shows nothing.
//
//  game — the wide low card over the case named in `before`, it opens the page friday/: { id, before, title, text, action, href, fill, ink, spot, cast[] }.
//    cast = ids of the characters on the card, five at most (names in friday/text.js, models in assets/friday/3d/).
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
    { label: "Написать по почте", done: "Почта скопирована", href: "mailto:belova.annya@gmail.com", variant: "ghost" },
    { label: "Написать в tg", href: "https://t.me/belovannaaa", variant: "primary", inHeader: true },
  ],
  text: "7 лет в UX и аналитике, финтех и enterprise\n4+ года в B2B Альфа-Банка, веду продукт от интервью до релиза",
};

export const cases = [
  {
    id: "voc", mock: true, fill: "#1d0b12", ink: "#fff", spot: "#c22a55", tone: "#bf3f5d", href: "voc-dashboard/",
    title: "Спроектировала дашборд для принятия решений",
    text: "Продакт получает ответ за день вместо недели",
    number: "8+ → 1", fact: "отчёты собраны в одном окне",
    media: [{ as: "dash", alt: "VoC-дашборд: оценка канала и сегментов к плану, главный вывод и динамика по неделям" }],
    extras: [
      { label: "VOC СБ", states: [
        { tone: "plan", state: "В плане", value: "4,90", note: "985 оценок" },
        { tone: "down", state: "Ниже плана", value: "4,86", delta: "−0,04", note: "985 оценок" },
        { tone: "up", state: "Выше плана", value: "4,96", delta: "+0,10", note: "985 оценок" },
      ] },
      { tone: "reason", label: "Главный вывод", state: "Вывод без LLM", lead: "VOC снизился, причина", reason: "Экспорт выписки из раздела", note: "Android, авария 21.05.26" },
      { by: "Продакт B2B", quotes: [
        "Ты очень жёсткую штуку протащила. 9999999 полезности и комфорта относительно прошлого инструмента",
        "Это улучшение процесса работы с VOC для всех команд",
        "Ссылка сразу открылась, без кучи авторизаций. Буду пользоваться",
      ] },
      { label: "VOC ММБ", states: [{ tone: "plan", state: "В плане", value: "4,90", delta: "−0,04", note: "1 459 оценок" }] },
      { label: "VOC КИБ", states: [{ tone: "few", state: "Выше плана", value: "5,00", delta: "+0,33", note: "2 оценки, данных мало" }] },
    ],
  },
  {
    id: "desktop", mock: true, fill: "#c9bcff", spot: "#ffc2ea", href: "bank-home/", live: true,
    title: "Редизайн главной страницы",
    text: "Концепт для Альфа-Бизнеса: знакомство с банком прямо в делах",
    number: "7", fact: "шагов знакомства с банком",
    media: [
      { as: "window", frames: ["assets/desktop/main.webp"], size: [1800, 1194], shots: [
        { frame: 0, lift: [337, 667, 449, 494], note: "Налог и копилка", tap: [500, 945] },
        { frame: 0, lift: [814, 990, 501, 171], note: "Знакомство с банком", tap: [1215, 1090] },
        { frame: 0 },
      ], alt: "Макет главной страницы интернет-банка для бизнеса, данные вымышленные" },
    ],
  },
  {
    id: "statement", mock: true, fill: "#a9cfff", spot: "#fff", href: "statement/", live: true,
    title: "Собрала экспорт выписки в один короткий путь",
    text: "Несколько форматов сразу, готовые выписки рядом",
    number: "4", fact: "банка, чьи сценарии я сравнила",
    media: [{ as: "phone", frames: ["assets/statement/home-ru.webp", "assets/statement/hub-ru.webp", "assets/statement/setup-ru.webp", "assets/statement/preview-ru.webp", "assets/statement/send-ru.webp"], size: [750, 1624], shots: [
        { lift: [14, 580, 180, 200], zoom: 1.9, note: "Точка входа", tap: [104, 640] },
        { lift: [24, 282, 726, 196], note: "Готовые рядом", tap: [375, 1512] },
        { lift: [36, 204, 700, 190], note: "Форматы сразу", tap: [375, 1512] },
        { tap: [570, 1512] },
        { tap: [375, 1512] },
      ], alt: "Путь выписки в приложении, от главного экрана до отправки" }],
  },
  {
    id: "qr", mock: true, fill: "#ff7a3d", spot: "#ffd0a8", href: "cash-qr/", live: true, still: 2,
    title: "Спроектировала снятие наличных по QR",
    text: "От приложения до банкомата за 2 рабочих дня",
    number: "25", fact: "путей клиента в прототипе",
    media: [
      { as: "phone", frames: ["assets/cash-qr/home.webp", "assets/cash-qr/amount.webp", "assets/cash-qr/qr.webp", "assets/cash-qr/confirm.webp", "assets/cash-qr/receipt.webp"], size: [804, 1748], shots: [
        { lift: [39, 614, 725, 169], note: "Точка входа", tap: [400, 700] },
        { tap: [402, 1585] },
        { lift: [256, 1046, 292, 74], zoom: 2, note: "Срок кода" },
        { tap: [402, 1467] },
        {},
      ], alt: "Путь в приложении, от суммы до QR, подтверждения и чека" },
      { as: "atm", frames: ["assets/cash-qr/cover/atm-home.webp", "assets/cash-qr/cover/atm-scan.webp", "assets/cash-qr/cover/atm-confirm.webp", "assets/cash-qr/cover/atm-cash.webp"], shots: [{ frame: 0 }, { frame: 0 }, { frame: 1 }, { frame: 2 }, { frame: 3 }], alt: "Экран банкомата идёт по тем же шагам" },
    ],
  },
  {
    id: "squeven", mock: true, fill: "#c8fa2e", spot: "#fffbb0", href: "squeven/", live: true,
    title: "Спроектировала приложение для общих трат",
    text: "Squeven делит траты в поездке и считает пару одним участником",
    number: "7", fact: "похожих сервисов мы сравнили",
    media: [{ as: "phone", frames: ["assets/squeven/group.webp", "assets/squeven/split.webp", "assets/squeven/balances.webp"], size: [780, 1688], shots: [
        { tap: [390, 1588] },
        { lift: [28, 1040, 724, 220], note: "Трата не на всех", tap: [390, 1596] },
        { lift: [32, 1000, 716, 116], note: "Пара как один участник", tap: [390, 1588] },
      ], alt: "Поездка в приложении, сумма к возврату, выбор участников и балансы" }],
  },
  {
    id: "drawings", title: "Иллюстрации",
    tiles: [
      { href: "https://nokidsstickers.ru/product/pack-vampire/", fill: "#1301df", ink: "#fff", spot: "#8f7dff", number: "400 000", text: "аудитория No Kids Stickers, где мои паки из временной коллекции до сих пор в продаже" },
      { href: "", live: true, frames: ["assets/illustrations/p258.webp", "assets/illustrations/p254.webp"], alt: "Портрет в персиковых тонах и девушка со светлыми волосами в профиль" },
      { href: "", big: true, live: true, frames: ["assets/illustrations/p263.webp", "assets/illustrations/p259.webp"], alt: "Портрет в синих тонах и сейлор-воительницы" },
      { href: "", live: true, frames: ["assets/illustrations/p265.webp", "assets/illustrations/p256.webp"], alt: "Девушка с ярким макияжем на сиреневом фоне и портрет в жёлтых тонах" },
      { href: "https://vk.ru/brotherthunder", fill: "#110c4f", ink: "#fff", spot: "#5a3dff", number: "14 000", text: "подписчиков ВКонтакте, органический рост почти без рекламы" },
      { href: "", live: true, frames: ["assets/illustrations/p267.webp", "assets/illustrations/p257.webp"], alt: "Усталый бородатый мужчина с надписью «Устал» и девушка под дождём" },
      { href: "", live: true, frames: ["assets/illustrations/p266.webp", "assets/illustrations/p255.webp"], alt: "Девушка в синих тонах, вид снизу и портрет в фиолетовых тонах" },
      { href: "", live: true, frames: ["assets/illustrations/p264.webp", "assets/illustrations/p260.webp"], alt: "Профиль на красном фоне и девушка с рыжими волосами на синем фоне" },
      { href: "", live: true, frames: ["assets/illustrations/p261.webp", "assets/illustrations/p262.webp"], alt: "Девушка в белой косынке на розовом фоне и девушка с радужными волосами" },
    ],
  },
];

export const game = {
  id: "game", before: "qr", fill: "#1d1b15", ink: "#fff", spot: "#f8951f", href: "friday/", action: "Открыть игру",
  title: "Дожить до пятницы",
  text: "Моя карточная игра про офис, где работают котики",
  cast: ["07", "05", "04", "06", "02"],
};

// ─────────────────────────────────────────────────────────────────────────
//  English version of the portfolio page (RU/EN toggle in the header).
//  Keys are the exact Russian strings from bio / cases / game above, values are their
//  English versions (written natively, not translated word-for-word). Any string
//  without an entry stays Russian — so after editing Russian copy above, update
//  the matching key here too.
// ─────────────────────────────────────────────────────────────────────────
export const en = {
  "Дожить до пятницы": "Survive till Friday",
  "Моя карточная игра про офис, где работают котики": "My card game about an office full of cats",
  "Открыть игру": "Open the game",
  "Точка входа": "Entry point",
  "Налог и копилка": "Tax and savings",
  "Знакомство с банком": "Getting to know the bank",
  "Готовые рядом": "Ready ones first",
  "Форматы сразу": "Several formats",
  "Срок кода": "Code lifetime",
  "Трата не на всех": "Split between some",
  "Пара как один участник": "A couple counts as one",
  "Путь в приложении, от суммы до QR, подтверждения и чека": "The path in the app, from the amount to the QR, confirmation and receipt",
  "Экран банкомата идёт по тем же шагам": "The ATM screen goes through the same steps",
  "Ты очень жёсткую штуку протащила. 9999999 полезности и комфорта относительно прошлого инструмента": "You pushed through something seriously tough. 9999999 in usefulness and comfort compared to the previous tool",
  "Это улучшение процесса работы с VOC для всех команд": "This improves how every team works with VOC",
  "Ссылка сразу открылась, без кучи авторизаций. Буду пользоваться": "The link opened right away, without a pile of logins. I’ll be using it",
  "Продакт B2B": "B2B product manager",
  "Поездка в приложении, сумма к возврату, выбор участников и балансы": "A trip in the app, the amount owed, choosing people and balances",
  "Портрет в персиковых тонах и девушка со светлыми волосами в профиль": "A portrait in peach and a fair-haired girl in profile",
  "Девушка с ярким макияжем на сиреневом фоне и портрет в жёлтых тонах": "A girl with bright make-up on lilac and a portrait in yellow",
  "Усталый бородатый мужчина с надписью «Устал» и девушка под дождём": "A weary bearded man with the word “Tired” in Russian and a girl in the rain",
  "Девушка в синих тонах, вид снизу и портрет в фиолетовых тонах": "A girl in blue seen from below and a portrait in purple",
  "Профиль на красном фоне и девушка с рыжими волосами на синем фоне": "A profile on red and a red-haired girl on blue",
  "Девушка в белой косынке на розовом фоне и девушка с радужными волосами": "A girl in a white headscarf on pink and a girl with rainbow hair",
  "Портрет в синих тонах и сейлор-воительницы": "A portrait in blue and the Sailor Senshi",
  "аудитория No Kids Stickers, где мои паки из временной коллекции до сих пор в продаже": "the No Kids Stickers audience, where my packs from a limited collection are still on sale",
  "Альфа-Банк": "Alfa-Bank",
  "Спроектировала дашборд для принятия решений": "Designed a dashboard for making decisions",
  "отчёты собраны в одном окне": "reports brought into one view",
  "Редизайн главной страницы": "Home page redesign",
  "Концепт для Альфа-Бизнеса: знакомство с банком прямо в делах": "A concept for Alfa-Business: getting to know the bank right inside the tasks",
  "шагов знакомства с банком": "steps to get to know the bank",
  "Собрала экспорт выписки в один короткий путь": "Brought statement export into one short flow",
  "Несколько форматов сразу, готовые выписки рядом": "Several formats at once, ready statements at hand",
  "Спроектировала снятие наличных по QR": "Designed cash withdrawal by QR",
  "От приложения до банкомата за 2 рабочих дня": "From the app to the ATM in 2 working days",
  "путей клиента в прототипе": "customer paths in the prototype",
  "Спроектировала приложение для общих трат": "Designed an app for shared costs",
  "Squeven делит траты в поездке и считает пару одним участником": "Squeven splits trip costs and counts a couple as one",
  "Путь выписки в приложении, от главного экрана до отправки": "The statement flow in the app, from the home screen to sending",
  "assets/desktop/main.webp": "assets/desktop/main-en.webp",
  "assets/statement/home-ru.webp": "assets/statement/home-en.webp",
  "assets/statement/setup-ru.webp": "assets/statement/setup-en.webp",
  "assets/statement/send-ru.webp": "assets/statement/send-en.webp",
  "банка, чьи сценарии я сравнила": "banks whose flows I compared",
  "assets/statement/hub-ru.webp": "assets/statement/hub-en.webp",
  "assets/statement/preview-ru.webp": "assets/statement/preview-en.webp",
  "похожих сервисов мы сравнили": "similar services we compared",
  "Макет главной страницы интернет-банка для бизнеса, данные вымышленные": "Mockup of a business banking home page, the data is made up",
  "Анна Белова": "Anna Belova",
  "Продуктовый": "Product", "дизайнер": "Designer",
  "Связаться со мной": "Get in touch",
  "Смотреть CV": "View CV",
  "Написать по почте": "Email me",
  "Почта скопирована": "Email copied",
  "VOC ММБ": "Segment 2",
  "VOC КИБ": "Segment 3",
  "В плане": "On plan",
  "5,00": "5.00",
  "+0,33": "+0.33",
  "1 459 оценок": "1,459 ratings",
  "2 оценки, данных мало": "2 ratings, too few to judge",
  "VOC СБ": "Segment 1",
  "Выше плана": "Above plan",
  "4,96": "4.96",
  "+0,10": "+0.10",
  "Ниже плана": "Below plan",
  "4,90": "4.90",
  "4,86": "4.86",
  "−0,04": "−0.04",
  "985 оценок": "985 ratings",
  "Главный вывод": "Main finding",
  "Вывод без LLM": "No LLM used",
  "VOC снизился, причина": "VOC went down because of",
  "Экспорт выписки из раздела": "Statement export from the section",
  "Android, авария 21.05.26": "Android, outage on 21.05.26",
  "Написать в tg": "Message on tg",
  [bio.text]: "7 years in UX and analysis, fintech and enterprise\n4+ years in B2B at Alfa-Bank, taking products from interviews to release",
  "Продакт получает ответ за день вместо недели": "Product managers get answers in a day instead of a week",
  "VoC-дашборд: оценка канала и сегментов к плану, главный вывод и динамика по неделям": "VoC dashboard: channel and segment scores against targets, key takeaway and weekly trend",
  "Данные на экранах синтетические": "The data on the screens is synthetic",
  "Открыть": "Open",
  "Смотреть кейс": "View the case",
  "Кейс в процессе": "Case in progress",
  "400 000": "400,000",
  "Иллюстрации": "Illustrations",
  "14 000": "14,000",
  "подписчиков ВКонтакте, органический рост почти без рекламы": "followers on VK, grown organically with almost no ads",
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
    "Веду продукт от интервью до релиза. Исследую, проектирую интерфейсы и собираю код с помощью ИИ. 7 лет в UX и аналитике, из них больше 4 в B2B-финтехе Альфа-Банка (2M+ бизнес-клиентов)",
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
    "Product designer who takes a product from interviews to release, covering research, interface design and code built with the help of AI. 7 years in UX and analysis, 4+ of them in B2B fintech at Alfa-Bank (2M+ business customers)",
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
