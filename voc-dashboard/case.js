import { bio, en as EN } from "../js/data.js";
import { nbsp, buildActions, initTheme } from "../js/shared.js";
import { mountSuggest } from "./suggest.js";

const lang = new URLSearchParams(location.search).get("lang") === "en" ? "en" : "ru";
try { localStorage.setItem("lang", lang); } catch (e) {}
document.documentElement.lang = lang;

const DEMO = "https://belovaaanya.github.io/voc-dashboard-releases/dashboard/";
const ITOGI = "https://belovaaanya.github.io/itogi-2026/";
const JOURNAL = "https://belovaaanya.github.io/voc-dashboard-releases/journal/";

// "~" marks the bad number, "+" the good one; all numbers on the page are synthetic
const T = {
  ru: {
    back: "Портфолио", title: "Дашборд VOC", accent: "для продактов",
    lead: "Продакт узнаёт, почему изменился VOC, в день вопроса, а не через недельный апдейт. Спроектировала с нуля и довела до релиза с ИИ-агентами",
    alt: "Дашборд VOC: оценка канала и сегментов к плану, главный вывод, динамика по неделям и календарь событий",
    demo: "Открыть живое демо", itogi: "Итоги 2026", journal: "Журнал проекта", synth: "Все данные на странице синтетические",
    stats: [["продактов в исследовании, плюс 5 интервью", "19", "", true], ["от реальных данных до релиза", "7", "нед"], ["вместо недели ожидания ответа о VOC", "1", "день", true], ["автотестов на каждое слияние", "1635", ""]],
    ctx: ["VOC ", "в двух словах"], ctxLead: "Голос клиента в одной цифре. По ней продакт понимает, нравится ли клиентам канал банка",
    ctxFacts: [
      ["Метрика", "1–5", "Клиент оценивает канал банка от 1 до 5. VOC считается как средняя оценка, у каждого канала и сегмента свой план"],
      ["Кто смотрит", "Продакты", "Отвечают за B2B‑продукты мобильного и интернет-банка для бизнеса, отдельно по малому, среднему и крупному бизнесу"],
      ["Как было", "Неделя", "Почему VOC упал, продакт узнавал из недельного апдейта, а данные лежали в разных инструментах"],
      ["Как стало", "1 экран", "Метрики, динамика, причины и отзывы вместе. Ответ в день вопроса"],
    ],
    cmp: ["Как продакт ищет причину: ", "было и стало"], cmpLead: "Раньше ответ собирался из таблиц, своих дашбордов и запросов к аналитикам. Теперь продакт идёт по одному экрану сверху вниз",
    asis: ["Как было", "ответ через неделю"], asisNodes: { p: "Продакт", a: "Таблички", b: "Свои дашборды", c: "Запрос аналитику", d: "Выгрузки отзывов", e: "Недельный апдейт" },
    tobe: ["Как стало", "ответ в день вопроса"], tobeSteps: [["Общая метрика", "VOC канала и сегментов к плану"], ["Динамика", "когда началось и не шум ли это"], ["Антидрайверы и события", "что тянет оценку вниз и с чем совпало"], ["Обратная связь", "топ проблем и слова клиентов"]],
    res: ["Исследование ", "стало блоками дашборда"], resLead: "Опросила 19 продактов и поговорила с пятью вглубую. У каждой боли теперь есть свой блок на экране", resAns: "В дашборде",
    resCards: [
      ["Опрос · 10 из 19", "Superset грузится долго", "Продакты скачивали таблицы и фильтровали их в Excel", "Лёгкая страница на готовых расчётах, все каналы на одном экране"],
      ["Опрос · 13 из 19", "Свой срез означает очередь", "Нестандартный вопрос превращался в запрос аналитику и ожидание", "Фильтры по продукту, сегменту, каналу и периоду, срез по ссылке"],
      ["Опрос · 18 из 19", "Общие темы ничего не объясняют", "Конкретику искали вручную, читая сотни отзывов", "Антидрайверы и топ конкретных проблем со словами клиентов"],
      ["Интервью · 4 из 5", "VOC двигает не только продукт", "Оценку сдвигают релизы каналов, смена точки опроса и сбои", "Календарь событий рядом с графиком"],
      ["Интервью · 4 из 5", "Чужие отзывы тянут оценку вниз", "Опрос собирает жалобы на соседние продукты и тарифы", "Отзывы размечены по справочнику проблем"],
      ["Интервью · 3 из 5", "По малой выборке делают выводы", "В крупном бизнесе бывают месяцы почти без оценок", "Статус без тревожного свечения, пока оценок мало"],
    ],
    fb: ["Продакты: ", "красиво, удобно и лучше прошлого инструмента"], fbLead: "Что сказали продакты после релиза", fbWho: "Продакт B2B",
    fbQuotes: [["Ты очень жёсткую штуку протащила. ", "9999999 полезности и комфорта", " относительно прошлого инструмента"], ["Это улучшение процесса работы с VOC ", "для всех команд", ""], ["Ссылка сразу открылась, без кучи авторизаций. ", "Буду пользоваться", ""]],
    proc: ["От исследования ", "до релизов"], procLead: "Семь недель от реальных данных до релиза. Скорость дали ИИ-агенты, надёжность дали правила, тесты и документация, которые растут вместе с кодом",
    procSteps: [["Исследование", "опрос, пять интервью, 12\u00a0инсайтов, роли и сценарии продакта"], ["Макеты", "состав и порядок блоков по сценариям, методика просадки"], ["Разработка", "ТЗ и методика мои, код пишут ИИ-агенты, каждую правку принимаю я"], ["Релизы", "журнал релизов, встречи с продактами и правки по их обратной связи"]],
    states: ["Карточка ", "сама говорит, куда смотреть"], statesLead: "Цвет только у хорошего и плохого. Всё, что в плане, остаётся нейтральным, чтобы глаз не цеплялся",
    stateList: [
      ["in", "В плане", "нейтральное стекло", "Карточка VOC ММБ: 4,92, в плане"],
      ["above", "Выше плана", "зелёный угол", "Карточка VOC СБ: 4,90, выше плана, зелёное свечение в углу"],
      ["below", "Ниже плана", "красный угол", "Карточка VOC СБ: 4,87, ниже плана, красное свечение в углу"],
      ["few", "Мало оценок", "без свечения", "Карточка VOC КИБ: 4,83 по 12 оценкам, статус ниже плана без свечения"],
    ],
    statesNote: "Есть и «Сильно ниже плана» с плотным свечением, в демо-данных такого случая нет",
    flow: ["Увидел просадку, ", "что дальше"], flowLead: "Путь продакта от горящей карточки до причины в одном окне. Пример на синтетических данных",
    sections: ["Главная, карточки метрик", "Главная, главный вывод", "Антидрайверы", "Топ проблем", "Прямая речь", "Календарь событий"],
    chapters: [
      ["Карточка краснеет", "Угол краснеет, когда VOC ниже плана и оценок хватает, чтобы этому верить. На малой выборке статус есть, а свечения нет"],
      ["Главный вывод", "Одна фраза сверху: что случилось и где искать. Её собирает расчёт, сводить цифры вручную не нужно"],
      ["Антидрайвер", "Тема отзывов, которая тянет оценку вниз сильнее обычного. Здесь вход в приложение: 14 % плохих оценок вместо обычных 6 %"],
      ["Что сломалось", "Отзывы размечены по справочнику проблем, поэтому внутри темы видно конкретную поломку"],
      ["Слова клиентов", "Цитаты из отзывов этой категории: продакт слышит проблему так, как её описывает клиент"],
      ["С чем совпало", "Релизы, раскатки, сбои и критические снижения VOC на одной ленте с датами"],
    ],
    m: {
      summary: "VOC СБ ниже плана: клиенты чаще жалуются на вход в приложение",
      trigger: "Вход в приложение", share: "доля в оценках 1–2", was: "обычно",
      cats: [["Не приходит код подтверждения", 41], ["Забыл пароль", 18], ["Вылетает при входе", 12]],
      quotes: ["Третий раз запрашиваю код, а его всё нет", "Код пришёл через десять минут, когда уже не действовал"],
      events: [["14 мая", "Сбой у SMS-провайдера, 2 часа"], ["18 мая", "Раскатка Android 12.4 на 50 %"], ["19 мая", "Критическое снижение VOC"]],
    },
    calc: ["Как отличить просадку ", "от шума"], calcLead: "Тревога должна означать проблему. Иначе продакт перестанет смотреть на красный",
    calcSteps: [
      ["Привычный уровень", "Скользящее окно: средняя всех оценок за последние дни"],
      ["Обычные колебания", "Чем меньше оценок за день, тем шире коридор: одна четвёрка на маленьком дне тревоги не делает"],
      ["Сигнал", "День вышел за коридор, и такое падение случайно почти не бывает. Среди отмеченных снижений случайных меньше 5 %"],
    ],
    chart: { avg: "привычный уровень", band: "обычные колебания", small: "мало оценок: в коридоре", crit: "критическое снижение", aria: "Дневной VOC, скользящее среднее и коридор обычных колебаний" },
    quality: ["Качество ", "без ручного чтения кода"], qualityLead: "Код пишут ИИ-агенты, а я задаю исследование, методику расчётов, ТЗ и принимаю каждую правку. Ошибку ловят проверки, а не глаза",
    qualityFacts: [["8 слоёв", "в коде, тест их порядка роняет сборку при нарушении"], ["Одно ядро", "все цифры считает одно место, экраны только показывают"], ["Синтетика", "агенты работают на выдуманных данных, реальные выгрузки в Claude не уходят"], ["Проверка", "каждое слияние убеждается, что реальных данных в репозитории нет"], ["Правила", "агенты работают по записанным правилам, найденная на ревью ошибка становится новым правилом или тестом"], ["Документация", "README, журнал релизов и описание коммита обновляются в том же изменении, что и код"]],
    stack: "Стек: расчёты и сборка данных на Python, интерфейс на JavaScript без фреймворка, графики своим SVG, десктоп на pywebview",
    sg: ["Совет продакту приходит ", "до просадки VOC"], sgLead: "CX-Suggest вырос из расчётов дашборда. Просадку, антидрайверы и потерю VOC он превращает в карточку-совет, а продакт за секунду решает: в бэклог или мимо",
    sgFacts: [["Карточка вместо отчёта", "проблема, охват, потеря VOC и что сделать"], ["Решение за секунду", "в бэклог или мимо, как в тиндере"], ["Ушло в продукт", "интерфейс и расчёты прототипа живут в саджесте в почте"]],
    reuse: ["Движок расчётов стал ", "основой для других инструментов"], reuseLead: "Расчёты и графики дашборда оказались полезны не только ему",
    reuseNodes: [["Дашборд VOC", "расчёты и визуализация"], ["CX-Suggest", "прототип: подсказывает продакту, что поправить, до просадки VOC"], ["Инцидент-менеджмент", "коллеги переиспользовали расчёты и графики в виджетах и алертах. Это их проект"]],
  },
  en: {
    back: "Portfolio", title: "VOC dashboard", accent: "for product managers",
    lead: "A product manager learns why VOC changed on the day they ask, not after a weekly update. I designed it from scratch and shipped it with AI agents",
    alt: "VOC dashboard: channel and segment scores against plan, the key finding, weekly trends and an events calendar",
    demo: "Open the live demo", itogi: "Results 2026", journal: "Project log", synth: "All data on this page is synthetic",
    stats: [["product managers surveyed, plus 5 interviews", "19", "", true], ["from real data to release", "7", "wks"], ["instead of a week’s wait for a VOC answer", "1", "day", true], ["automated tests on every merge", "1635", ""]],
    ctx: ["VOC ", "in a nutshell"], ctxLead: "The customer’s voice in one number. It tells a product manager whether customers like a bank channel",
    ctxFacts: [
      ["Metric", "1–5", "Customers rate a bank channel from 1 to 5. VOC is the average score, and every channel and segment has its own plan"],
      ["Who reads it", "PMs", "Of the B2B mobile and internet bank, split by small, mid-sized and corporate clients"],
      ["Before", "A week", "PMs learned why VOC fell from a weekly update, with the data spread across different tools"],
      ["After", "1 screen", "Metrics, trends, causes and reviews together. An answer on the day you ask"],
    ],
    cmp: ["How a PM finds the cause: ", "before and after"], cmpLead: "The answer used to be pieced together from spreadsheets, home-made dashboards and requests to analysts. Now the PM reads one screen top to bottom",
    asis: ["Before", "an answer in a week"], asisNodes: { p: "PM", a: "Spreadsheets", b: "Own dashboards", c: "Ask an analyst", d: "Review exports", e: "Weekly update" },
    tobe: ["After", "an answer the same day"], tobeSteps: [["Overall metric", "channel and segment VOC against plan"], ["Trend", "when it started and whether it’s noise"], ["Antidrivers and events", "what drags the score down and what it coincided with"], ["Feedback", "top problems and customers’ words"]],
    res: ["The research ", "became dashboard blocks"], resLead: "I surveyed 19 product managers and interviewed five in depth. Every pain now has its own block on the screen", resAns: "In the dashboard",
    resCards: [
      ["Survey · 10 of 19", "Superset is slow", "PMs downloaded tables and filtered them in Excel", "A light page on precomputed data, every channel on one screen"],
      ["Survey · 13 of 19", "A custom slice means a queue", "Any unusual question became a request to an analyst and a wait", "Filters by product, segment, channel and period, a slice by link"],
      ["Survey · 18 of 19", "Broad topics explain nothing", "Specifics were found by reading hundreds of reviews by hand", "Antidrivers and the top concrete problems in customers’ words"],
      ["Interviews · 4 of 5", "It isn’t only the product that moves VOC", "Channel releases, a new survey trigger and outages shift the score", "An events calendar next to the chart"],
      ["Interviews · 4 of 5", "Other teams’ reviews drag the score down", "The survey collects complaints about neighbouring products and fees", "Reviews are tagged with a problem catalogue"],
      ["Interviews · 3 of 5", "Conclusions from tiny samples", "Large business can go months with almost no scores", "A status without the alarm glow while scores are few"],
    ],
    fb: ["Product managers: ", "good-looking, handy and better than the old tool"], fbLead: "What product managers said after the release", fbWho: "B2B product manager",
    fbQuotes: [["You pushed through a seriously tough thing. ", "9999999 times more useful and comfortable", " than the old tool"], ["This improves how ", "every team", " works with VOC"], ["The link just opened, no pile of logins. ", "I’ll use it", ""]],
    proc: ["From research ", "to releases"], procLead: "Seven weeks from real data to release. AI agents brought the speed; rules, tests and docs that grow with the code brought the reliability",
    procSteps: [["Research", "a survey, five interviews, 12\u00a0insights, PM roles and scenarios"], ["Mockups", "which blocks and in what order, by scenario; the drop method"], ["Build", "I own the specs and the method, AI agents write the code, I accept every change"], ["Releases", "a release log, meetings with PMs and fixes from their feedback"]],
    states: ["The card ", "tells you where to look"], statesLead: "Only good and bad get colour. Everything on plan stays neutral, so the eye moves on",
    stateList: [
      ["in", "On plan", "neutral glass", "Small business VOC card: 4.92, on plan"],
      ["above", "Above plan", "green corner", "Mid-sized business VOC card: 4.90, above plan, green glow in the corner"],
      ["below", "Below plan", "red corner", "Mid-sized business VOC card: 4.87, below plan, red glow in the corner"],
      ["few", "Few ratings", "no glow", "Corporate VOC card: 4.83 from 12 ratings, below plan without a glow"],
    ],
    statesNote: "There is also “Far below plan” with a denser glow; the demo data has no such case",
    flow: ["Saw a drop, ", "now what"], flowLead: "A product manager’s path from a red card to the cause, in one window. Synthetic example",
    sections: ["Home, metric cards", "Home, key finding", "Antidrivers", "Top problems", "Verbatim", "Events calendar"],
    chapters: [
      ["The card turns red", "The corner turns red when VOC is below plan and there are enough ratings to trust it. On a small sample the status shows without a glow"],
      ["Key finding", "One sentence on top: what happened and where to look. The calculation writes it, no manual number crunching"],
      ["Antidriver", "A review topic that drags the score down more than usual. Here it’s signing in: 14 % of low ratings instead of the usual 6 %"],
      ["What broke", "Reviews are tagged against a catalogue of problems, so inside the topic you see the exact failure"],
      ["Customers’ words", "Quotes from reviews in this category: the PM hears the problem the way the customer puts it"],
      ["What it coincided with", "Releases, rollouts, outages and critical VOC drops on one dated timeline"],
    ],
    m: {
      summary: "Mid-sized business VOC is below plan: more complaints about signing in",
      trigger: "Signing in", share: "share of 1–2 scores", was: "usually",
      cats: [["Confirmation code doesn’t arrive", 41], ["Forgot password", 18], ["Crashes on sign-in", 12]],
      quotes: ["Third time I’m asking for the code and it’s still not here", "The code came ten minutes later, when it had already expired"],
      events: [["May 14", "SMS provider outage, 2 hours"], ["May 18", "Android 12.4 rollout to 50%"], ["May 19", "Critical VOC drop"]],
    },
    calc: ["Telling a drop ", "from noise"], calcLead: "An alarm has to mean a problem. Otherwise people stop looking at red",
    calcSteps: [
      ["Usual level", "A rolling window: the average of all scores over recent days"],
      ["Normal swings", "The fewer scores a day has, the wider the band: one 4 on a quiet day is not an alarm"],
      ["Signal", "The day leaves the band, and a drop like that almost never happens by chance. Under 5% of flagged drops are false"],
    ],
    chart: { avg: "usual level", band: "normal swings", small: "few scores: inside the band", crit: "critical drop", aria: "Daily VOC, rolling average and the band of normal swings" },
    quality: ["Quality ", "without reading the code by hand"], qualityLead: "AI agents write the code. I own the research, the calculation method, the specs and the review of every change. Checks catch mistakes, not eyes",
    qualityFacts: [["8 layers", "in the code; a test of their order fails the build"], ["One core", "every number is computed in one place, screens only show it"], ["Synthetic", "agents work on made-up data, real exports never reach Claude"], ["Check", "every merge verifies there is no real data in the repo"], ["Rules", "agents follow written rules; a mistake caught in review becomes a new rule or test"], ["Docs", "the README, the release log and the commit message change in the same change as the code"]],
    stack: "Stack: calculations and data build in Python, UI in framework-free JavaScript, hand-made SVG charts, desktop app on pywebview",
    sg: ["A tip reaches the PM ", "before VOC drops"], sgLead: "CX-Suggest grew out of the dashboard’s calculations. It turns a drop, its antidrivers and the VOC at stake into a tip card, and the PM decides in a second: backlog or pass",
    sgFacts: [["A card, not a report", "the problem, its reach, the VOC at stake and what to do"], ["A decision in a second", "backlog or pass, like a dating app"], ["Shipped", "the prototype’s UI and calculations live in the email digest"]],
    reuse: ["The calculation engine became ", "a base for other tools"], reuseLead: "The dashboard’s calculations and charts turned out useful beyond it",
    reuseNodes: [["VOC dashboard", "calculations and charts"], ["CX-Suggest", "prototype: tells a product manager what to fix before VOC drops"], ["Incident management", "colleagues reused the calculations and charts in widgets and alerts. Their project"]],
  },
};
const t = T[lang];
document.title = `${t.title} — ${lang === "en" ? "Anna Belova" : "Анна Белова"}`;
const tr = (s) => (lang === "en" && EN[s]) || s;
const head = ([a, b], lead) => `<h2 class="case__title">${nbsp(a)}<span class="accent">${nbsp(b)}</span></h2>${lead ? `<p class="case__summary">${nbsp(lead)}</p>` : ""}`;
const rv = (i) => `reveal" style="--i:${i}`;

