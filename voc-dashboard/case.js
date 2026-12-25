import { bio, en as EN } from "../js/data.js";
import { nbsp, caseActions, initTheme } from "../js/shared.js";
import { caseCover, caseAbout, caseTone, sectionLabel } from "../js/components.js";
import { swapLanguage, onLanguageLink } from "../js/lang-swap.js";

// The stakeholder group open at first: "use", "near" or "" for both folded
const OPEN_GROUP = "use";
const ASKED = 19, FIRST_STAGE = 0;
const DEMO = "https://belovaaanya.github.io/voc-dashboard-releases/dashboard/";
const JOURNAL = "https://belovaaanya.github.io/voc-dashboard-releases/journal/";

// All product data on the page is synthetic; dates, sources and counts of the work come from the project journal
const T = {
  ru: {
    back: "Портфолио", home: "На главную", title: "Дашборд VOC", kicker: "Альфа-Банк · дашборд VOC", h1: ["Сократила путь ", "от обратной связи до продуктового решения"],
    lead: "VOC это средняя оценка канала банка от 1 до 5. Дашборд объясняет, почему она изменилась",
    labels: { about: "О проекте", problem: "Проблема", research: "Исследование", solution: "Решение", process: "Процесс", result: "Результат" },
    phrase: "Продакт сам видит, почему изменилась оценка клиентов",
    facts: [["Задача", "Дать командам один инструмент для работы с VOC. Оценку смотрели больше чем в восьми отчётах, и цифры в них расходились"], ["Что сделала", "Опросила продактов, придумала логику и расчёты, спроектировала интерфейс и довела дашборд до релиза"], ["Результат", "Дашборд открывается по ссылке внутри банка и отвечает на частые вопросы без запроса аналитику"]],
    proofs: [["8+ → 1", "отчёты собраны на одном экране"], ["19 + 5", "продактов в опросе и подробных интервью"], ["27", "встреч и разборов с продактами, аналитиками и руководителями"]],
    quote: ["Это улучшение процесса работы с VOC для всех команд", "Продакт B2B"],

    problem: ["Оценка упала, ", "а причину узнавали через неделю"], problemLead: "Данные лежали в разных отчётах. У продакта было три пути, и ни один не давал ответа сразу",
    ways: [["Ждать апдейт", "Он выходил раз в неделю, поэтому падение замечали с опозданием"], ["Собрать свой дашборд", "Цифры в нём расходились с отчётами коллег"], ["Написать аналитику", "Запрос вставал в очередь"]],

    people: ["Дашборд нужен ", "не только продактам"], peopleLead: "Оценка одна, а вопросы к ней у всех разные. Чем ближе к центру, тем чаще человеку нужен дашборд",
    rings: { core: "Дашборд", use: "Пользователи", near: "Помогают и решают", aria: "Карта стейкхолдеров: в центре дашборд, вокруг него пользователи, дальше аналитики, команда данных и руководители" },
    who: [
      ["use", "Продакты", "Что не так в моей функциональной области?", "Топ проблем и отзывы по своей области"],
      ["use", "Владельцы ролей", "Почему просела оценка у моей роли?", "Страница роли: продукты, которые тянут оценку вверх и вниз"],
      ["use", "Владельцы каналов", "Держит ли канал план?", "Оценка канала к плану, график и календарь событий"],
      ["use", "Бизнес-партнёры", "С какой причиной идти к команде продукта?", "Главный вывод и ссылка на готовый срез"],
      ["use", "Дизайнеры", "Что мешает клиентам в сценарии?", "Проблемы со словами клиентов"],
      ["near", "Аналитики и команда данных", "Верны ли расчёты и данные?", "Методика открыта в интерфейсе, на типовые вопросы отвечает дашборд"],
      ["near", "Руководители", "Что происходит с оценкой в целом?", "Роли и каналы к плану на одном экране"],
    ],

    research: ["Спросила продактов, ", "что мешает найти причину"], researchLead: "Во втором квартале 2026 года опросила 19 продактов и провела пять подробных интервью. Частые жалобы стали блоками дашборда",
    heads: ["Сколько сказали", "Что мешает", "Что теперь есть в дашборде"], survey: "в опросе", heard: (n) => `и ${n} из 5 на интервью`, of: "из",
    pains: [
      [18, 3, "Ищут в отзывах идеи и гипотезы. На интервью добавили, что общие темы ничего не объясняют", "Топ конкретных проблем со словами клиентов"],
      [13, 3, "Хотят сами собирать срезы, а не ждать аналитика", "Фильтры и готовый срез по ссылке"],
      [10, 2, "Главный барьер: сбои и долгая загрузка, поэтому уходят в Excel", "Лёгкая страница на готовых расчётах"],
    ],

    solution: ["Разложила экран ", "по порядку вопросов продакта"], solutionLead: "Вот неделя, в которую оценка просела. Продакт идёт сверху вниз, и каждый блок отвечает на следующий вопрос",
    app: "Дашборд VOC", alt: "Страница дашборда за 18–24 мая. Оценка 4,87 ниже плана, главный вывод, график по дням, календарь событий, срезы и топ проблем с отзывами",
    tour: [
      ["Всё ли в порядке?", "Нет, оценка 4,87 ниже плана"],
      ["Где искать причину?", "Главный вывод указывает на экспорт выписки"],
      ["Когда началось?", "Сильнее всего оценка упала 21 мая"],
      ["С чем совпало?", "В этот же день в канале была авария"],
      ["Это разовый сбой?", "Нет, экспорт выписки ниже плана день за днём"],
      ["Что говорят клиенты?", "Чаще всего жалуются на выписку без НДС"],
    ],
    pause: "Пауза", play: "Показать путь", next: "Дальше", tourAria: "Путь продакта по экрану дашборда",
    demo: "Открыть живое демо", coverLink: "Открыть живое демо дашборда в новой вкладке", cashback: "С кэшбеком",

    alarm: ["Красный цвет ", "означает проблему, а не случайность"], alarmLead: "На интервью трое из пяти рассказали про выводы по горстке оценок. Поэтому у тревоги есть правило, и цвет карточки ему подчиняется",
    calcSteps: [
      ["Привычный уровень", "Средняя всех оценок за 10 рабочих дней"],
      ["Обычные колебания", "Раньше тревогу включала одна четвёрка среди пятёрок. Теперь чем меньше оценок за день, тем шире коридор"],
      ["Сигнал", "День ниже коридора, и оценка упала хотя бы на 0,1. Случайных среди таких снижений меньше 5 %"],
    ],
    eventsLead: "События под графиком подсказывают, почему оценка изменилась",
    events: [
      ["Дашборд находит сам по оценкам", [["drop", "Крит. снижение VOC", "День вышел за коридор"], ["incident", "Инцидент", "Частый триггер несколько рабочих дней подряд ниже плана. Виден в разделе для аналитиков"]]],
      ["Приходит из других систем", [["outage", "Авария", "Сбой в канале. Источник данных: дашборд аварий"], ["release", "Релизы АБМ", "Новая версия мобильного банка и день, когда по ней пришли оценки"]]],
    ],
    chart: { avg: "привычный уровень", band: "обычные колебания", small: "тревоги нет", crit: "критическое снижение", wide: "Мало оценок: коридор шире", many: "Много оценок: коридор узкий", count: "Оценок за день", aria: "Дневной VOC, скользящее среднее, коридор обычных колебаний и число оценок за день. В день с 12 оценками коридор шире, поэтому провал остаётся внутри него. В последние два дня оценок много, и снижение вышло за коридор", n: "оценок" },
    stateList: [
      ["in", "В плане", "без цвета", "Карточка VOC ММБ, 4,92, в плане"],
      ["above", "Выше плана", "зелёный угол", "Карточка VOC СБ, 4,90, выше плана, зелёное свечение в углу"],
      ["below", "Ниже плана", "красный угол", "Карточка VOC СБ, 4,87, ниже плана, красное свечение в углу"],
      ["few", "Мало оценок", "угол не горит", "Карточка VOC КИБ, 4,83 по 12 оценкам, статус ниже плана без свечения"],
    ],

    priority: ["У каждой правки ", "есть автор, дата и причина"], priorityLead: "После каждой встречи в реестр попадало, кто, когда и о чём попросил. Любое решение можно проследить до этой строки",
    log: [
      ["5 ноября", "Разбор", "Незаконченный месяц сравнивается неверно", "Прогноз к концу месяца и сравнение с полным прошлым периодом"],
      ["11 ноября", "Продакты", "Не видно, растёт ли проблема", "Частота по месяцам, а клик по теме открывает отзывы"],
      ["16 ноября", "Руководители", "Конверсию опроса нужно считать от всех пользователей", "Считается так. Пока данных нет, блок прямо об этом пишет"],
      ["16 ноября", "Аналитик", "В топе проблем рябит, период не читается", "Даты одной ширины и спокойный цвет у динамики"],
      ["17 ноября", "Команда", "Лучше пустой блок, чем непроверенные цифры", "Всё непроверенное скрыто от продактов"],
      ["10 декабря", "Дизайнер", "Таблица проблем и отзывы сливаются", "Их разделила линия, а сортировка включается кликом по столбцу"],
    ],
    funnel: [["747", "записей со встреч"], ["335", "задач в бэклоге"], ["90", "уже сделаны"]],
    order: "Всё сразу не сделать, поэтому порядок такой",
    rules: [["Доверие к цифрам", "Ошибки в расчётах чинились вне очереди"], ["Быстрые победы", "Большой вклад и мало работы. Вклад выше, если просили несколько ролей или это подтвердило исследование"], ["Одна крупная задача", "Большой вклад и много работы, поэтому только по одной за раз"]],
    journal: "Журнал проекта",

    diamond: ["Сначала нашла проблему, ", "потом рисовала решение"], diamondLead: "Шла по двойному алмазу. На каждом этапе оставался артефакт, на который опирался следующий",
    halves: ["Проблема", "Решение"], diamondAria: "Двойной алмаз: первый про проблему, второй про решение",
    phases: [
      ["Исследовать", "Собрала, что болит", ["Опрос 19 продактов", "5 подробных интервью", "Разбор отчётов, где живёт оценка"]],
      ["Определить", "Выбрала, что решать", ["Список проблем с частотой", "Приоритеты блоков дашборда", "Требования и открытые вопросы"]],
      ["Придумать", "Искала решение", ["Прототип на синтетике", "Сценарий «Оценка упала»", "Разборы с дизайнером каждую неделю", "Методика, сверенная с отчётами банка"]],
      ["Выпустить", "Довела до команд", ["12 блоков, сверенных с макетом", "Общие компоненты и две темы", "Показы продактам и правки", "План замера эффекта"]],
    ],

    process: ["Агенты писали код, ", "решения и приёмка были за мной"], processLead: "Каждая правка проходила три шага, и на каждом последнее слово за мной",
    agent: "Агенты",
    steps: [
      ["Понять", "Записываю, кто, когда и о чём попросил, и выбираю, что делать первым", "Предлагают оценку пользы и трудоёмкости"],
      ["Сделать", "Пишу критерии готовности и рисую экран в Figma", "Пишут код и тесты"],
      ["Проверить", "Принимаю работу и записываю в журнал, что изменилось", "Другой агент ищет ошибки в коде"],
    ],
    setup: [["34", "документа в базе знаний, по ним работают агенты и команда"], ["65", "решений записаны с причинами, новая просьба не отменит старую молча"], ["2223", "автотестов проверяют каждую правку до выпуска"]],
    safe: "Экраны и демо собраны на синтетических данных",

    road: ["Вводная изменилась, ", "и за девять дней дашборд перестроился"], roadLead: "За три месяца прототип стал рабочим инструментом, а в декабре развернулся от каналов к ролям клиентов",
    miles: [["Сентябрь", "Прототип", "Первый экран по итогам опроса и интервью"], ["26 октября", "Реальные данные", "Оценки двух каналов"], ["3 ноября", "Приложение", "Продакты поставили дашборд себе"], ["17 ноября", "Проверка цифр", "Всё непроверенное скрыто"], ["1 декабря", "Новая вводная", "Смотреть через роли, а не каналы", "turn"], ["10 декабря", "Дашборд от ролей", "Новая главная, показ Customer Journey Owners"]],

    result: ["Дашборд уже у команд, ", "дальше замер эффекта"], resultLead: "Расчёты уже пригодились коллегам. Эффект пока не измерен, поэтому заранее записала, по чему его проверить",
    measures: [["Запросы аналитикам", "Сколько их в месяц и сколько дней продакт ждёт ответа"], ["Свои дашборды", "Сколько продактов всё ещё собирают их сами"], ["Привычка", "Сколько продактов открывают дашборд каждую неделю"], ["Точность вывода", "Как часто аналитик согласен с главным выводом"]],
    compare: "Что сравнить до запуска и через месяц после", reuse: "Где расчёты уже пригодились",
    reuses: [["Инцидент-менеджмент", "Коллеги взяли расчёты и графики в свои виджеты и алерты"], ["Прототип подсказок", "Советует продакту, что поправить, ещё до просадки"]],
    asOf: "Документы, решения и автотесты посчитаны на 25 декабря 2026, встречи и задачи на 15 декабря",
  },
  en: {
    back: "Portfolio", home: "Home", title: "VOC dashboard", kicker: "Alfa-Bank · VOC dashboard", h1: ["I cut the path ", "from feedback to a product decision"],
    lead: "VOC is the average score of a bank channel, from 1 to 5. The dashboard explains why it changed",
    labels: { about: "About", problem: "Problem", research: "Research", solution: "Solution", process: "Process", result: "Outcome" },
    phrase: "Product managers see for themselves why the customer score changed",
    facts: [["Task", "Give teams one tool for working with VOC. The score lived in more than eight reports, and their numbers disagreed"], ["What I did", "I surveyed product managers, worked out the logic and calculations, designed the interface and took the dashboard to release"], ["Outcome", "The dashboard opens by link inside the bank and answers common questions without a request to an analyst"]],
    proofs: [["8+ → 1", "reports brought onto one screen"], ["19 + 5", "product managers surveyed and in-depth interviews"], ["27", "meetings and reviews with product managers, analysts and executives"]],
    quote: ["This improves how every team works with VOC", "B2B product manager"],

    problem: ["The score dropped, ", "and the cause took a week to find"], problemLead: "The data sat in separate reports. A product manager had three ways to go, and none gave an answer right away",
    ways: [["Wait for the update", "It came once a week, so drops were noticed late"], ["Build your own dashboard", "Its numbers disagreed with colleagues’ reports"], ["Ask an analyst", "The request joined a queue"]],

    people: ["Product managers are not ", "the only ones who need it"], peopleLead: "There is one score, but everyone has their own question about it. The closer to the centre, the more often a person needs the dashboard",
    rings: { core: "Dashboard", use: "Users", near: "Help and decide", aria: "Stakeholder map: the dashboard in the centre, users around it, then analysts, the data team and executives" },
    who: [
      ["use", "Product managers", "What is wrong in my functional area?", "Top problems and reviews of their own area"],
      ["use", "Role owners", "Why did the score of my role drop?", "The role page: products that pull the score up and down"],
      ["use", "Channel owners", "Is the channel on plan?", "The channel score against the plan, the chart and the events calendar"],
      ["use", "Business partners", "Which cause do I bring to the product team?", "The key finding and a link to the slice"],
      ["use", "Designers", "What gets in customers’ way?", "Problems in customers’ words"],
      ["near", "Analysts and the data team", "Are the calculations and the data right?", "The method is open in the interface, and the dashboard answers routine questions"],
      ["near", "Executives", "How is the score doing overall?", "Roles and channels against the plan on one screen"],
    ],

    research: ["I asked product managers ", "what gets in the way"], researchLead: "In the second quarter of 2026 I surveyed 19 product managers and held five in-depth interviews. Frequent complaints became blocks of the dashboard",
    heads: ["How many said it", "What gets in the way", "What the dashboard has now"], survey: "in the survey", heard: (n) => `and ${n} of 5 in interviews`, of: "of",
    pains: [
      [18, 3, "They look for ideas and hypotheses in reviews. In interviews they added that broad topics explain nothing", "Top concrete problems in customers’ words"],
      [13, 3, "They want to build slices themselves, not wait for an analyst", "Filters and a ready slice by link"],
      [10, 2, "The main barrier is outages and slow loading, so they leave for Excel", "A light page on precomputed data"],
    ],

    solution: ["I laid out the screen ", "in the order of the questions"], solutionLead: "Here is a week when the score dropped. A product manager reads from top to bottom, and each block answers the next question",
    app: "VOC dashboard", alt: "Dashboard page for 18–24 May. A score of 4.87 below plan, the key finding, a daily chart, the events calendar, slices and top problems with reviews",
    tour: [
      ["Is everything fine?", "No, a score of 4.87 is below plan"],
      ["Where do I look?", "The key finding points at statement export"],
      ["When did it start?", "The sharpest fall was on 21 May"],
      ["What did it coincide with?", "The channel had an outage that same day"],
      ["Is it a one-off?", "No, statement export is below plan day after day"],
      ["What do customers say?", "Most complaints are about statements without VAT"],
    ],
    pause: "Pause", play: "Play the path", next: "Next", tourAria: "A product manager’s path across the dashboard",
    demo: "Open the live demo", coverLink: "Open the live demo of the dashboard in a new tab", cashback: "With cashback",

    alarm: ["Red means a problem, ", "not a coincidence"], alarmLead: "Three of five interviewees spoke of conclusions drawn from a handful of scores. So the alarm has a rule, and the colour of the card follows it",
    calcSteps: [
      ["Usual level", "The average of all scores over 10 working days"],
      ["Normal swings", "One four among fives used to raise the alarm. Now the fewer scores in a day, the wider the band"],
      ["Signal", "The day is below the band and the score fell by at least 0.1. Fewer than 5% of such drops are random"],
    ],
    eventsLead: "Events under the chart hint at why the score changed",
    events: [
      ["The dashboard finds them in the scores", [["drop", "Critical VOC drop", "The day left the band"], ["incident", "Incident", "A frequent trigger stays below plan for several working days. Shown in the analysts’ section"]]],
      ["They come from other systems", [["outage", "Outage", "A failure in the channel. Data source: the outage dashboard"], ["release", "App releases", "A new version of the mobile bank and the day its first scores arrived"]]],
    ],
    chart: { avg: "usual level", band: "normal swings", small: "no alarm", crit: "critical drop", wide: "Few scores: wider band", many: "Many scores: narrow band", count: "Scores per day", aria: "Daily VOC, the moving average, the band of normal swings and the number of scores per day. On the day with 12 scores the band is wider, so the dip stays inside it. On the last two days there are many scores, and the drop leaves the band", n: "scores" },
    stateList: [
      ["in", "On plan", "no colour", "Small business VOC card, 4.92, on plan"],
      ["above", "Above plan", "green corner", "Mid-sized business VOC card, 4.90, above plan, green glow in the corner"],
      ["below", "Below plan", "red corner", "Mid-sized business VOC card, 4.87, below plan, red glow in the corner"],
      ["few", "Few scores", "the corner stays dark", "Corporate VOC card, 4.83 from 12 scores, below plan without a glow"],
    ],

    priority: ["Every change ", "has an author, a date and a reason"], priorityLead: "After each meeting the register recorded who asked, when and for what. Any decision can be traced back to that line",
    log: [
      ["5 November", "Review", "An unfinished month is compared unfairly", "A forecast to the month’s end and a comparison with the full previous period"],
      ["11 November", "Product managers", "You can’t see whether a problem is growing", "Frequency by month, and a click on a topic opens its reviews"],
      ["16 November", "Executives", "Survey conversion should count from all users", "It does. While the data is missing, the block says so"],
      ["16 November", "Analyst", "The top problems flicker, the period is hard to read", "Dates of one width and calm colours for the trend"],
      ["17 November", "The team", "An empty block beats unverified numbers", "Everything unverified is hidden from product managers"],
      ["10 December", "Designer", "The table of problems and the reviews blend together", "A line parts them, and a click on a column sorts the table"],
    ],
    funnel: [["747", "notes from meetings"], ["335", "tasks in the backlog"], ["90", "already done"]],
    order: "Not everything fits at once, so this is the order",
    rules: [["Trust in the numbers", "Calculation errors were fixed out of turn"], ["Quick wins", "High value, little work. Value is higher when several roles asked or the research confirmed it"], ["One big task", "High value and a lot of work, so only one at a time"]],
    journal: "Project log",

    diamond: ["First I found the problem, ", "then I drew the solution"], diamondLead: "I followed the double diamond. Every stage left an artefact that the next one stood on",
    halves: ["Problem", "Solution"], diamondAria: "Double diamond: the first is about the problem, the second about the solution",
    phases: [
      ["Discover", "Gathered what hurts", ["A survey of 19 product managers", "5 in-depth interviews", "A review of the reports with the score"]],
      ["Define", "Chose what to solve", ["A list of problems with their frequency", "Priorities of the dashboard blocks", "Requirements and open questions"]],
      ["Develop", "Looked for a solution", ["A prototype on synthetic data", "The “score dropped” scenario", "Weekly reviews with a designer", "A method checked against the bank’s reports"]],
      ["Deliver", "Brought it to the teams", ["12 blocks checked against the design", "Shared components and two themes", "Demos to product managers and fixes", "A plan for measuring the effect"]],
    ],

    process: ["Agents wrote the code, ", "I made the decisions and accepted the work"], processLead: "Every change went through three steps, and the last word in each was mine",
    agent: "Agents",
    steps: [
      ["Understand", "I log who asked, when and for what, and choose what goes first", "Suggest an estimate of value and effort"],
      ["Build", "I write the acceptance criteria and draw the screen in Figma", "Write the code and the tests"],
      ["Check", "I accept the work and log what has changed", "Another agent looks for errors in the code"],
    ],
    setup: [["34", "documents in the knowledge base that agents and the team work from"], ["65", "decisions recorded with reasons, so a new request can’t silently undo an old one"], ["2223", "automated tests check every change before release"]],
    safe: "The screens and the demo are built on synthetic data",

    road: ["The brief changed, ", "and in nine days the dashboard was rebuilt"], roadLead: "In three months a prototype became a working tool, and in December it turned from channels to customer roles",
    miles: [["September", "Prototype", "The first screen after the survey and interviews"], ["26 October", "Real data", "Scores from two channels"], ["3 November", "App", "Product managers installed the dashboard"], ["17 November", "Verified numbers", "Everything unverified is hidden"], ["1 December", "A new brief", "Look through roles, not channels", "turn"], ["10 December", "Built around roles", "A new home page, shown to Customer Journey Owners"]],

    result: ["Teams already have the dashboard, ", "the next step is measuring its effect"], resultLead: "Colleagues already use the calculations. The effect hasn’t been measured yet, so I wrote down in advance how to check it",
    measures: [["Requests to analysts", "How many a month, and how many days a product manager waits"], ["Own dashboards", "How many product managers still build them"], ["Habit", "How many product managers open the dashboard every week"], ["Accuracy", "How often an analyst agrees with the key finding"]],
    compare: "What to compare before the launch and a month after", reuse: "Where the calculations are already used",
    reuses: [["Incident management", "Colleagues took the calculations and charts into their widgets and alerts"], ["Tips prototype", "Tells a product manager what to fix before the score drops"]],
    asOf: "Documents, decisions and tests are counted as of 25 December 2026, meetings and tasks as of 15 December",
  },
};
const head = ([a, b], lead) => `<h2 class="case__title">${nbsp(a)}<span class="accent">${nbsp(b)}</span></h2>${lead ? `<p class="case__summary">${nbsp(lead)}</p>` : ""}`;
const rv = (i) => `reveal" style="--i:${i}`;
// Plain columns: a title and a line of text, parted by space
const columns = (items) => `<ul class="cols" style="--n:${items.length}">${items.map(([h, text], i) => `<li class="${rv(i)}"><b>${nbsp(h)}</b><span>${nbsp(text)}</span></li>`).join("")}</ul>`;

