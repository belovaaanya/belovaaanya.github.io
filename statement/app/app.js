import { TEXT } from "./texts.js";
import { ACCOUNTS, PRESETS, TODAY, balance, slice, nearestMonth } from "./ledger.js";

const params = new URLSearchParams(location.search);
const lang = params.get("lang") === "en" ? "en" : "ru";
const t = TEXT[lang];
document.documentElement.lang = lang;
document.title = t.title;
document.documentElement.classList.toggle("shot", params.has("shot"));

const $ = (id) => document.getElementById(id);
const guide = $("guide"), view = $("view"), sheet = $("sheet"), toast = $("toast");

/* ── formatting ─────────────────────────────────────────────────────── */
const NB = " ";
const number = new Intl.NumberFormat(t.locale, { minimumFractionDigits: 2 });
const money = (k) => `${k < 0 ? "−" : ""}${number.format(Math.abs(k) / 100)}${NB}₽`;
const signed = (k) => (k > 0 ? `+${money(k)}` : money(k));
const dateOf = (iso) => new Date(`${iso}T00:00Z`);
const fmt = (iso, o) => new Intl.DateTimeFormat(t.locale, { timeZone: "UTC", ...o }).format(dateOf(iso));
const dayMonth = (iso) => fmt(iso, { day: "numeric", month: "long" }).replace(" ", NB);
const full = (iso) => `${dayMonth(iso)} ${iso.slice(0, 4)}`;
const short = (iso) => (lang === "en" ? fmt(iso, { day: "numeric", month: "short" }) : iso.slice(5).split("-").reverse().join("."));
const range = (from, to) => {
  if (from === to) return full(from);
  if (from.slice(0, 7) === to.slice(0, 7)) return `${Number(from.slice(8))}–${full(to)}`;
  return `${dayMonth(from)} – ${full(to)}`;
};
const esc = (s) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const accName = (id) => `${t.accounts[id]} ··${NB}${ACCOUNTS[id].mask}`;
const who = (o) => (typeof o.who === "number" ? t.people[o.who] : t[o.who]);

const PATHS = {
  back: "M15 5l-7 7 7 7", next: "M9 5l7 7-7 7", close: "M6 6l12 12M18 6L6 18", plus: "M12 5v14M5 12h14", up: "M12 19V5M6 11l6-6 6 6",
  doc: "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6", check: "M5 12.5l4.5 4.5L19 7.5", cal: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  mail: "M3 6h18v12H3zM3 7l9 7 9-7", save: "M12 4v11M7 11l5 5 5-5M5 20h14", offline: "M3 3l18 18M8.5 15.5a5 5 0 017 0M5 12a10 10 0 014-2.4M19 12a10 10 0 00-5-2.7M12 19h.01", clock: "M12 7v5l3 2M12 3a9 9 0 100 18 9 9 0 000-18z",
};
const icon = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${PATHS[name]}"/></svg>`;

/* ── state ──────────────────────────────────────────────────────────── */
const SLOW_FROM = 60; // operations
const fresh = () => ({ screen: "home", acc: "main", preset: "month", from: PRESETS.month[0], to: PRESETS.month[1], formats: ["pdf"], docs: [], doc: null, offline: false, sheet: null, pick: null, email: "", error: "", done: null });
let s = fresh(), scenario = "happy", createTimer, sendTimer; // a background statement keeps its own timer in doc.timer
const period = () => slice(s.acc, s.from, s.to);

