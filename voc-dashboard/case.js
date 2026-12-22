import { bio, en as EN } from "../js/data.js";
import { nbsp, caseActions, initTheme } from "../js/shared.js";
import { caseCover, caseAbout, caseTakeaway, moreCases, sectionLabel } from "../js/components.js";
import { swapLanguage, onLanguageLink } from "../js/lang-swap.js";

const DEMO = "https://belovaaanya.github.io/voc-dashboard-releases/dashboard/";
const JOURNAL = "https://belovaaanya.github.io/voc-dashboard-releases/journal/";

// All product data on the page is synthetic
const T = {
  ru: {
    back: "Портфолио", title: "Дашборд VOC", kicker: "Альфа-Банк · дашборд VOC", h1: ["Сократила путь ", "от обратной связи до продуктового решения"],
    lead: "VOC это средняя оценка канала банка от 1 до 5. Дашборд объясняет, почему она изменилась",
    alt: "Дашборд VOC. Оценка канала и сегментов к плану, главный вывод, динамика по неделям и календарь событий",
    app: "Дашборд VOC", demo: "Открыть живое демо", journal: "Журнал проекта", synth: "Все данные на странице синтетические",
    tour: [
      ["Весь экран", "Оценки к плану, причина и события вместе"],
      ["Карточка краснеет", "Видно, какой сегмент просел"],
      ["Главный вывод", "Названа тема и где искать"],
      ["Динамика", "Видно, когда оценка была ниже плана"],
      ["Календарь", "Видно, что совпало по датам"],
    ],
    pause: "Пауза", play: "Показать путь", next: "Дальше", tourAria: "Путь продакта по экрану дашборда",
    labels: { about: "О проекте", process: "Процесс", solution: "Решение", result: "Результат" },
    phrase: "Опросила 19 продактов, с пятью поговорила подробно и собрала метрики, причины и отзывы на одном экране",
    facts: [["Задача", "Почему изменился VOC, продакт узнавал через неделю, из общего апдейта. Данные лежали в разных отчётах"], ["Моя роль", "Провела исследование, придумала логику и расчёты, спроектировала интерфейс и довела его до релиза"], ["Срок", "Семь недель от реальных данных до релиза"], ["Результат", "Дашборд вышел в релиз. Ответ продакт получает в день вопроса, а не через неделю"]],
    takeaway: "Блоки на экране идут в том же порядке, в каком продакт задаёт вопросы",
    walk: ["Увидел просадку, ", "что дальше"], walkLead: "Путь продакта от красной карточки до слов клиента. Номера на экране ведут к пояснениям",
    parts: [
      ["Заметить просадку", "Ответ на вопрос «всё ли в порядке» есть ещё до чтения цифр"],
      ["Проверить, с чем совпало", "График и события стоят рядом, чтобы не искать даты в другом отчёте"],
      ["Дойти до слов клиента", "От среза к конкретной поломке и отзыву. Под роликами другой пример, тема «Вход в приложение»"],
    ],
    notes: [
      [["Красный угол", "статус читается боковым зрением, раньше цифры"], ["Число оценок", "стоит под оценкой, чтобы было понятно, можно ли ей верить"], ["Причина", "одна фраза вместо таблицы, потому что за ней продакт и пришёл"], ["Где искать", "система и дата события, с которых стоит начать проверку"]],
      [["Коридор плана", "фон графика, поэтому выход за него заметен сразу"], ["Красный отрезок", "только там, где оценка ниже плана"], ["Фильтр событий", "аварии, раскатки и снижения включаются отдельно"], ["Авария и снижение", "стоят рядом в ленте. Совпадение по дате это подсказка, вывод делает продакт"]],
      [["Обычная доля", "отмечена прямо на полосе, поэтому рост виден без второй таблицы"], ["Конкретная поломка", "отзывы размечены по справочнику проблем, а не по общим темам"], ["Прямая речь", "продакт читает проблему словами клиента и проверяет вывод сам"]],
    ],
    loops: {
      chart: ["Роль «Предприниматель», по дням", "Ролик. График переключается на дни, у просадки 21 мая подсказка показывает аварию. Нажмите, чтобы остановить или запустить"],
      heat: ["Та же роль, срезы по продуктам", "Ролик. В таблице продуктов выбраны платежи за 21 мая, оценка 4,62 ниже плана. Нажмите, чтобы остановить или запустить"],
      review: ["Проблема и отзыв", "Ролик. Выбрана проблема «Платёж висит в обработке», клиент пишет, что платёж второй час в обработке. Нажмите, чтобы остановить или запустить"],
    },
    widgets: ["Антидрайверы", "Топ проблем", "Прямая речь"],
    m: {
      trigger: "Вход в приложение", share: "доля в оценках 1–2", was: "обычно",
      cats: [["Не приходит код подтверждения", 41], ["Забыл пароль", 18], ["Вылетает при входе", 12]],
      quotes: ["Третий раз запрашиваю код, а его всё нет", "Код пришёл через десять минут, когда уже не действовал"],
    },
    states: ["Карточка ", "в разных состояниях"], statesLead: "Цвет только у хорошего и плохого. Если оценка в плане, угол и статус нейтральные, чтобы глаз не цеплялся",
    stateList: [
      ["in", "В плане", "нейтральное стекло", "Карточка VOC ММБ, 4,92, в плане"],
      ["above", "Выше плана", "зелёный угол", "Карточка VOC СБ, 4,90, выше плана, зелёное свечение в углу"],
      ["below", "Ниже плана", "красный угол", "Карточка VOC СБ, 4,87, ниже плана, красное свечение в углу"],
      ["few", "Мало оценок", "без свечения", "Карточка VOC КИБ, 4,83 по 12 оценкам, статус ниже плана без свечения"],
    ],
    statesNote: "Есть и «Сильно ниже плана» с плотным свечением, в демо-данных такого случая нет",
    empty: ["Данных ещё нет", "Блок остаётся на месте и прямо говорит, что данные собираются. Пустой график можно принять за ноль"], emptyAlt: "Блок «Конверсия опроса» с надписью «Данные в процессе сбора»",
    learned: "Что узнала", changed: "Что изменила",
    res: ["Исследование ", "стало блоками дашборда"], resLead: "Опросила 19 продактов и поговорила с пятью подробно. На каждую боль в дашборде есть ответ",
    resRows: [
      ["Отчёты грузились долго, и продакты фильтровали выгрузки в Excel", "Быстрый экран на готовых расчётах"],
      ["Нестандартный вопрос превращался в запрос аналитику", "Фильтры по сегменту, теме и периоду, срез открывается по ссылке"],
      ["Общие темы ничего не объясняли, отзывы читали вручную", "Антидрайверы и топ конкретных проблем"],
      ["Оценку двигает не только продукт, но и сбои и релизы", "Календарь событий рядом с графиком"],
      ["Выводы делали по горстке оценок", "Карточка без свечения, пока оценок мало"],
    ],
    cmp: ["Путь продакта, ", "было и стало"], cmpLead: "По исследованию собрала, как продакт искал причину раньше, и по этому пути разложила экран",
    asis: ["Было", "ответ через неделю"], asisNodes: { p: "Продакт", a: "Таблицы", b: "Свои дашборды", c: "Запрос аналитику", d: "Выгрузки отзывов", e: "Недельный апдейт" },
    tobe: ["Стало", "ответ в день вопроса"], tobeSteps: [["Общая метрика", "VOC канала и сегментов к плану"], ["Динамика", "когда началось и не шум ли это"], ["Антидрайверы и события", "что тянет оценку вниз и с чем совпало"], ["Обратная связь", "топ проблем и слова клиентов"]],
    cmpWhy: ["Ответ собирали по частям из таблиц, выгрузок и запросов", "Блоки на экране идут в том же порядке, в каком продакт задаёт вопросы"],
    calc: ["Как отличить просадку ", "от шума"], calcLead: "Тревога должна означать проблему. Иначе продакт перестанет смотреть на красный",
    calcSteps: [
      ["Привычный уровень", "Средняя всех оценок за последние дни, окно сдвигается каждый день"],
      ["Обычные колебания", "Чем меньше оценок за день, тем шире коридор. Одна четвёрка в тихий день тревоги не вызовет"],
      ["Сигнал", "День вышел за коридор, и такое падение случайно почти не бывает. Среди отмеченных снижений случайных меньше 5 %"],
    ],
    calcWhy: ["В тихие дни оценка прыгает сама по себе", "Порог тревоги зависит от числа оценок, а не стоит на одной цифре"],
    chart: { avg: "привычный уровень", band: "обычные колебания", small: "мало оценок, в коридоре", crit: "критическое снижение", aria: "Дневной VOC, скользящее среднее и коридор обычных колебаний", n: "оценок" },
    out: ["Что ", "получилось"],
    outLead: "Семь недель от реальных данных до релиза",
    done: [
      ["Требования", "52", "замечания руководителей, все закрыты"],
      ["Расчёты", "66 → 1,5 с", "повторная сборка данных"],
      ["Дизайн", "12 из 12", "блоков сверены с Figma"],
      ["Качество", "2165", "автотестов на каждое слияние"],
    ],
    cycle: ["Как шла ", "каждая правка"], cycleLead: "610 доработок с 27 встреч и разборов, у каждой один путь",
    me: "Я", agent: "Агент",
    cycleSteps: [["me", "Встреча", "записываю просьбу"], ["agent", "Оценка", "польза и трудоёмкость"], ["me", "ТЗ и макет", "критерии и экран в Figma"], ["agent", "Код и тесты", "по ТЗ и макету"], ["agent", "Ревью", "второй агент"], ["me", "Приёмка", "запись «было → стало»"]],
    synthNote: "Агенты работают только на синтетике",
    next: "Дальше", nextText: "сервер со входом по ссылке и автообновлением данных. Код, документы и журнал уже у команды",
    asOf: "Цифры на 18 декабря 2026",
    reuseNodes: [["Дашборд VOC", "расчёты и визуализация"], ["Прототип подсказок", "советует продакту, что поправить, до просадки VOC"], ["Инцидент-менеджмент", "коллеги переиспользовали расчёты и графики в виджетах и алертах. Это их проект"]],
  },
  en: {
    back: "Portfolio", title: "VOC dashboard", kicker: "Alfa-Bank · VOC dashboard", h1: ["I cut the path ", "from feedback to a product decision"],
    lead: "VOC is the average score of a bank channel, from 1 to 5. The dashboard explains why it changed",
    alt: "VOC dashboard. Channel and segment scores against plan, the key finding, weekly trends and an events calendar",
    app: "VOC dashboard", demo: "Open the live demo", journal: "Project log", synth: "All data on this page is synthetic, the interface is in Russian",
    tour: [
      ["The whole screen", "Scores against plan, the cause and events together"],
      ["The card turns red", "You see which segment dropped"],
      ["Key finding", "It names the topic and where to look"],
      ["Trend", "You see when the score was below plan"],
      ["Calendar", "You see which dates match"],
    ],
    pause: "Pause", play: "Show the path", next: "Next", tourAria: "A product manager’s path across the dashboard screen",
    labels: { about: "About", process: "Process", solution: "Solution", result: "Outcome" },
    phrase: "I surveyed 19 product managers, talked to five in depth and put metrics, causes and reviews on one screen",
    facts: [["Problem", "Product managers learned why VOC changed a week later, from a general update. The data sat in separate reports"], ["My role", "I ran the research, worked out the logic and calculations, designed the interface and took it to release"], ["Timeline", "Seven weeks from real data to release"], ["Outcome", "The dashboard is released. A product manager gets the answer on the day they ask, not a week later"]],
    takeaway: "Blocks on the screen follow the order in which a product manager asks questions",
    walk: ["Saw a drop, ", "now what"], walkLead: "A product manager’s path from a red card to the customer’s words. Numbers on the screen lead to the notes",
    parts: [
      ["Notice the drop", "You know whether things are fine before you read the numbers"],
      ["Check what it coincided with", "The chart and the events sit side by side, so nobody hunts for dates in another report"],
      ["Get to the customer’s words", "From a slice to the exact failure and the review. Below the clips is a different example, signing in"],
    ],
    notes: [
      [["Red corner", "you catch the status out of the corner of your eye, before the number"], ["Number of scores", "sits under the score, so you know whether to trust it"], ["The cause", "one sentence instead of a table, because that is what the product manager came for"], ["Where to look", "the OS and the event date to start checking from"]],
      [["Plan band", "is the chart background, so leaving it stands out"], ["Red stretch", "only where the score is below plan"], ["Event filter", "outages, rollouts and drops switch on separately"], ["Outage and drop", "sit next to each other. A matching date is a hint, the product manager draws the conclusion"]],
      [["Usual share", "is marked right on the bar, so the growth needs no second table"], ["Exact failure", "reviews are tagged against a catalogue of problems, not broad topics"], ["Customers’ words", "the product manager reads the problem first-hand and checks the finding"]],
    ],
    loops: {
      chart: ["The Entrepreneur role, by day", "Clip. The chart switches to days, and the tooltip on the 21 May drop shows an outage. Press to pause or play"],
      heat: ["Same role, product slices", "Clip. Payments on 21 May are selected in the product table, the score of 4.62 is below plan. Press to pause or play"],
      review: ["Problem and review", "Clip. The problem “Payment stuck in processing” is selected, a customer says the payment has been processing for over an hour. Press to pause or play"],
    },
    widgets: ["Antidrivers", "Top problems", "Verbatim"],
    m: {
      trigger: "Signing in", share: "share of 1–2 scores", was: "usually",
      cats: [["Confirmation code doesn’t arrive", 41], ["Forgot password", 18], ["Crashes on sign-in", 12]],
      quotes: ["Third time I’m asking for the code and it’s still not here", "The code came ten minutes later, when it had already expired"],
    },
    states: ["The card ", "in different states"], statesLead: "Only good and bad get colour. On plan, the corner and the status stay neutral, so the eye moves on",
    stateList: [
      ["in", "On plan", "neutral glass", "Small business VOC card, 4.92, on plan"],
      ["above", "Above plan", "green corner", "Mid-sized business VOC card, 4.90, above plan, green glow in the corner"],
      ["below", "Below plan", "red corner", "Mid-sized business VOC card, 4.87, below plan, red glow in the corner"],
      ["few", "Few scores", "no glow", "Corporate VOC card, 4.83 from 12 scores, below plan without a glow"],
    ],
    statesNote: "There is also “Far below plan” with a denser glow. The demo data has no such case",
    empty: ["No data yet", "The block stays in place and says plainly that data is being collected. An empty chart could be read as zero"], emptyAlt: "The “Survey conversion” block with the message “Data is being collected”",
    learned: "What I learned", changed: "What I changed",
    res: ["The research ", "became dashboard blocks"], resLead: "I surveyed 19 product managers and talked to five in depth. The dashboard answers each pain they named",
    resRows: [
      ["Reports loaded slowly, so product managers filtered exports in Excel", "A fast screen on precomputed data"],
      ["Any unusual question became a request to an analyst", "Filters by segment, topic and period, and a link to any slice"],
      ["Broad topics explained nothing, reviews were read by hand", "Antidrivers and the top specific problems"],
      ["Outages and releases move the score, not only the product", "An events calendar next to the chart"],
      ["Conclusions were drawn from a handful of scores", "A card without the glow while scores are few"],
    ],
    cmp: ["A product manager’s path, ", "before and after"], cmpLead: "From the research I mapped how product managers used to look for the cause, then laid out the screen along that path",
    asis: ["Before", "an answer in a week"], asisNodes: { p: "Product manager", a: "Spreadsheets", b: "Own dashboards", c: "Ask an analyst", d: "Review exports", e: "Weekly update" },
    tobe: ["After", "an answer the same day"], tobeSteps: [["Overall metric", "channel and segment VOC against plan"], ["Trend", "when it started and whether it’s noise"], ["Antidrivers and events", "what drags the score down and what it coincided with"], ["Feedback", "top problems and customers’ words"]],
    cmpWhy: ["The answer was pieced together from spreadsheets, exports and requests", "Blocks on the screen follow the order in which a product manager asks questions"],
    calc: ["Telling a drop ", "from noise"], calcLead: "An alarm has to mean a problem. Otherwise people stop looking at red",
    calcSteps: [
      ["Usual level", "The average of all scores over recent days, the window moves every day"],
      ["Normal swings", "The fewer scores a day has, the wider the band. One 4 on a quiet day is not an alarm"],
      ["Signal", "The day leaves the band, and a drop like that almost never happens by chance. Under 5% of flagged drops are false"],
    ],
    calcWhy: ["On quiet days the score jumps on its own", "The alarm threshold depends on how many scores there are, it isn’t one fixed number"],
    chart: { avg: "usual level", band: "normal swings", small: "few scores, inside the band", crit: "critical drop", aria: "Daily VOC, rolling average and the band of normal swings", n: "scores" },
    out: ["How it ", "turned out"],
    outLead: "Seven weeks from real data to release",
    done: [
      ["Requirements", "52", "review comments from managers, all closed"],
      ["Calculations", "66 → 1.5 s", "to rebuild the data"],
      ["Design", "12 of 12", "blocks checked against Figma"],
      ["Quality", "2165", "automated tests on every merge"],
    ],
    cycle: ["How each ", "change went"], cycleLead: "610 changes from 27 meetings and reviews, each on the same path",
    me: "Me", agent: "Agent",
    cycleSteps: [["me", "Meeting", "I log the request"], ["agent", "Estimate", "value and effort"], ["me", "Spec and mockup", "criteria and a Figma screen"], ["agent", "Code and tests", "to the spec and mockup"], ["agent", "Review", "a second agent"], ["me", "Acceptance", "a “before → after” entry"]],
    synthNote: "Agents work on synthetic data only",
    next: "Next", nextText: "a server with sign-in by link and automatic data updates. The code, docs and log are already with the team",
    asOf: "Figures as of 18 December 2026",
    reuseNodes: [["VOC dashboard", "calculations and charts"], ["Tips prototype", "tells a product manager what to fix before VOC drops"], ["Incident management", "colleagues reused the calculations and charts in widgets and alerts. Their project"]],
  },
};
const head = ([a, b], lead) => `<h2 class="case__title">${nbsp(a)}<span class="accent">${nbsp(b)}</span></h2>${lead ? `<p class="case__summary">${nbsp(lead)}</p>` : ""}`;
const rv = (i) => `reveal" style="--i:${i}`;

