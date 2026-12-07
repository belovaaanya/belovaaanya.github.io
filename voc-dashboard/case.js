import { bio, en as EN } from "../js/data.js";
import { nbsp, buildActions, initTheme } from "../js/shared.js";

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
    states: ["Карточка ", "сама говорит, куда смотреть"], statesLead: "Цвет только у хорошего и плохого. Всё, что в плане, остаётся нейтральным, чтобы глаз не цеплялся",
    plan: "план", card: "VOC сегмента",
    stateList: [
      ["in", "В плане", "4,77", "+0,01", "Нейтральное стекло: вмешиваться не нужно, взгляд идёт дальше"],
      ["up", "Выше плана", "4,84", "+0,08", "Зелёный угол: видно, что сработало и что стоит повторить"],
      ["down", "Ниже плана", "4,71", "−0,05", "Мягкий красный: отклонение в пределах обычных колебаний, наблюдать"],
      ["crit", "Критическое снижение", "4,62", "−0,14", "Плотный красный и бейдж: падение не похоже на шум, начинать с этой карточки"],
    ],
    flow: ["Увидел просадку, ", "что дальше"], flowLead: "Путь продакта от горящей карточки до причины в одном окне. Пример на синтетических данных",
    sections: ["Главная, карточки метрик", "Главная, главный вывод", "Антидрайверы", "Топ проблем", "Прямая речь", "Календарь событий"],
    chapters: [
      ["Карточка канала горит", "VOC АБМ ниже плана, бейдж «Критично»"],
      ["Главный вывод", "Одна фраза сверху: что случилось и где искать"],
      ["Антидрайвер или триггер", "Какая тема тянет оценку вниз сильнее обычного"],
      ["Категория проблемы", "Внутри темы видно, что именно сломалось"],
      ["Цитаты клиентов", "Слова клиентов подтверждают категорию"],
      ["Версия или раскатка", "Календарь событий показывает, с чем совпало"],
    ],
    m: {
      channel: "VOC АБМ", crit: "Критично", week: "2-я неделя подряд",
      summary: "VOC АБМ ниже плана вторую неделю: клиенты чаще жалуются на вход в приложение",
      trigger: "Вход в приложение", share: "доля в оценках 1–2", was: "обычно",
      cats: [["Не приходит код подтверждения", 41], ["Забыл пароль", 18], ["Вылетает при входе", 12]],
      quotes: ["Третий раз запрашиваю код, а его всё нет", "Код пришёл через десять минут, когда уже не действовал"],
      events: [["14 мая", "Сбой у SMS-провайдера, 2 часа"], ["18 мая", "Раскатка Android 12.4 на 50 %"], ["19 мая", "Критическое снижение VOC"]],
    },
    calc: ["Как отличить просадку ", "от шума"], calcLead: "Тревога должна означать проблему. Иначе продакт перестанет смотреть на красный",
    calcSteps: [
      ["Привычный уровень", "Скользящее окно: средняя всех оценок за последние дни"],
      ["Обычные колебания", "Чем меньше оценок за день, тем шире коридор: одна четвёрка на маленьком дне тревоги не делает"],
      ["Сигнал", "День вышел за коридор, и такое падение случайно почти не бывает. Среди отмеченных снижений случайных меньше 5 %"],
    ],
    chart: { avg: "привычный уровень", band: "обычные колебания", small: "мало оценок: в коридоре", crit: "критическое снижение", aria: "Дневной VOC, скользящее среднее и коридор обычных колебаний" },
    quality: ["Качество ", "без ручного чтения кода"], qualityLead: "Код пишут ИИ-агенты, а я задаю исследование, методику расчётов, ТЗ и принимаю каждую правку. Ошибку ловят проверки, а не глаза",
    qualityFacts: [["8 слоёв", "в коде, тест их порядка роняет сборку при нарушении"], ["Одно ядро", "все цифры считает одно место, экраны только показывают"], ["Синтетика", "агенты работают на выдуманных данных, реальные выгрузки в Claude не уходят"], ["Проверка", "каждое слияние убеждается, что реальных данных в репозитории нет"]],
    stack: "Стек: расчёты и сборка данных на Python, интерфейс на JavaScript без фреймворка, графики своим SVG, десктоп на pywebview",
    reuse: ["Движок расчётов стал ", "основой для других инструментов"], reuseLead: "Расчёты и графики дашборда оказались полезны не только ему",
    reuseNodes: [["Дашборд VOC", "расчёты и визуализация"], ["CX-Suggest", "прототип: подсказывает продакту, что поправить, до просадки VOC"], ["Инцидент-менеджмент", "коллеги переиспользовали расчёты и графики в виджетах и алертах. Это их проект"]],
  },
  en: {
    back: "Portfolio", title: "VOC dashboard", accent: "for product managers",
    lead: "A product manager learns why VOC changed on the day they ask, not after a weekly update. I designed it from scratch and shipped it with AI agents",
    alt: "VOC dashboard: channel and segment scores against plan, the key finding, weekly trends and an events calendar",
    demo: "Open the live demo", itogi: "Results 2026", journal: "Project log", synth: "All data on this page is synthetic",
    stats: [["product managers surveyed, plus 5 interviews", "19", "", true], ["from real data to release", "7", "wks"], ["instead of a week’s wait for a VOC answer", "1", "day", true], ["automated tests on every merge", "1635", ""]],
    states: ["The card ", "tells you where to look"], statesLead: "Only good and bad get colour. Everything on plan stays neutral, so the eye moves on",
    plan: "plan", card: "Segment VOC",
    stateList: [
      ["in", "On plan", "4.77", "+0.01", "Neutral glass: nothing to do, the eye moves on"],
      ["up", "Above plan", "4.84", "+0.08", "Green corner: something worked and is worth repeating"],
      ["down", "Below plan", "4.71", "−0.05", "Soft red: within normal swings, keep watching"],
      ["crit", "Critical drop", "4.62", "−0.14", "Dense red and a badge: this isn’t noise, start here"],
    ],
    flow: ["Saw a drop, ", "now what"], flowLead: "A product manager’s path from a red card to the cause, in one window. Synthetic example",
    sections: ["Home, metric cards", "Home, key finding", "Antidrivers", "Top problems", "Verbatim", "Events calendar"],
    chapters: [
      ["The channel card turns red", "Mobile VOC below plan, “Critical” badge"],
      ["Key finding", "One sentence on top: what happened and where to look"],
      ["Antidriver or trigger", "Which topic pulls the score down more than usual"],
      ["Problem category", "Inside the topic: what exactly broke"],
      ["Customer quotes", "Customers’ words confirm the category"],
      ["Release or rollout", "The events calendar shows what it coincided with"],
    ],
    m: {
      channel: "Mobile VOC", crit: "Critical", week: "2nd week in a row",
      summary: "Mobile VOC is below plan for the second week: more complaints about signing in",
      trigger: "Signing in", share: "share of 1–2 scores", was: "usually",
      cats: [["Confirmation code doesn’t arrive", 41], ["Forgot password", 18], ["Crashes on sign-in", 12]],
      quotes: ["Third time I’m asking for the code and it’s still not here", "The code came ten minutes later, when it had already expired"],
      events: [["May 14", "SMS provider outage, 2 hours"], ["May 18", "Android 12.4 rollout to 50%"], ["May 19", "Critical VOC drop"]],
    },
    calc: ["Telling a drop ", "from noise"], calcLead: "An alarm has to mean a problem. Otherwise people stop looking at red",
    calcSteps: [
      ["Usual level", "A rolling window: the average of all scores over recent days"],
      ["Normal swings", "The fewer scores a day has, the wider the band: one 4 on a quiet day is not an alarm"],
      ["Signal", "The day leaves the band, and a drop like that almost never happens by chance. Under 5% of flagged drops are false"],
    ],
    chart: { avg: "usual level", band: "normal swings", small: "few scores: inside the band", crit: "critical drop", aria: "Daily VOC, rolling average and the band of normal swings" },
    quality: ["Quality ", "without reading the code by hand"], qualityLead: "AI agents write the code. I own the research, the calculation method, the specs and the review of every change. Checks catch mistakes, not eyes",
    qualityFacts: [["8 layers", "in the code; a test of their order fails the build"], ["One core", "every number is computed in one place, screens only show it"], ["Synthetic", "agents work on made-up data, real exports never reach Claude"], ["Check", "every merge verifies there is no real data in the repo"]],
    stack: "Stack: calculations and data build in Python, UI in framework-free JavaScript, hand-made SVG charts, desktop app on pywebview",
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
const metric = ([kind, name, value, delta], label = t.card) => `<div class="mcard mcard--${kind}">
  <div class="mcard__top"><span>${label}</span>${kind === "crit" ? `<i class="mcard__badge">${t.m.crit}</i>` : `<i class="mcard__tag">${name}</i>`}</div>
  <b class="mcard__value">${value}</b><span class="mcard__plan">${t.plan} ${lang === "en" ? "4.76" : "4,76"} · <em>${delta}</em></span></div>`;
const states = t.stateList.map((s, i) => `<figure class="state ${rv(i)}">${metric(s)}<figcaption><b>${s[1]}</b>${nbsp(s[4])}</figcaption></figure>`).join("");

const m = t.m;
const mocks = [
  `<div class="mock-pair">${metric(["crit", "", ...t.stateList[3].slice(2, 4)], m.channel)}<span class="mock-note">${m.week}</span></div>`,
  `<div class="mock summary"><p>${nbsp(m.summary)}</p></div>`,
  `<div class="mock"><div class="mrow"><b>${m.trigger}</b><span class="bad">14 %</span></div><div class="bar"><i class="bar__now" style="width:70%"></i><i class="bar__mark" style="left:30%"></i></div><span class="mock-note">${m.share} · ${m.was} 6 %</span></div>`,
  `<div class="mock">${m.cats.map(([n, v], i) => `<div class="mrow"><span>${n}</span><b class="${i ? "" : "bad"}">${v} %</b></div><div class="bar"><i class="${i ? "bar__was" : "bar__now"}" style="width:${v * 2}%"></i></div>`).join("")}</div>`,
  `<div class="mock quotes">${m.quotes.map((q) => `<p><em>«${nbsp(q)}»</em></p>`).join("")}</div>`,
  `<ol class="mock events">${m.events.map(([d, e], i) => `<li class="${i === 2 ? "is-crit" : i === 1 ? "is-hit" : ""}"><span>${d}</span>${nbsp(e)}</li>`).join("")}</ol>`,
];
const chapters = t.chapters.map(([h, s], i) => `<li class="chapter ${rv(i % 2)}"><div class="chapter__text"><i>${String(i + 1).padStart(2, "0")} · ${t.sections[i]}</i><h3>${nbsp(h)}</h3><p>${nbsp(s)}</p></div>${mocks[i]}</li>`).join("");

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
  <section class="block case">${head(t.states, t.statesLead)}<div class="states">${states}</div></section>
  <section class="block case">${head(t.flow, t.flowLead)}<ol class="chapters">${chapters}</ol></section>
  <section class="block case">${head(t.calc, t.calcLead)}
    <div class="calc"><div class="fig ${rv(0)}"><svg role="img" aria-label="${t.chart.aria}"></svg>
      <ul class="fig__legend"><li><i class="k-avg"></i>${t.chart.avg}</li><li><i class="k-band"></i>${t.chart.band}</li><li><i class="k-small"></i>${t.chart.small}</li><li><i class="k-crit"></i>${t.chart.crit}</li></ul></div>
      <ol class="calc__steps">${t.calcSteps.map(([h, s], i) => `<li class="${rv(i + 1)}"><b>${h}</b>${nbsp(s)}</li>`).join("")}</ol></div></section>
  <section class="block case">${head(t.quality, t.qualityLead)}
    <ul class="facts">${t.qualityFacts.map(([v, s], i) => `<li class="${rv(i)}"><b>${v}</b><span>${nbsp(s)}</span></li>`).join("")}</ul>
    <p class="stack">${nbsp(t.stack)}</p></section>
  <section class="block case">${head(t.reuse, t.reuseLead)}
    <div class="reuse"><div class="rnode rnode--src ${rv(0)}"><b>${t.reuseNodes[0][0]}</b><span>${t.reuseNodes[0][1]}</span></div><span class="rarrow" aria-hidden="true"></span>
      <div class="rnodes">${t.reuseNodes.slice(1).map(([h, s], i) => `<div class="rnode ${rv(i + 1)}"><b>${h}</b><span>${nbsp(s)}</span></div>`).join("")}</div></div></section>
  <footer class="footer"><h2 class="footer__title">${tr(bio.contactTitle)}</h2></footer>`;
app.querySelector(".voc-bar").append(document.getElementById("theme-toggle"));
app.querySelector(".footer").append(buildActions(bio.actions.map((a) => ({ ...a, label: tr(a.label), href: a.href === "cv.html" ? `../cv.html${lang === "en" ? "?lang=en" : ""}` : a.href }))));
initTheme();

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

document.documentElement.classList.add("js");
const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { threshold: 0.12 });
app.querySelectorAll(".block").forEach((b) => io.observe(b));