const PATH = { src: "assets/alfa/path.webp", size: [2160, 4140] };
// The joke sits by the cashback switch of the screen and nowhere else: it is hidden until the switch is on
const STICKER = `<span class="voc-peek" aria-hidden="true"><video class="voc-sticker" muted loop playsinline preload="metadata" poster="../assets/alfa/sticker.webp"><source src="../assets/alfa/sticker.webm" type="video/webm"><source src="../assets/alfa/sticker.mp4" type="video/mp4"></video></span>`;
const COVER = { src: "assets/alfa/cover.webp", size: [2520, 1668] };
const coverSwitch = (t) => `<button type="button" class="cover-switch" role="switch" aria-checked="false" aria-label="${t.cashback}"><img src="../assets/alfa/cover-cashback.webp" alt=""></button>`;
const coverLink = (t) => `<a class="cover-link" href="${DEMO}" target="_blank" rel="noopener" aria-label="${t.coverLink}"><span class="cover-link__chip" aria-hidden="true">${t.demo}</span></a>`;
const SHOTS = "../assets/alfa/states/";
const shot = (kind, alt) => ["dark", "light"].map((theme) => `<img class="shot--${theme}" src="${SHOTS}${kind}-${theme}.webp" width="1186" height="784" alt="${alt}" loading="lazy" decoding="async">`).join("");
// The page in one language, as inert markup: images load only once it is on the page.
function build(lang) {
  const t = T[lang];
  const tr = (s) => (lang === "en" && EN[s]) || s;
  const states = t.stateList.map(([kind, name, look, alt], i) => `<figure class="state ${rv(i)}">${shot(kind, alt)}<figcaption><b>${name}</b> · ${look}</figcaption></figure>`).join("");
  const proofs = `<ul class="proofs">${t.proofs.map(([v, cap], i) => `<li class="${rv(i)}"><b>${v}</b><span>${nbsp(cap)}</span></li>`).join("")}</ul>
    <figure class="voice ${rv(3)}"><blockquote>${lang === "en" ? `“${t.quote[0]}”` : `«${nbsp(t.quote[0])}»`}</blockquote><figcaption>${t.quote[1]}</figcaption></figure>`;
  const pains = `<div class="rows rows--pains ${rv(0)}"><p class="rows__head" aria-hidden="true">${t.heads.map((h) => `<span>${h}</span>`).join("")}</p><ul>${t.pains.map(([n, heard, pain, answer]) => `<li>
    <p class="count"><b><span class="count__big">${n}</span> ${t.of} ${ASKED}</b><span class="count__kind">${t.survey}</span><span class="count__dots" aria-hidden="true">${Array.from({ length: ASKED }, (_, i) => `<i${i < n ? ` class="is-on" style="--i:${i};--near:${(i + 1) / n}"` : ""}></i>`).join("")}</span><span class="count__kind">${nbsp(t.heard(heard))}</span></p>
    <p>${nbsp(pain)}</p><p class="rows__answer">${nbsp(answer)}</p></li>`).join("")}</ul></div>`;
  const log = `<div class="rows rows--log ${rv(0)}"><ul>${t.log.map(([date, who, ask, done]) => `<li><p class="count"><b>${date}</b><span class="count__kind">${who}</span></p><p>${nbsp(ask)}</p><p class="rows__answer">${nbsp(done)}</p></li>`).join("")}</ul></div>`;
  const tour = `<div class="tour ${rv(1)}" role="group" aria-label="${t.tourAria}">
    <div class="tour__side"><ol class="tour__steps">${t.tour.map(([h, text], i) => `<li><button type="button" class="tour__step"><i aria-hidden="true">${i + 1}</i><b>${nbsp(h)}</b><span>${nbsp(text)}</span></button></li>`).join("")}</ol><p class="tour__caption" aria-hidden="true" data-live></p>
      <button type="button" class="action action--ghost tour__play"><span>${t.pause}</span><span>${t.play}</span><span>${t.next}</span></button></div>
    <div class="tour__screen">
      <div class="app-frame"><div class="app-frame__bar"><i></i><i></i><i></i><span>${t.app}</span></div><div class="tour__view"><div class="tour__canvas"><img src="../${PATH.src}" width="${PATH.size[0]}" height="${PATH.size[1]}" alt="${t.alt}"><span class="tour__hole"></span></div></div></div></div></div>`;
  const duties = `<ol class="duties">${t.steps.map(([h, mine, theirs], i) => `<li class="${rv(i)}"><h3>${h}</h3><p>${nbsp(mine)}</p><p class="duties__agent"><b>${t.agent}</b>${nbsp(theirs)}</p></li>`).join("")}</ol>`;
  const road = `<ol class="road">${t.miles.map(([date, h, text, kind], i) => `<li class="${kind ? `road__${kind} ` : ""}${rv(i)}"><p class="road__date">${nbsp(date)}</p><h3>${h}</h3><p>${nbsp(text)}</p></li>`).join("")}</ol>`;

  const ring = (kind) => t.who.filter(([k]) => k === kind).length;
  const people = `<div class="people" data-open="${OPEN_GROUP}"><svg class="rings ${rv(0)}" viewBox="0 0 400 400" role="group" aria-label="${t.rings.aria}">
      <defs><radialGradient id="ring-light">${[[0.3, 0.7], [0.4, 0.42], [0.5, 0.24], [0.6, 0.13], [0.7, 0.065], [0.8, 0.028], [0.9, 0.008], [1, 0]].map(([at, light]) => `<stop class="lit" offset="${at}" stop-opacity="${light}"/>`).join("")}</radialGradient>
        <linearGradient id="ring-edge" x1="0" y1="0" x2="0" y2="1"><stop class="lit" offset="0" stop-opacity="0.08"/><stop class="lit" offset="1" stop-opacity="0.6"/></linearGradient></defs>
      <circle class="rings__light" cx="200" cy="200" r="196" fill="url(#ring-light)"/>
      <circle class="ring ring--near" cx="200" cy="200" r="196"/><circle class="ring ring--use" cx="200" cy="200" r="134"/>
      ${["use", "near"].map((kind) => Array.from({ length: ring(kind) }, (_, i) => {
        const a = Math.PI * (kind === "use" ? 0.06 + (i / (ring(kind) - 1)) * 0.88 : 0.39 + i * 0.22), at = (R) => [Math.cos(a), Math.sin(a)].map((v) => (200 + R * v).toFixed(1)), [x, y] = at(kind === "use" ? 134 : 196), [x0, y0] = at(58);
        return `<g class="rings__swing rings__swing--${kind}" style="--n:${kind === "use" ? i : i + 5}"><path class="ring__ray ring__ray--${kind}" d="M${x0} ${y0}L${x} ${y}"/><circle class="rings__dot rings__dot--${kind}" cx="${x}" cy="${y}" r="5"/></g>`;
      }).join("")).join("")}
      <circle class="ring--core" cx="200" cy="200" r="58"/><text x="200" y="206" class="rings__core">${t.rings.core}</text>
      ${[["use", 66], ["near", 4]].map(([kind, y]) => { const w = t.rings[kind].length * 8 + 32; return `<g class="rings__label rings__label--${kind}" role="button" tabindex="0" data-group="${kind}" aria-controls="people-${kind}" aria-expanded="${kind === OPEN_GROUP}"><rect class="rings__hit" x="${200 - w / 2}" y="${y - 28}" width="${w}" height="56"/><rect class="rings__pill" x="${200 - w / 2}" y="${y - 16}" width="${w}" height="32" rx="16"/><text x="200" y="${y + 5}">${t.rings[kind]}</text></g>`; }).join("")}</svg>
    <div class="rows rows--people">${["use", "near"].map((kind) => `<section class="people__group people__group--${kind}"><h3><button class="people__toggle" type="button" data-group="${kind}" aria-controls="people-${kind}" aria-expanded="${kind === OPEN_GROUP}"><span>${t.rings[kind]}</span></button></h3><div class="people__body" id="people-${kind}"><div><ul>${t.who.filter(([k]) => k === kind).map(([, who, ask, get]) => `<li><p><b>${who}</b></p><p>${nbsp(ask)}</p><p class="rows__answer">${nbsp(get)}</p></li>`).join("")}</ul></div></div></section>`).join("")}</div></div>`;
  // The upper line carries the light: it rises from the line over the chosen stage, the lower line only closes the shape
  const arc = (i, y) => (i % 2 ? `M${i * 200} ${y}c84 0 116 ${100 - y} 200 ${100 - y}` : `M${i * 200} 100c84 0 116 ${y - 100} 200 ${y - 100}`);
  const wave = (y) => [0, 400].map((x) => `${x ? "" : "M0 100"}C${x + 84} 100 ${x + 116} ${y} ${x + 200} ${y}S${x + 316} 100 ${x + 400} 100`).join("");
  const diamond = `<div class="diamond"><div class="diamond__view ${rv(0)}">${t.phases.map((_, i) => ["near", "far"].map((reach) => `<svg class="diamond__light diamond__light--${reach}${i === FIRST_STAGE ? " is-on" : ""}" data-stage-of="${i}" style="--at:${i}" viewBox="${i * 200} -50 200 230" aria-hidden="true"><clipPath id="diamond-${reach}-${i}"><path d="${wave(24)}V-50H0Z"/></clipPath><g clip-path="url(#diamond-${reach}-${i})"><path d="${wave(24)}"/></g></svg>`).join("")).join("")}
    <svg class="diamond__shape" viewBox="0 -50 800 230" role="img" aria-label="${t.diamondAria}"><defs>
      <linearGradient id="diamond-axis" x2="0" y2="1"><stop class="lit" offset="0" stop-opacity="0"/><stop class="lit" offset="0.4" stop-opacity="0.22"/><stop class="lit" offset="1" stop-opacity="0"/></linearGradient></defs>
      ${[200, 400, 600].map((x) => `<rect class="diamond__axis" x="${x - 0.5}" y="-50" width="1" height="230"/>`).join("")}
      <path class="diamond__line diamond__line--quiet" d="${wave(176)}"/>${t.phases.map((_, i) => `<path class="diamond__line diamond__line--stage${i === FIRST_STAGE ? " is-on" : ""}" data-stage-of="${i}" d="${arc(i, 24)}"/>`).join("")}
      ${[400, 800].map((x, i) => `<circle class="diamond__tip${i === FIRST_STAGE >> 1 ? " is-on" : ""}" data-half="${i}" cx="${x}" cy="100" r="3"/>`).join("")}
      ${t.halves.map((h, i) => `<text class="${i === FIRST_STAGE >> 1 ? "is-on" : ""}" data-half="${i}" x="${200 + i * 400}" y="106">${h}</text>`).join("")}
      ${t.phases.map((_, i) => `<rect data-stage-of="${i}" x="${i * 200}" y="-50" width="200" height="230" fill="transparent"/>`).join("")}</svg></div>
    <ol class="diamond__phases">${t.phases.map(([h, text, made], i) => `<li class="${rv(i)}${i === FIRST_STAGE ? " is-on" : ""}" data-stage-of="${i}"><h3><button type="button" class="diamond__pick" aria-pressed="${i === FIRST_STAGE}">${h}</button></h3><p>${nbsp(text)}</p><ul>${made.map((m) => `<li>${nbsp(m)}</li>`).join("")}</ul></li>`).join("")}</ol></div>`;

  const page = document.createElement("template");
  page.innerHTML = `
  <header class="block case-top" style="${caseTone("voc")}">
    <div class="actions voc-bar"><a class="action action--ghost" href="../">← ${t.back}</a><span class="voc-space"></span>
      <div class="lang-switch">${["ru", "en"].map((l) => `<a class="lang-switch__opt" lang="${l}" href="${l === "en" ? "?lang=en" : "./"}"${l === lang ? ' aria-current="true"' : ""}>${l.toUpperCase()}</a>`).join("")}</div></div>
    ${caseCover("voc", [{ as: "window", ...COVER, over: STICKER + coverSwitch(t) }], coverLink(t))}
    <p class="voc-synth">${tr("Данные на экранах синтетические")}</p>
    <p class="voc-kicker">${t.kicker}</p>
    <h1>${nbsp(t.h1[0])}<span class="bio__role">${nbsp(t.h1[1])}</span></h1>
    <p class="bio__text">${nbsp(t.lead)}</p>
  </header>
  ${caseAbout({ label: t.labels.about, phrase: t.phrase, facts: t.facts, action: proofs })}
  <section class="block case">${sectionLabel(t.labels.problem)}${head(t.problem, t.problemLead)}${columns(t.ways)}</section>
  <section class="block case">${head(t.people, t.peopleLead)}${people}</section>
  <section class="block case">${sectionLabel(t.labels.research)}${head(t.research, t.researchLead)}${pains}</section>
  <section class="block case voc-demo">${sectionLabel(t.labels.solution)}${head(t.solution, t.solutionLead)}${tour}
    <p class="voc-links"><a class="text-link text-link--out" href="${DEMO}" target="_blank" rel="noopener">${t.demo}</a></p></section>
  <section class="block case">${head(t.alarm, t.alarmLead)}
    <div class="calc"><div class="fig ${rv(0)}"><svg role="img" data-live></svg>
      <ul class="fig__legend"><li><i class="k-avg"></i>${t.chart.avg}</li><li><i class="k-band"></i>${t.chart.band}</li><li><i class="k-small"></i>${t.chart.small}</li><li><i class="k-crit"></i>${t.chart.crit}</li></ul></div>
      <ol class="calc__steps">${t.calcSteps.map(([h, s], i) => `<li class="${rv(i + 1)}"><b>${h}</b>${nbsp(s)}</li>`).join("")}</ol></div>
    <h3>${t.eventsLead}</h3><div class="events ${rv(0)}">${t.events.map(([from, list]) => `<section><h4>${from}</h4><ul>${list.map(([kind, name, text]) => `<li class="event--${kind}"><b>${name}</b><span>${nbsp(text)}</span></li>`).join("")}</ul></section>`).join("")}</div>
    <div class="states">${states}</div></section>
  <section class="block case">${sectionLabel(t.labels.process)}${head(t.diamond, t.diamondLead)}${diamond}</section>
  <section class="block case">${head(t.priority, t.priorityLead)}${log}
    <ol class="funnel">${t.funnel.map(([n, cap], i) => `<li class="reveal" style="--i:${i};--share:${n / t.funnel[0][0]}"><b>${n}</b><span>${cap}</span></li>`).join("")}</ol>
    <h3>${t.order}</h3>${columns(t.rules)}
    <p class="voc-links"><a class="text-link text-link--out" href="${JOURNAL}" target="_blank" rel="noopener">${t.journal}</a></p></section>
  <section class="block case">${head(t.process, t.processLead)}${duties}<ul class="proofs">${t.setup.map(([v, cap], i) => `<li class="${rv(i)}"><b>${v}</b><span>${nbsp(cap)}</span></li>`).join("")}</ul><p class="as-of">${t.safe}</p></section>
  <section class="block case">${head(t.road, t.roadLead)}${road}</section>
  <section class="block case">${sectionLabel(t.labels.result)}${head(t.result, t.resultLead)}
    <h3>${t.reuse}</h3>${columns(t.reuses)}
    <h3>${t.compare}</h3>${columns(t.measures)}<p class="as-of">${t.asOf}</p></section>
  <footer class="footer"><h2 class="footer__title">${tr(bio.contactTitle)}</h2></footer>`;
  const contacts = page.content.querySelector(".footer");
  contacts.append(caseActions(bio, tr, lang));
  contacts.querySelector(".actions").insertAdjacentHTML("beforeend", `<a class="action action--ghost voc-home" href="../">${t.home} →</a>`);
  return page.content;
}

