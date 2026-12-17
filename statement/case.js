import { bio, en as EN } from "../js/data.js";
import { nbsp, buildActions, initTheme } from "../js/shared.js";
import { MARKS } from "./marks.js";
import { swapLanguage, onLanguageLink } from "../js/lang-swap.js";

const T = {
  ru: {
    back: "Портфолио", title: "Собрала экспорт выписки", accent: "в один короткий путь", product: "Экспорт выписки в приложении банка",
    proto: "Прототип экспорта выписки", hero: "Прототип можно нажимать. Данные вымышленные", open: "Открыть прототип",
    brief: [
      ["Проблема", "Оценка клиентов после экспорта выписки медленно снижалась. Раздел было трудно найти, ради второго формата всё настраивали заново, готовую искали ещё раз"],
      ["Решение", "Разобрала путь от входа до экрана успеха, обратную связь и сценарии четырёх банков. Готовые выписки и форма новой теперь рядом, PDF и 1С создаются вместе"],
      ["Результат", "Кликабельный прототип с ожиданием, обрывом связи и закрытым счётом. Запуска не было, поэтому показателей нет"],
    ],
    flow: ["Путь клиента ", "по шагам"],
    portions: [
      ["Переход к выписке с главной", "Раньше вход вёл к старой выписке, и до новой было ещё несколько экранов", [
        ["home", "Экран счёта", [["Вход", "Выписка стоит среди частых действий, искать раздел не нужно"]]],
        ["hub", "Выписка", [["Готовые", "Период, счёт и суммы видны без открытия"], ["Новая", "Форма начинается здесь же, до неё не нужно идти"]]],
      ]],
      ["Выбор счёта", "Клиенты просили выписку по закрытому счёту, а в форме его не было", [
        ["accounts", "Список счетов", [["Закрытый счёт", "Лежит в том же списке, рядом дата закрытия"]]],
        ["several", "Два счёта", [["Несколько сразу", "Счета видны по последним цифрам, их легко проверить"]]],
      ]],
      ["Выбор форматов", "Бухгалтерии обычно нужны PDF и файл для 1С. Раньше ради второго все фильтры настраивали заново", [
        ["setup", "Форматы", [["PDF и 1С", "Выбраны заранее, настроить всё нужно один раз"], ["Состав", "Остатки и обороты видны до создания, ошибку в периоде легко заметить"]]],
        ["preview", "Предпросмотр", [["Одна проверка", "Содержание у PDF и 1С одинаковое"]]],
      ]],
      ["Отправка и поиск готовой", "Раньше вместо выписки появлялось сообщение, что она формируется, и её снова искали", [
        ["send", "Отправка", [["Что уйдёт", "Файлы, счёт и период видны до отправки"], ["Куда", "Адрес бухгалтера подставляется одним нажатием"]]],
        ["ready", "Снова экран счёта", [["Готовая", "Ждёт там, откуда клиент начал, и открывается одним нажатием"]]],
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
      ["Запросов много", "Прошлую выписку предлагали не случайно, так снижали нагрузку. Теперь клиент видит это ограничение и выбирает сам", [
        ["busy", "Наплыв запросов", [["Выбор", "Открыть готовую сразу или подождать новую"]]],
        ["ready-toast", "Новая готова", [["Сообщение", "Открывает выписку. Пока она создаётся, экран можно закрыть"]]],
      ]],
    ],
    process: ["Как я к этому ", "пришла"],
    story: "С чего всё началось", storyHead: ["Шаг", "Что узнала", "Что сделала"],
    storySteps: [
      ["Сигнал", "Оценка клиентов после экспорта выписки снижалась медленно и постоянно. При сбоях она падает резко", "Предположила, что дело в неудобном интерфейсе"],
      ["Весь путь", "Клиент ставит оценку, когда уже прошёл сценарий до конца", "Разобрала всё от точки входа до экрана успеха"],
      ["Обратная связь", "В приложении и веб-версии просили выписку по закрытому счёту и несколько форматов сразу", "Добавила в прототип и то, и другое"],
      ["Ориентиры", "Клиенты сами называли банки, где экспорт выписки удобнее", "Посмотрела, как этот путь устроен у них"],
    ],
    hyp: "11 гипотез", hypHead: ["Этап", "Гипотеза и источник", "Что решила"], none: "Подтверждений не нашла",
    from: ["Обратная связь", "Другие банки", "Моя оценка"],
    hypotheses: [
      ["Вход", [
        ["Клиенты не могут найти раздел выписки", "Кнопка рядом с оплатой", [0]],
        ["Неудобно искать, где сделать регулярную", "Отложила, в прототипе только разовая", [1]],
        ["Не находят в выписке нужные комиссии и операции", "Фильтр операций, комиссии можно отключить", [0]],
      ]],
      ["Создание", [
        ["Неудобно выбирать период", "Готовые периоды и календарь", [0, 1]],
        ["Нужно несколько форматов сразу", "PDF и 1С выбраны заранее", [0, 1]],
        ["Неудобно настраивать счёт", "Можно отметить один или несколько", [0]],
        ["Не получается сделать выписку по закрытому счёту", "Он в том же списке", [0, 1]],
      ]],
      ["Готовая выписка", [
        ["Клиенты не могут найти созданную", "Готовые сверху, подписаны счётом и периодом", [1, 2]],
        ["Неудобно делиться", "Адрес бухгалтера подставляется одним нажатием", [1, 2]],
        ["Нужен предпросмотр", "Открывается сразу после создания", [1]],
        ["Не нравится, как выглядит сам файл", "Оставила как есть", []],
      ]],
    ],
    bench: "Сценарии других банков", benchHead: ["Этап", "Что увидела", "Что сделала"],
    finds: [
      ["Вход", "Создание новой и история прошлых собраны на одном экране", "Готовые оставила сверху, форму показала сразу"],
      ["Период", "Быстрый выбор сразу подсвечивает даты, в календаре видно несколько месяцев", "Добавила точки в днях с операциями"],
      ["Форма", "Можно выбрать закрытый счёт и выгрузить несколько форматов сразу", "PDF и 1С выбраны заранее"],
      ["Готовая выписка", "Её сразу можно посмотреть и отправить на почту или в мессенджер", "Вынесла отправку в главную кнопку"],
    ],
    path: "Было и стало", pathNote: "На одно и то же препятствие клиент натыкался дважды, по дороге к новой выписке и в поисках готовой. Теперь раздел искать не нужно",
    was: "Было", now: "Стало",
    wasSteps: ["Найти «Выписку» на экране счёта", "Разобраться, что за прошлая выписка", "Отказаться и перейти к новой", "Настроить счёт, период и один формат", "Снова найти раздел с выписками", "Понять, где нужная, и отправить", "Повторить всё для второго формата"],
    nowSteps: ["Нажать «Выписка» рядом с оплатой", "Проверить период, PDF и 1С уже выбраны", "Посмотреть готовую", "Отправить оба файла"],
    end: ["Что ", "получилось"], endText: "В прототипе можно дойти от экрана счёта до отправленного письма и пройти через каждую ошибку. Это моё самостоятельное исследование, с релизом команды оно не связано. На клиентах прототип ещё не проверен", endNext: "Следующим шагом дала бы прототип клиентам и посмотрела, находят ли они вход с первой попытки, понимают ли состав выписки до создания и доходят ли до отправки без подсказок",
  },
  en: {
    back: "Portfolio", title: "Turned statement export", accent: "into one short flow", product: "Statement export in a banking app",
    proto: "Statement export prototype", hero: "You can tap through the prototype. All data is made up", open: "Open the prototype",
    brief: [
      ["Problem", "Customer ratings after a statement export were slowly falling. The section was hard to find, a second format meant starting over, and the finished statement had to be found again"],
      ["Solution", "I studied the path from the entry to the success screen, customer feedback and the flows of four banks. Ready statements now sit next to the form, PDF and 1C are created together"],
      ["Result", "A clickable prototype with waiting, a lost connection and a closed account. It wasn’t launched, so there are no figures"],
    ],
    flow: ["The customer’s path, ", "step by step"],
    portions: [
      ["From the home screen to the statement", "The entry used to lead to an old statement, with several more screens before a new one", [
        ["home", "Account screen", [["Entry", "Statement is among the frequent actions, there is no section to look for"]]],
        ["hub", "Statement", [["Ready ones", "Period, account and totals show without opening"], ["New one", "The form starts right here"]]],
      ]],
      ["Choosing the account", "Customers asked for closed account statements, but the form didn’t list those accounts", [
        ["accounts", "List of accounts", [["Closed account", "In the same list, next to its closing date"]]],
        ["several", "Two accounts", [["Several at once", "The last digits make the accounts easy to check"]]],
      ]],
      ["Choosing the formats", "Accountants usually need a PDF and a file for 1C, their accounting software. The second one used to mean setting every filter again", [
        ["setup", "Formats", [["PDF and 1C", "Preselected, so you set everything up once"], ["Contents", "Balances and totals show before you create, a wrong period is easy to spot"]]],
        ["preview", "Preview", [["One check", "PDF and 1C have the same contents"]]],
      ]],
      ["Sending it and finding it later", "Instead of the statement there used to be a message that it was being prepared, and people went looking for it again", [
        ["send", "Sending", [["What goes out", "You see the files, account and period before sending"], ["Where to", "One tap fills in the accountant’s address"]]],
        ["ready", "Back on the account screen", [["Ready", "Waits where the customer started and opens in one tap"]]],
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
      ["Too many requests", "The previous statement was offered for a reason, it kept the load down. Now customers see the constraint and choose for themselves", [
        ["busy", "High load", [["Choice", "Open a ready one now or wait for a new one"]]],
        ["ready-toast", "The new one is ready", [["Message", "Opens the statement. You can leave the screen while it is being created"]]],
      ]],
    ],
    process: ["How I ", "got here"],
    story: "How it started", storyHead: ["Step", "What I learned", "What I did"],
    storySteps: [
      ["Signal", "Customer ratings after a statement export were falling slowly and steadily. Outages make them drop sharply", "I assumed the interface was the problem"],
      ["The whole path", "Customers give the rating once they have gone through the entire flow", "I looked at everything from the entry point to the success screen"],
      ["Feedback", "In the app and on the web, people asked for closed account statements and several formats at once", "Both are in the prototype"],
      ["Reference points", "Customers themselves named banks where exporting a statement is easier", "I looked at how those banks handle it"],
    ],
    hyp: "11 hypotheses", hypHead: ["Stage", "Hypothesis and source", "What I decided"], none: "Found no evidence",
    from: ["Feedback", "Other banks", "My own review"],
    hypotheses: [
      ["Entry", [
        ["People can’t find the statements section", "The button sits next to Pay", [0]],
        ["It’s hard to see where to set up a recurring one", "Set aside, the prototype covers one-off statements", [1]],
        ["People can’t find certain fees and transactions in a statement", "A transaction filter, and fees can be left out", [0]],
      ]],
      ["Creating", [
        ["Choosing a period is awkward", "Ready-made periods and a calendar", [0, 1]],
        ["People need several formats at once", "PDF and 1C are preselected", [0, 1]],
        ["Setting the account is awkward", "Tick one or several", [0]],
        ["There’s no way to get a closed account statement", "It is in the same list", [0, 1]],
      ]],
      ["Finished statement", [
        ["People can’t find the one they created", "Ready ones on top, labelled with account and period", [1, 2]],
        ["Sharing is awkward", "One tap fills in the accountant’s address", [1, 2]],
        ["A preview is needed", "Opens as soon as the statement is created", [1]],
        ["People don’t like how the file itself looks", "Left as is", []],
      ]],
    ],
    bench: "Flows of other banks", benchHead: ["Stage", "What I saw", "What I did"],
    finds: [
      ["Entry", "Creating a new one and the history share one screen", "Kept ready ones on top and showed the form right away"],
      ["Period", "Quick options highlight the dates at once, the calendar shows several months", "Added dots on days with transactions"],
      ["Form", "You can pick a closed account and export several formats at once", "PDF and 1C are preselected"],
      ["Finished statement", "You can view it at once and send it by email or messenger", "Made sending the main button"],
    ],
    path: "Before and after", pathNote: "People hit the same obstacle twice, on the way to a new statement and when looking for the finished one. Now there is no section to look for",
    was: "Before", now: "After",
    wasSteps: ["Find Statement on the account screen", "Work out what the previous statement is", "Decline it and go on to a new one", "Set the account, period and one format", "Find the statements section again", "Work out which one you need and send it", "Repeat it all for the second format"],
    nowSteps: ["Tap Statement next to Pay", "Check the period, PDF and 1C are already selected", "View the finished statement", "Send both files"],
    end: ["What ", "came out of it"], endText: "In the prototype you can get from the account screen to a sent email and go through every error. This is my own research, not tied to a team release. The prototype hasn’t been tested with customers yet", endNext: "Next I would give the prototype to customers and see whether they find the entry on the first try, understand what the statement includes before creating it, and get to sending without hints",
  },
};

const head = ([a, b], lead) => `<h2 class="case__title">${nbsp(a)}<span class="accent">${nbsp(b)}</span></h2>${lead ? `<p class="case__summary">${nbsp(lead)}</p>` : ""}`;
// Both languages are in the markup and CSS shows one: the language switch changes texts, not images.
const screen = (name, alt) => ["ru", "en"].map((l) => `<img class="only-${l}" src="../assets/statement/${name}-${l}.webp" width="750" height="1624" alt="${alt}" loading="lazy" decoding="async">`).join("");
const callout = (name, i, [title, text]) => `<li style="--ru:${MARKS[`${name}-ru`][i]}%;--en:${MARKS[`${name}-en`][i]}%"><b>${nbsp(title)}</b><p>${nbsp(text)}</p></li>`;
const portion = ([name, thesis, screens]) => `<article class="portion"><div class="portion__claim"><h3>${nbsp(name)}</h3><p>${nbsp(thesis)}</p></div>
      <div class="portion__screens" role="group" aria-label="${name}">${screens.map(([file, title, callouts]) => `<figure class="shot"><div class="phone">${screen(file, title)}</div><figcaption><ul class="callouts">${callouts.map((c, i) => callout(file, i, c)).join("")}</ul></figcaption></figure>`).join("")}</div></article>`;
const table = (head, rows) => `<table class="analogs"><thead><tr>${head.map((x) => `<th scope="col">${x}</th>`).join("")}</tr></thead><tbody>${rows.map(([a, ...rest]) => `<tr><th scope="row">${a}</th>${rest.map((x) => `<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
const texts = (rows) => rows.map(([a, ...rest]) => [a, ...rest.map(nbsp)]);
const steps = (name, list) => `<div><h4>${name}</h4><ol>${list.map((x) => `<li>${nbsp(x)}</li>`).join("")}</ol></div>`;

// The page in one language, as inert markup: images and the prototype load only once it is on the page.
function build(lang) {
  const t = T[lang];
  const tr = (s) => (lang === "en" && EN[s]) || s;
  const page = document.createElement("template");
  page.innerHTML = `
  <header class="block st-head">
    <div class="actions st-bar"><a class="action action--ghost" href="../">← ${t.back}</a><span class="st-space"></span>
      <div class="lang-switch">${["ru", "en"].map((l) => `<a class="lang-switch__opt" lang="${l}" href="${l === "en" ? "?lang=en" : "./"}"${l === lang ? ' aria-current="true"' : ""}>${l.toUpperCase()}</a>`).join("")}</div></div>
    <h1>${t.title} <span class="bio__role">${nbsp(t.accent)}</span></h1>
    <p class="bio__text">${nbsp(t.product)}</p>
    <iframe class="st-proto" src="app/?play&lang=${lang}" title="${t.proto}"></iframe>
    <p class="st-note">${nbsp(t.hero)}</p>
  </header>
  <section class="block brief">${t.brief.map(([name, text]) => `<div><h2>${name}</h2><p>${nbsp(text)}</p></div>`).join("")}
    <a class="action action--primary" href="app/?lang=${lang}" target="_blank" rel="noopener">${t.open}</a></section>
  <section class="block case">${head(t.process)}
    <div class="artifact"><h3>${t.story}</h3>${table(t.storyHead, texts(t.storySteps))}</div>
    <div class="artifact"><h3>${t.bench}</h3>${table(t.benchHead, texts(t.finds))}</div>
    <div class="artifact"><h3>${t.hyp}</h3>${table(t.hypHead, t.hypotheses.flatMap(([stage, list]) => list.map(([a, b, from], i) => [i ? "" : stage, `${nbsp(a)}<small>${from.map((k) => t.from[k]).join(", ") || t.none}</small>`, nbsp(b)])))}</div>
    <div class="artifact"><h3>${t.path}</h3><p>${nbsp(t.pathNote)}</p><div class="paths">${steps(t.was, t.wasSteps)}${steps(t.now, t.nowSteps)}</div></div></section>
  <section class="block case">${head(t.flow)}${t.portions.map(portion).join("")}</section>
  <section class="block case">${head(t.edge)}${t.edges.map(portion).join("")}</section>
  <section class="block case">${head(t.end)}<div class="case__summary"><p>${nbsp(t.endText)}</p><p>${nbsp(t.endNext)}</p></div></section>
  <footer class="footer"><h2 class="footer__title">${tr(bio.contactTitle)}</h2></footer>`;
  page.content.querySelector(".footer").append(buildActions(bio.actions.map((a) => ({ ...a, label: tr(a.label), href: a.href === "cv.html" ? `../cv.html${lang === "en" ? "?lang=en" : ""}` : a.href }))));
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