/* ── screens ────────────────────────────────────────────────────────── */
const bar = (title, right = "") => `<header class="bar"><button class="icon-btn" data-act="back" aria-label="${t.back}">${icon("back")}</button><h1 tabindex="-1">${title}</h1>${right || '<span class="bar__gap"></span>'}</header>`;
const opRow = (o) => `<li class="op"><span><b>${who(o)}</b><small>${dayMonth(o.day)}</small></span><span class="${o.sum > 0 ? "in" : ""}">${signed(o.sum)}</span></li>`;
const DOC_STATE = {
  ready: (d) => ["open", "doc", `${accName(d.acc)}, ${formatNames(d)}`, icon("next")],
  pending: (d) => ["", "clock", `${accName(d.acc)}, ${t.pending}`, '<i class="spin"></i>'],
  failed: (d) => ["retryDoc", "offline", `${accName(d.acc)}, ${t.failed}`, `<span class="row__act">${t.retry}</span>`],
};
const docRow = (d, i) => {
  const [act, mark, note, end] = DOC_STATE[d.state](d);
  return `<li><button class="row" data-act="${act}" data-i="${i}" data-key="doc${i}"${act ? "" : " disabled"}><span class="row__icon">${icon(mark)}</span><span class="row__text"><b>${range(d.from, d.to)}</b><small>${note}</small></span>${end}</button></li>`;
};
const turnover = (p) => `<dl class="turnover"><div><dt>${t.opening}</dt><dd>${money(p.opening)}</dd></div><div><dt>${t.incoming}</dt><dd class="in">${signed(p.incoming)}</dd></div><div><dt>${t.outgoing}</dt><dd>${money(p.outgoing)}</dd></div><div class="turnover__end"><dt>${t.closing}</dt><dd>${money(p.closing)}</dd></div></dl>`;
const chips = (name, items, current) => `<div class="chips">${items.map(([key, label]) => `<button class="chip" data-act="${name}" data-v="${key}" data-key="${name}-${key}" aria-pressed="${key === current}">${label}</button>`).join("")}</div>`;

const SCREENS = {
  home: () => `<div class="scroll home">
      <h1 class="home__name" tabindex="-1">${accName("main")}</h1>
      <p class="home__label">${t.balance}</p><p class="home__sum">${money(balance("main"))}</p>
      <div class="quick">${[["plus", t.topup, "soon"], ["up", t.pay, "soon"], ["doc", t.statement, "new"]].map(([i, label, act]) => `<button class="quick__btn" data-act="${act}" data-key="q-${i}">${icon(i)}${label}</button>`).join("")}</div>
      ${s.docs.length ? `<section><h2>${t.ready}</h2><ul class="list">${s.docs.map(docRow).join("")}</ul></section>` : ""}
      <section><h2>${t.recent}</h2><ul class="list ops">${ACCOUNTS.main.ops.slice(-6).reverse().map(opRow).join("")}</ul></section></div>`,
  setup: () => {
    const p = period(), near = p.ops.length ? null : nearestMonth(s.acc, s.from, s.to);
    return `${bar(t.newTitle)}<div class="scroll">
      <section><h2>${t.account}</h2><button class="row row--field" data-act="accounts" data-key="acc"><span class="row__text"><b>${accName(s.acc)}</b><small>${ACCOUNTS[s.acc].isClosed ? t.closedOn : money(balance(s.acc))}</small></span>${icon("next")}</button></section>
      <section><h2>${t.period}</h2>${chips("preset", Object.entries(t.presets), s.preset)}<button class="row row--field row--slim" data-act="calendar" data-key="range"><span class="row__text"><b>${range(s.from, s.to)}</b></span>${icon("cal")}</button></section>
      <section class="inside"><h2>${t.inside}</h2>${near ? `<div class="notice"><b>${t.emptyTitle}</b><p>${t.emptyText}, ${money(p.closing)}</p><button class="link" data-act="near" data-from="${near[0]}" data-to="${near[1]}" data-key="near">${t.emptyFix(range(...near))}</button></div>` : `<p class="inside__count">${t.ops(p.ops.length)}</p>${turnover(p)}`}</section>
      <section><h2>${t.format}</h2><p class="formats__lead">${t.formatLead}</p><div class="formats">${Object.entries(t.formats).map(([k, [name, why]]) => `<button class="format" data-act="format" data-v="${k}" data-key="f-${k}" aria-pressed="${s.formats.includes(k)}"><b>${name}<i class="check">${icon("check")}</i></b><small>${why}</small></button>`).join("")}</div></section></div>
      <footer class="foot"><button class="btn" data-act="create" data-key="create">${t.create}</button></footer>`;
  },
  loading: () => {
    const n = period().ops.length, slow = n > SLOW_FROM;
    return `<div class="center"><div class="paper-load${slow ? " paper-load--slow" : ""}" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
      <h1 tabindex="-1">${t.loading}</h1><p>${slow ? t.slowText(n) : t.loadingSub(n)}</p><p class="center__what">${accName(s.acc)}<br>${range(s.from, s.to)}</p></div>
      <footer class="foot">${slow ? `<button class="btn" data-act="background">${t.background}</button>` : ""}<button class="btn btn--quiet" data-act="cancel">${t.cancel}</button></footer>`;
  },
  error: () => `<div class="center"><span class="badge">${icon("offline")}</span><h1 tabindex="-1">${t.errTitle}</h1><p>${t.errText}</p><p class="center__what">${accName(s.doc.acc)}<br>${range(s.doc.from, s.doc.to)}, ${formatNames(s.doc)}</p></div>
      <footer class="foot"><button class="btn" data-act="retry">${t.retry}</button><button class="btn btn--quiet" data-act="edit">${t.edit}</button></footer>`,
  preview: () => `${bar(t.preview, `<button class="link bar__link" data-act="edit">${t.change}</button>`)}<div class="scroll scroll--paper">${paper(s.doc)}</div>
      <footer class="foot foot--pair"><button class="btn btn--quiet" data-act="save">${icon("save")}${t.save}</button><button class="btn" data-act="send" data-key="send">${icon("mail")}${t.send}</button></footer>`,
  done: () => {
    const mail = s.done === "mail";
    return `<div class="center"><span class="badge badge--ok">${icon("check")}</span><h1 tabindex="-1">${mail ? t.sent : t.saved}</h1><p>${mail ? t.sentTo(esc(s.sentTo)) : t.savedTo(s.doc.formats.length)}</p>
      ${fileCard(s.doc)}</div>
      <footer class="foot"><button class="btn" data-act="home">${t.done}</button><button class="btn btn--quiet" data-act="${mail ? "save" : "send"}">${mail ? t.saveToo : t.sendToo}</button></footer>`;
  },
};

