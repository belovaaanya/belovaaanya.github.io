import { bio, en as EN } from "../js/data.js";
import { nbsp, buildActions, initTheme } from "../js/shared.js";
import { swapLanguage, onLanguageLink } from "../js/lang-swap.js";

const T = {
  ru: {
    back: "Портфолио", title: "Экспорт выписки", accent: "в приложении банка",
    lead: "Выписку нужно найти, проверить и отправить бухгалтеру. Я разобрала, что мешает клиентам на этом пути, и собрала сценарий, где всё это делается подряд",
    note: "Нажмите «Выписка» на телефоне или выберите сценарий с ошибкой. Прототип собран для портфолио по мотивам исследования. Это не приложение банка, данные вымышленные", full: "Открыть прототип отдельно",
    answers: ["Три барьера ", "и ответ на каждый"], answer: "Решение",
    barriers: [
      ["hub", "Вход вёл к старой выписке", "Сначала предлагалась прошлая выписка, и приходилось вчитываться, за какой она период и по какому счёту. До новой было ещё несколько экранов", "Всё собрано на одном экране. Сверху готовые выписки с периодом, счётом и суммами, под ними сразу форма новой", "Экран «Выписка», сверху готовые, ниже форма новой"],
      ["setup", "Форму заполняли дважды", "Бухгалтерии обычно нужны и PDF, и файл для 1С, а выбрать можно было один формат. Для второго все фильтры настраивали заново. Закрытого счёта в списке не было", "PDF и 1С выбраны сразу и создаются за один раз, закрытый счёт лежит в общем списке. На виду счёт, период, операции и формат, остальное убрано в «Дополнительно»", "Настройка выписки, где сразу выбраны PDF и 1С"],
      ["preview", "Готовую искали заново", "Вместо выписки появлялось сообщение, что она формируется. Потом клиент снова искал раздел и снова разбирался, где нужный счёт и период", "Выписка открывается сразу, отсюда её можно сохранить, отправить на почту или в мессенджер. Позже она ждёт в разделе «Готовые»", "Предпросмотр выписки с кнопками «Сохранить» и «Отправить»"],
    ],
    fork: ["Развилка ", "при высокой нагрузке"], forkH: "Готовая выписка вместо очереди", forkWas: "Прошлую выписку предлагали не случайно, так снижали нагрузку. Когда запросов много, это ограничение остаётся",
    forkFix: "Экран предупреждает, что новую придётся подождать, и показывает, какие уже готовы. По периоду, счёту и суммам видно, подойдут ли они. Форма новой остаётся ниже", forkAlt: "Предупреждение о высокой нагрузке над готовыми выписками",
    states: ["Когда всё идёт ", "не по плану"], statesLead: "Тупиков быть не должно. Счёт, период и формат сохраняются в каждом из этих случаев",
    stateList: [
      ["empty", "За период нет операций", "Экран говорит об этом до создания и предлагает ближайшие даты с операциями"],
      ["calendar", "Даты не вспомнить", "В календаре точкой отмечены дни, когда были операции"],
      ["slow", "Операций много", "Экран можно закрыть или отменить создание. Готовая выписка появится на экране счёта"],
      ["error", "Пропала сеть", "Понятно, что выписка не создана. Повтор запускается одной кнопкой"],
    ],
    process: ["Как я к этому ", "пришла"], processLead: "Обратная связь клиентов, сценарии 4 других банков и 10+ гипотез свелись к трём барьерам",
    story: "С чего всё началось", storyNote: "Прошла путь от тревожного сигнала до причин, которые можно исправить в интерфейсе",
    storySteps: [
      ["Сигнал", "Оценка клиентов после экспорта выписки снижалась медленно и постоянно. При сбоях она падает резко", "Предположила, что дело в неудобном интерфейсе"],
      ["Весь путь", "Клиент ставит оценку, когда уже прошёл сценарий до конца", "Разобрала всё от точки входа до экрана успеха"],
      ["Обратная связь", "В приложении и веб-версии просили выписку по закрытому счёту и несколько форматов сразу", "Добавила в прототип и то, и другое"],
      ["Ориентиры", "Клиенты сами называли банки, где экспорт выписки удобнее", "Посмотрела, как этот путь устроен у них"],
    ],
    hyp: "Гипотезы", hypNote: "Разложила их по трём этапам и отметила, откуда взялась каждая. Где подтверждений не нашлось, ничего не меняла",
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
        ["Неудобно делиться", "Почта и мессенджер в одном окне", [1, 2]],
        ["Нужен предпросмотр", "Открывается сразу после создания", [1]],
        ["Не нравится, как выглядит сам файл", "Подтверждений не нашла, оставила как есть", []],
      ]],
    ],
    bench: "Сценарии других банков", benchNote: "Разбила путь на три этапа. Сначала клиент ищет вход, потом настраивает выписку, потом ищет готовую. Вот приёмы, которые снимают барьеры",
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
    end: ["Где проект ", "сейчас"], endText: "Это моё самостоятельное исследование и прототип. С релизом команды они не связаны, поэтому результатов в цифрах здесь нет", endNext: "Следующим шагом дала бы прототип клиентам и посмотрела, находят ли они вход с первой попытки, понимают ли состав выписки до создания и доходят ли до отправки без подсказок",
  },
  en: {
    back: "Portfolio", title: "Statement export", accent: "in a banking app",
    lead: "You need to find a statement, check it and send it to your accountant. I worked out what gets in customers’ way and built a flow where these steps follow one another",
    note: "Tap “Statement” on the phone or pick a scenario with an error. I made this prototype for my portfolio, based on the research. It is not the bank’s app and all data is made up", full: "Open the prototype on its own",
    answers: ["Three barriers ", "and an answer to each"], answer: "Solution",
    barriers: [
      ["hub", "The entry led to an old statement", "The previous statement was offered first, and you had to work out its period and account. A new one was still several screens away", "Everything is on one screen. Ready statements with their period, account and totals on top, the form for a new one right below", "Statement screen with ready ones on top and the new statement form below"],
      ["setup", "The form had to be filled in twice", "Accountants usually need both a PDF and a file for 1C, their accounting software, but you could pick only one format. The second meant setting every filter again. Closed accounts weren’t in the list", "PDF and 1C are preselected and created in one go, the closed account is in the same list. Account, period, transactions and format stay in view, the rest is under More options", "Statement settings with PDF and 1C both selected"],
      ["preview", "The finished one had to be found again", "Instead of the statement you got a message that it was being prepared. Later you looked for the section again and worked out the right account and period again", "The statement opens right away, and you can save it or send it by email or messenger. Later it waits under Ready", "Statement preview with Save and Send buttons"],
    ],
    fork: ["The trade-off ", "under high load"], forkH: "A ready statement instead of a queue", forkWas: "The previous statement was offered for a reason, it kept the load down. When there are many requests, that constraint is still there",
    forkFix: "The screen warns that a new one will take longer and shows what is already there. The period, account and totals tell you whether it will do. The form for a new one stays below", forkAlt: "High load notice above the ready statements",
    states: ["When things don’t ", "go to plan"], statesLead: "There should be no dead ends. The account, period and format are kept in every one of these cases",
    stateList: [
      ["empty", "No transactions in the period", "The screen says so before you create and offers the nearest dates that have some"],
      ["calendar", "You can’t recall the dates", "A dot in the calendar marks the days that had transactions"],
      ["slow", "Lots of transactions", "You can leave the screen or cancel. The finished statement will appear on the account screen"],
      ["error", "The connection is lost", "It’s clear that the statement wasn’t created. One button tries again"],
    ],
    process: ["How I ", "got here"], processLead: "Customer feedback, the flows of 4 other banks and 10+ hypotheses came down to three barriers",
    story: "How it started", storyNote: "From a worrying signal to causes that the interface can fix",
    storySteps: [
      ["Signal", "Customer ratings after a statement export were falling slowly and steadily. Outages make them drop sharply", "I assumed the interface was the problem"],
      ["The whole path", "Customers give the rating once they have gone through the entire flow", "I looked at everything from the entry point to the success screen"],
      ["Feedback", "In the app and on the web, people asked for closed account statements and several formats at once", "Both are in the prototype"],
      ["Reference points", "Customers themselves named banks where exporting a statement is easier", "I looked at how those banks handle it"],
    ],
    hyp: "Hypotheses", hypNote: "I sorted them into three stages and marked where each one came from. Where I found no evidence, I changed nothing",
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
        ["Sharing is awkward", "Email and messenger in one window", [1, 2]],
        ["A preview is needed", "Opens as soon as the statement is created", [1]],
        ["People don’t like how the file itself looks", "Found no evidence, left as is", []],
      ]],
    ],
    bench: "Flows of other banks", benchNote: "I split the path into three stages. First you look for the entry, then you set up the statement, then you look for the finished one. These patterns remove the barriers",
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
    end: ["Where the project ", "stands"], endText: "This is my own research and prototype. It isn’t tied to a team release, so there are no result figures here", endNext: "Next I would give the prototype to customers and see whether they find the entry on the first try, understand what the statement includes before creating it, and get to sending without hints",
  },
};

