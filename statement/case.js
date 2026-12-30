import { bio, en as EN } from "../js/data.js";
import { nbsp, caseActions, initTheme } from "../js/shared.js";
import { MARKS } from "./marks.js";
import { swapLanguage, onLanguageLink } from "../js/lang-swap.js";

const T = {
  ru: {
    back: "Портфолио", title: "Собрала экспорт выписки", accent: "в один короткий путь", product: "Экспорт выписки в приложении банка",
    proto: "Прототип экспорта выписки", hero: "Прототип можно нажимать", open: "Открыть прототип",
    labels: { process: "Процесс", solution: "Решение", result: "Результат" },
    lead: "Готовые выписки и форма новой теперь рядом, PDF и 1С создаются вместе",
    task: "Задача: сократить путь к выписке", taskLead: "Оценка клиентов после экспорта медленно снижалась. Разобрала путь и вывела три цели",
    goals: [
      ["Показать готовую сразу", "Раздел было трудно найти, а готовую выписку искали ещё раз"],
      ["Собрать всё за один раз", "Ради второго формата все фильтры настраивали заново"],
      ["Вернуть туда, где начали", "Готовый файл ждёт на главной, его не нужно искать"],
    ],
    facts: [["Моя роль", "Разобрала путь от входа до экрана успеха, обратную связь и сценарии четырёх банков, собрала прототип"], ["Результат", "Кликабельный прототип с ожиданием, обрывом связи и закрытым счётом. Собрала его для портфолио, запуска не было"]],
    hypothesis: "Гипотеза", metric: "Метрика",
    claims: [
      ["Готовые и новая теперь на одном экране", "Если показать готовые выписки на входе, клиенты реже будут создавать такую же заново", "Доля открытых готовых выписок"],
      ["Счета и форматы настраиваются один раз", "Если заранее выбрать PDF и 1С, клиенты реже будут настраивать выписку второй раз", "Доля повторных выписок за тот же период"],
      ["Готовая выписка ждёт там, откуда клиент начал", "Если вернуть готовую выписку на главную, клиент быстрее её отправит", "Время от создания до отправки"],
    ],
    colours: "Цвет сразу говорит, что происходит", 
    palette: [
      ["blue", "Готовые", "Голубой: выписки, которые банк предлагает открыть сразу"],
      ["green", "Готово", "Изумрудный: файл создан и сохранён"],
      ["violet", "Черновик", "Фиолетовый: можно продолжить с теми же настройками"],
      ["pink", "Предупреждение", "Розовый: нет операций, пропала связь или много запросов"],
    ],
    stats: [
      ["4", "шага", "вместо 6 на пути к готовой выписке"],
      ["2", "формата", "PDF и 1С за одну настройку"],
      ["9", "гипотез", "из 11 вошли в прототип"],
      ["4", "банка", "сравнила по пути к выписке"],
    ],
    portions: [
      ["Переход к выписке с главной", "Раньше вход вёл к старой выписке, и до новой было ещё несколько экранов", [
        ["home", "Главная", [["Вход", "Кнопка среди быстрых действий на первом экране, искать раздел не нужно"]]],
        ["hub", "Выписка", [["Готовые", "Период, счёт и суммы видны без открытия"], ["Новая", "Форма начинается здесь же, до неё не нужно идти"]]],
      ]],
      ["Выбор счёта", "Клиенты просили выписку по закрытому счёту, а в форме его не было", [
        ["accounts", "Список счетов", [["Закрытый счёт", "Лежит в том же списке, рядом дата закрытия"]]],
        ["several", "Два счёта", [["Несколько сразу", "Счета видны по последним цифрам, их легко проверить"]]],
      ]],
      ["Выбор форматов", "Бухгалтерии обычно нужны PDF и файл для 1С. Раньше ради второго все фильтры настраивали заново", [
        ["setup", "Форматы", [["PDF и 1С", "Выбраны заранее, настроить всё нужно один раз"], ["Тип платежей", "Можно оставить только платежи физлицам, юрлицам, в бюджет или по картам"]]],
        ["preview", "Предпросмотр", [["Одна проверка", "Содержание у PDF и 1С одинаковое"]]],
      ]],
      ["Сохранение в телефон", "Видно, что файл сохраняется, а экран успеха сразу предлагает следующий шаг", [
        ["saving", "Файл сохраняется", [["Dynamic Island", "Показывает ход сохранения, предпросмотр остаётся на месте"]]],
        ["done", "Файл сохранён", [["Что дальше", "Открыть файл, отправить его или создать ещё одну выписку"]]],
      ]],
      ["Отправка и поиск готовой", "Раньше вместо выписки появлялось сообщение, что она формируется, и её снова искали", [
        ["send", "Отправка", [["Что уйдёт", "Файлы, счёт и период видны до отправки"], ["Куда", "Адрес бухгалтера подставляется одним нажатием"]]],
        ["ready", "Снова главная", [["Готовая", "Ждёт там, откуда клиент начал, и открывается одним нажатием"]]],
      ]],
    ],
    edge: "Экран помогает и когда всё идёт не по плану", edgeLead: "Выберите случай, экраны изменятся", edgeTabs: ["Счёт закрыт", "Нет интернета", "Нет операций", "Много запросов"],
    edges: [
      ["Счёт закрыт", "Последние операции могли быть давно, поэтому обычный период окажется пустым", [
        ["closed-empty", "Период без операций", [["Дата закрытия", "Показана вместо остатка"], ["Подсказка", "Экран предлагает даты, когда по счёту были операции"]]],
        ["closed-preview", "Готовая выписка", [["Остаток", "На конец периода ноль, денег на счёте не осталось"]]],
      ]],
      ["Пропал интернет, а фильтры уже настроены", "Настройки остаются в черновике", [
        ["offline", "Связь пропала", [["Без сюрпризов", "Экран сразу говорит, что будет, если выйти"]]],
        ["back", "Связь вернулась", [["Черновик", "Период, счёт и форматы на месте"], ["Сообщение", "Возвращает в форму с теми же настройками"]]],
      ]],
      ["За период нет операций", "Клиент узнаёт об этом до создания, а не из пустого файла", [
        ["empty", "Пустой период", [["Выход", "Подходящие даты подставляются одним нажатием"]]],
        ["calendar", "Свои даты", [["Точки", "Отмечают дни, когда были операции"]]],
      ]],
      ["Высокая нагрузка", "Прошлую выписку предлагали не случайно, так снижали нагрузку. Теперь клиент видит это ограничение и выбирает сам", [
        ["busy", "Наплыв запросов", [["Выбор", "Открыть готовую сразу или подождать новую"]]],
        ["ready-toast", "Новая готова", [["Сообщение", "Открывает выписку. Пока она создаётся, экран можно закрыть"]]],
      ]],
    ],
    process: "Проверила весь путь, а не один экран",
    story: "От сигнала до решения",
    storySteps: [
      ["Сигнал", "Оценка медленно снижалась"],
      ["Предположение", "Дело в интерфейсе, а не в сбоях"],
      ["Весь путь", "От входа до экрана успеха"],
      ["Обратная связь", "Закрытый счёт и несколько форматов"],
      ["Другие банки", "Где клиентам удобнее"],
      ["Решение", "Готовые и новая на одном экране"],
    ],
    hyp: "Гипотезы по этапам", taken: "вошла в прототип", notTaken: "не вошла",
    hypotheses: [
      ["Вход", ["Трудно найти раздел", "Не видно нужных операций"], "Регулярная выписка, отложила"],
      ["Создание", ["Неудобно выбирать период", "Неудобно настраивать счёт", "Нет закрытых счетов", "Нужно несколько форматов"]],
      ["Готовая выписка", ["Трудно найти созданную", "Неудобно делиться", "Нужен предпросмотр"], "Вид файла, подтверждений нет"],
    ],
    banks: "Как это устроено в четырёх банках",
    banksHead: ["Банк", "Что удобно", "Что мешает", "Что сделала"],
    banksList: [
      ["Т-Банк", "Вход есть среди быстрых действий на главной, готовые и новая рядом", "Файл не посмотреть до отправки, даже один PDF уходит архивом", "Готовые и новая на одном экране, предпросмотр до отправки"],
      ["Точка", "Закрытые счета видны в общем списке, форматов можно выбрать несколько", "Список периодов перегружен", "Закрытый счёт лежит в том же списке, рядом дата закрытия"],
      ["Озон", "Несколько форматов сразу, готовая открывается в предпросмотре", "Кнопка на главной спрятана, действия нужно листать вбок", "Кнопка сразу видна под остатком, листать не нужно"],
      ["Сбер", "Есть выписка по закрытым счетам и предпросмотр", "Один формат за раз, а свой период собирают в много кликов", "PDF и 1С выбраны заранее, в календаре отмечены дни с операциями"],
    ],
    path: "Четыре шага вместо шести",
    was: "Раньше", now: "Теперь", again: "Для второго формата всё сначала",
    wasSteps: ["Найти раздел", "Понять, что за старая выписка", "Отказаться от неё", "Настроить счёт, период, формат", "Снова найти раздел", "Узнать нужную и отправить"],
    nowSteps: ["Нажать «Выписка»", "Проверить период, PDF и 1С уже выбраны", "Посмотреть готовую", "Отправить оба файла"],
  },
  en: {
    back: "Portfolio", title: "Turned statement export", accent: "into one short flow", product: "Statement export in a banking app",
    proto: "Statement export prototype", hero: "You can tap through the prototype", open: "Open the prototype",
    labels: { process: "Process", solution: "Solution", result: "Outcome" },
    lead: "Ready statements now sit next to the form, PDF and 1C are created together",
    task: "The task: a shorter path to a statement", taskLead: "Ratings after an export were slowly falling. I studied the path and came to three goals",
    goals: [
      ["Show the ready one first", "The section was hard to find, and people looked for a finished statement twice"],
      ["Set everything up once", "A second format meant setting every filter again"],
      ["Bring it back to the start", "The finished file waits on the home screen"],
    ],
    facts: [["My role", "I studied the path from the entry to the success screen, customer feedback and the flows of four banks, and built the prototype"], ["Outcome", "A clickable prototype with waiting, a lost connection and a closed account. I built it for the portfolio, it wasn’t launched"]],
    hypothesis: "Hypothesis", metric: "Metric",
    claims: [
      ["Ready statements and a new one share a screen", "If ready statements are shown at the entry, customers will create the same one again less often", "Share of ready statements opened"],
      ["Accounts and formats are set up once", "If PDF and 1C are preselected, customers will set up a second statement less often", "Share of repeat statements for the same period"],
      ["The finished statement waits where the customer started", "If the finished statement returns to the home screen, customers will send it sooner", "Time from creating to sending"],
    ],
    colours: "The colour tells what is going on",
    palette: [
      ["blue", "Ready ones", "Blue: statements the bank offers to open right away"],
      ["green", "Done", "Emerald: the file is created and saved"],
      ["violet", "Draft", "Violet: continue with the same settings"],
      ["pink", "Warning", "Pink: no transactions, no connection or high load"],
    ],
    stats: [
      ["4", "steps", "instead of 6 to a finished statement"],
      ["2", "formats", "PDF and 1C from one setup"],
      ["9", "hypotheses", "of 11 made it into the prototype"],
      ["4", "banks", "compared by their statement flow"],
    ],
    portions: [
      ["From the home screen to the statement", "The entry used to lead to an old statement, with several more screens before a new one", [
        ["home", "Home", [["Entry", "The button is among quick actions on the first screen, there is no section to look for"]]],
        ["hub", "Statement", [["Ready ones", "Period, account and totals at a glance"], ["New one", "The form starts right here"]]],
      ]],
      ["Choosing the account", "Customers asked for closed account statements, but the form didn’t list those accounts", [
        ["accounts", "List of accounts", [["Closed account", "In the same list, next to its closing date"]]],
        ["several", "Two accounts", [["Several at once", "The last digits make the accounts easy to check"]]],
      ]],
      ["Choosing the formats", "Accountants usually need a PDF and a file for 1C, their accounting software. The second one used to mean setting every filter again", [
        ["setup", "Formats", [["PDF and 1C", "Preselected, so you set everything up once"], ["Payment type", "Keep only payments to individuals, companies, the budget or by card"]]],
        ["preview", "Preview", [["One check", "PDF and 1C have the same contents"]]],
      ]],
      ["Saving to the phone", "You see the file being saved, and the success screen offers the next step", [
        ["saving", "Saving the file", [["Dynamic Island", "Shows the progress while the preview stays in place"]]],
        ["done", "File saved", [["What’s next", "Open the file, send it or create another statement"]]],
      ]],
      ["Sending it and finding it later", "Instead of the statement there used to be a message that it was being prepared, and people went looking for it again", [
        ["send", "Sending", [["What goes out", "You see the files, account and period before sending"], ["Where to", "One tap fills in the accountant’s address"]]],
        ["ready", "Back on the home screen", [["Ready", "Waits where the customer started and opens in one tap"]]],
      ]],
    ],
    edge: "The screen helps when things don’t go to plan, too", edgeLead: "Pick a case and the screens change", edgeTabs: ["Closed account", "No connection", "No transactions", "High load"],
    edges: [
      ["The account is closed", "Its last transactions may be long ago, so the usual period turns out empty", [
        ["closed-empty", "A period with no transactions", [["Closing date", "Shown in place of the balance"], ["Suggestion", "The screen offers dates when the account had transactions"]]],
        ["closed-preview", "Finished statement", [["Balance", "Zero at the end of the period, no money is left"]]],
      ]],
      ["The connection drops after the filters are set", "The settings stay in a draft", [
        ["offline", "Connection lost", [["No surprises", "The screen says right away what happens if you leave"]]],
        ["back", "Back online", [["Draft", "The period, account and formats are kept"], ["Message", "Takes you back to the form with the same settings"]]],
      ]],
      ["No transactions in the period", "Customers learn about it before creating, not from an empty file", [
        ["empty", "Empty period", [["Way out", "One tap fills in dates that work"]]],
        ["calendar", "Custom dates", [["Dots", "Mark the days that had transactions"]]],
      ]],
      ["High load", "The previous statement was offered for a reason, it kept the load down. Now customers see the constraint and choose for themselves", [
        ["busy", "High load", [["Choice", "Open a ready one now or wait for a new one"]]],
        ["ready-toast", "The new one is ready", [["Message", "Opens the statement. You can leave the screen while it is being created"]]],
      ]],
    ],
    process: "I checked the whole path, not a single screen",
    story: "From the signal to the solution",
    storySteps: [
      ["Signal", "Ratings were slowly falling"],
      ["Assumption", "It’s the interface, not outages"],
      ["The whole path", "From the entry to the success screen"],
      ["Feedback", "Closed accounts and several formats"],
      ["Other banks", "Where customers find it easier"],
      ["Solution", "Ready ones and a new one on one screen"],
    ],
    hyp: "Hypotheses by stage", taken: "made it into the prototype", notTaken: "didn’t",
    hypotheses: [
      ["Entry", ["The section is hard to find", "Certain transactions are hard to see"], "Recurring statements, set aside"],
      ["Creating", ["Choosing a period is awkward", "Setting the account is awkward", "No closed accounts", "Several formats are needed"]],
      ["Finished statement", ["Hard to find the one you created", "Sharing is awkward", "A preview is needed"], "File design, no evidence found"],
    ],
    banks: "How four banks do it",
    banksHead: ["Bank", "What works", "What gets in the way", "What I did"],
    banksList: [
      ["T-Bank", "The entry is among quick actions on Home, ready statements sit next to a new one", "No preview before sending, even a single PDF goes as an archive", "Ready and new share one screen, with a preview before sending"],
      ["Tochka", "Closed accounts are in the common list, several formats can be chosen", "The list of periods is overloaded", "A closed account sits in the same list with its closing date"],
      ["Ozon", "Several formats at once, the ready statement opens in a preview", "The button on Home is hidden, the actions have to be scrolled sideways", "The button is visible right under the balance, no scrolling"],
      ["Sber", "Statements for closed accounts and a preview", "One format at a time, and a custom period takes many taps", "PDF and 1C are preselected, the calendar marks days with transactions"],
    ],
    path: "Four steps instead of six",
    was: "Before", now: "Now", again: "All over again for the second format",
    wasSteps: ["Find the section", "Work out what the old statement is", "Decline it", "Set account, period, format", "Find the section again", "Spot the right one and send it"],
    nowSteps: ["Tap Statement", "Check the period, PDF and 1C are preselected", "View the finished statement", "Send both files"],
  },
};

