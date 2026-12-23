import { bio, en as EN } from "../js/data.js";
import { nbsp, caseActions, initTheme } from "../js/shared.js";
import { caseCover, caseAbout, caseTone, moreCases, sectionLabel } from "../js/components.js";
import { swapLanguage, onLanguageLink } from "../js/lang-swap.js";

const DEMO = "https://belovaaanya.github.io/voc-dashboard-releases/dashboard/";
const JOURNAL = "https://belovaaanya.github.io/voc-dashboard-releases/journal/";

// All product data on the page is synthetic; dates, sources and counts of the work come from the project journal
const T = {
  ru: {
    back: "Портфолио", title: "Дашборд VOC", kicker: "Альфа-Банк · дашборд VOC", h1: ["Сократила путь ", "от обратной связи до продуктового решения"],
    lead: "VOC это средняя оценка канала банка от 1 до 5. Дашборд объясняет, почему она изменилась",
    labels: { about: "О проекте", problem: "Проблема", research: "Исследование", solution: "Решение", priority: "Приоритеты", process: "Процесс", result: "Результат" },
    phrase: "Продакт сам видит, почему изменилась оценка клиентов",
    facts: [["Задача", "Дать командам один инструмент для работы с VOC. Оценку смотрели больше чем в восьми отчётах, и цифры в них расходились"], ["Что сделала", "Опросила продактов, придумала логику и расчёты, спроектировала интерфейс и довела дашборд до релиза"], ["Результат", "Дашборд открывается по ссылке внутри банка и отвечает на частые вопросы без запроса аналитику"]],
    proofs: [["8+ → 1", "отчёты собраны на одном экране"], ["19 + 5", "продактов в опросе и подробных интервью"], ["27", "встреч и разборов с продактами, аналитиками и руководителями"]],
    quote: ["Это улучшение процесса работы с VOC для всех команд", "Продакт B2B"],

    problem: ["Оценка упала, ", "а причину узнавали через неделю"], problemLead: "Данные лежали в разных отчётах. У продакта было три пути, и ни один не давал ответа сразу",
    ways: [["Ждать апдейт", "Он выходил раз в неделю, поэтому падение замечали с опозданием"], ["Собрать свой дашборд", "Цифры в нём расходились с отчётами коллег"], ["Написать аналитику", "Запрос вставал в очередь"]],

    research: ["Спросила продактов, ", "что мешает найти причину"], researchLead: "Во втором квартале 2026 года провела опрос и пять интервью. Каждая частая жалоба стала блоком дашборда",
    heads: ["Сколько сказали", "Что мешает", "Что теперь есть в дашборде"], survey: "опрос", interview: "интервью", of: "из",
    pains: [
      [18, 19, "Общие темы ничего не объясняют, конкретику ищут вручную среди отзывов", "Топ конкретных проблем со словами клиентов"],
      [13, 19, "Любой нестандартный срез превращается в запрос аналитику", "Фильтры по сегменту, теме и периоду, готовый срез открывается по ссылке"],
      [10, 19, "Отчёты грузятся долго, и продакты фильтруют выгрузки в Excel", "Лёгкая страница на готовых расчётах"],
      [4, 5, "Оценку двигает не только продукт, но и сбои и релизы", "Календарь событий рядом с графиком"],
      [4, 5, "Чужие отзывы тянут оценку вниз", "Отзывы размечены по справочнику проблем"],
      [3, 5, "Выводы делают по горстке оценок", "Карточка не горит, пока оценок мало"],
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
    demo: "Открыть живое демо", synth: "Все данные на экране синтетические",

    alarm: ["Красный цвет ", "означает проблему, а не случайность"], alarmLead: "На интервью трое из пяти рассказали про выводы по горстке оценок. Поэтому у тревоги есть правило, и цвет карточки ему подчиняется",
    calcSteps: [
      ["Привычный уровень", "Средняя всех оценок за последние дни, окно сдвигается каждый день"],
      ["Обычные колебания", "Чем меньше оценок за день, тем шире коридор. Одна четвёрка в тихий день тревоги не вызовет"],
      ["Сигнал", "День вышел за коридор. Среди таких снижений случайных меньше 5 %"],
    ],
    chart: { avg: "привычный уровень", band: "обычные колебания", small: "мало оценок, в коридоре", crit: "критическое снижение", aria: "Дневной VOC, скользящее среднее и коридор обычных колебаний", n: "оценок" },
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
      ["17 ноября", "Команда", "Лучше пустой блок, чем непроверенные цифры", "Всё непроверенное скрыто от продактов"],
    ],
    funnel: [["747", "записей со встреч"], ["335", "задач в бэклоге"], ["90", "уже сделаны"]],
    order: "Что шло в работу первым",
    rules: [["Доверие к цифрам", "Ошибки в расчётах чинились вне очереди"], ["Быстрые победы", "Большой вклад и мало работы. Вклад выше, если просили несколько ролей или это подтвердило исследование"], ["Одна крупная задача", "Большой вклад и много работы, поэтому только по одной за раз"]],
    journal: "Журнал проекта",

    process: ["Агенты писали код, ", "решения и приёмка были за мной"], processLead: "Каждая правка проходила три шага, и на каждом последнее слово за мной",
    me: "Я", agent: "Агенты",
    steps: [
      ["Понять", "Записываю, кто, когда и о чём попросил, и выбираю, что делать первым", "Предлагают оценку пользы и трудоёмкости"],
      ["Сделать", "Пишу критерии готовности и рисую экран в Figma", "Пишут код и тесты"],
      ["Проверить", "Принимаю работу и записываю в журнал, что изменилось", "Другой агент ищет ошибки в коде"],
    ],
    setup: [["33", "документа в базе знаний, по ним работают агенты и команда"], ["65", "решений записаны с причинами, новая просьба не отменит старую молча"], ["2165", "автотестов проверяют каждую правку до выпуска"]],
    safe: "Данные клиентов агентам не передавались, они работали только на синтетике",

    road: ["За три месяца ", "от прототипа до рабочего инструмента"], roadLead: "Так выглядел дашборд на каждом шаге",
    miles: [["sep", "Сентябрь", "Прототип", "Собрала первый экран по итогам опроса и пяти интервью"], ["nov3", "3 ноября", "Приложение", "Подключила выгрузку оценок, и продакты поставили дашборд на компьютер"], ["nov17", "17 ноября", "Проверенные цифры", "Спрятала от продактов всё, что ещё не проверено"], ["dec10", "10 декабря", "Роли клиентов", "Дашборд открывается по ссылке внутри банка, а главная начинается с роли клиента"]],
    mileAlt: "Экран дашборда",

    result: ["Дашборд уже у команд, ", "дальше замер эффекта"], resultLead: "Эффект пока не измерен. Чтобы не судить по ощущениям, записала, что сравнить до запуска и через месяц после",
    measures: [["Запросы аналитикам", "Сколько их в месяц и сколько дней продакт ждёт ответа"], ["Свои дашборды", "Сколько продактов всё ещё собирают их сами"], ["Привычка", "Сколько продактов открывают дашборд каждую неделю"], ["Точность вывода", "Как часто аналитик согласен с главным выводом"]],
    reuse: "Где расчёты уже пригодились",
    reuses: [["Инцидент-менеджмент", "Коллеги взяли расчёты и графики в свои виджеты и алерты"], ["Прототип подсказок", "Советует продакту, что поправить, ещё до просадки"]],
    asOf: "Цифры о работе на 15 декабря 2026",
  },
  en: {
    back: "Portfolio", title: "VOC dashboard", kicker: "Alfa-Bank · VOC dashboard", h1: ["I cut the path ", "from feedback to a product decision"],
    lead: "VOC is the average score of a bank channel, from 1 to 5. The dashboard explains why it changed",
    labels: { about: "About", problem: "Problem", research: "Research", solution: "Solution", priority: "Priorities", process: "Process", result: "Outcome" },
    phrase: "Product managers see for themselves why the customer score changed",
    facts: [["Task", "Give teams one tool for working with VOC. The score lived in more than eight reports, and their numbers disagreed"], ["What I did", "I surveyed product managers, worked out the logic and calculations, designed the interface and took the dashboard to release"], ["Outcome", "The dashboard opens by link inside the bank and answers common questions without a request to an analyst"]],
    proofs: [["8+ → 1", "reports brought onto one screen"], ["19 + 5", "product managers surveyed and in-depth interviews"], ["27", "meetings and reviews with product managers, analysts and executives"]],
    quote: ["This improves how every team works with VOC", "B2B product manager"],

    problem: ["The score dropped, ", "and the cause took a week to find"], problemLead: "The data sat in separate reports. A product manager had three ways to go, and none gave an answer right away",
    ways: [["Wait for the update", "It came once a week, so drops were noticed late"], ["Build your own dashboard", "Its numbers disagreed with colleagues’ reports"], ["Ask an analyst", "The request joined a queue"]],

    research: ["I asked product managers ", "what gets in the way"], researchLead: "In the second quarter of 2026 I ran a survey and five interviews. Every frequent complaint became a block of the dashboard",
    heads: ["How many said it", "What gets in the way", "What the dashboard has now"], survey: "survey", interview: "interviews", of: "of",
    pains: [
      [18, 19, "Broad topics explain nothing, so specifics are dug out of reviews by hand", "Top concrete problems in customers’ words"],
      [13, 19, "Any unusual slice turns into a request to an analyst", "Filters by segment, topic and period, and a slice opens by link"],
      [10, 19, "Reports load slowly, so people filter exports in Excel", "A light page on precomputed data"],
      [4, 5, "Outages and releases move the score too, not only the product", "An events calendar next to the chart"],
      [4, 5, "Reviews about other products drag the score down", "Reviews are tagged with a problem catalogue"],
      [3, 5, "Conclusions are drawn from a handful of scores", "The card doesn’t glow while scores are few"],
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
    demo: "Open the live demo", synth: "All data on the screen is synthetic",

    alarm: ["Red means a problem, ", "not a coincidence"], alarmLead: "Three of five interviewees spoke of conclusions drawn from a handful of scores. So the alarm has a rule, and the colour of the card follows it",
    calcSteps: [
      ["Usual level", "The average of all scores over the last days, the window moves every day"],
      ["Normal swings", "The fewer scores in a day, the wider the band. One four on a quiet day raises no alarm"],
      ["Signal", "The day left the band. Fewer than 5% of such drops are random"],
    ],
    chart: { avg: "usual level", band: "normal swings", small: "few scores, inside the band", crit: "critical drop", aria: "Daily VOC, the moving average and the band of normal swings", n: "scores" },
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
      ["17 November", "The team", "An empty block beats unverified numbers", "Everything unverified is hidden from product managers"],
    ],
    funnel: [["747", "notes from meetings"], ["335", "tasks in the backlog"], ["90", "already done"]],
    order: "What went first",
    rules: [["Trust in the numbers", "Calculation errors were fixed out of turn"], ["Quick wins", "High value, little work. Value is higher when several roles asked or the research confirmed it"], ["One big task", "High value and a lot of work, so only one at a time"]],
    journal: "Project log",

    process: ["Agents wrote the code, ", "I made the decisions and accepted the work"], processLead: "Every change went through three steps, and the last word in each was mine",
    me: "Me", agent: "Agents",
    steps: [
      ["Understand", "I log who asked, when and for what, and choose what goes first", "Suggest an estimate of value and effort"],
      ["Build", "I write the acceptance criteria and draw the screen in Figma", "Write the code and the tests"],
      ["Check", "I accept the work and log what has changed", "Another agent looks for errors in the code"],
    ],
    setup: [["33", "documents in the knowledge base that agents and the team work from"], ["65", "decisions recorded with reasons, so a new request can’t silently undo an old one"], ["2165", "automated tests check every change before release"]],
    safe: "Customer data was never passed to agents, they worked only on synthetic data",

    road: ["In three months ", "from a prototype to a working tool"], roadLead: "This is how the dashboard looked at each step",
    miles: [["sep", "September", "Prototype", "I built the first screen from the survey and five interviews"], ["nov3", "3 November", "App", "I connected the exported scores, and product managers installed the dashboard"], ["nov17", "17 November", "Verified numbers", "I hid everything not yet verified from product managers"], ["dec10", "10 December", "Customer roles", "The dashboard opens by link inside the bank, and the home page starts from the customer’s role"]],
    mileAlt: "Dashboard screen",

    result: ["Teams already have the dashboard, ", "the next step is measuring its effect"], resultLead: "The effect hasn’t been measured yet. To avoid judging by feel, I wrote down what to compare before the launch and a month after",
    measures: [["Requests to analysts", "How many a month, and how many days a product manager waits"], ["Own dashboards", "How many product managers still build them"], ["Habit", "How many product managers open the dashboard every week"], ["Accuracy", "How often an analyst agrees with the key finding"]],
    reuse: "Where the calculations are already used",
    reuses: [["Incident management", "Colleagues took the calculations and charts into their widgets and alerts"], ["Tips prototype", "Tells a product manager what to fix before the score drops"]],
    asOf: "Figures about the work as of 15 December 2026",
  },
};
const head = ([a, b], lead) => `<h2 class="case__title">${nbsp(a)}<span class="accent">${nbsp(b)}</span></h2>${lead ? `<p class="case__summary">${nbsp(lead)}</p>` : ""}`;
const rv = (i) => `reveal" style="--i:${i}`;
// Plain columns: a title and a line of text, parted by space
const columns = (items) => `<ul class="cols" style="--n:${items.length}">${items.map(([h, text], i) => `<li class="${rv(i)}"><b>${nbsp(h)}</b><span>${nbsp(text)}</span></li>`).join("")}</ul>`;