// t.stats waits for the shared stat-card component of the portfolio main page
const SHOTS = "../assets/alfa/states/";
const shot = (kind, alt) => ["dark", "light"].map((theme) => `<img class="shot--${theme}" src="${SHOTS}${kind}-${theme}.webp" width="1186" height="784" alt="${alt}" loading="lazy" decoding="async">`).join("");
const states = t.stateList.map(([kind, name, look, alt], i) => `<figure class="state ${rv(i)}">${shot(kind, alt)}<figcaption><b>${name}</b> · ${look}</figcaption></figure>`).join("");

const m = t.m;
const mocks = [
  `<div class="mock-shot">${shot("below", t.stateList[2][3])}</div>`,
  `<div class="mock summary"><p>${nbsp(m.summary)}</p></div>`,
  `<div class="mock"><div class="mrow"><b>${m.trigger}</b><span class="bad">14 %</span></div><div class="bar"><i class="bar__now" style="width:70%"></i><i class="bar__mark" style="left:30%"></i></div><span class="mock-note">${m.share} · ${m.was} 6 %</span></div>`,
  `<div class="mock">${m.cats.map(([n, v], i) => `<div class="mrow"><span>${n}</span><b class="${i ? "" : "bad"}">${v} %</b></div><div class="bar"><i class="${i ? "bar__was" : "bar__now"}" style="width:${v * 2}%"></i></div>`).join("")}</div>`,
  `<div class="mock quotes">${m.quotes.map((q) => `<p><em>«${nbsp(q)}»</em></p>`).join("")}</div>`,
  `<ol class="mock events">${m.events.map(([d, e], i) => `<li class="${i === 2 ? "is-crit" : i === 1 ? "is-hit" : ""}"><span>${d}</span>${nbsp(e)}</li>`).join("")}</ol>`,
];
const chapters = t.chapters.map(([h, s], i) => `<li class="tile ${rv(i % 3)}"><div class="tile__text"><i>${String(i + 1).padStart(2, "0")} · ${t.sections[i]}</i><h3>${nbsp(h)}</h3><p>${nbsp(s)}</p></div>${mocks[i]}</li>`).join("");
const cmp = `<div class="cmp">
  <figure class="scheme scheme--asis ${rv(0)}"><figcaption><b>${t.asis[0]}</b> · ${t.asis[1]}</figcaption>
    <div class="mess"><svg aria-hidden="true"><defs><marker id="mess-head" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M1 1L8 5L1 9"/></marker></defs></svg>${Object.entries(t.asisNodes).map(([k, v]) => `<span class="node${k === "p" ? " node--pm" : ""}" data-k="${k}" style="grid-area:${k}">${v}</span>`).join("")}</div></figure>
  <figure class="scheme ${rv(1)}"><figcaption><b>${t.tobe[0]}</b> · ${t.tobe[1]}</figcaption>
    <ol class="path">${t.tobeSteps.map(([h, s]) => `<li><b>${h}</b><span>${nbsp(s)}</span></li>`).join("")}</ol></figure></div>`;