const head = ([a, b], lead) => `<h2 class="case__title">${nbsp(a)}<span class="accent">${nbsp(b)}</span></h2>${lead ? `<p class="case__summary">${nbsp(lead)}</p>` : ""}`;
const rv = (i) => `reveal" style="--i:${i}`;
// Both languages are in the markup and CSS shows one: the language switch changes texts, not images.
const shot = (name, alt) => ["ru", "en"].map((l) => `<img class="only-${l}" src="../assets/statement/${name}-${l}.webp" width="780" height="1600" alt="${alt}" loading="lazy" decoding="async">`).join("");
const cards = (list) => `<ul class="finds">${list.map(([a, b, c]) => `<li class="card"><h4>${a}</h4><p>${nbsp(b)}</p><p class="finds__mine">${nbsp(c)}</p></li>`).join("")}</ul>`;
const steps = (name, list, kind) => `<div class="path path--${kind}"><h4>${name}</h4><ol>${list.map((x) => `<li>${nbsp(x)}</li>`).join("")}</ol></div>`;

// The page in one language, as inert markup: images and the prototype load only once it is on the page.
function build(lang) {
  const t = T[lang];
  const tr = (s) => (lang === "en" && EN[s]) || s;
  const page = document.createElement("template");
  page.innerHTML = `
  <header class="block st-head">
    <div class="actions st-bar"><a class="action action--ghost" href="../">← ${t.back}</a><span class="st-space"></span>
      <div class="lang-switch">${["ru", "en"].map((l) => `<a class="lang-switch__opt" lang="${l}" href="${l === "en" ? "?lang=en" : "./"}"${l === lang ? ' aria-current="true"' : ""}>${l.toUpperCase()}</a>`).join("")}</div></div>
    <h1>${t.title} <span class="st-accent">${nbsp(t.accent)}</span></h1>
    <p class="bio__text">${nbsp(t.lead)}</p>
    <iframe class="st-proto" src="app/?lang=${lang}" title="${t.title}"></iframe>
    <p class="st-note">${nbsp(t.note)}. <a class="text-link text-link--out" href="app/?lang=${lang}" target="_blank" rel="noopener">${t.full}</a></p>
  </header>
  <section class="block case">${head(t.answers)}
    <ol class="barriers">${t.barriers.map(([name, h, was, fix, alt], i) => `<li class="chapter ${rv(0)}"><div class="chapter__text"><h3><i>${i + 1}</i>${nbsp(h)}</h3><p>${nbsp(was)}</p><p class="fix"><b>${t.answer}</b>${nbsp(fix)}</p></div><div class="stage stage--${name}">${shot(name, alt)}</div></li>`).join("")}</ol></section>
  <section class="block case">${head(t.fork)}
    <div class="chapter ${rv(0)}"><div class="chapter__text"><h3>${nbsp(t.forkH)}</h3><p>${nbsp(t.forkWas)}</p><p class="fix"><b>${t.answer}</b>${nbsp(t.forkFix)}</p></div><div class="stage stage--home">${shot("busy", t.forkAlt)}</div></div></section>
  <section class="block case">${head(t.states, t.statesLead)}
    <div class="states">${t.stateList.map(([name, h, text], i) => `<figure class="shot ${rv(i)}"><div class="stage stage--small">${shot(name, h)}</div><figcaption><b>${nbsp(h)}</b>${nbsp(text)}</figcaption></figure>`).join("")}</div></section>
  <section class="block case st-process">${head(t.process, t.processLead)}
    <div class="art"><h3>${t.story}</h3><p>${nbsp(t.storyNote)}</p>${cards(t.storySteps)}</div>
    <div class="art"><h3>${t.hyp}</h3><p>${nbsp(t.hypNote)}</p><div class="map">${t.hypotheses.map(([stage, list]) => `<div><h4>${stage}</h4><ul class="map__list">${list.map(([a, b, from]) => `<li><p>${nbsp(a)}</p><p class="map__out">${nbsp(b)}</p>${from.length ? `<div class="map__from">${from.map((k) => `<span>${t.from[k]}</span>`).join("")}</div>` : ""}</li>`).join("")}</ul></div>`).join("")}</div></div>
    <div class="art"><h3>${t.bench}</h3><p>${nbsp(t.benchNote)}</p>${cards(t.finds)}</div>
    <div class="art"><h3>${t.path}</h3><p>${nbsp(t.pathNote)}</p><div class="paths">${steps(t.was, t.wasSteps, "was")}${steps(t.now, t.nowSteps, "now")}</div></div></section>
  <section class="block case">${head(t.end)}<div class="case__summary"><p>${nbsp(t.endText)}</p><p>${nbsp(t.endNext)}</p></div></section>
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