const EXT = { pdf: "pdf", xlsx: "xlsx", onec: "txt" };
const fileName = (d) => `${t.file}_${ACCOUNTS[d.acc].mask}_${d.from}_${d.to}${d.formats.length > 1 ? "" : `.${EXT[d.formats[0]]}`}`;
const formatNames = (d) => d.formats.map((f) => t.formats[f][0]).join(", ");
const fileCard = (d) => `<div class="file"><b>${fileName(d)}</b><small>${d.formats.length > 1 ? `${formatNames(d)}<br>` : ""}${accName(d.acc)}<br>${range(d.from, d.to)}</small></div>`;

const PAPER_ROWS = 12;
function paper(d) {
  const p = slice(d.acc, d.from, d.to), rows = p.ops.slice().reverse().slice(0, PAPER_ROWS), rest = p.ops.length - rows.length;
  const many = d.formats.length > 1, note = many ? t.filesNote(formatNames(d)) : d.formats[0] === "onec" ? t.onecNote : "";
  return `${note ? `<p class="paper-note">${note}</p>` : ""}<article class="paper paper--${d.formats[0]}">
    <header><h2>${t.docTitle}</h2><p><b>${range(d.from, d.to)}</b></p><p>${accName(d.acc)}</p><p>${t.owner}</p></header>${turnover(p)}
    ${rows.length ? `<table><thead><tr><th>${t.date}</th><th>${t.who}</th><th>${t.sum}</th></tr></thead><tbody>${rows.map((o) => `<tr><td>${short(o.day)}</td><td>${who(o)}</td><td class="${o.sum > 0 ? "in" : ""}">${signed(o.sum)}</td></tr>`).join("")}</tbody></table>` : `<p class="paper__none">${t.none}</p>`}
    ${rest > 0 ? `<p class="paper__more">${t.more(rest)}</p>` : ""}</article>`;
}