const ctxFacts = t.ctxFacts.map(([k, v, s], i) => `<li class="${rv(i)}"><i class="facts__k">${k}</i><b>${v}</b><span>${nbsp(s)}</span></li>`).join("");

const app = document.getElementById("app");
app.innerHTML = `
  <header class="block bio voc-head">
    <div class="actions voc-bar"><a class="action action--ghost" href="../">← ${t.back}</a><span class="voc-space"></span>
      <div class="lang-switch">${["ru", "en"].map((l) => `<a class="lang-switch__opt" lang="${l}" href="${l === "en" ? "?lang=en" : "./"}"${l === lang ? ' aria-current="true"' : ""}>${l.toUpperCase()}</a>`).join("")}</div></div>
    <h1><span class="bio__name">${t.title}</span> <span class="bio__role">${t.accent}</span></h1>
    <p class="bio__text">${nbsp(t.lead)}</p>
    <a class="voc-shot ${rv(1)}" href="${DEMO}" target="_blank" rel="noopener"><img src="../assets/alfa/dashboard.webp" width="2160" height="1755" alt="${t.alt}"></a>
    <p class="voc-links"><a class="text-link text-link--out" href="${DEMO}" target="_blank" rel="noopener">${t.demo}</a><a class="text-link text-link--out" href="${ITOGI}" target="_blank" rel="noopener">${t.itogi}</a><a class="text-link text-link--out" href="${JOURNAL}" target="_blank" rel="noopener">${t.journal}</a><span>${t.synth}</span></p>
    <div class="stats-slot"></div>
  </header>
  <section class="block case">${head(t.ctx, t.ctxLead)}<ul class="facts ctx">${ctxFacts}</ul></section>
  <section class="block case">${head(t.res, t.resLead)}<ul class="facts res">${t.resCards.map(([k, h, s, a], i) => `<li class="${rv(i % 3)}"><i class="facts__k">${k}</i><b>${nbsp(h)}</b><span>${nbsp(s)}</span><p class="res__ans"><i>${t.resAns}</i>${nbsp(a)}</p></li>`).join("")}</ul></section>
  <section class="block case">${head(t.cmp, t.cmpLead)}${cmp}</section>
  <section class="block case">${head(t.states, t.statesLead)}<div class="states">${states}</div><p class="states-note">${nbsp(t.statesNote)}</p></section>
  <section class="block case">${head(t.flow, t.flowLead)}<ol class="tiles">${chapters}</ol></section>
  <section class="block case">${head(t.fb, t.fbLead)}<div class="fb">${t.fbQuotes.map(([a, em, z], i) => `<figure class="${rv(i)}"><blockquote>«${nbsp(a)}<em>${nbsp(em)}</em>${nbsp(z)}»</blockquote><figcaption>${t.fbWho}</figcaption></figure>`).join("")}</div></section>
  <section class="block case">${head(t.calc, t.calcLead)}
    <div class="calc"><div class="fig ${rv(0)}"><svg role="img" aria-label="${t.chart.aria}"></svg>
      <ul class="fig__legend"><li><i class="k-avg"></i>${t.chart.avg}</li><li><i class="k-band"></i>${t.chart.band}</li><li><i class="k-small"></i>${t.chart.small}</li><li><i class="k-crit"></i>${t.chart.crit}</li></ul></div>
      <ol class="calc__steps">${t.calcSteps.map(([h, s], i) => `<li class="${rv(i + 1)}"><b>${h}</b>${nbsp(s)}</li>`).join("")}</ol></div></section>
  <section class="block case">${head(t.proc, t.procLead)}<ol class="facts proc">${t.procSteps.map(([h, s], i) => `<li class="${rv(i)}"><i class="facts__k">${String(i + 1).padStart(2, "0")}</i><b>${h}</b><span>${nbsp(s)}</span></li>`).join("")}</ol></section>
  <section class="block case">${head(t.quality, t.qualityLead)}
    <ul class="facts quality">${t.qualityFacts.map(([v, s], i) => `<li class="${rv(i)}"><b>${v}</b><span>${nbsp(s)}</span></li>`).join("")}</ul>
    <p class="stack">${nbsp(t.stack)}</p></section>
  <section class="block case">${head(t.sg, t.sgLead)}
    <div class="sg"><div class="sg-app ${rv(0)}"></div><ul class="facts sg-facts">${t.sgFacts.map(([v, s], i) => `<li class="${rv(i + 1)}"><b>${v}</b><span>${nbsp(s)}</span></li>`).join("")}</ul></div></section>
  <section class="block case">${head(t.reuse, t.reuseLead)}
    <div class="reuse"><div class="rnode rnode--src ${rv(0)}"><b>${t.reuseNodes[0][0]}</b><span>${t.reuseNodes[0][1]}</span></div><span class="rarrow" aria-hidden="true"></span>
      <div class="rnodes">${t.reuseNodes.slice(1).map(([h, s], i) => `<div class="rnode ${rv(i + 1)}"><b>${h}</b><span>${nbsp(s)}</span></div>`).join("")}</div></div></section>
  <footer class="footer"><h2 class="footer__title">${tr(bio.contactTitle)}</h2></footer>`;
