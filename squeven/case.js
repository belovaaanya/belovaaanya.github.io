import { bio, en as EN } from "../js/data.js";
import { nbsp, buildActions, initTheme } from "../js/shared.js";
import { swapLanguage, onLanguageLink } from "../js/lang-swap.js";

const APP = "https://squeven.app/";
const IMG = "../assets/squeven/";

// Screens come from the design canvas; names and amounts on them are made up
const T = {
  ru: {
    back: "Портфолио", title: "Squeven", accent: "без лишних долгов",
    lead: "Приложение для поездок и компаний, где платят по очереди. Показывает, кто кому должен, и считает пару с общим бюджетом одним участником",
    heroAlt: "Три экрана Squeven. Новый расход, группа «Грузия 2027» с балансом 41,20 € и балансы участников",
    open: "Открыть squeven.app", note: "Первая версия работает, вход через Google. На странице экраны из макета, имена и суммы вымышленные",
    flow: ["От расхода ", "до «ровно!»"], flowLead: "На экране одна главная цифра. Сначала видно, сколько тебе должны, детали лежат в плитках ниже",
    steps: [
      ["group", "Группа", "Баланс крупно, рядом люди и курс", "Экран группы «Грузия 2027», тебе должны 41,20 €"],
      ["add", "Новый расход", "Лари сразу пересчитаны в евро", "Форма нового расхода, хинкали за 186 лари, около 64,10 €"],
      ["balances", "Балансы", "Кто получит, кто отдаст и какие переводы закроют долги", "Балансы четырёх сторон и список из трёх переводов"],
      ["settled", "Перевод", "Записали перевод, и у Кати больше нет долга", "Записанный перевод 163,50 € со стикером «ровно!»"],
    ],
    pair: ["Аня и Ваня ", "считаются вместе"], pairLead: "У пары общий бюджет, поэтому долгов внутри неё нет. Остальные рассчитываются с ними как с одним участником",
    pairSteps: [
      ["pair-offer", 354, "Предложить", "Приложение сразу объясняет, что изменится", "Карточка с предложением вести общий бюджет, кнопки «Принять» и «Отклонить»"],
      ["pair-balance", 304, "Посчитать", "У двоих один баланс", "Плитки балансов, Аня и Ваня вместе получат 184,60 €"],
      ["pair-transfer", 290, "Рассчитаться", "Перевод записан на того, кто получил деньги", "Выбор получателя перевода, Аня или Ваня"],
    ],
    even: ["Стикер ", "появляется по делу"], evenLead: "Суммы, поля и клавиатура всегда стоят ровно. Наклейка «ровно!» отмечает закрытый долг, и этот момент легко заметить",
    evenShots: [["even-group", 344, "Все в группе рассчитались", "Плитка «ДР Бориса» со стикером «ровно!»"], ["even-transfer", 272, "Перевод закрыл долг", "Сумма перевода 163,50 € со стикером «ровно!»"]],
    looks: ["Один экран, ", "десять раундов"], looksLead: "Экран поездки примеряли в разных стилях на одних и тех же данных, чтобы варианты было легко сравнить. В финал вошла сетка плиток, а от наклеек остался один стикер",
    lookList: [["quiet", "Тишина"], ["wallet", "Кошелёк"], ["paper", "Газета"], ["night", "Ночь"], ["jelly", "Желе"], ["stickers", "Стикеры"], ["bento", "Плитки"], ["final", "Финал"]],
    lookAlt: "Экран поездки, вариант",
  },
  en: {
    back: "Portfolio", title: "Squeven", accent: "with fewer debts to chase",
    lead: "An app for trips and groups where people take turns paying. It shows who owes whom and treats a couple with a shared budget as one member",
    heroAlt: "Three Squeven screens. A new expense, the “Georgia 2027” group with a balance of €41.20, and everyone’s balances",
    open: "Open squeven.app", note: "The first version is live, with Google sign-in. The screens here come from the mockup in Russian, names and amounts are made up",
    flow: ["From an expense ", "to “all even”"], flowLead: "Each screen has one main number. You see what you are owed first, and the details sit in the tiles below",
    steps: [
      ["group", "Group", "A large balance, with people and the rate beside it", "The “Georgia 2027” group screen, you are owed €41.20"],
      ["add", "New expense", "Lari convert to euros right away", "New expense form, khinkali for 186 lari, about €64.10"],
      ["balances", "Balances", "Who gets money, who pays and which transfers clear the debts", "Balances of four parties and a list of three transfers"],
      ["settled", "Transfer", "The transfer is recorded and Katya owes nothing", "A recorded transfer of €163.50 with an “even!” sticker"],
    ],
    pair: ["Anya and Vanya ", "count as one"], pairLead: "A couple shares a budget, so there are no debts inside it. Everyone else settles up with them as with one member",
    pairSteps: [
      ["pair-offer", 354, "Suggest", "The app says upfront what will change", "A card suggesting a shared budget, with Accept and Decline buttons"],
      ["pair-balance", 304, "Count", "Two people, one balance", "Balance tiles, Anya and Vanya together get €184.60"],
      ["pair-transfer", 290, "Settle up", "The transfer goes to whoever received the money", "Choosing who received the transfer, Anya or Vanya"],
    ],
    even: ["The sticker ", "has a reason to appear"], evenLead: "Amounts, fields and the keypad always stay straight. The “even!” sticker marks a cleared debt, so the moment is easy to notice",
    evenShots: [["even-group", 344, "Everyone in the group is settled", "The “Boris’s birthday” tile with an “even!” sticker"], ["even-transfer", 272, "The transfer cleared the debt", "A €163.50 transfer with an “even!” sticker"]],
    looks: ["One screen, ", "ten rounds"], looksLead: "The trip screen was tried in different styles with the same data, which made the options easy to compare. The tile grid made the final version, and one sticker stayed from the sticker look",
    lookList: [["quiet", "Quiet"], ["wallet", "Wallet"], ["paper", "Newspaper"], ["night", "Night"], ["jelly", "Jelly"], ["stickers", "Stickers"], ["bento", "Tiles"], ["final", "Final"]],
    lookAlt: "Trip screen, option",
  },
};
const head = ([a, b], lead) => `<h2 class="case__title">${nbsp(a)}<span class="accent">${nbsp(b)}</span></h2><p class="case__summary">${nbsp(lead)}</p>`;
const rv = (i) => `reveal" style="--i:${i}`;
const img = (name, w, h, alt, eager) => `<img src="${IMG}${name}.webp" width="${w}" height="${h}" alt="${alt}"${eager ? "" : ' loading="lazy"'} decoding="async">`;
const caption = (name, text) => `<figcaption><b>${name}</b>${text ? `<span>${nbsp(text)}</span>` : ""}</figcaption>`;

