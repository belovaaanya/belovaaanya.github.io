import { bio, en as EN } from "./data.js";
import { userFlow, checkFlow } from "./cash-qr-flow.js";
import { nbsp, buildActions, initTheme } from "./shared.js";

const lang = new URLSearchParams(location.search).get("lang") === "en" ? "en" : "ru";
try { localStorage.setItem("lang", lang); } catch (e) {}
document.documentElement.lang = lang;

const T = {
  ru: {
    back: "Портфолио", title: "Снятие наличных", accent: "без карты", tags: ["Banco Plata", "Тестовое задание"],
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
    screens: ["Экраны ", "шаг за шагом"], screenFlows: ["Создание QR", "У банкомата: телефон и банкомат по очереди"], alt: "Или через карту банкоматов",
    shots: [["Главная", "Блок Cash, основной вход"], ["Сумма", "Комиссия, итог и резерв до создания QR"], ["Создание QR", "Повтор при слабой сети не спишет дважды"], ["QR готов", "Сумма, счёт и время одной фразой"], ["Карта", "Банкоматы Plata оранжевые"], ["Банкомат", "Отсюда сразу к сумме"], ["Главная", "Виджет показывает активный QR"], ["Банкомат", "«No card? Use QR» под Withdraw"], ["Банкомат", "QR подносят к сканеру"], ["Телефон", "QR рассыпается, нужен Face ID"], ["Банкомат", "Купюры, 30 секунд забрать"], ["Чек", "Итог и помощь с проблемой"]],
    figma: "Открыть макеты в Figma",
    ai: ["Как работала ", "с ИИ-агентами"], aiLead: "Несколько чатов Claude Code вели работу параллельно. Человек ставил задачи, смотрел результат и решал, что оставить",
    team: [["Человек", "ставит задачу"], ["Координатор", "делит работу"], [["Логика", "отдельный чат"], ["Прототип", "отдельный чат"], ["Figma", "по очереди"]], ["Ревьюер", "проверяет и возвращает вердикт"], ["Человек", "правки, выбор, «да»"]],
    folder: "Общая папка: бриф · правила · решения · статус · журнал. Её читают и пополняют все чаты",
  },
  en: {
    back: "Portfolio", title: "Cash withdrawal", accent: "without a card", tags: ["Banco Plata", "Test task"],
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
    screens: ["Screens ", "step by step"], screenFlows: ["Creating the QR", "At the ATM: phone and ATM take turns"], alt: "Or start from the ATM map",
    shots: [["Home", "Cash block, main entry"], ["Amount", "Fee, total and hold above Create QR"], ["Creating the QR", "A retry won’t hold the money twice"], ["QR ready", "Amount, account and time in one sentence"], ["ATM map", "Plata ATMs in orange"], ["ATM details", "Goes straight to the amount"], ["Home", "The widget becomes the active QR"], ["ATM", "“No card? Use QR” under Withdraw"], ["ATM", "Show the QR to the scanner"], ["Phone", "The QR scrambles, Face ID confirms"], ["ATM", "Bills, 30 seconds to take them"], ["Receipt", "The total and a way to report a problem"]],
    figma: "Open the mockups in Figma",
    ai: ["How I worked ", "with AI agents"], aiLead: "Several Claude Code chats worked in parallel. The human set tasks, reviewed results and decided what to keep",
    team: [["Human", "sets the task"], ["Coordinator", "splits the work"], [["Logic", "own chat"], ["Prototype", "own chat"], ["Figma", "one at a time"]], ["Reviewer", "checks and returns a verdict"], ["Human", "edits, choices, “yes”"]],
    folder: "Shared folder: brief · rules · decisions · status · log. Every chat reads it and adds to it",
  },
};
const t = T[lang];
document.title = `${t.title} ${t.accent} — ${lang === "en" ? "Anna Belova" : "Анна Белова"}`;
const tr = (s) => (lang === "en" && EN[s]) || s;
const node = ([a, b]) => `<div class="node"><b>${a}</b><span>${nbsp(b)}</span></div>`;
const head = ([a, b], lead) => `<h2 class="case__title">${nbsp(a)}<span class="accent">${nbsp(b)}</span></h2>${lead ? `<p class="case__summary">${nbsp(lead)}</p>` : ""}`;

