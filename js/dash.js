// The VOC dashboard on the home card: the role page of the public synthetic demo, its markup and the CSS rules it uses,
// taken by tools/capture-dash.mjs into assets/dash/. It loads into a shadow root as the card comes near, so the two style sheets never meet.
const BASE = new URL("../assets/dash/", import.meta.url);
const DESIGN = 1440;

// The demo is in Russian only; a text missing here stays Russian, so add it after a new capture (the tool lists the texts).
const EN = {
  "Главная": "Home", "Предприниматель": "Business owner", "Бухгалтер": "Accountant", "Фин.эксперт": "Finance expert", "Альфа-Босс": "Alfa-Boss",
  "Раскатки АБМ": "ABM rollouts", "Бета": "Beta", "Сравнение выборок": "Sample comparison", "Данные выгрузки": "Export data",
  "Последняя оценка — 31.05.26": "Last rating 31.05.26", "Данные отстают от сегодня на 201 день": "Data is behind today", "Выгрузка: 01.04.26–31.05.26": "Export 01.04.26–31.05.26",
  "Оценок в срезе: 4 025": "Ratings in the slice 4,025", "Поделиться": "Share", "Справка": "Help", "Развернуть меню": "Expand menu",
  "Канал": "Channel", "АБМ": "ABM", "АБМ — Мобильный банк для бизнеса": "ABM, the mobile bank for business", "НИБ": "NIB", "НИБ — Интернет-банк для бизнеса": "NIB, the internet bank for business",
  "Все сегменты": "All segments", "Все триггеры": "All triggers", "Все опер. системы": "All OS", "С кэшбеком": "With cashback",
  "Дельта в карточках метрик — от 01.04–30.04.26 к 01.05–31.05.26": "Metric cards compare 01.05–31.05.26 with 01.04–30.04.26",
  "VOC АБМ": "VOC ABM", "VOC АБМ — Мобильный банк для бизнеса": "VOC ABM, the mobile bank for business", "В плане": "On plan", "План: 4,88–4,95": "Plan 4.88–4.95",
  "рост": "up", ", к предыдущему периоду": " on the previous period", "4 025 оценок": "4,025 ratings",
  "Конверсия опроса в оценку": "Survey to rating conversion", "Опрос": "Survey", "Оценки": "Ratings", "С ОС": "With feedback",
  "Данные в процессе сбора": "Data is being collected", ". Подключаем MAU и рассылки опроса": ". MAU and survey mailings are being connected",
  "Главный вывод": "Key finding", "Вывод без LLM": "Found without an LLM", "VOC вырос — драйвер · Триггер": "VOC rose, driver · Trigger", "Зарплатный проект": "Payroll project",
  "Сегмент: Малый и микробизнес · Раскатка АБМ 06.05.26": "Small and micro business · ABM rollout 06.05.26",
  "Динамика и проблемы": "Trends and problems", "Динамика VOC": "VOC trend", "Оценки: 4 025": "Ratings 4,025", "Дни": "Days", "Недели": "Weeks", "Месяцы": "Months",
  "Все": "All", "План": "Plan", "с 27.04": "27.04", "с 04.05": "04.05", "с 11.05": "11.05", "с 18.05": "18.05", "с 25.05": "25.05",
  "Крит. снижение VOC": "Critical VOC drop", "Авария": "Outage", "Вся история": "All history",
  "Ключевые срезы": "Key slices", "Триггеры": "Triggers", "Продукты": "Products", "Категории негатива": "Negative categories", "Версии": "Versions",
  "Ниже плана": "Below plan", "Выше плана": "Above plan", "Упоминаний": "Mentions", "Элемент": "Element", "Оценок": "Ratings", "Урон": "Damage",
  "Экспорт выписки из раздела": "Statement export from the section", "Просмотр выписки": "Statement view", "Валютный контроль": "Currency control",
  "Отправка платежа": "Payment sending", "Заявка на кредит": "Loan application", "Обращение в поддержку": "Support request",
  "По частотности · Показано 10 из 12": "By frequency · 10 of 12 shown", "* Мало оценок: меньше 400 оценок за период": "* Few ratings, under 400 in the period", "Показать ещё": "Show more",
  "Календарь событий": "Event calendar", "По оценкам": "From ratings", "Внешние события": "External events", "Раскатка АБМ": "ABM rollout", "В ленте 9 событий": "9 events in the feed",
  "Поиск по событиям": "Search events", "Поиск: ММБ, платежи…": "Search SMB, payments…",
  "Затронуто: 3 % пользователей": "3 % of users affected", "Канал: НИБ (другой канал)": "NIB channel (another channel)", "Затронуто: 12 % пользователей": "12 % of users affected",
  "Канал: АБМ": "ABM channel", "Сбой отправки платежей": "Payments failed to send", "Снижение VOC ниже плана": "VOC below plan", "Продукт: Платежи": "Payments product",
  "· 42 оценки": "· 42 ratings", "Триггер: Отправка платежа": "Payment sending trigger", "· 32 оценки": "· 32 ratings", "Сегмент: Малый и микробизнес": "Small and micro business",
  "· 107 оценок": "· 107 ratings", "Весь срез": "Whole slice", "· 161 оценка": "· 161 ratings", "Новый экран платежей": "New payments screen", "· 10 000 пинов": "· 10,000 PINs",
  "· 41 оценка": "· 41 ratings", "MAU канала за месяц:": "Channel MAU for the month:", "Получили опрос:": "Got the survey:", "Поставили оценку:": "Rated:",
  "Сниженные оценки 1–3:": "Low ratings 1–3:", "С комментарием или обзвоном:": "With a comment or a call:", "Обновлённый вход": "Updated sign-in", "· 15 000 пинов": "· 15,000 PINs", "· все каналы": "· all channels",
};

