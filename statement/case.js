import { bio, en as EN } from "../js/data.js";
import { nbsp, caseActions, initTheme } from "../js/shared.js";
import { MARKS } from "./marks.js";
import { caseCover, caseAbout, caseTone, caseTakeaway, moreCases, sectionLabel } from "../js/components.js";
import { swapLanguage, onLanguageLink } from "../js/lang-swap.js";

const T = {
  ru: {
    back: "Портфолио", title: "Собрала экспорт выписки", accent: "в один короткий путь", product: "Экспорт выписки в приложении банка",
    proto: "Прототип экспорта выписки", hero: "Прототип можно нажимать. Данные вымышленные", open: "Открыть прототип",
    labels: { about: "О проекте", process: "Процесс", solution: "Решение", result: "Результат" },
    phrase: "Готовые выписки и форма новой теперь рядом, PDF и 1С создаются вместе",
    facts: [["Задача", "Оценка клиентов после экспорта выписки медленно снижалась. Раздел было трудно найти, ради второго формата всё настраивали заново, готовую искали ещё раз"], ["Моя роль", "Разобрала путь от входа до экрана успеха, обратную связь и сценарии четырёх банков, собрала прототип"], ["Срок", ""], ["Результат", "Кликабельный прототип с ожиданием, обрывом связи и закрытым счётом. Собрала его для портфолио, запуска не было"]],
    takeaway: "Готовая выписка ждёт там, откуда клиент начал",
    stats: [
      ["4", "шага", "вместо 6 на пути к готовой выписке"],
      ["2", "формата", "PDF и 1С за одну настройку"],
      ["11", "", "гипотез, 9 вошли в прототип"],
      ["4", "банка", "сравнила по пути к выписке"],
    ],
    flow: ["Путь клиента ", "по шагам"],
    portions: [
      ["Переход к выписке с главной", "Раньше вход вёл к старой выписке, и до новой было ещё несколько экранов", [
        ["home", "Главная", [["Вход", "Кнопка первая среди частых действий, искать раздел не нужно"]]],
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
      ["Отправка и поиск готовой", "Раньше вместо выписки появлялось сообщение, что она формируется, и её снова искали", [
        ["send", "Отправка", [["Что уйдёт", "Файлы, счёт и период видны до отправки"], ["Куда", "Адрес бухгалтера подставляется одним нажатием"]]],
        ["ready", "Снова главная", [["Готовая", "Ждёт там, откуда клиент начал, и открывается одним нажатием"]]],
      ]],
    ],
    edge: ["Когда всё идёт ", "не по плану"],
    edges: [
      ["Счёт закрыт", "Последние операции могли быть давно, поэтому обычный период окажется пустым", [
        ["closed-empty", "Период без операций", [["Дата закрытия", "Показана вместо остатка"], ["Подсказка", "Экран предлагает даты, когда по счёту были операции"]]],
        ["closed-preview", "Готовая выписка", [["Остаток", "На конец периода ноль, денег на счёте не осталось"]]],
      ]],
      ["Пропал интернет, а фильтры уже настроены", "Настройки остаются в черновике. Это состояние придумала сейчас, для портфолио", [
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
    process: ["Как я к этому ", "пришла"],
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
    path: ["Путь к выписке ", "до и после"],
    was: "As is", now: "To be", again: "Для второго формата всё сначала",
    wasSteps: ["Найти раздел", "Понять, что за старая выписка", "Отказаться от неё", "Настроить счёт, период, формат", "Снова найти раздел", "Узнать нужную и отправить"],
    nowSteps: ["Нажать «Создать выписку»", "Проверить период, PDF и 1С уже выбраны", "Посмотреть готовую", "Отправить оба файла"],
  },
  en: {
    back: "Portfolio", title: "Turned statement export", accent: "into one short flow", product: "Statement export in a banking app",
    proto: "Statement export prototype", hero: "You can tap through the prototype. All data is made up", open: "Open the prototype",
    labels: { about: "About", process: "Process", solution: "Solution", result: "Outcome" },
    phrase: "Ready statements now sit next to the form, PDF and 1C are created together",
    facts: [["Problem", "Customer ratings after a statement export were slowly falling. The section was hard to find, a second format meant starting over, and the finished statement had to be found again"], ["My role", "I studied the path from the entry to the success screen, customer feedback and the flows of four banks, and built the prototype"], ["Timeline", ""], ["Outcome", "A clickable prototype with waiting, a lost connection and a closed account. I built it for the portfolio, it wasn’t launched"]],
    takeaway: "The finished statement waits where the customer started",
    stats: [
      ["4", "steps", "instead of 6 to a finished statement"],
      ["2", "formats", "PDF and 1C from one setup"],
      ["11", "", "hypotheses, 9 made it into the prototype"],
      ["4", "banks", "compared by their statement flow"],
    ],
    flow: ["The customer’s path, ", "step by step"],
    portions: [
      ["From the home screen to the statement", "The entry used to lead to an old statement, with several more screens before a new one", [
        ["home", "Home", [["Entry", "The button comes first among frequent actions, there is no section to look for"]]],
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
      ["Sending it and finding it later", "Instead of the statement there used to be a message that it was being prepared, and people went looking for it again", [
        ["send", "Sending", [["What goes out", "You see the files, account and period before sending"], ["Where to", "One tap fills in the accountant’s address"]]],
        ["ready", "Back on the home screen", [["Ready", "Waits where the customer started and opens in one tap"]]],
      ]],
    ],
    edge: ["When things don’t ", "go to plan"],
    edges: [
      ["The account is closed", "Its last transactions may be long ago, so the usual period turns out empty", [
        ["closed-empty", "A period with no transactions", [["Closing date", "Shown in place of the balance"], ["Suggestion", "The screen offers dates when the account had transactions"]]],
        ["closed-preview", "Finished statement", [["Balance", "Zero at the end of the period, no money is left"]]],
      ]],
      ["The connection drops after the filters are set", "The settings stay in a draft. I designed this state now, for the portfolio", [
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
    process: ["How I ", "got here"],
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
    path: ["Getting a statement ", "before and after"],
    was: "As is", now: "To be", again: "All over again for the second format",
    wasSteps: ["Find the section", "Work out what the old statement is", "Decline it", "Set account, period, format", "Find the section again", "Spot the right one and send it"],
    nowSteps: ["Tap New statement", "Check the period, PDF and 1C are preselected", "View the finished statement", "Send both files"],
  },
};

const head = ([a, b]) => `<h2 class="case__title">${nbsp(a)}<span class="accent">${nbsp(b)}</span></h2>`;
// Both languages are in the markup and CSS shows one: the language switch changes texts, not images.
const screen = (name, alt) => ["ru", "en"].map((l) => `<img class="only-${l}" src="../assets/statement/${name}-${l}.webp" width="750" height="1624" alt="${alt}" loading="lazy" decoding="async">`).join("");
const callout = (name, i, [title, text]) => `<li style="--ru:${MARKS[`${name}-ru`][i]}%;--en:${MARKS[`${name}-en`][i]}%"><b>${nbsp(title)}</b><p>${nbsp(text)}</p></li>`;
const portion = ([name, thesis, screens]) => `<article class="portion"><div class="portion__claim"><h3>${nbsp(name)}</h3><p>${nbsp(thesis)}</p></div>
      <div class="portion__screens" role="group" aria-label="${name}">${screens.map(([file, title, callouts]) => `<figure class="shot"><div class="phone">${screen(file, title)}</div><figcaption><ul class="callouts">${callouts.map((c, i) => callout(file, i, c)).join("")}</ul></figcaption></figure>`).join("")}</div></article>`;
const track = (list, again) => `<div class="track${again ? " track--loop" : ""}">${again ? `<p class="track__again">${nbsp(again)}</p>` : ""}<ol>${list.map((x) => `<li>${nbsp(x)}</li>`).join("")}</ol></div>`;

const phones = (lang, ...names) => names.map((name) => ({ as: "phone", src: `assets/statement/${name}-${lang}.webp`, size: [750, 1624] }));

// The page in one language, as inert markup: images and the prototype load only once it is on the page.
function build(lang) {
  const t = T[lang];
  const tr = (s) => (lang === "en" && EN[s]) || s;
  const page = document.createElement("template");
  page.innerHTML = `
  <header class="block case-top" style="${caseTone("statement")}">
    <div class="actions st-bar"><a class="action action--ghost" href="../">← ${t.back}</a><span class="st-space"></span>
      <div class="lang-switch">${["ru", "en"].map((l) => `<a class="lang-switch__opt" lang="${l}" href="${l === "en" ? "?lang=en" : "./"}"${l === lang ? ' aria-current="true"' : ""}>${l.toUpperCase()}</a>`).join("")}</div></div>
    ${caseCover("statement", phones(lang, "home", "hub", "preview"))}
    <h1>${t.title} <span class="bio__role">${nbsp(t.accent)}</span></h1>
    <p class="bio__text">${nbsp(t.product)}</p>
  </header>
  ${caseAbout({ label: t.labels.about, phrase: t.phrase, facts: t.facts, action: `<a class="action action--primary" href="app/?lang=${lang}" target="_blank" rel="noopener">${t.open}</a>` })}
  <section class="block"><iframe class="st-proto" src="app/?play&lang=${lang}" title="${t.proto}"></iframe>
    <p class="st-note">${nbsp(t.hero)}</p></section>
  <section class="block case">${sectionLabel(t.labels.process)}${head(t.process)}
    <div class="artifact"><h3>${t.story}</h3><ol class="timeline">${t.storySteps.map(([name, text]) => `<li><b>${name}</b><p>${nbsp(text)}</p></li>`).join("")}</ol></div>
    <div class="artifact"><h3>${t.hyp}</h3><p class="legend"><span>${t.taken}</span><span class="is-left">${t.notTaken}</span></p><div class="hyps">${t.hypotheses.map(([stage, list, left]) => `<div><h4>${stage}</h4><ul>${list.map((x) => `<li>${nbsp(x)}</li>`).join("")}${left ? `<li class="is-left">${nbsp(left)}</li>` : ""}</ul></div>`).join("")}</div></div></section>
  <section class="block case">${sectionLabel(t.labels.solution)}${head(t.flow)}${t.portions.map(portion).join("")}</section>
  <section class="block case">${head(t.edge)}${t.edges.map(portion).join("")}</section>
  ${caseTakeaway(t.takeaway, phones(lang, "hub", "setup", "ready", "preview", "send"))}
  <section class="block case">${sectionLabel(t.labels.result)}${head(t.path)}
    <div class="lanes"><div class="lane"><h3>${t.was}</h3>${track(t.wasSteps, t.again)}</div>
      <div class="lane"><h3>${t.now}</h3>${track(t.nowSteps)}</div></div>
    <ul class="stats">${t.stats.map(([value, unit, text], i) => `<li class="stat${i % 2 ? "" : " stat--hot"}"><span>${nbsp(text)}</span><b>${value}${unit && `<small>${unit}</small>`}</b></li>`).join("")}</ul></section>
  <footer class="footer"><h2 class="footer__title">${tr(bio.contactTitle)}</h2></footer>`;
  page.content.querySelector(".footer").before(moreCases("statement", lang));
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

// Rows of screens take keyboard focus only where they scroll.
const rows = new ResizeObserver((entries) => entries.forEach(({ target }) => {
  if (target.scrollWidth > target.clientWidth) target.tabIndex = 0;
  else target.removeAttribute("tabindex");
}));
app.querySelectorAll(".portion__screens").forEach((row) => rows.observe(row));