function setLanguage(lang) {
  try { localStorage.setItem("lang", lang); } catch (e) {}
  document.documentElement.lang = lang;
  document.title = `${T[lang].title} — ${lang === "en" ? "Anna Belova" : "Анна Белова"}`;
}

const app = document.getElementById("app");
const start = new URLSearchParams(location.search).get("lang") === "en" ? "en" : "ru";
setLanguage(start);
app.append(build(start));
const sticker = app.querySelector(".voc-sticker"), cashback = app.querySelector(".cover-switch");
cashback.addEventListener("click", () => {
  const on = cashback.getAttribute("aria-checked") !== "true";
  cashback.setAttribute("aria-checked", on);
  if (on && !matchMedia("(prefers-reduced-motion: reduce)").matches) sticker.play().catch(() => {});
  else sticker.pause();
});
// The stage under the pointer, in focus or tapped takes the light at once and keeps it
const chooseStage = ({ target }) => {
  const stage = target.closest?.("[data-stage-of]")?.dataset.stageOf;
  if (stage === undefined) return;
  for (const el of app.querySelectorAll("[data-stage-of]")) {
    el.classList.toggle("is-on", el.dataset.stageOf === stage);
    el.querySelector(".diamond__pick")?.setAttribute("aria-pressed", el.dataset.stageOf === stage);
  }
  for (const el of app.querySelectorAll("[data-half]")) el.classList.toggle("is-on", +el.dataset.half === stage >> 1);
};
for (const type of ["pointerover", "focusin", "click"]) app.addEventListener(type, chooseStage);
const toggle = document.getElementById("theme-toggle");
app.querySelector(".voc-bar").append(toggle);
initTheme();

