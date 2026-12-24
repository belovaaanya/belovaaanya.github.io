// The design system, live: every token is read from :root of css/styles.css and every component is built by the site's own code.
import { bio, cases, game } from "../js/data.js";
import { buildActions } from "../js/shared.js";
import { box, textEl, caseButton, caseCover, caseAbout, caseTakeaway, moreCases, sectionLabel, paint, renderCase, renderExtra, renderGame, renderFooter, buildLangSwitch, markLang, followGlow } from "../js/components.js";
import { runLive } from "../js/live.js";
import { runModels } from "../js/model.js";
import { runDashes } from "../js/dash.js";

const app = document.getElementById("app");
const sheet = [...document.styleSheets].find((s) => s.href?.endsWith("/css/styles.css"));
const rootRule = [...sheet.cssRules].find((r) => r.selectorText === ":root");
const tokens = [...rootRule.style].filter((p) => p.startsWith("--")).map((name) => [name, rootRule.style.getPropertyValue(name).trim()]);
const group = (test) => tokens.filter(([name, value]) => test(name, value));

// A state the pointer or the keyboard brings (hover, focus, press) shown at rest: the site's own rules, copied onto a class.
const STATES = [[":hover", "is-hover"], [":focus-visible", "is-focus"], [":active", "is-press"]];
const forced = new CSSStyleSheet();
// A selector list split on its own commas, not on the ones inside :is(…) or [attr="a, b"].
function topLevel(list) {
  const out = [];
  let depth = 0, from = 0;
  for (let i = 0; i < list.length; i++) {
    if ("([".includes(list[i])) depth++;
    else if (")]".includes(list[i])) depth--;
    else if (list[i] === "," && !depth) { out.push(list.slice(from, i).trim()); from = i + 1; }
  }
  return [...out, list.slice(from).trim()];
}
(function copyStates(rules) {
  for (const r of rules) {
    if (!(r instanceof CSSStyleRule)) { if (r.cssRules) copyStates(r.cssRules); continue; }
    for (const [pseudo, cls] of STATES) {
      const parts = topLevel(r.selectorText).filter((s) => s.includes(pseudo));
      if (!parts.length) continue;
      try { forced.insertRule(`${parts.map((s) => `.ds-forced ${s.replaceAll(pseudo, `.${cls}`)}`).join(", ")} { ${r.style.cssText} }`, forced.cssRules.length); } catch (e) { console.warn("design: a state was not copied", r.selectorText, e); }
    }
  }
})(sheet.cssRules);
document.adoptedStyleSheets = [...document.adoptedStyleSheets, forced];

const section = (title, note, ...children) => box("section", "ds-section", textEl("h2", "ds-section__title", title), note && textEl("p", "ds-section__note", note), ...children);
const label = (text) => textEl("span", "ds-label", text);
const specimen = (name, value, sample) => box("div", "ds-token", sample, label(name), textEl("code", "ds-value", value));
const stateRow = (make, states) => box("div", "ds-row ds-forced", ...states.map(([cls, name]) => {
  const el = make();
  if (cls) el.classList.add(cls);
  return box("div", "ds-cell", el, label(name));
}));
const POINTER = [["", "в покое"], ["is-hover", "наведение"], ["is-focus", "фокус с клавиатуры"], ["is-press", "нажатие"]];

function colours() {
  return box("div", "ds-grid", ...group((n, v) => !n.startsWith("--shine") && !v.startsWith("var(") && CSS.supports("color", v)).map(([n, v]) => {
    const chip = box("span", "ds-swatch");
    chip.style.background = `var(${n})`;
    return specimen(n, v, chip);
  }));
}
function spaces() {
  return box("div", "ds-list", ...group((n) => n.startsWith("--space-")).map(([n, v]) => {
    const bar = box("span", "ds-bar");
    bar.style.width = `var(${n})`;
    return specimen(n, v, bar);
  }));
}
function radii() {
  return box("div", "ds-grid", ...group((n) => n.startsWith("--radius-")).map(([n, v]) => {
    const shape = box("span", "ds-shape");
    shape.style.borderRadius = `var(${n})`;
    return specimen(n, v, shape);
  }));
}
function type() {
  return box("div", "ds-list", ...group((n, v) => n.startsWith("--text-") && !CSS.supports("color", v)).map(([n, v]) => {
    const line = textEl("span", "ds-type", "Дашборд 4,90");
    line.style.fontSize = `var(${n})`;
    return specimen(n, v, line);
  }));
}

