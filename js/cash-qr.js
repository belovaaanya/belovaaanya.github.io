import { bio, en as EN } from "./data.js";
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
    lanes: [["Телефон", ["Раздел Cash", "Счёт и сумма", "QR готов: сумма в резерве на 24 часа", "Подтверждение: Face ID или код", "Чек"]], ["Банкомат", ["Ждёт клиента", "«No card? Use QR»", "Скан и проверка QR", "Выдача: списание, затем деньги", "Ждёт следующего"]]],
    checks: ["Куда ведёт ", "каждая проверка"], no: "Если нет",
    groups: [["Скан", [["QR читается?", "Подсказка: ярче экран, 10–15 см"], ["QR действует?", "Создать новый QR"], ["Не занят другим банкоматом?", "«This QR is already in use»"], ["Нет другого снятия?", "Сначала закончить его"]]],
      ["Подтверждение", [["Телефон в сети?", "Код из SMS вводят на банкомате"], ["Это вы?", "QR заблокирован, резерв снят"], ["Подтвердили вовремя?", "Денег нет, QR остаётся активным"]]],
      ["Выдача", [["Выданы все деньги?", "Проверка, затем чек или возврат"], ["Забрали за 30 секунд?", "Купюры уходят назад, деньги возвращаются"]]]],
    ai: ["Как работала ", "с ИИ-агентами"], aiLead: "Несколько чатов Claude Code вели работу параллельно. Человек ставил задачи, смотрел результат и решал, что оставить",
    team: [["Человек", "ставит задачу"], ["Координатор", "делит работу"], [["Логика", "отдельный чат"], ["Прототип", "отдельный чат"], ["Figma", "по очереди"]], ["Ревьюер", "проверяет и возвращает вердикт"], ["Человек", "правки, выбор, «да»"]],
    folder: "Общая папка: бриф · правила · решения · статус · журнал. Её читают и пополняют все чаты",
  },
  en: {
    back: "Portfolio", title: "Cash withdrawal", accent: "without a card", tags: ["Banco Plata", "Test task"],
    lead: "The card is at home, but you need cash. The app creates a QR for the amount, the ATM scans it, and the owner confirms on the phone",
    note: "Tap the screens or Next. All data is fictional", full: "Open all scenarios",
    flow: ["From the app ", "to cash"], flowLead: "The QR holds no money: the amount stays on hold until the cash is out, the QR is cancelled or 24 hours pass",
    lanes: [["Phone", ["Opens Cash", "Picks account and amount", "QR ready: amount on hold for 24 hours", "Confirms: Face ID or code", "Receipt"]], ["ATM", ["Waits for a customer", "“No card? Use QR”", "Scans and checks the QR", "Cash out: charge, then dispense", "Waits for the next one"]]],
    checks: ["Where each ", "check leads"], no: "If not",
    groups: [["Scan", [["Can it read the QR?", "Hint: brighter screen, 10–15 cm away"], ["Is the QR still valid?", "Create a new QR"], ["Not in use at another ATM?", "“This QR is already in use”"], ["No other withdrawal?", "Finish that one first"]]],
      ["Confirm", [["Is the phone online?", "Type an SMS code on the ATM"], ["Is it you?", "QR blocked, hold released"], ["Confirmed in time?", "No cash, the QR stays active"]]],
      ["Cash out", [["Is all the cash out?", "A check, then a receipt or a refund"], ["Taken in 30 seconds?", "Bills retracted, then a refund"]]]],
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

const app = document.getElementById("app");
app.innerHTML = `
  <header class="qr-head">
    <div class="actions qr-bar"><a class="action action--ghost" href="../">← ${t.back}</a><span class="qr-space"></span>
      <div class="lang-switch">${["ru", "en"].map((l) => `<a class="lang-switch__opt" lang="${l}" href="${l === "en" ? "?lang=en" : "./"}"${l === lang ? ' aria-current="true"' : ""}>${l.toUpperCase()}</a>`).join("")}</div></div>
    <h1>${t.title} <span class="bio__role">${t.accent}</span></h1>
    <p class="bio__text">${nbsp(t.lead)}</p>
    <div class="pills">${t.tags.map((x) => `<span class="pill">${x}</span>`).join("")}</div>
    <iframe class="qr-proto" src="app/?embed" title="${t.title} ${t.accent}"></iframe>
    <p class="qr-note">${nbsp(t.note)} <a class="text-link text-link--out" href="app/" target="_blank" rel="noopener">${t.full}</a></p>
  </header>
  <section class="case">${head(t.flow, t.flowLead)}
    ${t.lanes.map(([n, steps]) => `<div class="lane"><h3>${n}</h3><ol>${steps.map((s) => `<li>${nbsp(s)}</li>`).join("")}</ol></div>`).join("")}</section>
  <section class="case">${head(t.checks)}
    <div class="checks">${t.groups.map(([n, rows], i) => `<div class="card"><h3><i>${i + 1}</i>${n}</h3><dl>${rows.map(([q, a]) => `<dt>${nbsp(q)}</dt><dd><span>${t.no}:</span> ${nbsp(a)}</dd>`).join("")}</dl></div>`).join("")}</div></section>
  <section class="case">${head(t.ai, t.aiLead)}
    <div class="team">${t.team.map((x) => (Array.isArray(x[0]) ? `<div class="node-stack">${x.map(node).join("")}</div>` : node(x))).join('<span class="arrow" aria-hidden="true">→</span>')}</div>
    <p class="folder">${nbsp(t.folder)}</p></section>
  <footer class="footer"><h2 class="footer__title">${tr(bio.contactTitle)}</h2></footer>`;
app.querySelector(".qr-bar").append(document.getElementById("theme-toggle"));
app.querySelector(".footer").append(buildActions(bio.actions.map((a) => ({ ...a, label: tr(a.label), href: a.href === "cv.html" ? `../cv.html${lang === "en" ? "?lang=en" : ""}` : a.href }))));
initTheme();