app.querySelector(".voc-bar").append(document.getElementById("theme-toggle"));
app.querySelector(".footer").append(buildActions(bio.actions.map((a) => ({ ...a, label: tr(a.label), href: a.href === "cv.html" ? `../cv.html${lang === "en" ? "?lang=en" : ""}` : a.href }))));
initTheme();
mountSuggest(app.querySelector(".sg-app"), lang);

// Daily VOC and number of scores; day 8 is a quiet day, days 22–23 the real drop
const DAYS = [[4.81, 140], [4.78, 150], [4.80, 130], [4.77, 160], [4.82, 120], [4.79, 145], [4.76, 150], [4.80, 135], [4.58, 12], [4.79, 140],
  [4.81, 150], [4.78, 155], [4.77, 140], [4.80, 130], [4.79, 150], [4.82, 145], [4.78, 160], [4.80, 150], [4.77, 140], [4.79, 135], [4.78, 150], [4.74, 160], [4.63, 175], [4.62, 180]];
const SD = 0.45, Z = 2.33, AVG_WIN = 7;
const fmt = (v) => (lang === "en" ? v.toFixed(2) : v.toFixed(2).replace(".", ","));
{
  const svg = app.querySelector(".fig svg");
  const avg = DAYS.map((_, i) => { const w = DAYS.slice(Math.max(0, i - AVG_WIN), i).filter(([, n]) => n > 30); return w.length ? w.reduce((s, [v]) => s + v, 0) / w.length : DAYS[0][0]; });
  const hw = DAYS.map(([, n]) => Math.min(0.24, (Z * SD) / Math.sqrt(n)));
  const draw = () => {
    const W = svg.clientWidth, H = svg.clientHeight, narrow = W < 520, P = { l: narrow ? 8 : 44, r: 12, t: 24, b: 30 };
    const x = (i) => P.l + (i / (DAYS.length - 1)) * (W - P.l - P.r), y = (v) => P.t + ((5.06 - v) / 0.58) * (H - P.t - P.b);
    const line = (pts) => pts.map(([a, b], i) => `${i ? "L" : "M"}${a.toFixed(1)} ${b.toFixed(1)}`).join("");
    const band = line(avg.map((a, i) => [x(i), y(a + hw[i])])) + line(avg.map((a, i) => [x(i), y(a - hw[i])]).reverse()).replace("M", "L") + "Z";
    const ticks = narrow ? "" : [4.6, 4.7, 4.8].map((v) => `<line class="grid" x1="${P.l}" x2="${W - P.r}" y1="${y(v)}" y2="${y(v)}"/><text class="tick" x="${P.l - 8}" y="${y(v) + 4}">${fmt(v)}</text>`).join("");
    const out = (i) => DAYS[i][0] < avg[i] - hw[i];
    const dots = DAYS.map(([v], i) => `<circle class="dot${out(i) ? " dot--crit" : i === 8 ? " dot--small" : ""}" cx="${x(i)}" cy="${y(v)}" r="${out(i) || i === 8 ? 5 : 3}"/>`).join("");
    const c = t.chart, lx = (i, anchor) => `x="${x(i)}" text-anchor="${anchor}"`;
    svg.innerHTML = `${ticks}<path class="band" d="${band}"/><path class="avg" d="${line(avg.map((a, i) => [x(i), y(a)]))}"/>
      <path class="voc" d="${line(DAYS.map(([v], i) => [x(i), y(v)]))}"/>${dots}
      ${narrow ? "" : `<text class="lbl" ${lx(8, "middle")} y="${y(DAYS[8][0]) + 22}">${c.small}</text>
      <text class="lbl lbl--crit" ${lx(23, "end")} y="${y(DAYS[23][0]) + 24}">${c.crit}</text>`}`;
  };
  const ro = new ResizeObserver(draw);
  ro.observe(svg);
}