// The page in one language, as inert markup: images load only once it is on the page.
function build(lang) {
  const t = T[lang];
  const tr = (s) => (lang === "en" && EN[s]) || s;
  const page = document.createElement("template");
  page.innerHTML = `
  <header class="block bio voc-head">
    <div class="actions sq-bar"><a class="action action--ghost" href="../">← ${t.back}</a><span class="sq-space"></span>
      <div class="lang-switch">${["ru", "en"].map((l) => `<a class="lang-switch__opt" lang="${l}" href="${l === "en" ? "?lang=en" : "./"}"${l === lang ? ' aria-current="true"' : ""}>${l.toUpperCase()}</a>`).join("")}</div></div>
    <h1><span class="bio__name">${t.title}</span> <span class="bio__role">${t.accent}</span></h1>
    <p class="bio__text">${nbsp(t.lead)}</p>
    <div class="sq-hero ${rv(1)}" role="img" aria-label="${t.heroAlt}">${["add", "group", "balances"].map((name) => `<span class="sq-phone">${img(name, 780, 1688, "", true)}</span>`).join("")}</div>
    <p class="sq-links"><a class="text-link text-link--out" href="${APP}" target="_blank" rel="noopener">${t.open}</a><span>${nbsp(t.note)}</span></p>
  </header>
  <section class="block case">${head(t.flow, t.flowLead)}
    <div class="sq-steps">${t.steps.map(([name, title, text, alt], i) => `<figure class="shot ${rv(i)}"><span class="sq-screen">${img(name, 780, 1688, alt)}</span>${caption(title, text)}</figure>`).join("")}</div></section>
  <section class="block case">${head(t.pair, t.pairLead)}
    <div class="sq-crops">${t.pairSteps.map(([name, h, title, text, alt], i) => `<figure class="shot ${rv(i)}"><span class="sq-crop">${img(name, 716, h, alt)}</span>${caption(title, text)}</figure>`).join("")}</div></section>
  <section class="block case">${head(t.even, t.evenLead)}
    <div class="sq-crops sq-crops--two">${t.evenShots.map(([name, h, title, alt], i) => `<figure class="shot ${rv(i)}"><span class="sq-crop">${img(name, 764, h, alt)}</span>${caption(title)}</figure>`).join("")}</div></section>
  <section class="block case">${head(t.looks, t.looksLead)}
    <div class="sq-looks" tabindex="0" role="group" aria-label="${t.looks.join("")}">${t.lookList.map(([name, title], i) => `<figure class="shot ${rv(i % 4)}"><span class="sq-screen${name === "final" ? " is-final" : ""}">${img(`look-${name}`, 520, 1125, `${t.lookAlt} «${title}»`)}</span>${caption(title)}</figure>`).join("")}</div></section>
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
app.querySelector(".sq-bar").append(toggle);
initTheme();

document.documentElement.classList.add("js");
const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { threshold: 0.12 });
app.querySelectorAll(".block").forEach((b) => io.observe(b));

onLanguageLink(app, (lang) => {
  setLanguage(lang);
  toggle.dispatchEvent(new Event("langchange"));
  swapLanguage(app, build(lang));
});