const FIGMA = "https://www.figma.com/design/naQSvf5odornyTaLYG9TxJ/Payments.-Test-Task.-Anna-Belova--Copy-?node-id=2112-27";
const SHOTS = ["home", "amount", "creating", "qr", "map", "atm-card", "home-qr", "atm-home", "atm-scan", "confirm", "atm-cash", "receipt"];
const isAtm = (name) => ["atm-home", "atm-scan", "atm-cash"].includes(name);
const shots = (from, to) => SHOTS.slice(from, to).map((name, i) => {
  const [title, text] = t.shots[from + i], [w, h] = isAtm(name) ? [540, 960] : [402, 874];
  return `<figure class="shot" style="--ratio:${(w / h).toFixed(3)}"><figcaption><b>${from === 4 ? "" : `<i>${i + 1}</i> `}${title}</b><span>${nbsp(text)}</span></figcaption><img src="../assets/cash-qr/${name}.webp" width="${w}" height="${h}" loading="lazy" alt="${title}: ${text}"></figure>`;
}).join("");

const app = document.getElementById("app");
app.innerHTML = `
  <header class="qr-head">
    <div class="actions qr-bar"><a class="action action--ghost" href="../">← ${t.back}</a><span class="qr-space"></span>
      <div class="lang-switch">${["ru", "en"].map((l) => `<a class="lang-switch__opt" lang="${l}" href="${l === "en" ? "?lang=en" : "./"}"${l === lang ? ' aria-current="true"' : ""}>${l.toUpperCase()}</a>`).join("")}</div></div>
    <h1>${t.title} <span class="bio__role">${t.accent}</span></h1>
    <p class="bio__text">${nbsp(t.lead)}</p>
    <div class="pills">${t.tags.map((x) => `<span class="pill">${x}</span>`).join("")}</div>
    <iframe class="qr-proto" src="app/?embed" title="${t.title} ${t.accent}"></iframe>
    <p class="qr-note">${nbsp(t.note)} <a class="text-link text-link--out" href="app/" target="_blank" rel="noopener">${t.full}</a> <a class="text-link text-link--out" href="${FIGMA}" target="_blank" rel="noopener">${t.figma}</a></p>
  </header>
  <section class="case">${head(t.flow, t.flowLead)}
    <div class="scroll-x" tabindex="0" role="group" aria-label="${t.flow.join("")}">${userFlow(t)}</div>
    <ul class="legend">${t.legend.map((x, i) => `<li><i class="key key--${["main", "back", "qr", "ask", "step", "end"][i]}"></i>${x}</li>`).join("")}</ul></section>
  <section class="case">${head(t.checks)}
    <div class="checks">${t.groups.map(([n, rows], i) => `<div class="card"><h3><i>${i + 1}</i>${n}</h3>${checkFlow(rows, t.no, n)}</div>`).join("")}</div></section>
  <section class="case">${head(t.screens)}
    <h3>${t.screenFlows[0]}</h3>
    <div class="scroll-x" tabindex="0" role="group" aria-label="${t.screenFlows[0]}"><div class="shots">${shots(0, 4)}<div class="shots__alt"><p>${t.alt}</p><div class="shots">${shots(4, 6)}</div></div></div></div>
    <h3>${t.screenFlows[1]}</h3>
    <div class="scroll-x" tabindex="0" role="group" aria-label="${t.screenFlows[1]}"><div class="shots">${shots(6, 12)}</div></div>
    <div class="actions"><a class="action action--ghost" href="${FIGMA}" target="_blank" rel="noopener">${t.figma} ↗</a></div></section>
  <section class="case">${head(t.ai, t.aiLead)}
    <div class="team">${t.team.map((x) => (Array.isArray(x[0]) ? `<div class="node-stack">${x.map(node).join("")}</div>` : node(x))).join('<span class="arrow" aria-hidden="true">→</span>')}</div>
    <p class="folder">${nbsp(t.folder)}</p></section>
  <footer class="footer"><h2 class="footer__title">${tr(bio.contactTitle)}</h2></footer>`;
app.querySelector(".qr-bar").append(document.getElementById("theme-toggle"));
app.querySelector(".footer").append(buildActions(bio.actions.map((a) => ({ ...a, label: tr(a.label), href: a.href === "cv.html" ? `../cv.html${lang === "en" ? "?lang=en" : ""}` : a.href }))));
initTheme();