// the "before" tangle: curved arrows between the real positions of the nodes, redrawn on resize
{
  const mess = app.querySelector(".mess"), svg = mess.querySelector("svg");
  const EDGES = [["p", "a", 0.3], ["a", "p", 0.3], ["p", "b", -0.25], ["b", "d", 0.3], ["c", "p", 0.3], ["c", "a", -0.35], ["p", "d", 0.25], ["d", "e", 0.3], ["e", "p", 0.35], ["c", "e", -0.3], ["a", "b", 0.2], ["b", "c", 0.12]];
  const draw = () => {
    const box = mess.getBoundingClientRect();
    const rect = (k) => { const r = mess.querySelector(`[data-k="${k}"]`).getBoundingClientRect(); return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2, hw: r.width / 2 + 4, hh: r.height / 2 + 4 }; };
    const exit = (r, dx, dy) => { const t = Math.min(dx ? r.hw / Math.abs(dx) : Infinity, dy ? r.hh / Math.abs(dy) : Infinity); return [r.x + dx * t, r.y + dy * t]; };
    const paths = EDGES.map(([from, to, bend], i) => {
      const a = rect(from), b = rect(to), dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy);
      const cx = (a.x + b.x) / 2 - (dy / len) * len * bend, cy = (a.y + b.y) / 2 + (dx / len) * len * bend;
      const [x1, y1] = exit(a, cx - a.x, cy - a.y), [x2, y2] = exit(b, cx - b.x, cy - b.y);
      return `<path class="edge" style="--i:${i}" pathLength="1" marker-end="url(#mess-head)" d="M${x1.toFixed(1)} ${y1.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}"/>`;
    });
    svg.querySelectorAll(".edge").forEach((p) => p.remove());
    svg.insertAdjacentHTML("beforeend", paths.join(""));
  };
  new ResizeObserver(draw).observe(mess);
}

// masonry: each tile spans as many 4px rows as its content needs, in reading order
{
  const grid = app.querySelector(".tiles");
  const fit = (tile) => { tile.style.gridRowEnd = `span ${Math.ceil((tile.getBoundingClientRect().height + 12) / 4)}`; };
  const ro = new ResizeObserver((entries) => entries.forEach((e) => fit(e.target)));
  grid.querySelectorAll(".tile").forEach((tile) => ro.observe(tile));
}

document.documentElement.classList.add("js");
const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { threshold: 0.12 });
app.querySelectorAll(".block").forEach((b) => io.observe(b));
