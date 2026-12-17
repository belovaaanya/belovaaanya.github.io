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
      ["home", "Выписку трудно найти", "Кнопка теряется среди строк на экране счёта, а новую выписку можно создать только через прошлую", "«Выписка» стоит в одном ряду с оплатой и пополнением и сразу ведёт к созданию", "Экран счёта, кнопка «Выписка» рядом с «Пополнить» и «Оплатить»"],
      ["setup", "Непонятно, что окажется внутри", "Период приходится вычитывать из имени файла, счёт не подписан, закрытых счетов и депозитов в списке нет", "Даты написаны словами, число операций, обороты и остатки видны до создания. Закрытый счёт и депозит лежат в том же списке", "Настройка выписки с периодом, числом операций и остатками"],
      ["preview", "Готовую выписку сложно отправить", "Файл ждёт в ленте операций, а отправка спрятана в меню. Каждый формат нужно выгружать отдельно", "Выписка сразу открывается в предпросмотре, «Отправить» и «Сохранить» закреплены внизу. Несколько форматов создаются за один раз", "Предпросмотр выписки с кнопками «Сохранить» и «Отправить»"],
    ],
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
    hyp: "Гипотезы", hypNote: "Пять гипотез, которые вошли в сценарий",
    hypCols: ["Что предположила", "Что это изменило"],
    hypotheses: [
      ["Выписка входит в главные действия со счётом, вместе с пополнением и платежом", "Кнопка получила тот же вес, что оплата"],
      ["Чаще всего нужна выписка по одному счёту", "Счёт уже выбран, остаётся проверить период"],
      ["Нужны выписки по закрытым счетам и депозитам", "Они лежат в общем списке отдельной группой"],
      ["Важно сначала увидеть выписку, потом скачать или отправить", "После создания открывается предпросмотр"],
      ["Короткая и долгая выписки требуют разных сценариев", "Короткую ждём на экране, долгая готовится в фоне"],
    ],
    bench: "Сценарии других банков", benchNote: "Разбила путь на три этапа. Сначала клиент ищет вход, потом настраивает выписку, потом ищет готовую. Вот приёмы, которые снимают барьеры",
    finds: [
      ["Вход", "Выписка стоит рядом с платежом и пополнением", "Взяла как есть"],
      ["Период", "Быстрый выбор сразу подсвечивает даты, в календаре видно несколько месяцев", "Добавила точки в днях с операциями"],
      ["Счёт", "Закрытые счета и депозиты можно выбрать", "Подписала дату закрытия"],
      ["Файл", "PDF открывается в предпросмотре, рядом скачивание и отправка", "Вынесла отправку в главную кнопку"],
    ],
    path: "Было и стало", pathNote: "Путь от экрана счёта до письма бухгалтеру. Готовую выписку приходилось искать заново, поэтому теперь она открывается сразу после создания",
    was: "Было", now: "Стало",
    wasSteps: ["Найти строку «Выписка» на экране счёта", "Попасть на прошлую выписку", "Нажать «Создать новую»", "Выбрать счёт и период, создать", "Найти готовую в ленте операций", "Открыть файл", "Отправить через меню"],
    nowSteps: ["Нажать «Выписка» рядом с оплатой", "Проверить период и состав, создать", "Посмотреть готовую", "Отправить"],
    end: ["Где проект ", "сейчас"], endText: "Это моё самостоятельное исследование и прототип. С релизом команды они не связаны, поэтому результатов в цифрах здесь нет", endNext: "Следующим шагом дала бы прототип клиентам и посмотрела, находят ли они вход с первой попытки, понимают ли состав выписки до создания и доходят ли до отправки без подсказок",
  },
  en: {
    back: "Portfolio", title: "Statement export", accent: "in a banking app",
    lead: "You need to find a statement, check it and send it to your accountant. I worked out what gets in customers’ way and built a flow where these steps follow one another",
    note: "Tap “Statement” on the phone or pick a scenario with an error. I made this prototype for my portfolio, based on the research. It is not the bank’s app and all data is made up", full: "Open the prototype on its own",
    answers: ["Three barriers ", "and an answer to each"], answer: "Solution",
    barriers: [
      ["home", "The statement is hard to find", "The button gets lost among the rows of the account screen, and a new statement can only be created through the previous one", "“Statement” sits in one row with Pay and Top up and leads straight to creating one", "Account screen with the Statement button next to Top up and Pay"],
      ["setup", "It’s unclear what will be inside", "You have to read the period from the file name, the account isn’t shown, and closed accounts and deposits are missing from the list", "Dates are spelled out, and the number of transactions, turnover and balances show before you create. The closed account and the deposit are in the same list", "Statement settings with the period, number of transactions and balances"],
      ["preview", "The finished statement is hard to send", "The file waits in the transaction feed, and sending is tucked away in a menu. Each format has to be exported separately", "The statement opens in a preview right away, with Send and Save fixed at the bottom. Several formats are created in one go", "Statement preview with Save and Send buttons"],
    ],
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
    hyp: "Hypotheses", hypNote: "Five that made it into the flow",
    hypCols: ["What I assumed", "What it changed"],
    hypotheses: [
      ["A statement is one of the main account actions, along with topping up and paying", "The button got the same weight as Pay"],
      ["Most statements cover a single account", "The account is already selected, you only check the period"],
      ["People need statements for closed accounts and deposits", "They are in the same list, in a group of their own"],
      ["People want to see a statement first, then download or send it", "A preview opens once the statement is created"],
      ["Short and long statements need different flows", "You wait for a short one on screen, a long one is prepared in the background"],
    ],
    bench: "Flows of other banks", benchNote: "I split the path into three stages. First you look for the entry, then you set up the statement, then you look for the finished one. These patterns remove the barriers",
    finds: [
      ["Entry", "Statement sits next to paying and topping up", "Used as is"],
      ["Period", "Quick options highlight the dates at once, the calendar shows several months", "Added dots on days with transactions"],
      ["Account", "Closed accounts and deposits can be selected", "Added the closing date"],
      ["File", "A PDF opens in a preview with download and sharing nearby", "Made sending the main button"],
    ],
    path: "Before and after", pathNote: "From the account screen to the accountant’s inbox. People had to look for the finished statement again, so now it opens as soon as it is created",
    was: "Before", now: "After",
    wasSteps: ["Find the Statement row on the account screen", "Land on the previous statement", "Tap “Create new”", "Choose the account and period, create", "Find the finished one in the transaction feed", "Open the file", "Send it through a menu"],
    nowSteps: ["Tap Statement next to Pay", "Check the period and contents, create", "View the finished statement", "Send it"],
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
  <section class="block case">${head(t.states, t.statesLead)}
    <div class="states">${t.stateList.map(([name, h, text], i) => `<figure class="shot ${rv(i)}"><div class="stage stage--small">${shot(name, h)}</div><figcaption><b>${nbsp(h)}</b>${nbsp(text)}</figcaption></figure>`).join("")}</div></section>
  <section class="block case st-process">${head(t.process, t.processLead)}
    <div class="art"><h3>${t.story}</h3><p>${nbsp(t.storyNote)}</p>${cards(t.storySteps)}</div>
    <div class="art"><h3>${t.hyp}</h3><p>${nbsp(t.hypNote)}</p><dl class="hyp"><div class="hyp__head" aria-hidden="true"><span>${t.hypCols[0]}</span><span>${t.hypCols[1]}</span></div>${t.hypotheses.map(([a, b]) => `<div><dt>${nbsp(a)}</dt><dd>${nbsp(b)}</dd></div>`).join("")}</dl></div>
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
