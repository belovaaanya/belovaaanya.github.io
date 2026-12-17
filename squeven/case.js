import { bio, en as EN } from "../js/data.js";
import { nbsp, buildActions, initTheme } from "../js/shared.js";
import { SCREENS, DEMO } from "./screens.js";
import { swapLanguage, onLanguageLink } from "../js/lang-swap.js";

const APP = "https://squeven.app/";
const IMG = "../assets/squeven/";

// Screens come from the design canvas; names and amounts on them are made up
const T = {
  ru: {
    back: "Портфолио", title: "Спроектировала приложение", accent: "для общих трат",
    lead: "Сервисам для сплита не хватало пары с общим бюджетом. Мы с мужем-разработчиком сделали Squeven для себя, и в нём пара считается одним участником",
    role: "Моя часть это идея считать пару вместе, описание функций, референсы и правки интерфейса. Каркас кода и вход через Google сделал муж",
    open: "Открыть squeven.app", note: "Экраны из макета, имена и суммы вымышленные",
    demoLabel: "Короткий сценарий, от расхода до закрытого долга", pause: "Пауза", play: "Смотреть",
    demo: [["Группа", "Сразу видно, сколько тебе должны"], ["Новый расход", "Лари пересчитаны в евро"], ["Балансы", "Аня и Ваня считаются вместе"], ["Перевод", "Долг Кати закрыт"]],
    brief: [
      ["Проблема", "В поездке платят по очереди. Сервисы считают каждого отдельно и показывают долги даже между людьми с общим бюджетом"],
      ["Решение", "Расход делится по людям, а рассчитывается пара как один участник. Ни один из семи сервисов в сравнении так не умеет"],
      ["Результат", "Первая версия работает на squeven.app. Цифр использования и проверки на людях в кейсе пока нет"],
    ],
    parts: [["Как пришли ", "к решению"], ["Сценарий ", "по шагам"], ["Когда всё идёт ", "не по плану"]],
    partLeads: ["Сравнение, правило расчёта и выбор стиля", "Номера на экранах ведут к комментариям рядом", "Поведение взято из спецификаций проекта. Экраны нарисованы для кейса, это не снимки приложения"],
    scenes: [
      { title: "Записать расход за несколько секунд", lead: "Нужны только сумма и пара слов. Остальное уже заполнено", shots: [
        ["group", "Группа", "Экран группы «Грузия 2027», тебе должны 41,20 €", ["Главная цифра стоит первой, и открывать список ради неё не нужно", "Балансы и люди рядом, чтобы было видно, из чего сложилась сумма", "Новый расход добавляют внизу, там, где лежит большой палец"]],
        ["add", "Новый расход", "Форма нового расхода, хинкали за 186 лари, около 64,10 €", ["Сумма сверху и сразу в евро, ошибку в валюте видно до сохранения", "Кто платил, как делим, дата и курс уже подставлены. Их меняют, только если нужно", "Одна большая кнопка сразу под клавиатурой"]],
      ] },
      { title: "Считать пару вместе", lead: "Общий бюджет включают один раз, и спрашивать о нём в каждом расходе не нужно", shots: [
        ["pair-offer", "Предложение", "Карточка с предложением вести общий бюджет, кнопки «Принять» и «Отклонить»", ["Сначала написано, что изменится, и только потом просят согласиться", "Отказаться так же просто, как согласиться. Кнопки стоят рядом"]],
        ["balances", "Балансы", "Балансы четырёх сторон и список из трёх переводов", ["У Ани и Вани одна карточка и одна сумма, долга между ними нет", "Переводов стало меньше, и это отмечено у самого списка", "Кнопка стоит напротив каждого перевода, искать нужного человека не придётся"]],
      ] },
      { title: "Рассчитаться и увидеть, что всё ровно", lead: "Деньги переводят в банке, а здесь отмечают, что долг закрыт", shots: [
        ["settled", "Перевод", "Записанный перевод 163,50 € со стикером «ровно!»", ["Кто отдаёт и кто получает, видно до суммы", "Пара считается вместе, но деньги приходят одному. Его выбирают здесь", "Итог написан словами, у Кати больше нет долга"]],
        ["even-group", "Группа закрыта", "Плитка «ДР Бориса» со стикером «ровно!»", ["Стикер появляется только у закрытого долга. Пока вводят сумму, его нет, чтобы не мешал"]],
      ] },
    ],
    edges: [
      { title: "Пропал интернет", lead: "В поездке это обычное дело, поэтому расход сохраняется на телефоне", shots: [
        ["edge-offline", "Расход без сети", "Группа без сети, расход на такси ждёт отправки", ["Сверху сказано, что записывать можно. Форму не блокируем", "Расход уже в списке, но с пометкой. После отправки у остальных он появится один раз"]],
        ["edge-rate", "Курс неизвестен", "Расход 240 лир без курса, в балансах пока не учтён", ["Курс не придумываем, его подставит синхронизация", "Прямо сказано, что в балансы расход пока не вошёл"]],
      ] },
      { title: "Долг закрыт не до конца", lead: "Радоваться рано, пока запись не отправлена или условия поменялись", shots: [
        ["edge-pending", "Перевод ждёт отправки", "Перевод 163,50 € записан без сети, стикера «ровно!» нет", ["Про связь сказано до суммы", "Перевод записан, но «ровно!» не показываем, пока его не увидят остальные"]],
        ["edge-split", "Пара разделилась", "Балансы, где Аня и Ваня считаются отдельно", ["Объясняем, почему суммы изменились", "У каждого снова свой баланс. Прошлые расходы исправлять не нужно, они всегда делились по людям"]],
      ] },
    ],
    end: ["Что ", "получилось"], endNotes: [["Готово", "Приложение для общих трат, в котором пара с общим бюджетом рассчитывается как один участник"], ["Что дальше", "Проверить на настоящей поездке, понятно ли людям, почему у пары один баланс"]],
    chosen: "Выбрали этот",
    notes: ["Что узнали", "Что это изменило"],
    market: ["Семь сервисов ", "и одна пустая колонка"], marketLead: "Сравнение приложений для общих трат по открытым обзорам и страницам магазинов, декабрь 2026",
    marketCols: ["Сервис", "Без лимита расходов", "Главная валюта группы", "Пара как один участник"],
    marks: { y: "да", n: "нет", p: "частично или не проверено" },
    marketNotes: ["Пару одним участником не считает ни один из семи. Бесплатно, без лимита и с главной валютой группы уже умеют многие", "Общий бюджет пары стал главной идеей продукта. Остальное приняли за обязательный минимум"],
    split: ["Один ужин, ", "два способа посчитать"], splitLead: "Схема расчёта. Аня заплатила 90 € за троих, за себя, Ваню и Бориса",
    splitCases: [["Каждый сам за себя", [["Ваня", "Аня", "30 €"], ["Борис", "Аня", "30 €"]], "Ваня должен Ане, хотя деньги у них общие"], ["Аня и Ваня вместе", [["Борис", "Аня и Ваня", "30 €"]], "Внутри пары долга нет, остался один перевод"]],
    splitLabels: ["Как рассуждали", "Что решили"],
    splitNotes: ["Если в каждом расходе спрашивать, делить на людей или на пары, запись станет медленнее и появятся ошибки", "Расход всегда делится по людям. Пара влияет только на итоговый расчёт"],
    looks: ["Один экран, ", "десять раундов"], looksLead: "Экран поездки примеряли в разных стилях на одних и тех же данных, чтобы варианты было легко сравнить",
    looksNotes: ["Наклейки оживляют экран, но мешают там, где вводят сумму", "В финал вошла ровная сетка плиток, а стикер остался только для закрытого долга"],
    lookList: [["final", "Финал"], ["quiet", "Тишина"], ["wallet", "Кошелёк"], ["paper", "Газета"], ["night", "Ночь"], ["jelly", "Желе"], ["stickers", "Стикеры"], ["bento", "Плитки"]],
    lookAlt: "Экран поездки, вариант",
  },
  en: {
    back: "Portfolio", title: "Designed an app", accent: "for shared expenses",
    lead: "Bill-splitting apps had no place for a couple with a shared budget. My husband, a developer, and I made Squeven for ourselves, and it counts a couple as one member",
    role: "My part was the idea of counting a couple as one, the feature descriptions, the references and the interface edits. My husband built the code base and Google sign-in",
    open: "Open squeven.app", note: "Screens come from the mockup in Russian, names and amounts are made up",
    demoLabel: "A short walkthrough, from an expense to a cleared debt", pause: "Pause", play: "Play",
    demo: [["Group", "You see what you are owed right away"], ["New expense", "Lari converted to euros"], ["Balances", "Anya and Vanya count as one"], ["Transfer", "Katya’s debt is cleared"]],
    brief: [
      ["Problem", "On a trip people take turns paying. Apps count everyone separately and show debts even between people who share a budget"],
      ["Solution", "An expense is split by person, while a couple settles up as one member. None of the seven services we compared can do this"],
      ["Result", "The first version is live at squeven.app. This case has no usage numbers or user testing yet"],
    ],
    parts: [["How we got ", "to the solution"], ["The flow ", "step by step"], ["When things ", "go wrong"]],
    partLeads: ["A comparison, a rule for the maths and a choice of style", "Numbers on the screens lead to the comments beside them", "The behaviour comes from the project specs. The screens were drawn for this case and are not app screenshots"],
    scenes: [
      { title: "Add an expense in seconds", lead: "It only needs an amount and a couple of words. The rest is filled in", shots: [
        ["group", "Group", "The “Georgia 2027” group screen, you are owed €41.20", ["The main number comes first, so there is no need to open a list for it", "Balances and people sit next to it and show what the sum is made of", "You add an expense at the bottom, where your thumb already is"]],
        ["add", "New expense", "New expense form, khinkali for 186 lari, about €64.10", ["The amount is on top and already in euros, so a wrong currency shows before saving", "Payer, split, date and rate are filled in. You change them only when needed", "One large button right under the keypad"]],
      ] },
      { title: "Count a couple together", lead: "A shared budget is turned on once, with no need to ask about it on every expense", shots: [
        ["pair-offer", "Suggestion", "A card suggesting a shared budget, with Accept and Decline buttons", ["It says what will change first and asks for consent after that", "Declining is as easy as accepting. The buttons sit side by side"]],
        ["balances", "Balances", "Balances of four parties and a list of three transfers", ["Anya and Vanya have one card and one sum, with no debt between them", "There are fewer transfers now, and the list itself says so", "Each transfer has its own button, so there is no one to search for"]],
      ] },
      { title: "Settle up and see that it’s even", lead: "The money moves in a bank app. Here you mark the debt as cleared", shots: [
        ["settled", "Transfer", "A recorded transfer of €163.50 with an “even!” sticker", ["You see who pays and who receives before the amount", "A couple counts as one, but the money reaches one person. You choose them here", "The outcome is written in words, Katya owes nothing"]],
        ["even-group", "Group settled", "The “Boris’s birthday” tile with an “even!” sticker", ["The sticker appears only on a cleared debt. It stays hidden while you type an amount, so it never gets in the way"]],
      ] },
    ],
    edges: [
      { title: "The connection drops", lead: "This is normal on a trip, so the expense is saved on the phone", shots: [
        ["edge-offline", "Expense offline", "The group offline, a taxi expense is waiting to be sent", ["The top line says you can keep adding. The form is not blocked", "The expense is already listed, with a label. Once sent, others will see it exactly once"]],
        ["edge-rate", "Unknown rate", "An expense of 240 lira with no rate, not in the balances yet", ["We don’t make up a rate, it arrives with the sync", "It says plainly that the expense is not in the balances yet"]],
      ] },
      { title: "The debt isn’t quite cleared", lead: "It’s too early to celebrate while a record is unsent or the terms have changed", shots: [
        ["edge-pending", "Transfer waiting", "A €163.50 transfer recorded offline, with no “even!” sticker", ["The connection is mentioned before the amount", "The transfer is recorded, but “even!” stays hidden until others can see it"]],
        ["edge-split", "The couple splits", "Balances with Anya and Vanya counted separately", ["We explain why the sums have changed", "Each has their own balance again. Past expenses need no fixing, they were always split by person"]],
      ] },
    ],
    end: ["Where it ", "landed"], endNotes: [["Done", "An app for shared expenses where a couple with a shared budget settles up as one member"], ["What’s next", "Check on a real trip whether people understand why a couple has one balance"]],
    chosen: "Our choice",
    notes: ["What we learned", "What it changed"],
    market: ["Seven services ", "and one empty column"], marketLead: "A comparison of expense-splitting apps, based on public reviews and store pages, December 2026",
    marketCols: ["Service", "No cap on expenses", "Main group currency", "Couple as one member"],
    marks: { y: "yes", n: "no", p: "partly or not verified" },
    marketNotes: ["None of the seven counts a couple as one member. Free use without a cap and a main group currency are already common", "The couple’s shared budget became the main idea of the product. The rest was taken as the required minimum"],
    split: ["One dinner, ", "two ways to count it"], splitLead: "How the maths works. Anya paid €90 for three people, herself, Vanya and Boris",
    splitCases: [["Everyone for themselves", [["Vanya", "Anya", "€30"], ["Boris", "Anya", "€30"]], "Vanya owes Anya, although they share their money"], ["Anya and Vanya together", [["Boris", "Anya and Vanya", "€30"]], "No debt inside the couple, one transfer left"]],
    splitLabels: ["The reasoning", "The decision"],
    splitNotes: ["Asking on every expense whether to split by person or by couple would slow entry down and cause mistakes", "An expense is always split by person. The couple only affects the final settlement"],
    looks: ["One screen, ", "ten rounds"], looksLead: "The trip screen was tried in different styles with the same data, which made the options easy to compare",
    looksNotes: ["Stickers bring the screen to life but get in the way where you type an amount", "The straight tile grid made the final version, and the sticker stayed only for a cleared debt"],
    lookList: [["final", "Final"], ["quiet", "Quiet"], ["wallet", "Wallet"], ["paper", "Newspaper"], ["night", "Night"], ["jelly", "Jelly"], ["stickers", "Stickers"], ["bento", "Tiles"]],
    lookAlt: "Trip screen, option",
  },
};
// Columns follow marketCols: y = yes, n = no, p = partly or not verified
const MARKET = [["Splitwise", "npn"], ["Tricount", "yyn"], ["Settle Up", "yyn"], ["Splid", "yyn"], ["Splitser", "ypn"], ["Spliit", "yyn"], ["Revolut", "ypn"], ["Squeven", "yyy"]];
const SIGN = { y: "✓", n: "✕", p: "≈" };
const head = ([a, b], lead) => `<h2 class="case__title">${nbsp(a)}<span class="accent">${nbsp(b)}</span></h2>${lead ? `<p class="case__summary">${nbsp(lead)}</p>` : ""}`;
const img = (name, w, h, alt, eager) => `<img src="${IMG}${name}.webp" width="${w}" height="${h}" alt="${alt}"${eager ? "" : ' loading="lazy"'} decoding="async">`;
const at = ([x, y]) => `left:${x}%;top:${y}%`;
const screen = (name, alt, eager) => img(name, SCREENS[name].w, SCREENS[name].h, alt, eager);
const figure = (title, label, inside) => `<figure class="shot shot--phone"><figcaption>${label ? `<span>${label}</span>` : ""}<b>${nbsp(title)}</b></figcaption>${inside}</figure>`;
const row = (label, inside) => `<div class="scroll-x" tabindex="0" role="group" aria-label="${label}"><div class="shots">${inside}</div></div>`;