// Each duration with each curve; the dot moves by transform, as everything on the site does.
function motion() {
  const times = group((n) => /^--t-(fast|base|slow)$/.test(n)), curves = group((n) => /^--(ease-|spring)/.test(n));
  const rows = times.flatMap(([t, tv]) => curves.map(([e]) => {
    const track = box("span", "ds-track", box("span", "ds-dot"));
    track.style.setProperty("--ds-time", `var(${t})`);
    track.style.setProperty("--ds-curve", `var(${e})`);
    return specimen(`${t} · ${e}`, tv, track);
  }));
  const play = textEl("button", "action action--ghost", "Проиграть");
  play.type = "button";
  play.setAttribute("aria-pressed", "false");
  const list = box("div", "ds-list ds-motion", ...rows);
  play.addEventListener("click", () => play.setAttribute("aria-pressed", String(list.classList.toggle("is-moved"))));
  return box("div", "", play, list);
}

function buttons() {
  const [cv, mail] = [bio.actions.find((a) => a.variant === "primary") || bio.actions[0], bio.actions.find((a) => a.done)];
  const one = (a) => () => buildActions([a]).firstElementChild;
  const copy = (state) => () => {
    const b = one(mail)();
    if (state === "shown") b.append(textEl("span", "action__address", mail.href.replace("mailto:", "")));
    b.classList.add(`is-${state}`);
    return b;
  };
  const lang = (l) => () => { const g = buildLangSwitch(); markLang(g, l); return g; };
  const hoverEn = () => { const g = lang("ru")(); g.lastElementChild.classList.add("is-hover"); return g; };
  return box("div", "ds-stack",
    label("Главная кнопка"), stateRow(one(cv), POINTER),
    label("Второстепенная кнопка"), stateRow(one(bio.actions.find((a) => a.variant === "ghost" && !a.done) || mail), POINTER),
    label("Копирование почты"), stateRow(one(mail), [["", "в покое"]]), box("div", "ds-row", ...[["copied", "почта скопирована, 2 секунды"], ["shown", "буфер недоступен, адрес выделяется"]].map(([s, n]) => box("div", "ds-cell", copy(s)(), label(n)))),
    label("Кнопка карточки"), box("div", "ds-row", ...[[{ href: "#" }, "есть страница кейса"], [{ soon: true }, "кейс в процессе, неактивна"]].map(([c, name]) => {
      const swatch = box("div", "tile", caseButton(c));
      paint(swatch, cases.find((x) => x.id === "desktop"));
      Object.assign(swatch.style, { background: "var(--fill)", color: "var(--fg)", padding: "var(--space-5)", borderRadius: "var(--radius-card)" });
      return box("div", "ds-cell", swatch, label(name));
    })),
    label("Переключатель языка"), box("div", "ds-row ds-forced", box("div", "ds-cell", lang("ru")(), label("русский")), box("div", "ds-cell", lang("en")(), label("английский")), box("div", "ds-cell", hoverEn(), label("наведение на английский"))));
}