/* ── sheets ─────────────────────────────────────────────────────────── */
const sheetBar = (title) => `<header class="sheet__bar"><h2 tabindex="-1">${title}</h2><button class="icon-btn" data-act="close" aria-label="${t.close}">${icon("close")}</button></header>`;
const accRow = (id) => `<li><button class="row" data-act="account" data-v="${id}" data-key="a-${id}" aria-pressed="${id === s.acc}"><span class="row__text"><b>${accName(id)}</b><small>${ACCOUNTS[id].isClosed ? t.closedOn : money(balance(id))}</small></span><i class="radio"></i></button></li>`;
const SHEETS = {
  accounts: () => `${sheetBar(t.chooseAccount)}<div class="sheet__body">${[[t.open, false], [t.closed, true]].map(([name, closed]) => `<h3>${name}</h3><ul class="list">${Object.keys(ACCOUNTS).filter((id) => !!ACCOUNTS[id].isClosed === closed).map(accRow).join("")}</ul>`).join("")}</div>`,
  calendar: () => {
    const [a, b] = s.pick, withOps = new Set(ACCOUNTS[s.acc].ops.map((o) => o.day));
    const months = Array.from({ length: 12 }, (_, m) => {
      const first = new Date(Date.UTC(2026, m, 1)), days = new Date(Date.UTC(2026, m + 1, 0)).getUTCDate(), iso = first.toISOString().slice(0, 7);
      const name = new Intl.DateTimeFormat(t.locale, { month: "long", timeZone: "UTC" }).format(first);
      return `<h3>${name[0].toUpperCase()}${name.slice(1)}</h3><div class="month">${Array.from({ length: days }, (_, i) => {
        const day = `${iso}-${String(i + 1).padStart(2, "0")}`, edge = day === a || day === b, mid = a && b && day > a && day < b, has = withOps.has(day);
        return `<button class="day${edge ? " day--edge" : mid ? " day--mid" : ""}${has ? " day--ops" : ""}"${i ? "" : ` style="grid-column:${((first.getUTCDay() + 6) % 7) + 1}"`} data-act="day" data-v="${day}" data-key="d${day}" aria-label="${full(day)}${has ? `, ${t.hasOps}` : ""}" aria-pressed="${!!(edge || mid)}"${day > TODAY ? " disabled" : ""}>${i + 1}</button>`;
      }).join("")}</div>`;
    });
    return `${sheetBar(t.calendar)}<div class="week" aria-hidden="true">${t.week.map((w) => `<span>${w}</span>`).join("")}</div><div class="sheet__body months">${months.join("")}</div>
      <footer class="foot foot--pair foot--dates"><button class="btn btn--quiet" data-act="resetDays" data-key="resetDays">${t.reset}</button><button class="btn" data-act="applyDays" data-key="applyDays"${a && b ? "" : " disabled"}>${a && b ? `${t.apply} ${a.slice(0, 7) === b.slice(0, 7) && a !== b ? `${Number(a.slice(8))}–\u2060${dayMonth(b)}` : a === b ? dayMonth(a) : `${short(a)}–${short(b)}`}` : a ? t.calTo : t.calFrom}</button></footer>`;
  },
  send: () => `${sheetBar(t.sendTitle)}<form class="sheet__body send" novalidate>${fileCard(s.doc)}
      <label for="email">${t.email}</label><input id="email" data-key="email" type="email" inputmode="email" autocomplete="off" value="${esc(s.email)}" placeholder="name@example.com"${s.sending ? " readonly" : ""}${s.error ? ' aria-invalid="true" aria-describedby="mail-error"' : ""}>
      <button type="button" class="chip" data-act="recent" data-key="recent"${s.sending ? " disabled" : ""}>${t.recentMail}, buh@example.com</button>
      <p class="field-error" id="mail-error" role="alert">${s.error}</p><button class="btn" type="submit" data-key="submit"${s.sending ? ' aria-disabled="true"' : ""}>${s.sending ? t.sending : s.error === t.mailErr ? t.retry : t.sendMail}</button></form>`,
};