// Daily VOC and number of scores: calm days, a quiet spell with its lowest day, a real drop at the end
const DAYS = [[4.80, 150], [4.81, 145], [4.80, 140], [4.78, 110], [4.74, 60], [4.67, 28], [4.61, 12], [4.66, 28],
  [4.74, 60], [4.79, 110], [4.81, 145], [4.81, 155], [4.80, 160], [4.76, 165], [4.67, 175], [4.60, 180]];
const QUIET = 6, BUSY = 13, LAST = DAYS.length - 1;
const SD = 0.45, Z = 2.33, AVG_WIN = 10, BEST = 5;
const fmt = (v, lang) => (lang === "en" ? v.toFixed(2) : v.toFixed(2).replace(".", ","));
let drawChart;
{
  const svg = app.querySelector(".fig svg");
  const avg = DAYS.map((_, i) => { const w = i ? DAYS.slice(Math.max(0, i - AVG_WIN), i) : [DAYS[0]]; return w.reduce((sum, [v, n]) => sum + v * n, 0) / w.reduce((sum, [, n]) => sum + n, 0); });
  const swing = DAYS.map(([, n]) => (Z * SD) / Math.sqrt(n)), low = avg.map((a, i) => a - swing[i]), high = avg.map((a, i) => Math.min(BEST, a + swing[i]));
  drawChart = () => {
    const lang = document.documentElement.lang;
    const W = svg.clientWidth, H = svg.clientHeight, narrow = W < 420, P = { l: narrow ? 8 : 44, r: 12, t: 28, b: 132 };
    const x = (i) => P.l + (i / (DAYS.length - 1)) * (W - P.l - P.r), y = (v) => P.t + ((5.03 - v) / 0.57) * (H - P.t - P.b);
    // A monotone curve: smooth, but it never overshoots the days it passes through
    const smooth = (pts) => {
      const d = pts.slice(1).map(([a, b], i) => (b - pts[i][1]) / (a - pts[i][0]));
      const m = pts.map((_, i) => (i === 0 ? d[0] : i === pts.length - 1 ? d[i - 1] : d[i - 1] * d[i] <= 0 ? 0 : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i])));
      return pts.map(([a, b], i) => { if (!i) return `${a.toFixed(1)} ${b.toFixed(1)}`; const [p, q] = pts[i - 1], h = (a - p) / 3; return `C${(p + h).toFixed(1)} ${(q + m[i - 1] * h).toFixed(1)} ${(a - h).toFixed(1)} ${(b - m[i] * h).toFixed(1)} ${a.toFixed(1)} ${b.toFixed(1)}`; }).join("");
    };
    const band = `M${smooth(high.map((v, i) => [x(i), y(v)]))}L${smooth(low.map((v, i) => [x(i), y(v)]).reverse())}Z`;
    const ticks = narrow ? "" : [4.6, 4.8, 5].map((v) => `<line class="grid" x1="${P.l}" x2="${W - P.r}" y1="${y(v)}" y2="${y(v)}"/><text class="tick" x="${P.l - 8}" y="${y(v) + 4}">${fmt(v, lang)}</text>`).join("");
    const out = (i) => DAYS[i][0] < low[i];
    const dots = DAYS.map(([v], i) => `<circle class="dot${out(i) ? " dot--crit" : i === QUIET ? " dot--small" : ""}" cx="${x(i)}" cy="${y(v)}" r="${out(i) || i === QUIET ? 5 : 8}"><title>VOC ${fmt(v, lang)} · ${DAYS[i][1]} ${T[lang].chart.n}</title></circle>`).join("");
    // The line turns pink where it leaves the band: the blend is centred on the crossing
    const first = DAYS.findIndex((_, i) => out(i)), gap = (i) => DAYS[i][0] - low[i];
    const cross = x(first - 1 + gap(first - 1) / (gap(first - 1) - gap(first))), blend = (x(1) - x(0)) * 0.6;
    const fade = (id, from) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${cross - blend}" x2="${cross + blend}" y1="0" y2="0"><stop class="${from}"/><stop class="alarm" offset="1"/></linearGradient>`;
    const line = smooth(DAYS.map(([v], i) => [x(i), y(v)])), base = H - 24, bar = (n) => (n / 180) * 48, half = Math.max(2, Math.min(7, (x(1) - x(0)) * 0.25)) / 2;
    const bars = DAYS.map(([, n], i) => `<rect class="vol${i === QUIET ? " vol--small" : ""}" x="${x(i) - half}" y="${base - bar(n)}" width="${half * 2}" height="${bar(n)}" rx="${Math.min(2, half)}"/>`).join("");
    const c = T[lang].chart, lx = (i, anchor) => `x="${x(i)}" text-anchor="${anchor}"`;
    svg.setAttribute("aria-label", c.aria);
    svg.innerHTML = `<defs>${fade("fig-line", "lit")}${fade("fig-glow", "alarm alarm--none")}<linearGradient id="fig-vol" x2="0" y2="1"><stop class="vol-top"/><stop class="vol-top vol-top--clear" offset="1"/></linearGradient></defs>${ticks}<path class="band" d="${band}"/><path class="avg" d="M${smooth(avg.map((a, i) => [x(i), y(a)]))}"/>
      <path class="link" d="M${x(QUIET)} ${y(low[QUIET])}V${base - bar(DAYS[QUIET][1]) - 22}"/>${bars}
      <path class="voc voc--glow" d="M${line}"/><path class="voc" d="M${line}"/>${dots}
      <text class="lbl" x="${P.l}" y="${base - 64}">${c.count}</text><text class="lbl lbl--on" ${lx(QUIET, "middle")} y="${base - bar(DAYS[QUIET][1]) - 6}">${DAYS[QUIET][1]}</text>
      <text class="lbl lbl--on" ${lx(QUIET, "middle")} y="${y(high[QUIET]) - 10}">${c.wide}</text>
      ${narrow ? "" : `<text class="lbl" ${lx(QUIET, "middle")} y="${y(DAYS[QUIET][0]) - 46}">${c.small}</text><text class="lbl" ${lx(LAST, "end")} y="${y(high[BUSY]) - 14}">${c.many}</text>
      <text class="lbl lbl--crit" ${lx(LAST, "end")} y="${y(DAYS[LAST][0]) + 24}">${c.crit}</text>`}`;
  };
  const ro = new ResizeObserver(drawChart);
  ro.observe(svg);
}