// Small cards: each state of a metric, the finding calm and alarmed, the deck; at rest and with the pointer on them.
function cardStates() {
  const voc = cases.find((c) => c.extras);
  const metric = voc.extras.find((x) => x.states?.length > 1);
  const faces = metric.states.map((s) => () => renderExtra({ ...metric, states: [s] }, voc));
  const reason = voc.extras.find((x) => x.reason), deck = voc.extras.find((x) => x.quotes);
  const alarm = () => { const c = renderExtra(reason, voc); c.classList.add("is-alarm"); return c; };
  const pair = (make, name) => [["", `${name}, в покое`], ["is-hover", `${name}, под курсором`]].map(([cls, n]) => {
    const card = make();
    const inner = card.querySelector(".tile__inner");
    if (cls) {
      inner.style.setProperty("--x", "72%");
      inner.style.setProperty("--y", "36%");
      card.classList.add(cls);
    }
    return box("div", "ds-cell", card, label(n));
  });
  return box("div", "ds-row ds-cards ds-forced",
    ...faces.flatMap((f, i) => pair(f, metric.states[i].state)),
    ...pair(() => renderExtra(reason, voc), "Вывод"), box("div", "ds-cell", alarm(), label("Вывод при падении метрики")),
    ...pair(() => renderExtra(deck, voc), "Колода отзывов"));
}

// The frame of a case page, on the statement case.
function casePage() {
  const phones = (...names) => names.map((name) => ({ as: "phone", src: `assets/statement/${name}-ru.webp`, size: [750, 1624] }));
  const live = (html) => { const t = document.createElement("template"); t.innerHTML = html; return t.content.firstElementChild; };
  return box("div", "ds-stack ds-case",
    label("Обложка"), live(caseCover("statement", phones("home", "hub", "preview"))),
    label("О проекте, факт без текста не показывается"), live(caseAbout({ label: "О проекте", phrase: "Фраза, в которой вся суть кейса", facts: [["Задача", "Что было не так"], ["Моя роль", "Что сделала сама"], ["Срок", "Сколько заняло"], ["Результат", "Чем закончилось"]] })),
    label("Подпись раздела"), live(sectionLabel("Процесс")),
    label("Вывод поверх экранов"), live(caseTakeaway("Готовая выписка ждёт там, откуда клиент начал", phones("hub", "setup", "ready", "preview", "send"))),
    label("Другие кейсы"), moreCases("statement", "ru"));
}

function home() {
  return box("div", "covers", ...cases.flatMap((c) => [renderCase(c), c.extras && box("div", "extras is-live", ...c.extras.map((x) => renderExtra(x, c)))]), renderGame(game));
}

app.append(
  box("header", "ds-head", textEl("h1", "ds-head__title", "Дизайн-система портфолио"), textEl("p", "ds-section__note", "Токены и компоненты сайта вживую. Всё на странице собрано тем же кодом, что и сайт, поэтому правка в коде сразу видна здесь")),
  section("Цвет", "Цвет по смыслу. Экран продукта внутри кейса хранит цвета своего продукта", colours()),
  section("Отступы", "Шаг 4, как в дашборде VOC", spaces()),
  section("Скругления", "Метка, контрол, тултип, поповер, карточка, большая карточка", radii()),
  section("Шрифт", "Заголовки Wix Madefor Display, текст Manrope. Плавные размеры растут вместе с экраном", type()),
  section("Движение", "Реакция 160 мс, смена состояния 300 мс, рассказ карточки 700 мс. Движутся только transform и opacity, при уменьшенном движении ничего не едет", motion()),
  section("Кнопки и переключатель", "Наведение работает только с мышью", buttons()),
  section("Маленькие карточки", "Свечение под курсором мягкое и одинаковое у всех карточек, сама карточка не двигается", cardStates()),
  section("Карточки главной", "Живые, как на главной. На компьютере история идёт, пока на карточке мышь, на телефоне один раз при появлении", home()),
  section("Страница кейса", "Общий каркас четырёх кейсов. Обложка берёт цвет карточки на главной", casePage()),
  section("Подвал", "Белый на главной, тёмный на страницах кейсов", box("div", "ds-stack", renderFooter(bio, "light"), renderFooter(bio, "dark"))),
);
app.querySelectorAll(".block").forEach((b) => b.classList.add("is-in"));
followGlow(app);
runLive(app);
runModels(app);
runDashes(app);