const portion = ({ title, lead, shots }) => {
  let n = 0;
  const figures = shots.map(([name, label, alt]) => {
    const inside = screen(name, alt) + SCREENS[name].pins.map((p) => `<i class="pin" style="${at(p)}">${++n}</i>`).join("");
    return figure(label, "", `<div class="${SCREENS[name].h < SCREENS[name].w ? "sq-crop" : "phone"}">${inside}</div>`);
  }).join("");
  return `<div class="portion"><div class="portion__claim"><h3>${nbsp(title)}</h3><p>${nbsp(lead)}</p></div>
      <div class="portion__screens scroll-x" tabindex="0" role="group" aria-label="${title}"><div class="shots">${figures}</div></div>
      <ol class="portion__notes">${shots.flatMap((s) => s[3]).map((x) => `<li>${nbsp(x)}</li>`).join("")}</ol></div>`;
};

const why = (labels, texts) => `<dl class="artifact__why">${labels.map((label, i) => `<div><dt>${label}</dt><dd>${nbsp(texts[i])}</dd></div>`).join("")}</dl>`;
const artifact = (title, lead, labels, texts, body) => `<div class="artifact"><h3>${nbsp(title.join(""))}</h3><p class="case__summary">${nbsp(lead)}</p>${why(labels, texts)}${body}</div>`;
const market = (t) => `<table class="sq-market"><thead><tr>${t.marketCols.map((c) => `<th scope="col">${nbsp(c)}</th>`).join("")}</tr></thead><tbody>${MARKET.map(([name, marks]) => `<tr${name === "Squeven" ? ' class="is-ours"' : ""}><th scope="row">${name}</th>${[...marks].map((m) => `<td class="is-${m}"><span role="img" aria-label="${t.marks[m]}">${SIGN[m]}</span></td>`).join("")}</tr>`).join("")}</tbody></table><p class="sq-legend">≈ ${t.marks.p}</p>`;
const split = (t) => `<div class="sq-split">${t.splitCases.map(([title, debts, result]) => `<div class="sq-case"><h4>${title}</h4><ul>${debts.map(([from, to, sum]) => `<li><span>${from} → ${to}</span><b>${sum}</b></li>`).join("")}</ul><p>${nbsp(result)}</p></div>`).join("")}</div>`;
const looks = (t) => row(t.looks.join(""), t.lookList.map(([name, title]) => figure(title, name === "final" ? t.chosen : "&nbsp;", `<div class="phone">${img(`look-${name}`, 520, 1125, `${t.lookAlt} «${title}»`)}</div>`)).join(""));