const piece = (...crop) => ({ as: "piece", src: "assets/alfa/dashboard.webp", size: [2160, 1755], crop });
const COLLAGE = [[piece(1185, 276, 446, 294), piece(226, 1140, 760, 440)], [piece(1642, 595, 444, 286), piece(728, 276, 446, 294)], piece(1570, 1000, 512, 755)];
const SHOTS = "../assets/alfa/states/";
const shot = (kind, alt) => ["dark", "light"].map((theme) => `<img class="shot--${theme}" src="${SHOTS}${kind}-${theme}.webp" width="1186" height="784" alt="${alt}" loading="lazy" decoding="async">`).join("");
// The page in one language, as inert markup: images load only once it is on the page.
function build(lang) {
  const t = T[lang];
  const tr = (s) => (lang === "en" && EN[s]) || s;
  const states = t.stateList.map(([kind, name, look, alt], i) => `<figure class="state ${rv(i)}">${shot(kind, alt)}<figcaption><b>${name}</b> · ${look}</figcaption></figure>`).join("");

  const m = t.m, pct = (v) => (lang === "en" ? `${v}%` : `${v} %`);
  const frame = (label, body, n) => `<div class="app-frame"><div class="app-frame__bar"><i></i><i></i><i></i><span>${label}</span>${n ? `<b class="pin" aria-hidden="true">${n}</b>` : ""}</div>${body}</div>`;
  const mocks = [
  `<div class="mock"><div class="mrow"><b>${m.trigger}</b><b class="bad">${pct(14)}</b></div><div class="bar"><i class="bar__now" style="width:70%"></i><i class="bar__mark" style="left:30%"></i></div><span class="mock-note">${m.share} · ${m.was} ${pct(6)}</span></div>`,
  `<div class="mock">${m.cats.map(([n, v], i) => `<div class="mrow"><span>${n}</span><b class="${i ? "" : "bad"}">${pct(v)}</b></div><div class="bar"><i class="${i ? "bar__was" : "bar__now"}" style="width:${v * 2}%"></i></div>`).join("")}</div>`,
  `<div class="mock quotes">${m.quotes.map((q) => `<p>${lang === "en" ? `“${q}”` : `«${nbsp(q)}»`}</p>`).join("")}</div>`,
  ];
  // A piece of the real screenshot; pins and the crop are in screenshot pixels
  const crop = ([x, y, w, h], marks, alt = "") => frame(t.app, `<div class="crop" style="--cx:${x};--cy:${y};--w:${w};--h:${h}"><img src="../assets/alfa/dashboard.webp" width="2160" height="1755" alt="${alt}" loading="lazy" decoding="async">${marks.map(([n, mx, my]) => `<i class="pin" aria-hidden="true" style="--mx:${mx};--my:${my}">${n}</i>`).join("")}</div>`);
  const views = [
    crop([1178, 268, 456, 312], [[1, 1590, 372], [2, 1440, 525]]) + crop([1636, 588, 456, 300], [[3, 2040, 762], [4, 1985, 837]]),
    crop([226, 1120, 800, 462], [[1, 900, 1385], [2, 372, 1395]]) + crop([1576, 1000, 512, 756], [[3, 2020, 1145], [4, 2040, 1400]]),
    t.widgets.map((name, i) => frame(name, mocks[i], i + 1)).join(""),
  ];
  const loop = (name) => frame(t.loops[name][0], `<button type="button" class="loop" aria-label="${t.loops[name][1]}"><video muted loop playsinline preload="none" width="1080" height="810" poster="../assets/alfa/loops/${name}.webp" src="../assets/alfa/loops/${name}.mp4"></video></button>`);
  const LOOPS = [[], ["chart"], ["heat", "review"]];
  const parts = views.map((view, i) => `<article class="portion portion--${i + 1}"><div class="portion__claim"><h3>${nbsp(t.parts[i][0])}</h3><p>${nbsp(t.parts[i][1])}</p></div><div class="portion__media">${LOOPS[i].length ? `<div class="loops ${rv(0)}">${LOOPS[i].map(loop).join("")}</div>` : ""}<div class="portion__screens ${rv(0)}">${view}</div></div><ol class="portion__notes">${t.notes[i].map(([h, text]) => `<li><b>${h}</b> ${nbsp(text)}</li>`).join("")}</ol></article>`).join("");
  const tour = `<div class="tour ${rv(1)}" role="group" aria-label="${t.tourAria}">
    <video class="voc-sticker" muted loop playsinline preload="metadata" poster="../assets/alfa/sticker.webp" aria-hidden="true"><source src="../assets/alfa/sticker.webm" type="video/webm"><source src="../assets/alfa/sticker.mp4" type="video/mp4"></video>
    ${frame(t.app, `<div class="tour__view"><div class="tour__canvas"><img src="../assets/alfa/dashboard.webp" width="2160" height="1755" alt="${t.alt}"><span class="tour__hole"></span></div></div>`)}
    <div class="tour__bar"><ol class="tour__steps">${t.tour.map(([h, text], i) => `<li><button type="button" class="tour__step"><i aria-hidden="true">${i + 1}</i><b>${nbsp(h)}</b><span>${nbsp(text)}</span></button></li>`).join("")}</ol><p class="tour__caption" aria-hidden="true" data-live></p>
      <button type="button" class="action action--ghost tour__play"><span>${t.pause}</span><span>${t.play}</span><span>${t.next}</span></button></div></div>`;
  const why = ([a, b]) => `<dl class="why"><div><dt>${t.learned}</dt><dd>${nbsp(a)}</dd></div><div><dt>${t.changed}</dt><dd>${nbsp(b)}</dd></div></dl>`;
  const findings = `<div class="finds ${rv(0)}"><div class="finds__head" aria-hidden="true"><span>${t.learned}</span><span>${t.changed}</span></div><ul>${t.resRows.map(([a, b]) => `<li><p><span class="finds__tag">${t.learned}</span>${nbsp(a)}</p><p><span class="finds__tag">${t.changed}</span>${nbsp(b)}</p></li>`).join("")}</ul></div>`;
  const cmp = `<div class="cmp">
    <figure class="scheme scheme--asis ${rv(0)}"><figcaption><b>${t.asis[0]}</b> · ${t.asis[1]}</figcaption>
      <div class="mess"><svg aria-hidden="true" data-live></svg>${Object.entries(t.asisNodes).map(([k, v]) => `<span class="mess__node${k === "p" ? " mess__node--pm" : ""}" data-k="${k}" style="grid-area:${k}">${v}</span>`).join("")}</div></figure>
    <figure class="scheme ${rv(1)}"><figcaption><b>${t.tobe[0]}</b> · ${t.tobe[1]}</figcaption>
      <ol class="path">${t.tobeSteps.map(([h, s]) => `<li><b>${h}</b><span>${nbsp(s)}</span></li>`).join("")}</ol></figure></div>`;

  const page = document.createElement("template");
  page.innerHTML = `
  <header class="block case-top">
    <div class="actions voc-bar"><a class="action action--ghost" href="../">← ${t.back}</a><span class="voc-space"></span>
      <div class="lang-switch">${["ru", "en"].map((l) => `<a class="lang-switch__opt" lang="${l}" href="${l === "en" ? "?lang=en" : "./"}"${l === lang ? ' aria-current="true"' : ""}>${l.toUpperCase()}</a>`).join("")}</div></div>
    ${caseCover("voc", [{ as: "window", src: "assets/alfa/dashboard.webp", size: [2160, 1755] }])}
    <p class="voc-kicker">${t.kicker}</p>
    <h1>${nbsp(t.h1[0])}<span class="bio__role">${nbsp(t.h1[1])}</span></h1>
    <p class="bio__text">${nbsp(t.lead)}</p>
  </header>
  ${caseAbout({ label: t.labels.about, phrase: t.phrase, facts: t.facts })}
  <section class="block voc-demo">${tour}
    <p class="voc-links"><a class="text-link text-link--out" href="${DEMO}" target="_blank" rel="noopener">${t.demo}</a><a class="text-link text-link--out" href="${JOURNAL}" target="_blank" rel="noopener">${t.journal}</a><span>${t.synth}</span></p></section>
  <section class="block case">${sectionLabel(t.labels.process)}${head(t.res, t.resLead)}${findings}</section>
  <section class="block case">${head(t.cmp, t.cmpLead)}${cmp}${why(t.cmpWhy)}</section>
  <section class="block case">${sectionLabel(t.labels.solution)}${head(t.walk, t.walkLead)}${parts}</section>
  <section class="block case">${head(t.states, t.statesLead)}${frame(t.app, `<div class="states">${states}</div>`)}<p class="states-note">${nbsp(t.statesNote)}</p>
    <div class="empty">${crop([722, 588, 916, 300], [], t.emptyAlt)}<div><h3>${t.empty[0]}</h3><p>${nbsp(t.empty[1])}</p></div></div></section>
  <section class="block case">${head(t.calc, t.calcLead)}
    <div class="calc"><div class="fig ${rv(0)}"><svg role="img" data-live></svg>
      <ul class="fig__legend"><li><i class="k-avg"></i>${t.chart.avg}</li><li><i class="k-band"></i>${t.chart.band}</li><li><i class="k-small"></i>${t.chart.small}</li><li><i class="k-crit"></i>${t.chart.crit}</li></ul></div>
      <ol class="calc__steps">${t.calcSteps.map(([h, s], i) => `<li class="${rv(i + 1)}"><b>${h}</b>${nbsp(s)}</li>`).join("")}</ol></div>${why(t.calcWhy)}</section>
  ${caseTakeaway(t.takeaway, COLLAGE)}
  <section class="block case">${sectionLabel(t.labels.result)}${head(t.out, t.outLead)}
    <ul class="done">${t.done.map(([role, v, cap], i) => `<li class="${rv(i)}"><span class="done__role">${role}</span><b>${v}</b><span class="done__cap">${nbsp(cap)}</span></li>`).join("")}</ul>
    <p class="as-of">${t.asOf}</p>
    <div class="reuse"><div class="rnode rnode--src ${rv(0)}"><b>${t.reuseNodes[0][0]}</b><span>${t.reuseNodes[0][1]}</span></div><span class="rarrow" aria-hidden="true"></span>
      <div class="rnodes">${t.reuseNodes.slice(1).map(([h, text], i) => `<div class="rnode ${rv(i + 1)}"><b>${h}</b><span>${nbsp(text)}</span></div>`).join("")}</div></div></section>
  <section class="block case">${head(t.cycle, t.cycleLead)}
    <p class="cycle__key"><span class="cycle__dot cycle__dot--me"></span>${t.me}<span class="cycle__dot"></span>${t.agent}</p>
    <ol class="cycle">${t.cycleSteps.map(([who, h, text], i) => `<li class="cycle__step${who === "me" ? " cycle__step--me" : ""} ${rv(i)}"><span class="cycle__dot${who === "me" ? " cycle__dot--me" : ""}" aria-hidden="true"></span><span class="cycle__who">${who === "me" ? t.me : t.agent}</span><b>${h}</b><span>${nbsp(text)}</span></li>`).join("")}</ol>
    <p class="how">${nbsp(t.synthNote)}</p>
    <p class="next"><b>${t.next}</b> ${nbsp(t.nextText)}</p></section>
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
// Clips play only on screen; a press pauses one, and with reduced motion they wait for a press
{
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  app.querySelectorAll(".loop").forEach((button) => {
    const video = button.firstElementChild;
    let wanted = !calm, visible = false;
    const run = () => {
      button.classList.toggle("is-paused", !wanted);
      if (wanted && visible) video.play().catch(() => {}); else video.pause();
    };
    button.addEventListener("click", () => { wanted = !wanted; run(); });
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); }, { threshold: 0.3 }).observe(video);
  });
}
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
    const line = (pts) => pts.map(([a, b], i) => `${i ? "L" : "M"}${a.toFixed(1)} ${b.toFixed(1)}`).join("");
    const band = line(avg.map((a, i) => [x(i), y(a + hw[i])])) + line(avg.map((a, i) => [x(i), y(a - hw[i])]).reverse()).replace("M", "L") + "Z";
    const ticks = narrow ? "" : [4.6, 4.7, 4.8].map((v) => `<line class="grid" x1="${P.l}" x2="${W - P.r}" y1="${y(v)}" y2="${y(v)}"/><text class="tick" x="${P.l - 8}" y="${y(v) + 4}">${fmt(v, lang)}</text>`).join("");
    const out = (i) => DAYS[i][0] < avg[i] - hw[i];
    const dots = DAYS.map(([v], i) => `<circle class="dot${out(i) ? " dot--crit" : i === 8 ? " dot--small" : ""}" cx="${x(i)}" cy="${y(v)}" r="${out(i) || i === 8 ? 5 : 3}"><title>VOC ${fmt(v, lang)} · ${DAYS[i][1]} ${T[lang].chart.n}</title></circle>`).join("");
    const c = T[lang].chart, lx = (i, anchor) => `x="${x(i)}" text-anchor="${anchor}"`;
    svg.setAttribute("aria-label", c.aria);
    svg.innerHTML = `${ticks}<path class="band" d="${band}"/><path class="avg" d="${line(avg.map((a, i) => [x(i), y(a)]))}"/>
      <path class="voc" d="${line(DAYS.map(([v], i) => [x(i), y(v)]))}"/>${dots}
      ${narrow ? "" : `<text class="lbl" ${lx(8, "middle")} y="${y(DAYS[8][0]) + 22}">${c.small}</text>
      <text class="lbl lbl--crit" ${lx(23, "end")} y="${y(DAYS[23][0]) + 24}">${c.crit}</text>`}`;
  };
  const ro = new ResizeObserver(drawChart);
  ro.observe(svg);
}

// The tour plays the product manager's path: the whole dashboard, then one block after another.
// Regions are in screenshot pixels. It runs only while visible and stays still under prefers-reduced-motion
let showStep;
{
  const REGIONS = [null, [1185, 276, 446, 294], [1642, 595, 444, 286], [205, 990, 1340, 590], [1570, 1000, 512, 755]], TREND_NARROW = [226, 1140, 760, 440], IMG_W = 2160, IMG_H = 1755, HOLD = 3200;
  const tour = app.querySelector(".tour"), view = tour.querySelector(".tour__view"), canvas = tour.querySelector(".tour__canvas"), hole = tour.querySelector(".tour__hole");
  const steps = [...tour.querySelectorAll(".tour__step")], button = tour.querySelector(".tour__play"), caption = tour.querySelector(".tour__caption");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let step = 0, playing = !calm, visible = false, held = false, timer;
  button.classList.toggle("is-manual", calm);
  showStep = (to = step) => {
    step = to;
    const W = view.clientWidth, H = view.clientHeight, unit = W / IMG_W, cover = Math.max(1, H / (IMG_H * unit));
    const [x, y, w, h] = step === 3 && W < 520 ? TREND_NARROW : REGIONS[step] || (W < 520 ? [160, 0, 1755, 1755] : [0, 0, IMG_W, 1400]);
    const scale = REGIONS[step] ? Math.max(cover, Math.min(W < 520 ? 3.2 : 2.2, (0.86 * W) / (w * unit), (0.84 * H) / (h * unit))) : cover;
    const shift = (size, full, start, length) => Math.min(0, Math.max(size - full * unit * scale, size / 2 - (start + length / 2) * unit * scale));
    canvas.style.transform = `translate(${shift(W, IMG_W, x, w)}px, ${shift(H, IMG_H, y, h)}px) scale(${scale})`;
    hole.style.cssText = !REGIONS[step] ? "left:0;top:0;width:100%;height:100%" : `left:${(x / IMG_W) * 100}%;top:${(y / IMG_H) * 100}%;width:${(w / IMG_W) * 100}%;height:${(h / IMG_H) * 100}%`;
    steps.forEach((b, i) => (i === step ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current")));
    caption.replaceChildren(...[...steps[step].children].slice(1).map((n) => n.cloneNode(true)));
  };
  const run = () => {
    clearInterval(timer);
    button.classList.toggle("is-paused", !playing);
    if (playing && visible && !held && !document.hidden) timer = setInterval(() => showStep((step + 1) % steps.length), HOLD);
  };
  steps.forEach((b, i) => b.addEventListener("click", () => { playing = false; showStep(i); run(); }));
  button.addEventListener("click", () => { playing = !calm && !playing; if (calm) showStep((step + 1) % steps.length); if (playing) showStep((step + 1) % steps.length); run(); });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); }, { threshold: 0.4 }).observe(view);
  tour.addEventListener("pointerenter", (e) => { held = e.pointerType === "mouse"; run(); });
  tour.addEventListener("pointerleave", () => { held = false; run(); });
  document.addEventListener("visibilitychange", run);
  new ResizeObserver(() => showStep()).observe(view);
}

// The "before" tangle: curved arrows between the real positions of the nodes, redrawn on resize
let drawMess;
{
  const mess = app.querySelector(".mess"), svg = mess.querySelector("svg");
  const EDGES = [["p", "a", 0.3], ["a", "p", 0.3], ["p", "b", -0.25], ["b", "d", 0.3], ["c", "p", 0.3], ["c", "a", -0.35], ["p", "d", 0.25], ["d", "e", 0.3], ["e", "p", 0.35], ["c", "e", -0.3]];
  const HEAD = '<defs><marker id="mess-head" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M1 1L8 5L1 9"/></marker></defs>';
  drawMess = () => {
    const rect = (k) => { const n = mess.querySelector(`[data-k="${k}"]`), w = n.offsetWidth / 2, h = n.offsetHeight / 2; return { x: n.offsetLeft + w, y: n.offsetTop + h, w: w + 4, h: h + 4 }; };
    const exit = (r, dx, dy) => { const k = Math.min(dx ? r.w / Math.abs(dx) : Infinity, dy ? r.h / Math.abs(dy) : Infinity); return `${(r.x + dx * k).toFixed(1)} ${(r.y + dy * k).toFixed(1)}`; };
    svg.innerHTML = HEAD + EDGES.map(([from, to, bend]) => {
      const a = rect(from), b = rect(to), cx = (a.x + b.x) / 2 - (b.y - a.y) * bend, cy = (a.y + b.y) / 2 + (b.x - a.x) * bend;
      if (Math.abs(a.y - b.y) < 8 && Math.abs(a.x - b.x) - a.w - b.w < 24) return ""; // too close for an arrow on a phone
      return `<path class="edge" marker-end="url(#mess-head)" d="M${exit(a, cx - a.x, cy - a.y)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${exit(b, cx - b.x, cy - b.y)}"/>`;
    }).join("");
  };
  new ResizeObserver(drawMess).observe(mess);
}

document.documentElement.classList.add("js");
const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { threshold: 0.12 });
app.querySelectorAll(".block").forEach((b) => io.observe(b));

onLanguageLink(app, (lang) => {
  setLanguage(lang);
  toggle.dispatchEvent(new Event("langchange"));
  swapLanguage(app, build(lang), () => { drawChart(); drawMess(); showStep(); });
});
