import { bio, en as EN } from "../js/data.js";
import { nbsp, buildActions, initTheme } from "../js/shared.js";
import { swapLanguage, onLanguageLink } from "../js/lang-swap.js";

const DEMO = "https://belovaaanya.github.io/voc-dashboard-releases/dashboard/";
const ITOGI = "https://belovaaanya.github.io/itogi-2026/";
const JOURNAL = "https://belovaaanya.github.io/voc-dashboard-releases/journal/";

// All product data on the page is synthetic
const T = {
  ru: {
    back: "Портфолио", title: "Дашборд VOC", accent: "для продактов",
    lead: "Продакт узнаёт, почему изменился VOC, в день вопроса, а не из недельного апдейта. Провела исследование, придумала логику и расчёты, спроектировала интерфейс и довела его до релиза",
    alt: "Дашборд VOC. Оценка канала и сегментов к плану, главный вывод, динамика по неделям и календарь событий",
    app: "Дашборд VOC", demo: "Открыть живое демо", itogi: "Итоги 2026", journal: "Журнал проекта", synth: "Все данные на странице синтетические",
    voc: ["VOC", "это средняя оценка, которую клиенты ставят каналу банка, от 1 до 5. У каждого канала и сегмента свой план"],
    stats: [["продактов в исследовании, плюс 5 интервью", "19", "", true], ["от реальных данных до релиза", "7", "нед"], ["вместо недели ожидания ответа о VOC", "1", "день", true], ["автотестов на каждое слияние", "1635", ""]],
    flow: ["Увидел просадку, ", "что дальше"], flowLead: "Путь продакта от красной карточки до причины на одном экране",
    tour: [
      ["Карточка краснеет", "VOC сегмента СБ ниже плана. Красный угол видно раньше, чем цифру"],
      ["Главный вывод", "Одна фраза называет тему, которая тянет оценку вниз, и подсказывает, где искать"],
      ["Динамика", "График показывает, когда оценка вышла из плана и вернулась ли обратно"],
      ["Календарь событий", "Аварии и раскатки стоят на одной ленте со снижениями. Видно, что совпало по датам"],
    ],
    next: "Дальше", again: "Сначала", tourAria: "Увеличенный фрагмент дашборда",
    deep: ["Внутри темы ", "видно, что сломалось"], deepLead: "Дальше продакт спускается от темы к словам клиентов. Другой пример, тема «Вход в приложение»",
    deepTiles: [
      ["Антидрайверы", "Что тянет вниз", "Тема, на которую жалуются заметно чаще обычного"],
      ["Топ проблем", "Что сломалось", "Отзывы размечены по справочнику проблем, поэтому видна конкретная поломка, а не общая тема"],
      ["Прямая речь", "Что говорят клиенты", "Продакт читает проблему словами клиента и проверяет вывод сам"],
    ],
    m: {
      trigger: "Вход в приложение", share: "доля в оценках 1–2", was: "обычно",
      cats: [["Не приходит код подтверждения", 41], ["Забыл пароль", 18], ["Вылетает при входе", 12]],
      quotes: ["Третий раз запрашиваю код, а его всё нет", "Код пришёл через десять минут, когда уже не действовал"],
    },
    states: ["Карточка ", "сама говорит, куда смотреть"], statesLead: "Цвет только у хорошего и плохого. Всё, что в плане, остаётся нейтральным, чтобы глаз не цеплялся",
    stateList: [
      ["in", "В плане", "нейтральное стекло", "Карточка VOC ММБ, 4,92, в плане"],
      ["above", "Выше плана", "зелёный угол", "Карточка VOC СБ, 4,90, выше плана, зелёное свечение в углу"],
      ["below", "Ниже плана", "красный угол", "Карточка VOC СБ, 4,87, ниже плана, красное свечение в углу"],
      ["few", "Мало оценок", "без свечения", "Карточка VOC КИБ, 4,83 по 12 оценкам, статус ниже плана без свечения"],
    ],
    statesNote: "Есть и «Сильно ниже плана» с плотным свечением, в демо-данных такого случая нет",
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
    quality: ["Качество ", "держится на проверках"], qualityLead: "Логику, методику расчётов и требования продумываю сама. Код пишут ИИ-агенты, каждую правку проверяю сама, а автотесты страхуют",
    qualityFacts: [["Одно ядро", "все цифры считает одно место, экраны только показывают"], ["8 слоёв", "в коде, тест их порядка роняет сборку при нарушении"], ["Синтетика", "агенты работают на выдуманных данных, реальные выгрузки к ним не попадают"], ["Проверка", "каждое слияние убеждается, что реальных данных в репозитории нет"]],
    stack: "Расчёты и сборка данных на Python, интерфейс на JavaScript без фреймворка, графики на SVG, десктоп на pywebview",
    reuse: ["Расчёты стали ", "основой для других инструментов"], reuseLead: "Расчёты и графики дашборда пригодились не только ему",
    reuseNodes: [["Дашборд VOC", "расчёты и визуализация"], ["Прототип подсказок", "советует продакту, что поправить, до просадки VOC"], ["Инцидент-менеджмент", "коллеги переиспользовали расчёты и графики в виджетах и алертах. Это их проект"]],
  },
  en: {
    back: "Portfolio", title: "VOC dashboard", accent: "for product managers",
    lead: "A product manager learns why VOC changed on the day they ask, not from a weekly update. I ran the research, worked out the logic and calculations, designed the interface and took it to release",
    alt: "VOC dashboard. Channel and segment scores against plan, the key finding, weekly trends and an events calendar",
    app: "VOC dashboard", demo: "Open the live demo", itogi: "Results 2026", journal: "Project log", synth: "All data on this page is synthetic, the interface is in Russian",
    voc: ["VOC", "is the average score customers give a bank channel, from 1 to 5. Every channel and segment has its own plan"],
    stats: [["product managers surveyed, plus 5 interviews", "19", "", true], ["from real data to release", "7", "wks"], ["instead of a week’s wait for a VOC answer", "1", "day", true], ["automated tests on every merge", "1635", ""]],
    flow: ["Saw a drop, ", "now what"], flowLead: "A product manager’s path from a red card to the cause, on one screen",
    tour: [
      ["The card turns red", "VOC for mid-sized business is below plan. You notice the red corner before the number"],
      ["Key finding", "One sentence names the topic pulling the score down and hints where to look"],
      ["Trend", "The chart shows when the score left the plan and whether it came back"],
      ["Events calendar", "Outages and rollouts share a timeline with the drops, so matching dates stand out"],
    ],
    next: "Next", again: "Start over", tourAria: "Enlarged part of the dashboard",
    deep: ["Inside a topic ", "you see what broke"], deepLead: "From here the product manager goes from the topic down to customers’ words. A different example, the topic is signing in",
    deepTiles: [
      ["Antidrivers", "What pulls it down", "A topic customers complain about far more than usual"],
      ["Top problems", "What broke", "Reviews are tagged against a catalogue of problems, so you see the exact failure, not a broad topic"],
      ["Verbatim", "What customers say", "The product manager reads the problem in the customer’s words and checks the finding"],
    ],
    m: {
      trigger: "Signing in", share: "share of 1–2 scores", was: "usually",
      cats: [["Confirmation code doesn’t arrive", 41], ["Forgot password", 18], ["Crashes on sign-in", 12]],
      quotes: ["Third time I’m asking for the code and it’s still not here", "The code came ten minutes later, when it had already expired"],
    },
    states: ["The card ", "tells you where to look"], statesLead: "Only good and bad get colour. Everything on plan stays neutral, so the eye moves on",
    stateList: [
      ["in", "On plan", "neutral glass", "Small business VOC card, 4.92, on plan"],
      ["above", "Above plan", "green corner", "Mid-sized business VOC card, 4.90, above plan, green glow in the corner"],
      ["below", "Below plan", "red corner", "Mid-sized business VOC card, 4.87, below plan, red glow in the corner"],
      ["few", "Few ratings", "no glow", "Corporate VOC card, 4.83 from 12 ratings, below plan without a glow"],
    ],
    statesNote: "There is also “Far below plan” with a denser glow; the demo data has no such case",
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
    quality: ["Quality ", "rests on checks"], qualityLead: "I work out the logic, the calculation method and the requirements. AI agents write the code, I check and accept every change, and automated tests back me up",
    qualityFacts: [["One core", "every number is computed in one place, screens only show it"], ["8 layers", "in the code; a test of their order fails the build"], ["Synthetic", "agents work on made-up data, real exports never reach them"], ["Check", "every merge verifies there is no real data in the repo"]],
    stack: "Calculations and data build in Python, UI in framework-free JavaScript, SVG charts, desktop app on pywebview",
    reuse: ["The calculations became ", "a base for other tools"], reuseLead: "The dashboard’s calculations and charts turned out useful beyond it",
    reuseNodes: [["VOC dashboard", "calculations and charts"], ["Tips prototype", "tells a product manager what to fix before VOC drops"], ["Incident management", "colleagues reused the calculations and charts in widgets and alerts. Their project"]],
  },
};
const head = ([a, b], lead) => `<h2 class="case__title">${nbsp(a)}<span class="accent">${nbsp(b)}</span></h2>${lead ? `<p class="case__summary">${nbsp(lead)}</p>` : ""}`;
const rv = (i) => `reveal" style="--i:${i}`;

