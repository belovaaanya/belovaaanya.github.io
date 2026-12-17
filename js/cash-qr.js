import { bio, en as EN } from "./data.js";
import { userFlow, checkFlow } from "./cash-qr-flow.js";
import { nbsp, buildActions, initTheme } from "./shared.js";
import { swapLanguage, onLanguageLink } from "./lang-swap.js";

const T = {
  ru: {
    back: "Портфолио", title: "Снятие наличных", accent: "без карты",
    lead: "Карта дома, а нужны наличные. Приложение создаёт QR на сумму, банкомат его сканирует, владелец подтверждает выдачу на телефоне",
    note: "Нажимайте на экраны или Next. Интерфейс на английском, данные вымышленные", full: "Открыть все сценарии",
    flow: ["От приложения ", "до наличных"], flowLead: "В QR нет денег: сумма в резерве, пока клиент не заберёт наличные, не отменит QR или не пройдут 24 часа",
    lanes: ["Телефон · приложение Plata", "Банкомат Plata"],
    flowLabels: ["отмена или прошло 24 часа: резерв снят", "нет", "пока обслуживает других"],
    flowNodes: ["*Раздел Cash|Главная, счёт|или Payments", "*Счёт|*и сумма", "*Хватает|*денег?", "Нажимает|*Create QR", "*QR готов|24 часа, сумма|в резерве", "*Подносит QR|*к банкомату", "*Ждёт клиента", "Нажимает|*«No card?|*Use QR»", "*Скан|4 проверки", "*Подтверждает|Face ID или|код из SMS", "*Выдача|списание,|затем деньги", "*Успех|*и чек", "*Ждёт|*следующего"],
    legend: ["основной путь", "назад или повтор", "с телефона на банкомат", "проверка", "шаг разобран ниже", "конец"],
    checks: ["Куда ведёт ", "каждая проверка"], no: "нет",
    groups: [["Скан и проверка QR", ["*Сканер ждёт|QR", ["*QR читается?", "Подсказка: ярче|экран, 10–15 см"], ["*QR действует?", "Истёк или отменён:|«Create a new QR»"], ["*Не занят другим|*банкоматом?", "«This QR is|already in use»"], ["*Нет другого|*снятия?", "«Finish at the|other ATM first»"], "!*Закреплён|*за банкоматом"]],
      ["Подтверждение", ["*«Confirm on|*your phone»", ["*Телефон в сети?", "Код из SMS вводят|на банкомате"], ["*Это вы?", "«It wasn’t me»: QR в|блоке, резерв снят"], "*Face ID: 60 секунд|Код из SMS: 2 минуты", ["*Успели вовремя?", "Денег нет,|QR остаётся активным"], "!*Подтверждено"]],
      ["Выдача", ["*Сервер разрешает|резерв → списание", "*«Take your cash»|30 секунд", ["*Вышли все деньги?", "Проверка, затем|чек или возврат"], ["*Забрали за 30 с?", "Купюры уходят назад,|деньги возвращаются"], "!*Чек в приложении|*Банкомат ждёт"]]],
    chaptersTitle: ["Как это работает, ", "по главам"],
    chapters: [
      ["Точка входа", "Снятие лежит рядом с деньгами: на главной и во вкладке платежей", [["home", "Главная"], ["payments", "Платежи"]]],
      ["Создание QR", "Сумма, комиссия и резерв видны до того, как появится QR", [["amount", "Сумма"], ["creating", "Создание"], ["qr", "QR готов"]]],
      ["Где найти созданный QR", "Клиент уходит из приложения, а QR ждёт его на главной и на экране блокировки", [["home-qr", "Главная"], ["lock-screen", "Экран блокировки"], ["qr-list", "Все QR и банкоматы"]]],
      ["Ближайший банкомат", "QR принимают только банкоматы Plata, карта показывает, где есть наличные", [["map", "Карта"], ["atm-card", "Банкомат"]]],
      ["У банкомата", "Банкомат сканирует QR, владелец подтверждает на телефоне, банкомат выдаёт деньги", [["atm-home", "Банкомат"], ["atm-scan", "Скан"], ["confirm", "Телефон"], ["atm-cash", "Выдача"]]],
      ["Готово", "Чек сразу в приложении", [["receipt", "Чек"]]],
      ["Если что-то пошло не так", "Каждый сбой заканчивается понятным шагом, а деньги не зависают", [["no-internet", "Нет интернета: код по SMS"], ["not-me", "«Это не я»: QR заблокирован"], ["atm-checking", "Деньги не забрали: проверка и возврат"], ["refunded", "Деньги вернулись"]]],
    ],
    figma: "Открыть макеты в Figma",
    behind: ["Что было ", "за кадром"], behindLead: "Перед макетами разобрала 7 аналогов, после собрала экраны из компонентов в Figma",
    analogs: [["Т-Банк", "Снятие по QR: вход спрятан в платежах. У нас вход рядом с деньгами, а сумма, счёт и срок сказаны одной фразой"], ["BBVA México", "Снятие без карты по коду из приложения. У нас код по SMS остаётся запасным путём без интернета"], ["Revolut", "Банкоматы ищут на тёмной карте со шторкой списка. Взяли шторку «рядом» под картой"], ["Альфа-Банк", "Фильтры «Снять» и «Работает сейчас», часы у каждой точки. У нас у точки видно ещё и наличие денег"], ["Сбер", "В шторке карты видно наличие валют. У нас у каждого банкомата видно, есть ли наличные и какие купюры"], ["ВТБ", "Список точек в радиусе под картой. У нас в списке сразу видно, что QR принимают только банкоматы Plata"], ["Drinkit", "Карта меняет вид с масштабом, кнопка «Рядом со мной» всегда внизу. У нас под картой сразу список ближайших"]],
    figmaCard: ["50 компонентов", "Кнопки, плашки QR, карточки банкоматов, поля кода с вариантами и состояниями: у плашки QR их шесть, от загрузки до истёкшего"],
    ai: ["Как работала ", "с ИИ-агентами"], aiLead: "Несколько чатов Claude Code вели работу параллельно. Человек ставил задачи, смотрел результат и решал, что оставить",
    team: [["Человек", "ставит задачу"], ["Координатор", "делит работу"], [["Логика", "отдельный чат"], ["Прототип", "отдельный чат"], ["Figma", "по очереди"]], ["Ревьюер", "проверяет и возвращает вердикт"], ["Человек", "правки, выбор, «да»"]],
    folder: "Общая папка: бриф · правила · решения · статус · журнал. Её читают и пополняют все чаты",
  },
  en: {
    back: "Portfolio", title: "Cash withdrawal", accent: "without a card",
    lead: "The card is at home, but you need cash. The app creates a QR for the amount, the ATM scans it, and the owner confirms on the phone",
    note: "Tap the screens or Next. All data is fictional", full: "Open all scenarios",
    flow: ["From the app ", "to cash"], flowLead: "The QR holds no money: the amount stays on hold until the cash is out, the QR is cancelled or 24 hours pass",
    lanes: ["Phone · Plata app", "Plata ATM"],
    flowLabels: ["cancelled, or 24 h passed: hold released", "no", "serves other customers meanwhile"],
    flowNodes: ["*Opens Cash|Home, account|or Payments", "*Picks account|*and amount", "*Enough|*money?", "Taps|*Create QR", "*QR ready|24 h, amount|on hold", "*At the ATM,|*shows the QR", "*Waits for|*a customer", "Taps|*“No card?|*Use QR”", "*Scan|4 checks", "*Confirm|Face ID or|one-time code", "*Cash out|charge, then|dispense", "*Success|*and receipt", "*Waits for|*the next one"],
    legend: ["main path", "back or retry", "phone to ATM", "decision", "step broken down below", "end"],
    checks: ["Where each ", "check leads"], no: "no",
    groups: [["Scan and QR check", ["*Scanner waits|for the QR", ["*Read the QR?", "Hint: brighter screen,|10–15 cm away"], ["*QR still valid?", "Expired or cancelled:|“Create a new QR”"], ["*Not in use at|*another ATM?", "“This QR is already|in use”"], ["*No other|*withdrawal?", "“Finish at the other|ATM first”"], "!*Locked to this ATM"]],
      ["Confirm", ["*“Confirm on|*your phone”", ["*Phone online?", "On the ATM: “Text me|a code”, typed there"], ["*Is it you?", "“It wasn’t me”: QR|blocked, hold released"], "*Face ID: 60 s|One-time code: 2 min", ["*Confirmed in time?", "No cash,|the QR stays active"], "!*Confirmed"]],
      ["Cash out", ["*Server allows it|hold becomes a charge", "*“Take your cash”|30 s to take it", ["*All cash out?", "A check, then a receipt|or a refund"], ["*Taken in 30 s?", "Bills retracted,|then a refund"], "!*Receipt in the app|*ATM waits again"]]],
    chaptersTitle: ["How it works, ", "chapter by chapter"],
    chapters: [
      ["Entry points", "Cash sits next to the money: on Home and in the Payments tab", [["home", "Home"], ["payments", "Payments"]]],
      ["Creating the QR", "The amount, the fee and the hold show up before the QR does", [["amount", "Amount"], ["creating", "Creating"], ["qr", "QR ready"]]],
      ["Finding the QR later", "The customer leaves the app, and the QR waits on Home and on the lock screen", [["home-qr", "Home"], ["lock-screen", "Lock screen"], ["qr-list", "All QRs and ATMs"]]],
      ["The nearest ATM", "Only Plata ATMs accept the QR, and the map shows where there is cash", [["map", "Map"], ["atm-card", "ATM details"]]],
      ["At the ATM", "The ATM scans the QR, the owner confirms on the phone, the ATM gives out the cash", [["atm-home", "ATM"], ["atm-scan", "Scan"], ["confirm", "Phone"], ["atm-cash", "Cash out"]]],
      ["Done", "The receipt is in the app right away", [["receipt", "Receipt"]]],
      ["When something goes wrong", "Every failure ends in a clear next step, and the money never gets stuck", [["no-internet", "No internet: a code by SMS"], ["not-me", "“It wasn’t me”: QR blocked"], ["atm-checking", "Cash not taken: check and refund"], ["refunded", "Money is back"]]],
    ],
    figma: "Open the mockups in Figma",
    behind: ["Behind ", "the scenes"], behindLead: "Before the mockups I reviewed 7 products; after them I built the screens from Figma components",
    analogs: [["T-Bank", "Cash by QR, with the entry buried in Payments. Ours sits next to the money and says the amount, account and time in one sentence"], ["BBVA México", "Cardless withdrawal by an in-app code. Ours keeps an SMS code as the fallback without internet"], ["Revolut", "ATMs on a dark map with a list sheet. We kept the “nearby” sheet under the map"], ["Alfa-Bank", "“Withdraw” and “Open now” filters and opening hours on every point. Ours also shows whether there is cash"], ["Sber", "The map sheet shows which currencies are in stock. Ours shows for every ATM whether there is cash and which bills"], ["VTB", "A list of points within a radius under the map. Ours says right in the list that only Plata ATMs accept the QR"], ["Drinkit", "The map changes look with zoom, and “Near me” always sits at the bottom. Ours puts the nearest ATMs in a list under the map"]],
    figmaCard: ["50 components", "Buttons, QR plates, ATM cards, code fields with variants and states: the QR plate alone has six, from loading to expired"],
    ai: ["How I worked ", "with AI agents"], aiLead: "Several Claude Code chats worked in parallel. The human set tasks, reviewed results and decided what to keep",
    team: [["Human", "sets the task"], ["Coordinator", "splits the work"], [["Logic", "own chat"], ["Prototype", "own chat"], ["Figma", "one at a time"]], ["Reviewer", "checks and returns a verdict"], ["Human", "edits, choices, “yes”"]],
    folder: "Shared folder: brief · rules · decisions · status · log. Every chat reads it and adds to it",
  },
};
const node = ([a, b]) => `<div class="node"><b>${a}</b><span>${nbsp(b)}</span></div>`;
const head = ([a, b], lead) => `<h2 class="case__title">${nbsp(a)}<span class="accent">${nbsp(b)}</span></h2>${lead ? `<p class="case__summary">${nbsp(lead)}</p>` : ""}`;