const demo = (t) => `<div class="sq-demo reveal" style="--i:1" role="group" aria-label="${t.demoLabel}">
      <div class="phone">${DEMO.map((name, i) => `<span class="sq-frame${i ? "" : " is-on"}">${screen(name, t.demo[i].join(". "), true)}${SCREENS[name].tap ? `<i class="sq-tap" style="${at(SCREENS[name].tap)}"></i>` : ""}</span>`).join("")}</div>
      <div class="sq-side"><div class="sq-tabs">${t.demo.map(([name, text], i) => `<button class="sq-tab" type="button" aria-pressed="${!i}"><b>${name}</b><span>${nbsp(text)}</span></button>`).join("")}</div>
      <button class="sq-play" type="button"><span>${t.pause}</span><span>${t.play}</span></button></div></div>`;

// The page in one language, as inert markup: images load only once it is on the page.
function build(lang) {
  const t = T[lang];
  const tr = (s) => (lang === "en" && EN[s]) || s;
  const page = document.createElement("template");
  page.innerHTML = `
  <header class="block bio voc-head">
    <div class="actions sq-bar"><a class="action action--ghost" href="../">← ${t.back}</a><span class="sq-space"></span>
      <div class="lang-switch">${["ru", "en"].map((l) => `<a class="lang-switch__opt" lang="${l}" href="${l === "en" ? "?lang=en" : "./"}"${l === lang ? ' aria-current="true"' : ""}>${l.toUpperCase()}</a>`).join("")}</div></div>
    <h1><span class="bio__name">${nbsp(t.title)}</span> <span class="bio__role">${nbsp(t.accent)}</span></h1>
    <p class="bio__text">${nbsp(t.lead)}</p>
    ${demo(t)}
    <p class="sq-links"><a class="text-link text-link--out" href="${APP}" target="_blank" rel="noopener">${t.open}</a><span>${nbsp(t.note)}</span></p>
  </header>
  <section class="brief">${t.brief.map(([name, text]) => `<div><h2>${name}</h2><p>${nbsp(text)}</p></div>`).join("")}<p class="sq-role">${nbsp(t.role)}</p></section>
  <section class="case">${head(t.parts[0], t.partLeads[0])}
    ${artifact(t.market, t.marketLead, t.notes, t.marketNotes, market(t))}${artifact(t.split, t.splitLead, t.splitLabels, t.splitNotes, split(t))}${artifact(t.looks, t.looksLead, t.notes, t.looksNotes, looks(t))}</section>
  <section class="case">${head(t.parts[1], t.partLeads[1])}${t.scenes.map(portion).join("")}</section>
  <section class="case">${head(t.parts[2], t.partLeads[2])}${t.edges.map(portion).join("")}</section>
  <section class="case">${head(t.end)}${why(t.endNotes.map(([l]) => l), t.endNotes.map(([, x]) => x))}</section>
  <footer class="footer"><h2 class="footer__title">${tr(bio.contactTitle)}</h2></footer>`;
  page.content.querySelector(".footer").append(buildActions(bio.actions.map((a) => ({ ...a, label: tr(a.label), href: a.href === "cv.html" ? `../cv.html${lang === "en" ? "?lang=en" : ""}` : a.href }))));
  return page.content;
}