const label = (text) => `<p class="case__label">${nbsp(text)}</p>`;
const head = (text) => `<h2 class="case__title">${nbsp(text)}</h2>`;
// Both languages are in the markup and CSS shows one: the language switch changes texts, not images.
const screen = (name, alt) => ["ru", "en"].map((l) => `<img class="only-${l}" src="../assets/statement/${name}-${l}.webp" width="750" height="1624" alt="${alt}" loading="lazy" decoding="async">`).join("");
const callout = (name, i, [title, text]) => `<li style="--ru:${MARKS[`${name}-ru`][i]}%;--en:${MARKS[`${name}-en`][i]}%"><b>${nbsp(title)}</b><p>${nbsp(text)}</p></li>`;
const portion = ([name, thesis, screens]) => `<article class="portion"><div class="portion__claim"><h3>${nbsp(name)}</h3><p>${nbsp(thesis)}</p></div>
      <div class="portion__screens" role="group" aria-label="${name}">${screens.map(([file, title, callouts]) => `<figure class="shot"><div class="phone">${screen(file, title)}</div><figcaption><ul class="callouts">${callouts.map((c, i) => callout(file, i, c)).join("")}</ul></figcaption></figure>`).join("")}</div></article>`;
const track = (list, again) => `<div class="track${again ? " track--loop" : ""}">${again ? `<p class="track__again">${nbsp(again)}</p>` : ""}<ol>${list.map((x) => `<li>${nbsp(x)}</li>`).join("")}</ol></div>`;