/* ── rendering ──────────────────────────────────────────────────────── */
const hintKey = () => s.sheet || (s.screen === "home" && s.docs.some((d) => d.state === "ready") ? "ready" : "") || (s.screen === "loading" && period().ops.length > SLOW_FROM ? "slow" : s.screen);
let shownScreen, shownSheet, returnKey;
function render() {
  const key = document.activeElement?.dataset?.key, newScreen = shownScreen !== s.screen, newSheet = shownSheet !== s.sheet;
  const scroll = view.querySelector(".scroll")?.scrollTop, sheetScroll = sheet.querySelector(".sheet__body")?.scrollTop;
  view.innerHTML = SCREENS[s.screen]();
  view.classList.toggle("is-new", newScreen);
  if (!newScreen && scroll) view.querySelector(".scroll").scrollTop = scroll;
  if (s.sheet) {
    const old = !newSheet;
    sheet.innerHTML = `<div class="scrim" data-act="close"></div><section class="sheet sheet--${s.sheet}${old ? " is-old" : ""}" role="dialog" aria-modal="true" aria-label="${{ accounts: t.chooseAccount, calendar: t.calendar, send: t.sendTitle }[s.sheet]}">${SHEETS[s.sheet]()}</section>`;
    const body = sheet.querySelector(".sheet__body");
    if (old) body.scrollTop = sheetScroll;
    else if (s.sheet === "calendar") body.scrollTop = body.querySelector(`[data-v="${s.from}"]`).offsetTop - 96;
  } else sheet.innerHTML = "";
  view.inert = !!s.sheet;
  if (newScreen) hideToast();

  const [tag, text] = t.hints[hintKey()];
  guide.querySelector(".hint b").textContent = tag;
  guide.querySelector(".hint span").textContent = text;
  guide.querySelectorAll("[data-scenario]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.scenario === scenario));

  if (booted) {
    const root = s.sheet ? sheet : view;
    const again = key && root.querySelector(`[data-key="${CSS.escape(key)}"]:not(:disabled)`);
    if (newSheet && !s.sheet && !newScreen && returnKey) view.querySelector(`[data-key="${returnKey}"]`)?.focus({ preventScroll: true });
    else if (newScreen || newSheet) root.querySelector("h1, h2")?.focus({ preventScroll: true });
    else again?.focus({ preventScroll: true });
  }
  if (newSheet && s.sheet) returnKey = key;
  shownScreen = s.screen; shownSheet = s.sheet;
}
function set(patch) {
  Object.assign(s, patch);
  render();
  if (readyDoc && !s.sheet) announceReady(readyDoc);
}

let toastTimer, toastDoc, readyDoc;
function hideToast() { clearTimeout(toastTimer); toast.innerHTML = ""; }
// Over an open sheet the news waits until the sheet is closed.
function announceReady(doc) {
  readyDoc = s.sheet ? doc : null;
  if (s.sheet) return;
  toastDoc = doc;
  say(t.readyToast, "openReady", t.openIt);
}
function say(text, act, label) {
  clearTimeout(toastTimer);
  toast.style.bottom = `${(view.querySelector(".foot")?.offsetHeight || 12) + 12}px`;
  toast.innerHTML = `<div class="toast"><span>${text}</span>${act ? `<button data-act="${act}">${label}</button>` : ""}</div>`;
  toastTimer = setTimeout(hideToast, act ? 8000 : 3200);
}

/* ── actions ────────────────────────────────────────────────────────── */
const NORMAL_MS = 1600, SLOW_MS = 7000, SEND_MS = 1100;
const waitFor = (doc) => (slice(doc.acc, doc.from, doc.to).ops.length > SLOW_FROM ? SLOW_MS : NORMAL_MS);
function addDoc(doc) {
  const same = (d) => d !== doc && fileName(d) + d.formats === fileName(doc) + doc.formats;
  s.docs.filter(same).forEach((d) => clearTimeout(d.timer));
  s.docs = [doc, ...s.docs.filter((d) => d !== doc && !same(d))];
}
function create() {
  clearTimeout(createTimer);
  hideToast();
  const doc = { acc: s.acc, from: s.from, to: s.to, formats: s.formats, state: "ready", startedAt: Date.now() };
  set({ screen: "loading", doc });
  createTimer = setTimeout(() => {
    if (s.offline) return set({ screen: "error" });
    addDoc(doc);
    set({ screen: "preview" });
  }, waitFor(doc));
}
function runInBackground(doc, ms) {
  doc.state = "pending";
  addDoc(doc);
  doc.timer = setTimeout(() => {
    doc.state = s.offline ? "failed" : "ready";
    s.offline = false;
    if (s.screen === "home") render();
    if (doc.state === "ready") announceReady(doc);
    else if (!s.sheet) say(t.failedToast);
  }, ms);
}
const choose = (from, to, preset) => set({ from, to, preset, sheet: null, pick: null });
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

function submitMail() {
  if (s.sending) return;
  const email = $("email").value.trim();
  if (!isEmail(email)) { set({ email, error: t.badEmail }); $("email").focus({ preventScroll: true }); return; }
  set({ email, error: "", sending: true });
  sendTimer = setTimeout(() => {
    if (s.offline) return set({ sending: false, offline: false, error: t.mailErr });
    set({ sending: false, sheet: null, screen: "done", done: "mail", sentTo: email });
  }, SEND_MS);
}

const ACTIONS = {
  soon: () => say(t.soon),
  new: () => { const { acc, preset, from, to, formats } = fresh(); set({ screen: "setup", acc, preset, from, to, formats }); },
  back: () => set({ screen: "home" }),
  home: () => set({ screen: "home", done: null }),
  accounts: () => set({ sheet: "accounts" }),
  account: (d) => set({ acc: d.v, sheet: null }),
  preset: (d) => (d.v === "custom" ? ACTIONS.calendar() : choose(...PRESETS[d.v], d.v)),
  calendar: () => set({ sheet: "calendar", pick: [s.from, s.to] }),
  day: (d) => { const [a, b] = s.pick; set({ pick: !a || b ? [d.v, null] : d.v < a ? [d.v, a] : [a, d.v] }); },
  resetDays: () => set({ pick: [null, null] }),
  applyDays: () => choose(...s.pick, Object.keys(PRESETS).find((k) => PRESETS[k].join() === s.pick.join()) || "custom"),
  near: (d) => choose(d.from, d.to, "custom"),
  format: (d) => {
    const on = s.formats.includes(d.v);
    if (on && s.formats.length === 1) return say(t.oneFormat);
    set({ formats: Object.keys(t.formats).filter((k) => (k === d.v ? !on : s.formats.includes(k))) });
  },
  create,
  retry: () => { s.offline = false; create(); },
  cancel: () => { clearTimeout(createTimer); set({ screen: "setup" }); say(t.cancelled); },
  background: () => { clearTimeout(createTimer); runInBackground(s.doc, Math.max(0, waitFor(s.doc) - (Date.now() - s.doc.startedAt))); set({ screen: "home" }); },
  retryDoc: (d) => { runInBackground(s.docs[d.i], waitFor(s.docs[d.i])); render(); },
  edit: () => { const { acc, from, to, formats } = s.doc; set({ screen: "setup", acc, from, to, formats, preset: Object.keys(PRESETS).find((k) => PRESETS[k].join() === [from, to].join()) || "custom" }); },
  open: (d) => set({ screen: "preview", doc: s.docs[d.i] }),
  openReady: () => { clearTimeout(createTimer); hideToast(); set({ screen: "preview", doc: toastDoc }); },
  send: () => set({ sheet: "send", error: "" }),
  save: () => set({ screen: "done", done: "file" }),
  recent: () => { set({ email: "buh@example.com", error: "" }); },
  close: () => { clearTimeout(sendTimer); set({ sheet: null, pick: null, sending: false, error: "" }); },
};

const SCENARIOS = {
  happy: () => ({}),
  slow: () => ({ screen: "setup", preset: "year", from: PRESETS.year[0], to: PRESETS.year[1] }),
  empty: () => ({ screen: "setup", preset: "custom", from: "2026-11-01", to: "2026-11-08" }),
  offline: () => ({ screen: "setup", offline: true }),
  mail: () => { const doc = { acc: "main", from: PRESETS.month[0], to: PRESETS.month[1], formats: ["pdf"], state: "ready" }; return { screen: "preview", doc, docs: [doc], sheet: "send", email: "buh@example.com", offline: true }; },
};
function start(name, patch = {}) {
  [createTimer, sendTimer, ...s.docs.map((d) => d.timer)].forEach(clearTimeout);
  hideToast();
  readyDoc = null;
  scenario = name;
  shownScreen = shownSheet = undefined;
  s = { ...fresh(), ...SCENARIOS[name](), ...patch };
  render();
}

guide.innerHTML = `<h2>${t.guide}</h2><div class="guide__list">${Object.entries(t.scenarios).map(([k, label]) => `<button data-scenario="${k}">${label}</button>`).join("")}</div><p class="hint" aria-live="polite"><b></b><span></span></p><p class="guide__note">${t.note}</p>`;
guide.addEventListener("click", (e) => { const b = e.target.closest("[data-scenario]"); if (b) start(b.dataset.scenario); });
$("device").addEventListener("click", (e) => { const b = e.target.closest("[data-act]"); if (b && !b.disabled) ACTIONS[b.dataset.act](b.dataset); });
sheet.addEventListener("submit", (e) => { e.preventDefault(); submitMail(); });
sheet.addEventListener("input", (e) => { if (e.target.id === "email") s.email = e.target.value; });
document.addEventListener("keydown", (e) => {
  if (!s.sheet) return;
  if (e.key === "Escape") return ACTIONS.close();
  if (e.key !== "Tab") return;
  const stops = [...sheet.querySelectorAll("button:not(:disabled), input")], at = stops.indexOf(document.activeElement);
  const next = e.shiftKey ? (at <= 0 ? stops.at(-1) : null) : at === stops.length - 1 || !sheet.contains(document.activeElement) ? stops[0] : null;
  if (next) { e.preventDefault(); next.focus(); }
});
// The case page switches the theme in the parent window, the prototype follows it.
window.addEventListener("storage", (e) => { if (e.key === "theme" && e.newValue) document.documentElement.dataset.theme = e.newValue; });

// The first render must not steal focus from the page that embeds the prototype.
let booted = false;
const sampleDoc = { acc: "main", from: PRESETS.month[0], to: PRESETS.month[1], formats: ["pdf"], state: "ready" };
const AT = { // ?at=… opens a ready screen, used by tools/capture-statement-shots.mjs
  setup: { screen: "setup" }, accounts: { screen: "setup", sheet: "accounts" }, calendar: { screen: "setup", sheet: "calendar", pick: PRESETS.month },
  preview: { screen: "preview", doc: sampleDoc, docs: [sampleDoc] }, send: { screen: "preview", doc: sampleDoc, sheet: "send", email: "buh@example.com" },
  done: { screen: "done", doc: sampleDoc, done: "mail", sentTo: "buh@example.com" }, saved: { docs: [sampleDoc] }, error: { screen: "error", doc: sampleDoc, offline: true },
  slow: { screen: "loading", preset: "year", from: PRESETS.year[0], to: PRESETS.year[1], doc: { ...sampleDoc, from: PRESETS.year[0] } },
};
const wanted = params.get("scenario");
start(SCENARIOS[wanted] ? wanted : "happy", AT[params.get("at")]);
booted = true;