const PATH = { src: "assets/alfa/path.webp", size: [2160, 4140] };
// The joke sits by the cashback switch of the screen and nowhere else
const STICKER = `<span class="voc-peek"><video class="voc-sticker" muted loop playsinline preload="metadata" poster="../assets/alfa/sticker.webp" aria-hidden="true"><source src="../assets/alfa/sticker.webm" type="video/webm"><source src="../assets/alfa/sticker.mp4" type="video/mp4"></video></span>`;
const COVER = { src: "assets/alfa/cover.webp", size: [2520, 1692], over: STICKER };
const SHOTS = "../assets/alfa/states/";
const shot = (kind, alt) => ["dark", "light"].map((theme) => `<img class="shot--${theme}" src="${SHOTS}${kind}-${theme}.webp" width="1186" height="784" alt="${alt}" loading="lazy" decoding="async">`).join("");
// The page in one language, as inert markup: images load only once it is on the page.
function build(lang) {
  const t = T[lang];
  const tr = (s) => (lang === "en" && EN[s]) || s;
  const states = t.stateList.map(([kind, name, look, alt], i) => `<figure class="state ${rv(i)}">${shot(kind, alt)}<figcaption><b>${name}</b> · ${look}</figcaption></figure>`).join("");
  const proofs = `<ul class="proofs">${t.proofs.map(([v, cap], i) => `<li class="${rv(i)}"><b>${v}</b><span>${nbsp(cap)}</span></li>`).join("")}</ul>
    <figure class="voice ${rv(3)}"><blockquote>${lang === "en" ? `“${t.quote[0]}”` : `«${nbsp(t.quote[0])}»`}</blockquote><figcaption>${t.quote[1]}</figcaption></figure>`;
  const pains = `<div class="rows rows--pains ${rv(0)}"><p class="rows__head" aria-hidden="true">${t.heads.map((h) => `<span>${h}</span>`).join("")}</p><ul>${t.pains.map(([n, of, pain, answer]) => `<li>
    <p class="count"><b>${n} ${t.of} ${of}</b><span class="count__kind">${of === 19 ? t.survey : t.interview}</span><span class="count__dots" aria-hidden="true">${Array.from({ length: of }, (_, i) => `<i${i < n ? ' class="is-on"' : ""}></i>`).join("")}</span></p>
    <p>${nbsp(pain)}</p><p class="rows__answer">${nbsp(answer)}</p></li>`).join("")}</ul></div>`;
  const log = `<div class="rows rows--log ${rv(0)}"><ul>${t.log.map(([date, who, ask, done]) => `<li><p class="count"><b>${date}</b><span class="count__kind">${who}</span></p><p>${nbsp(ask)}</p><p class="rows__answer">${nbsp(done)}</p></li>`).join("")}</ul></div>`;
  const tour = `<div class="tour ${rv(1)}" role="group" aria-label="${t.tourAria}">
    <div class="tour__side"><ol class="tour__steps">${t.tour.map(([h, text], i) => `<li><button type="button" class="tour__step"><i aria-hidden="true">${i + 1}</i><b>${nbsp(h)}</b><span>${nbsp(text)}</span></button></li>`).join("")}</ol><p class="tour__caption" aria-hidden="true" data-live></p>
      <button type="button" class="action action--ghost tour__play"><span>${t.pause}</span><span>${t.play}</span><span>${t.next}</span></button></div>
    <div class="tour__screen">
      <div class="app-frame"><div class="app-frame__bar"><i></i><i></i><i></i><span>${t.app}</span></div><div class="tour__view"><div class="tour__canvas"><img src="../${PATH.src}" width="${PATH.size[0]}" height="${PATH.size[1]}" alt="${t.alt}"><span class="tour__hole"></span></div></div></div></div></div>`;
  const duties = `<ol class="duties">${t.steps.map(([h, mine, theirs], i) => `<li class="${rv(i)}"><h3>${h}</h3><p><b>${t.me}</b>${nbsp(mine)}</p><p class="duties__agent"><b>${t.agent}</b>${nbsp(theirs)}</p></li>`).join("")}</ol>`;
  const road = `<ol class="road">${t.miles.map(([id, date, h, text], i) => `<li class="${rv(i)}"><img src="../assets/alfa/road/${id}.webp" width="1408" height="756" alt="${t.mileAlt}, ${date}" loading="lazy" decoding="async"><p class="road__date">${nbsp(date)}</p><h3>${h}</h3><p>${nbsp(text)}</p></li>`).join("")}</ol>`;

  const page = document.createElement("template");
  page.innerHTML = `
  <header class="block case-top" style="${caseTone("voc")}">
    <div class="actions voc-bar"><a class="action action--ghost" href="../">← ${t.back}</a><span class="voc-space"></span>
      <div class="lang-switch">${["ru", "en"].map((l) => `<a class="lang-switch__opt" lang="${l}" href="${l === "en" ? "?lang=en" : "./"}"${l === lang ? ' aria-current="true"' : ""}>${l.toUpperCase()}</a>`).join("")}</div></div>
    ${caseCover("voc", [{ as: "window", ...COVER }])}
    <p class="voc-kicker">${t.kicker}</p>
    <h1>${nbsp(t.h1[0])}<span class="bio__role">${nbsp(t.h1[1])}</span></h1>
    <p class="bio__text">${nbsp(t.lead)}</p>
  </header>
  ${caseAbout({ label: t.labels.about, phrase: t.phrase, facts: t.facts, action: proofs })}
  <section class="block case">${sectionLabel(t.labels.problem)}${head(t.problem, t.problemLead)}${columns(t.ways)}</section>
  <section class="block case">${sectionLabel(t.labels.research)}${head(t.research, t.researchLead)}${pains}</section>
  <section class="block case voc-demo">${sectionLabel(t.labels.solution)}${head(t.solution, t.solutionLead)}${tour}
    <p class="voc-links"><a class="text-link text-link--out" href="${DEMO}" target="_blank" rel="noopener">${t.demo}</a><span>${t.synth}</span></p></section>
  <section class="block case">${head(t.alarm, t.alarmLead)}
    <div class="calc"><div class="fig ${rv(0)}"><svg role="img" data-live></svg>
      <ul class="fig__legend"><li><i class="k-avg"></i>${t.chart.avg}</li><li><i class="k-band"></i>${t.chart.band}</li><li><i class="k-small"></i>${t.chart.small}</li><li><i class="k-crit"></i>${t.chart.crit}</li></ul></div>
      <ol class="calc__steps">${t.calcSteps.map(([h, s], i) => `<li class="${rv(i + 1)}"><b>${h}</b>${nbsp(s)}</li>`).join("")}</ol></div>
    <div class="states">${states}</div></section>
  <section class="block case">${sectionLabel(t.labels.priority)}${head(t.priority, t.priorityLead)}${log}
    <ol class="funnel">${t.funnel.map(([n, cap], i) => `<li class="reveal" style="--i:${i};--share:${n / t.funnel[0][0]}"><b>${n}</b><span>${cap}</span></li>`).join("")}</ol>
    <h3>${t.order}</h3>${columns(t.rules)}
    <p class="voc-links"><a class="text-link text-link--out" href="${JOURNAL}" target="_blank" rel="noopener">${t.journal}</a></p></section>
  <section class="block case">${sectionLabel(t.labels.process)}${head(t.process, t.processLead)}${duties}<ul class="proofs">${t.setup.map(([v, cap], i) => `<li class="${rv(i)}"><b>${v}</b><span>${nbsp(cap)}</span></li>`).join("")}</ul><p class="as-of">${t.safe}</p></section>
  <section class="block case">${head(t.road, t.roadLead)}${road}</section>
  <section class="block case">${sectionLabel(t.labels.result)}${head(t.result, t.resultLead)}${columns(t.measures)}
    <h3>${t.reuse}</h3>${columns(t.reuses)}<p class="as-of">${t.asOf}</p></section>
  <footer class="footer"><h2 class="footer__title">${tr(bio.contactTitle)}</h2></footer>`;
  page.content.querySelector(".footer").before(moreCases("voc", lang));
  page.content.querySelector(".footer").append(caseActions(bio, tr, lang));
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
const sticker = app.querySelector(".voc-sticker");
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) sticker.play().catch(() => {});
const toggle = document.getElementById("theme-toggle");
app.querySelector(".voc-bar").append(toggle);
initTheme();