const hypothesis = (t, [, text, metric]) => `<p class="hypo"><span class="hypo__tag">${t.hypothesis}</span><b>${nbsp(text)}</b><small>${t.metric}</small><span>${nbsp(metric)}</span></p>`;
const goal = (t, i, portions) => `<section class="block case">${label(t.goals[i][0])}${head(t.claims[i][0])}${hypothesis(t, t.claims[i])}${portions.map(portion).join("")}</section>`;

// The page in one language, as inert markup: images and the prototype load only once it is on the page.
function build(lang) {
  const t = T[lang];
  const tr = (s) => (lang === "en" && EN[s]) || s;
  const page = document.createElement("template");
  page.innerHTML = `
  <header class="block st-top">
    <div class="actions st-bar"><a class="action action--ghost" href="../">← ${t.back}</a><span class="st-space"></span>
      <div class="lang-switch">${["ru", "en"].map((l) => `<a class="lang-switch__opt" lang="${l}" href="${l === "en" ? "?lang=en" : "./"}"${l === lang ? ' aria-current="true"' : ""}>${l.toUpperCase()}</a>`).join("")}</div></div>
    <h1>${t.title} ${nbsp(t.accent)}</h1>
    <p class="st-lead">${nbsp(t.lead)}</p>
    <iframe class="st-proto" src="app/?play&theme=light&lang=${lang}" title="${t.proto}"></iframe>
    <p class="st-note"><span>${nbsp(t.hero)}</span><a class="action action--ghost" href="app/?theme=light&lang=${lang}" target="_blank" rel="noopener">${t.open}</a></p>
  </header>
  <section class="block case">${head(t.task)}<p class="st-lead">${nbsp(t.taskLead)}</p>
    <ol class="aims">${t.goals.map(([name, text], i) => `<li><b aria-hidden="true">${i + 1}</b><h3>${nbsp(name)}</h3><p>${nbsp(text)}</p></li>`).join("")}</ol>
    <dl class="facts">${t.facts.map(([name, text]) => `<div><dt>${name}</dt><dd>${nbsp(text)}</dd></div>`).join("")}</dl></section>
  <section class="block case">${label(t.labels.process)}${head(t.process)}
    <div class="artifact"><h3>${t.story}</h3><ol class="timeline">${t.storySteps.map(([name, text]) => `<li><b>${name}</b><p>${nbsp(text)}</p></li>`).join("")}</ol></div>
    <div class="artifact"><h3>${t.banks}</h3><table class="banks"><thead><tr>${t.banksHead.map((x) => `<th scope="col">${x}</th>`).join("")}</tr></thead>
      <tbody>${t.banksList.map(([name, ...cells]) => `<tr><th scope="row">${name}</th>${cells.map((x, i) => `<td data-label="${t.banksHead[i + 1]}">${nbsp(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
    <div class="artifact"><h3>${t.hyp}</h3><p class="legend"><span>${t.taken}</span><span class="is-left">${t.notTaken}</span></p><div class="hyps">${t.hypotheses.map(([stage, list, left]) => `<div><h4>${stage}</h4><ul>${list.map((x) => `<li>${nbsp(x)}</li>`).join("")}${left ? `<li class="is-left">${nbsp(left)}</li>` : ""}</ul></div>`).join("")}</div></div></section>
  ${goal(t, 0, t.portions.slice(0, 1))}${goal(t, 1, t.portions.slice(1, 3))}${goal(t, 2, t.portions.slice(3))}
  <section class="block case">${head(t.edge)}<p class="st-lead">${nbsp(t.edgeLead)}</p>
    <div class="cases" role="group" aria-label="${t.edge}">${t.edgeTabs.map((name, i) => `<button type="button" data-case="${i}" aria-pressed="${!i}">${name}</button>`).join("")}</div>
    <div class="panels">${t.edges.map((x, i) => portion(x).replace("<article", `<article data-panel="${i}"${i ? " hidden" : ""}`)).join("")}</div></section>
  <section class="block case">${head(t.colours)}
    <ul class="palette">${t.palette.map(([tone, name, text]) => `<li><i class="tone tone--${tone}"></i><h3>${nbsp(name)}</h3><p>${nbsp(text)}</p></li>`).join("")}</ul></section>
  <section class="block case">${label(t.labels.result)}${head(t.path)}
    <div class="lanes"><div class="lane"><h3>${t.was}</h3>${track(t.wasSteps, t.again)}</div>
      <div class="lane"><h3>${t.now}</h3>${track(t.nowSteps)}</div></div>
    <ul class="sums">${t.stats.map(([value, unit, text]) => `<li><b>${value}<small>${unit}</small></b><span>${nbsp(text)}</span></li>`).join("")}</ul></section>
  <footer class="footer"><h2 class="footer__title">${tr(bio.contactTitle)}</h2></footer>`;
  page.content.querySelector(".footer").append(caseActions(bio, tr, lang));
  return page.content;
}

function setLanguage(lang) {
  try { localStorage.setItem("lang", lang); } catch (e) {}
  document.documentElement.lang = lang;
  document.title = `${T[lang].product} — ${lang === "en" ? "Anna Belova" : "Анна Белова"}`;
}

const app = document.getElementById("app");
const start = new URLSearchParams(location.search).get("lang") === "en" ? "en" : "ru";
setLanguage(start);
app.append(build(start));
const toggle = document.getElementById("theme-toggle");
app.querySelector(".st-bar").append(toggle);
initTheme();

document.documentElement.classList.add("js");
const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { threshold: 0.05 });
app.querySelectorAll(".block").forEach((b) => io.observe(b));

onLanguageLink(app, (lang) => {
  setLanguage(lang);
  toggle.dispatchEvent(new Event("langchange"));
  swapLanguage(app, build(lang));
});

// The tabs of the special cases: one pair of screens at a time, the choice survives a language switch.
app.addEventListener("click", (e) => {
  const tab = e.target.closest("[data-case]");
  if (!tab) return;
  app.querySelectorAll("[data-case]").forEach((b) => b.setAttribute("aria-pressed", String(b === tab)));
  app.querySelectorAll("[data-panel]").forEach((panel) => { panel.hidden = panel.dataset.panel !== tab.dataset.case; });
});

// Rows of screens take keyboard focus only where they scroll.
const rows = new ResizeObserver((entries) => entries.forEach(({ target }) => {
  if (target.scrollWidth > target.clientWidth) target.tabIndex = 0;
  else target.removeAttribute("tabindex");
}));
app.querySelectorAll(".portion__screens").forEach((row) => rows.observe(row));