const FIGMA = "https://www.figma.com/design/naQSvf5odornyTaLYG9TxJ/Payments.-Test-Task.-Anna-Belova--Copy-?node-id=2112-27";
const ATM = new Set(["atm-home", "atm-scan", "atm-cash", "atm-checking"]);
// The part of a screen to keep sharp, in design px [x, y, w, h, radius]: the rest goes to blur and shade.
const FOCUS = {
  "home": [20, 306, 362, 86, 24], "payments": [20, 670, 362, 86, 24], "home-qr": [20, 306, 362, 111, 24],
  "lock-screen": [20, 270, 362, 111, 24], "qr-list": [10, 371, 300, 111, 28], "map": [20, 764, 362, 56, 28],
  "atm-card": [152, 728, 230, 56, 28], "atm-home": [344, 894, 166, 48, 24], "confirm": [20, 674, 362, 56, 28],
  "no-internet": [56, 384, 290, 58, 12],
};
// The sharp part fades into the blur over FEATHER design px; the shade fades out wider, so the edge doesn't glow.
const FEATHER = 14, SHADE_FEATHER = 40;
const softRect = ([x, y, fw, fh, r], o, w, h) => {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${w} ${h}' preserveAspectRatio='none'><filter id='f' x='-50%' y='-50%' width='200%' height='200%'><feGaussianBlur stdDeviation='${o}'/></filter><rect x='${x - o}' y='${y - o}' width='${fw + 2 * o}' height='${fh + 2 * o}' rx='${r + o}' filter='url(#f)'/></svg>`;
  return `url(&quot;data:image/svg+xml,${encodeURIComponent(svg)}&quot;)`;
};
const focus = (name, w, h) => {
  const f = FOCUS[name];
  if (!f) return "";
  const sharp = softRect(f, FEATHER, w, h), shade = `linear-gradient(#000, #000), ${softRect(f, SHADE_FEATHER, w, h)}`;
  return `<img class="shot__focus" src="../assets/cash-qr/${name}.webp" alt="" aria-hidden="true" style="-webkit-mask-image:${sharp};mask-image:${sharp}">` +
    `<i class="shot__shade" aria-hidden="true" style="-webkit-mask-image:${shade};mask-image:${shade}"></i>`;
};
const shot = ([name, title], n) => {
  const [w, h] = ATM.has(name) ? [540, 960] : [402, 874];
  return `<figure class="shot" style="--ratio:${(w / h).toFixed(3)}"><figcaption><b><i>${n}</i> ${nbsp(title)}</b></figcaption><div class="shot__frame${FOCUS[name] ? " shot__frame--focus" : ""}"><img src="../assets/cash-qr/${name}.webp" width="${w}" height="${h}" loading="lazy" alt="${title}">${focus(name, w, h)}</div></figure>`;
};

// The page in one language, as inert markup: images and the prototype load only once it is on the page.
function build(lang) {
  const t = T[lang];
  const tr = (s) => (lang === "en" && EN[s]) || s;
  const page = document.createElement("template");
  page.innerHTML = `
  <header class="qr-head">
    <div class="actions qr-bar"><a class="action action--ghost" href="../">← ${t.back}</a><span class="qr-space"></span>
      <div class="lang-switch">${["ru", "en"].map((l) => `<a class="lang-switch__opt" lang="${l}" href="${l === "en" ? "?lang=en" : "./"}"${l === lang ? ' aria-current="true"' : ""}>${l.toUpperCase()}</a>`).join("")}</div></div>
    <h1>${t.title} <span class="bio__role">${t.accent}</span></h1>
    <p class="bio__text">${nbsp(t.lead)}</p>
    <iframe class="qr-proto" src="app/?embed&lang=${lang}" title="${t.title} ${t.accent}"></iframe>
    <p class="qr-note">${nbsp(t.note)} <a class="text-link text-link--out" href="app/" target="_blank" rel="noopener">${t.full}</a> <a class="text-link text-link--out" href="${FIGMA}" target="_blank" rel="noopener">${t.figma}</a></p>
  </header>
  <section class="case">${head(t.chaptersTitle)}
    ${t.chapters.map(([name, line, list], i) => `<div class="chapter"><h3><i>${i + 1}</i>${name}</h3><p>${nbsp(line)}</p>
      <div class="scroll-x" tabindex="0" role="group" aria-label="${name}"><div class="shots">${list.map((x, n) => shot(x, n + 1)).join("")}</div></div></div>`).join("")}
    <div class="actions"><a class="action action--ghost" href="${FIGMA}" target="_blank" rel="noopener">${t.figma} ↗</a></div></section>
  <section class="case">${head(t.flow, t.flowLead)}
    <div class="scroll-x" tabindex="0" role="group" aria-label="${t.flow.join("")}">${userFlow(t)}</div>
    <ul class="legend">${t.legend.map((x, i) => `<li><i class="key key--${["main", "back", "qr", "ask", "step", "end"][i]}"></i>${x}</li>`).join("")}</ul></section>
  <section class="case">${head(t.checks)}
    <div class="checks">${t.groups.map(([n, rows], i) => `<div class="card"><h3><i>${i + 1}</i>${n}</h3>${checkFlow(rows, t.no, n)}</div>`).join("")}</div></section>
  <section class="case">${head(t.behind, t.behindLead)}
    <div class="behind"><ol class="analogs">${t.analogs.map(([n, x]) => `<li><b>${n}</b><span>${nbsp(x)}</span></li>`).join("")}</ol>
      <a class="card figma-card" href="${FIGMA}" target="_blank" rel="noopener"><b>${t.figmaCard[0]}</b><span>${nbsp(t.figmaCard[1])}</span><em>${t.figma} ↗</em></a></div></section>
  <section class="case">${head(t.ai, t.aiLead)}
    <div class="team">${t.team.map((x) => (Array.isArray(x[0]) ? `<div class="node-stack">${x.map(node).join("")}</div>` : node(x))).join('<span class="arrow" aria-hidden="true">→</span>')}</div>
    <p class="folder">${nbsp(t.folder)}</p></section>
  <footer class="footer"><h2 class="footer__title">${tr(bio.contactTitle)}</h2></footer>`;
  page.content.querySelector(".footer").append(buildActions(bio.actions.map((a) => ({ ...a, label: tr(a.label), href: a.href === "cv.html" ? `../cv.html${lang === "en" ? "?lang=en" : ""}` : a.href }))));
  return page.content;
}

function setLanguage(lang) {
  try { localStorage.setItem("lang", lang); } catch (e) {}
  document.documentElement.lang = lang;
  document.title = `${T[lang].title} ${T[lang].accent} — ${lang === "en" ? "Anna Belova" : "Анна Белова"}`;
}

const app = document.getElementById("app");
const start = new URLSearchParams(location.search).get("lang") === "en" ? "en" : "ru";
setLanguage(start);
app.append(build(start));
// The prototype follows the visitor's system theme; the site is dark only, so its light rules are switched off.
app.addEventListener("load", ({ target }) => {
  if (!target.matches?.(".qr-proto")) return;
  for (const sheet of target.contentDocument.styleSheets) for (const rule of sheet.cssRules)
    if (rule.media?.mediaText.includes("prefers-color-scheme: light")) rule.media.mediaText = "not all";
  target.classList.add("is-ready");
}, true);

const toggle = document.getElementById("theme-toggle");
app.querySelector(".qr-bar").append(toggle);
initTheme();

onLanguageLink(app, (lang) => {
  setLanguage(lang);
  toggle.dispatchEvent(new Event("langchange"));
  swapLanguage(app, build(lang));
});