const HOLD = 3600, TAP = 700;
// Plays only while on screen; with reduced motion it waits for a press.
function runDemo(box) {
  const frames = [...box.querySelectorAll(".sq-frame")], tabs = [...box.querySelectorAll(".sq-tab")];
  let now = 0, timer, seen = false, paused = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const show = (i) => {
    now = i;
    frames.forEach((f, n) => { f.classList.toggle("is-on", n === i); f.classList.remove("is-tapped"); });
    tabs.forEach((b, n) => b.setAttribute("aria-pressed", n === i));
  };
  const plan = () => {
    clearTimeout(timer);
    frames[now].classList.remove("is-tapped");
    box.classList.toggle("is-paused", paused);
    if (paused || !seen || document.hidden) return;
    timer = setTimeout(() => {
      frames[now].classList.add("is-tapped");
      timer = setTimeout(() => { show((now + 1) % frames.length); plan(); }, TAP);
    }, HOLD - TAP);
  };
  tabs.forEach((b, i) => b.addEventListener("click", () => { show(i); paused = true; plan(); }));
  box.querySelector(".sq-play").addEventListener("click", () => { paused = !paused; plan(); });
  document.addEventListener("visibilitychange", plan);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; plan(); }, { threshold: 0.35 }).observe(box);
  plan();
}

function setLanguage(lang) {
  try { localStorage.setItem("lang", lang); } catch (e) {}
  document.documentElement.lang = lang;
  document.title = `Squeven — ${lang === "en" ? "Anna Belova" : "Анна Белова"}`;
}

const app = document.getElementById("app");
const start = new URLSearchParams(location.search).get("lang") === "en" ? "en" : "ru";
setLanguage(start);
app.append(build(start));
const toggle = document.getElementById("theme-toggle");
app.querySelector(".sq-bar").append(toggle);
initTheme();

document.documentElement.classList.add("js");
const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { threshold: 0.12 });
app.querySelectorAll(".block").forEach((b) => io.observe(b));

runDemo(app.querySelector(".sq-demo"));

onLanguageLink(app, (lang) => {
  setLanguage(lang);
  toggle.dispatchEvent(new Event("langchange"));
  swapLanguage(app, build(lang));
});