export function buildDash(lang, alt) {
  const el = document.createElement("div");
  el.className = "dash-frame";
  el.setAttribute("role", "img");
  el.setAttribute("aria-label", alt);
  return el;
}

let source;
const load = () => (source ??= Promise.all(["role.html", "role.css"].map((f) => fetch(new URL(f, BASE)).then((r) => (r.ok ? r.text() : Promise.reject(new Error(`${f}: ${r.status}`)))))));

// Font faces do not work inside a shadow root, so the dashboard's own (local Styrene) join the page once.
let faces = false;
function addFaces(css) {
  if (faces) return;
  faces = true;
  const style = document.createElement("style");
  style.textContent = (css.match(/@font-face\s*\{[^}]*\}/g) || []).join("\n");
  document.head.append(style);
}

function translate(root, lang) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let n; (n = walker.nextNode());) {
    n.ru ??= n.nodeValue;
    const key = n.ru.trim(), en = lang === "en" && EN[key.replace(/\u00a0/g, " ")];
    n.nodeValue = en ? n.ru.replace(key, en) : n.ru;
  }
  const say = (ru) => (lang === "en" && EN[ru.replace(/\u00a0/g, " ")]) || ru;
  root.querySelectorAll("[placeholder]").forEach((n) => { n.dataset.ru ??= n.placeholder; n.placeholder = say(n.dataset.ru); });
  root.querySelectorAll("[data-label]").forEach((n) => { n.dataset.labelRu ??= n.dataset.label; n.dataset.label = say(n.dataset.labelRu); }); // a tab keeps the width of its label
  root.lang = lang;
}

async function mount(frame) {
  if (frame.shadowRoot) return;
  const [html, css] = await load();
  addFaces(css);
  const shadow = frame.attachShadow({ mode: "open" });
  const local = (text) => text.replaceAll('"img/', `"${new URL("img/", BASE)}`);
  shadow.innerHTML = `<style>:host { display: block; } .dash-html { position: absolute; top: 0; left: 0; width: ${DESIGN}px; transform-origin: 0 0; } :is(a, button, label, input) { cursor: default; }</style><style>${local(css)}</style>${local(html)}`;
  const page = shadow.querySelector(".dash-html");
  page.setAttribute("aria-hidden", "true");
  ["mousedown", "click"].forEach((type) => shadow.addEventListener(type, (e) => e.preventDefault())); // hover only, nothing toggles or takes focus
  page.querySelectorAll("a, button, input, select, textarea, [tabindex]").forEach((n) => n.setAttribute("tabindex", "-1"));
  const lang = () => (document.documentElement.lang === "en" ? "en" : "ru");
  translate(page, lang());
  new MutationObserver(() => translate(page, lang())).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  const fit = () => {
    const k = frame.clientWidth / DESIGN;
    page.style.transform = `scale(${k})`;
    frame.style.height = `${page.offsetHeight * k}px`;
  };
  const resize = new ResizeObserver(fit);
  resize.observe(frame);
  resize.observe(page);
  fit();
  frame.classList.add("is-ready");
}

export function runDashes(root) {
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    mount(e.target).catch((err) => console.error("dashboard", err));
  }), { rootMargin: "800px 0px" });
  root.querySelectorAll(".dash-frame").forEach((f) => io.observe(f));
}