// The tour plays the product manager's path, one question after another.
// Regions are in screenshot pixels. It runs only while visible and stays still under prefers-reduced-motion
let showStep;
{
  const REGIONS = [[206, 351, 511, 382], [1642, 351, 445, 382], [214, 852, 1336, 836], [1575, 850, 512, 770], [214, 1748, 1336, 876], [1150, 2818, 920, 1000]], [IMG_W, IMG_H] = PATH.size, HOLD = 3600;
  const tour = app.querySelector(".tour"), view = tour.querySelector(".tour__view"), canvas = tour.querySelector(".tour__canvas"), hole = tour.querySelector(".tour__hole");
  const steps = [...tour.querySelectorAll(".tour__step")], button = tour.querySelector(".tour__play"), caption = tour.querySelector(".tour__caption");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let step = 0, playing = !calm, visible = false, held = false, timer;
  button.classList.toggle("is-manual", calm);
  showStep = (to = step) => {
    step = to;
    const W = view.clientWidth, H = view.clientHeight, unit = W / IMG_W, cover = Math.max(1, H / (IMG_H * unit));
    const [x, y, w, h] = REGIONS[step];
    const scale = Math.max(cover, Math.min(W < 520 ? 3.2 : 2.2, (0.9 * W) / (w * unit), (0.9 * H) / (h * unit)));
    const shift = (size, full, start, length) => Math.min(0, Math.max(size - full * unit * scale, size / 2 - (start + length / 2) * unit * scale));
    canvas.style.transform = `translate(${shift(W, IMG_W, x, w)}px, ${shift(H, IMG_H, y, h)}px) scale(${scale})`;
    hole.style.cssText = `left:${(x / IMG_W) * 100}%;top:${(y / IMG_H) * 100}%;width:${(w / IMG_W) * 100}%;height:${(h / IMG_H) * 100}%`;
    steps.forEach((b, i) => (i === step ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current")));
    const list = steps[0].closest("ol"), done = steps[step].offsetTop + steps[step].offsetHeight;
    list.style.setProperty("--done", `${done}px`);
    list.style.setProperty("--share", done / list.offsetHeight);
    caption.replaceChildren(...[...steps[step].children].slice(1).map((n) => n.cloneNode(true)));
  };
  const run = () => {
    clearInterval(timer);
    button.classList.toggle("is-paused", !playing);
    if (playing && visible && !held && !document.hidden) timer = setInterval(() => showStep((step + 1) % steps.length), HOLD);
  };
  steps.forEach((b, i) => b.addEventListener("click", () => { playing = false; showStep(i); run(); }));
  steps.forEach((b, i) => b.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") showStep(i); }));
  button.addEventListener("click", () => { playing = !calm && !playing; if (calm) showStep((step + 1) % steps.length); if (playing) showStep((step + 1) % steps.length); run(); });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); }, { threshold: 0.4 }).observe(view);
  tour.addEventListener("pointerenter", (e) => { held = e.pointerType === "mouse"; run(); });
  tour.addEventListener("pointerleave", () => { held = false; run(); });
  document.addEventListener("visibilitychange", run);
  const resized = new ResizeObserver(() => showStep());
  [view, steps[0].closest("ol")].forEach((el) => resized.observe(el));
}