// Daily VOC and number of scores; day 8 is a quiet day, days 22–23 the real drop
const DAYS = [[4.81, 140], [4.78, 150], [4.80, 130], [4.77, 160], [4.82, 120], [4.79, 145], [4.76, 150], [4.80, 135], [4.58, 12], [4.79, 140],
  [4.81, 150], [4.78, 155], [4.77, 140], [4.80, 130], [4.79, 150], [4.82, 145], [4.78, 160], [4.80, 150], [4.77, 140], [4.79, 135], [4.78, 150], [4.74, 160], [4.63, 175], [4.62, 180]];
const SD = 0.45, Z = 2.33, AVG_WIN = 7;
const fmt = (v, lang) => (lang === "en" ? v.toFixed(2) : v.toFixed(2).replace(".", ","));
let drawChart;
{
  const svg = app.querySelector(".fig svg");
  const avg = DAYS.map((_, i) => { const w = DAYS.slice(Math.max(0, i - AVG_WIN), i).filter(([, n]) => n > 30); return w.length ? w.reduce((s, [v]) => s + v, 0) / w.length : DAYS[0][0]; });
  const hw = DAYS.map(([, n]) => Math.min(0.24, (Z * SD) / Math.sqrt(n)));
  drawChart = () => {
    const lang = document.documentElement.lang;
    const W = svg.clientWidth, H = svg.clientHeight, narrow = W < 520, P = { l: narrow ? 8 : 44, r: 12, t: 24, b: 30 };
    const x = (i) => P.l + (i / (DAYS.length - 1)) * (W - P.l - P.r), y = (v) => P.t + ((5.06 - v) / 0.58) * (H - P.t - P.b);
    // A monotone curve: smooth, but it never overshoots the days it passes through
    const smooth = (pts) => {
      const d = pts.slice(1).map(([a, b], i) => (b - pts[i][1]) / (a - pts[i][0]));
      const m = pts.map((_, i) => (i === 0 ? d[0] : i === pts.length - 1 ? d[i - 1] : d[i - 1] * d[i] <= 0 ? 0 : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i])));
      return pts.map(([a, b], i) => { if (!i) return `${a.toFixed(1)} ${b.toFixed(1)}`; const [p, q] = pts[i - 1], h = (a - p) / 3; return `C${(p + h).toFixed(1)} ${(q + m[i - 1] * h).toFixed(1)} ${(a - h).toFixed(1)} ${(b - m[i] * h).toFixed(1)} ${a.toFixed(1)} ${b.toFixed(1)}`; }).join("");
    };
    const band = `M${smooth(avg.map((a, i) => [x(i), y(a + hw[i])]))}L${smooth(avg.map((a, i) => [x(i), y(a - hw[i])]).reverse())}Z`;
    const ticks = narrow ? "" : [4.6, 4.7, 4.8].map((v) => `<line class="grid" x1="${P.l}" x2="${W - P.r}" y1="${y(v)}" y2="${y(v)}"/><text class="tick" x="${P.l - 8}" y="${y(v) + 4}">${fmt(v, lang)}</text>`).join("");
    const out = (i) => DAYS[i][0] < avg[i] - hw[i];
    const dots = DAYS.map(([v], i) => `<circle class="dot${out(i) ? " dot--crit" : i === 8 ? " dot--small" : ""}" cx="${x(i)}" cy="${y(v)}" r="${out(i) || i === 8 ? 5 : 8}"><title>VOC ${fmt(v, lang)} · ${DAYS[i][1]} ${T[lang].chart.n}</title></circle>`).join("");
    const c = T[lang].chart, lx = (i, anchor) => `x="${x(i)}" text-anchor="${anchor}"`;
    svg.setAttribute("aria-label", c.aria);
    svg.innerHTML = `${ticks}<path class="band" d="${band}"/><path class="avg" d="M${smooth(avg.map((a, i) => [x(i), y(a)]))}"/>
      <path class="voc" d="M${smooth(DAYS.map(([v], i) => [x(i), y(v)]))}"/>${dots}
      ${narrow ? "" : `<text class="lbl" ${lx(8, "middle")} y="${y(DAYS[8][0]) + 22}">${c.small}</text>
      <text class="lbl lbl--crit" ${lx(23, "end")} y="${y(DAYS[23][0]) + 24}">${c.crit}</text>`}`;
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
  new ResizeObserver(() => showStep()).observe(view);
}

document.documentElement.classList.add("js");
const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { threshold: 0.12 });
app.querySelectorAll(".block").forEach((b) => io.observe(b));

onLanguageLink(app, (lang) => {
  setLanguage(lang);
  toggle.dispatchEvent(new Event("langchange"));
  swapLanguage(app, build(lang), () => { drawChart(); showStep(); });
});