const SHOTS = "../assets/alfa/states/";
const shot = (kind, alt) => ["dark", "light"].map((theme) => `<img class="shot--${theme}" src="${SHOTS}${kind}-${theme}.webp" width="1186" height="784" alt="${alt}" loading="lazy" decoding="async">`).join("");
// The page in one language, as inert markup: images load only once it is on the page.
function build(lang) {
  const t = T[lang];
  const tr = (s) => (lang === "en" && EN[s]) || s;
  const states = t.stateList.map(([kind, name, look, alt], i) => `<figure class="state ${rv(i)}">${shot(kind, alt)}<figcaption><b>${name}</b> · ${look}</figcaption></figure>`).join("");

  const m = t.m, pct = (v) => (lang === "en" ? `${v}%` : `${v} %`);
  const frame = (label, body, cls = "") => `<div class="app-frame ${cls}"><div class="app-frame__bar"><i></i><i></i><i></i><span>${label}</span></div>${body}</div>`;
  const mocks = [
  `<div class="mock"><div class="mrow"><b>${m.trigger}</b><b class="bad">${pct(14)}</b></div><div class="bar"><i class="bar__now" style="width:70%"></i><i class="bar__mark" style="left:30%"></i></div><span class="mock-note">${m.share} · ${m.was} ${pct(6)}</span></div>`,
  `<div class="mock">${m.cats.map(([n, v], i) => `<div class="mrow"><span>${n}</span><b class="${i ? "" : "bad"}">${pct(v)}</b></div><div class="bar"><i class="${i ? "bar__was" : "bar__now"}" style="width:${v * 2}%"></i></div>`).join("")}</div>`,
  `<div class="mock quotes">${m.quotes.map((q) => `<p>${lang === "en" ? `“${q}”` : `«${nbsp(q)}»`}</p>`).join("")}</div>`,
  ];
  const deep = t.deepTiles.map(([where, h, s], i) => `<li class="deep__tile ${rv(i)}"><h3>${nbsp(h)}</h3><p>${nbsp(s)}</p>${frame(where, mocks[i])}</li>`).join("");
  const tour = `<div class="tour ${rv(0)}">
    ${frame(t.app, `<div class="tour__view" role="img" aria-label="${t.tourAria}"><div class="tour__canvas"><img src="../assets/alfa/dashboard.webp" width="2160" height="1755" alt="" loading="lazy" decoding="async"><span class="tour__hole"></span></div></div>`)}
    <div class="tour__side"><ol class="tour__steps">${t.tour.map(([h, s], i) => `<li><button type="button" class="tour__step"><i>${i + 1}</i><span><b>${nbsp(h)}</b><span>${nbsp(s)}</span></span></button></li>`).join("")}</ol>
      <button type="button" class="action action--primary tour__next"><span>${t.next}</span><span>${t.again}</span></button></div></div>`;
  const why = ([a, b]) => `<dl class="why"><div><dt>${t.learned}</dt><dd>${nbsp(a)}</dd></div><div><dt>${t.changed}</dt><dd>${nbsp(b)}</dd></div></dl>`;
  const findings = `<div class="finds ${rv(0)}"><div class="finds__head" aria-hidden="true"><span>${t.learned}</span><span>${t.changed}</span></div><ul>${t.resRows.map(([a, b]) => `<li><p><span class="finds__tag">${t.learned}</span>${nbsp(a)}</p><p><span class="finds__tag">${t.changed}</span>${nbsp(b)}</p></li>`).join("")}</ul></div>`;
  const cmp = `<div class="cmp">
    <figure class="scheme scheme--asis ${rv(0)}"><figcaption><b>${t.asis[0]}</b> · ${t.asis[1]}</figcaption>
      <div class="mess"><svg aria-hidden="true" data-live></svg>${Object.entries(t.asisNodes).map(([k, v]) => `<span class="mess__node${k === "p" ? " mess__node--pm" : ""}" data-k="${k}" style="grid-area:${k}">${v}</span>`).join("")}</div></figure>
    <figure class="scheme ${rv(1)}"><figcaption><b>${t.tobe[0]}</b> · ${t.tobe[1]}</figcaption>
      <ol class="path">${t.tobeSteps.map(([h, s]) => `<li><b>${h}</b><span>${nbsp(s)}</span></li>`).join("")}</ol></figure></div>`;

  const page = document.createElement("template");
  page.innerHTML = `
  <header class="block bio voc-head">
    <div class="actions voc-bar"><a class="action action--ghost" href="../">← ${t.back}</a><span class="voc-space"></span>
      <div class="lang-switch">${["ru", "en"].map((l) => `<a class="lang-switch__opt" lang="${l}" href="${l === "en" ? "?lang=en" : "./"}"${l === lang ? ' aria-current="true"' : ""}>${l.toUpperCase()}</a>`).join("")}</div></div>
    <h1><span class="bio__name">${t.title}</span> <span class="bio__role">${t.accent}</span></h1>
    <p class="bio__text">${nbsp(t.lead)}</p>
    <a class="voc-shot ${rv(1)}" href="${DEMO}" target="_blank" rel="noopener">${frame(t.app, `<img src="../assets/alfa/dashboard.webp" width="2160" height="1755" alt="${t.alt}">`)}</a>
    <p class="voc-links"><a class="text-link text-link--out" href="${DEMO}" target="_blank" rel="noopener">${t.demo}</a><a class="text-link text-link--out" href="${ITOGI}" target="_blank" rel="noopener">${t.itogi}</a><a class="text-link text-link--out" href="${JOURNAL}" target="_blank" rel="noopener">${t.journal}</a><span>${t.synth}</span></p>
    <p class="voc-what"><b>${t.voc[0]}</b> ${nbsp(t.voc[1])}</p>
    <ul class="stats ${rv(2)}">${t.stats.map(([text, value, unit]) => `<li class="stat"><span>${nbsp(text)}</span><b>${value}${unit ? `<small>${unit}</small>` : ""}</b></li>`).join("")}</ul>
  </header>
  <section class="block case">${head(t.flow, t.flowLead)}${tour}</section>
  <section class="block case">${head(t.deep, t.deepLead)}<ol class="deep">${deep}</ol></section>
  <section class="block case">${head(t.states, t.statesLead)}${frame(t.app, `<div class="states">${states}</div>`)}<p class="states-note">${nbsp(t.statesNote)}</p></section>
  <section class="block case">${head(t.res, t.resLead)}${findings}</section>
  <section class="block case">${head(t.cmp, t.cmpLead)}${cmp}${why(t.cmpWhy)}</section>
  <section class="block case">${head(t.calc, t.calcLead)}
    <div class="calc"><div class="fig ${rv(0)}"><svg role="img" data-live></svg>
      <ul class="fig__legend"><li><i class="k-avg"></i>${t.chart.avg}</li><li><i class="k-band"></i>${t.chart.band}</li><li><i class="k-small"></i>${t.chart.small}</li><li><i class="k-crit"></i>${t.chart.crit}</li></ul></div>
      <ol class="calc__steps">${t.calcSteps.map(([h, s], i) => `<li class="${rv(i + 1)}"><b>${h}</b>${nbsp(s)}</li>`).join("")}</ol></div>${why(t.calcWhy)}</section>
  <section class="block case">${head(t.quality, t.qualityLead)}
    <ul class="facts">${t.qualityFacts.map(([v, s], i) => `<li class="${rv(i)}"><b>${v}</b><span>${nbsp(s)}</span></li>`).join("")}</ul>
    <p class="stack">${nbsp(t.stack)}</p></section>
  <section class="block case">${head(t.reuse, t.reuseLead)}
    <div class="reuse"><div class="rnode rnode--src ${rv(0)}"><b>${t.reuseNodes[0][0]}</b><span>${t.reuseNodes[0][1]}</span></div><span class="rarrow" aria-hidden="true"></span>
      <div class="rnodes">${t.reuseNodes.slice(1).map(([h, s], i) => `<div class="rnode ${rv(i + 1)}"><b>${h}</b><span>${nbsp(s)}</span></div>`).join("")}</div></div></section>
  <footer class="footer"><h2 class="footer__title">${tr(bio.contactTitle)}</h2></footer>`;
  page.content.querySelector(".footer").append(buildActions(bio.actions.map((a) => ({ ...a, label: tr(a.label), href: a.href === "cv.html" ? `../cv.html${lang === "en" ? "?lang=en" : ""}` : a.href }))));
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

// The guided path: each step zooms the same screenshot to one block. Regions are in screenshot pixels
let showStep;
{
  const REGIONS = [[1185, 276, 446, 294], [1642, 595, 444, 286], [205, 990, 1340, 590], [1570, 1000, 512, 755]], TREND_NARROW = [226, 1140, 760, 440], IMG_W = 2160, IMG_H = 1755;
  const tour = app.querySelector(".tour"), view = tour.querySelector(".tour__view"), canvas = tour.querySelector(".tour__canvas"), hole = tour.querySelector(".tour__hole");
  const steps = [...tour.querySelectorAll(".tour__step")], next = tour.querySelector(".tour__next");
  let step = 0;
  showStep = (to = step) => {
    step = to;
    const W = view.clientWidth, [x, y, w, h] = step === 2 && W < 520 ? TREND_NARROW : REGIONS[step], H = view.clientHeight, unit = W / IMG_W;
    const scale = Math.max(1, Math.min(3.2, (0.86 * W) / (w * unit), (0.84 * H) / (h * unit)));
    const shift = (size, full, start, length) => Math.min(0, Math.max(size - full * unit * scale, size / 2 - (start + length / 2) * unit * scale));
    canvas.style.transform = `translate(${shift(W, IMG_W, x, w)}px, ${shift(H, IMG_H, y, h)}px) scale(${scale})`;
    hole.style.cssText = `left:${(x / IMG_W) * 100}%;top:${(y / IMG_H) * 100}%;width:${(w / IMG_W) * 100}%;height:${(h / IMG_H) * 100}%`;
    steps.forEach((b, i) => (i === step ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current")));
    next.classList.toggle("is-last", step === steps.length - 1);
  };
  steps.forEach((b, i) => b.addEventListener("click", () => showStep(i)));
  next.addEventListener("click", () => showStep((step + 1) % steps.length));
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