document.documentElement.classList.add("js");
const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { threshold: 0.12 });
app.querySelectorAll(".block").forEach((b) => io.observe(b));
const watchDots = () => app.querySelectorAll(".count__dots").forEach((d) => io.observe(d));
watchDots();
// The rings move only while they are on screen
const rings = app.querySelector(".rings");
new IntersectionObserver(([e]) => rings.classList.toggle("is-live", e.isIntersecting)).observe(rings);

const people = app.querySelector(".people"), oneColumn = matchMedia("(max-width: 860px)");
// The group above folds while the chosen one opens: on a phone the pressed control stays under the finger
function holdInPlace(el) {
  const top = () => el.getBoundingClientRect().top, was = top(), end = performance.now() + 400, page = document.documentElement;
  const free = new AbortController();
  ["wheel", "touchstart"].forEach((type) => addEventListener(type, () => free.abort(), { passive: true, signal: free.signal }));
  page.style.overflowAnchor = "none";
  const step = (now) => {
    if (!free.signal.aborted) scrollBy({ top: top() - was, behavior: "instant" });
    if (now < end && !free.signal.aborted) return requestAnimationFrame(step);
    free.abort(); page.style.overflowAnchor = "";
  };
  requestAnimationFrame(step);
}
function openGroup(kind, pressed) {
  if (oneColumn.matches) holdInPlace(pressed);
  people.dataset.open = kind;
  people.querySelectorAll("[aria-expanded]").forEach((b) => b.setAttribute("aria-expanded", b.dataset.group === kind));
}
people.addEventListener("click", ({ target }) => {
  const toggle = target.closest(".people__toggle"), label = target.closest(".rings__label");
  if (toggle) openGroup(people.dataset.open === toggle.dataset.group ? "" : toggle.dataset.group, toggle);
  else if (label) openGroup(label.dataset.group, label);
});
people.addEventListener("keydown", (e) => {
  const label = e.target.closest(".rings__label");
  if (label && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openGroup(label.dataset.group, label); }
});
// The table keeps the height of its longer group, so nothing around it moves
const groups = [...people.querySelectorAll(".people__body ul")];
const spare = new ResizeObserver(() => {
  const heights = groups.map((ul) => ul.offsetHeight);
  people.style.setProperty("--spare", `${Math.max(...heights)}px`);
});
groups.forEach((ul) => spare.observe(ul));

onLanguageLink(app, (lang) => {
  setLanguage(lang);
  toggle.dispatchEvent(new Event("langchange"));
  swapLanguage(app, build(lang), () => { drawChart(); showStep(); watchDots(); });
});
