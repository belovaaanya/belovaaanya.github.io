import { nbsp } from "../../js/shared.js";
import { TEXT } from "./texts.js";
import { ACCOUNTS, PRESETS, TODAY, TYPE_OF, balance, contents, nearestMonth } from "./ledger.js";

const params = new URLSearchParams(location.search);
const lang = params.get("lang") === "en" ? "en" : "ru";
const t = TEXT[lang];
document.documentElement.lang = lang;
document.title = t.title;
document.documentElement.classList.toggle("shot", params.has("shot"));
document.documentElement.classList.toggle("is-play", params.has("play"));

const $ = (id) => document.getElementById(id);
const guide = $("guide"), view = $("view"), sheet = $("sheet"), toast = $("toast"), island = $("island");

/* ── formatting ─────────────────────────────────────────────────────── */
const NB = " ";
const number = new Intl.NumberFormat(t.locale, { minimumFractionDigits: 2 });
const money = (k) => `${k < 0 ? "−" : ""}${number.format(Math.abs(k) / 100)}${NB}₽`;
const rich = (sum) => sum.replace(/^(\D?[\d\s,]*)([.,]\d\d)/, "<b>$1</b>$2");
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
const accsName = (accs) => (accs.length === 1 ? accName(accs[0]) : `${t.accCount(accs.length)}, ${accs.map((id) => `··${NB}${ACCOUNTS[id].mask}`).join(", ")}`);
const who = (o) => (typeof o.who === "number" ? t.people[o.who] : t[o.who]);

const PATHS = {
  percent: "M5 19L19 5M7.500 4.500a3 3 0 100 6 3 3 0 000-6zM16.500 13.500a3 3 0 100 6 3 3 0 000-6z",
  plus: "M12 5v14M5 12h14", swap: "M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4",
  up: "M12 20V5M6 11l6-6 6 6",
  back: "M15 5l-7 7 7 7", next: "M9 5l7 7-7 7", down: "M5 9l7 7 7-7", close: "M6 6l12 12M18 6L6 18", add: "M14 3H6v18h12V7zM14 3v4h4M12 11v6M9 14h6",
  doc: "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6", check: "M5 12.5l4.5 4.5L19 7.5",
  mail: "M3 6h18v12H3zM3 7l9 7 9-7", save: "M12 4v11M7 11l5 5 5-5M5 20h14", offline: "M3 3l18 18M8.5 15.5a5 5 0 017 0M5 12a10 10 0 014-2.4M19 12a10 10 0 00-5-2.7M12 19h.01", clock: "M12 7v5l3 2M12 3a9 9 0 100 18 9 9 0 000-18z",
};
const SOLID = {
  star: "M12 4l2.300 5.700L20 12l-5.700 2.300L12 20l-2.300-5.700L4 12l5.700-2.300z",
  receipt: "M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8v2h6V8zM9 12v2h4v-2z", firm: "M9 3l10 4v14H9zM4 10h3v11H4zM12 10v2h2v-2zM12 14v2h2v-2zM15.500 10v2h2v-2zM15.500 14v2h2v-2z",
  person: "M12 4a4 4 0 100 8 4 4 0 000-8zM4 20c0-4 3.500-6 8-6s8 2 8 6z", qr: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM6 6v3h3V6zM15 6v3h3V6zM6 15v3h3v-3zM13 13h3v3h-3zM17 17h3v3h-3zM17 13h3v2h-3zM13 17h2v3h-2z",
  bell: "M12 3a6 6 0 016 6v5l2 3H4l2-3V9a6 6 0 016-6zM9.500 18.500h5a2.500 2.500 0 01-5 0z", cal: "M4 5h3V3h2v2h6V3h2v2h3v16H4zM6 10v9h12v-9zM8 12h2v2H8zM11 12h2v2h-2zM14 12h2v2h-2zM8 15h2v2H8zM11 15h2v2h-2z",
  main: "M4 11l8-7 8 7v9h-6v-6h-4v6H4z", history: "M12 3a9 9 0 100 18 9 9 0 000-18zM11 7h2v5l3 2-1 1.700-4-2.700z", pay: "M3 5h18v4H3zM3 11h18v8H3zM6 14v2h4v-2z",
  services: "M4 4h7v9H4zM13 4h7v5h-7zM13 11h7v9h-7zM4 15h7v5H4z", chat: "M12 4c5 0 9 3 9 7s-4 7-9 7l-4 3v-3.600C5 16 3 14 3 11c0-4 4-7 9-7zM8 9v1.500h8V9zM8 12v1.500h5V12z",
};
const solid = (name) => `<svg class="solid" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${SOLID[name]}"/></svg>`;
const icon = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${PATHS[name]}"/></svg>`;

/* ── state ──────────────────────────────────────────────────────────── */
const SLOW_FROM = 60; // operations
const USUAL = ["pdf", "onec"];
const SETTINGS = { accs: ["main"], from: PRESETS.month[0], to: PRESETS.month[1], kind: "all", types: [], fees: true, who: "", formats: USUAL };
const settingsOf = (o) => Object.fromEntries(Object.keys(SETTINGS).map((k) => [k, o[k]]));
const presetOf = (from, to) => Object.keys(PRESETS).find((k) => PRESETS[k].join() === [from, to].join()) || "custom";
const EARLIER = [
  { ...SETTINGS, from: PRESETS.prev[0], to: PRESETS.prev[1], state: "ready", made: "2026-12-01" },
  { ...SETTINGS, accs: ["closed"], from: "2026-01-01", to: "2026-06-30", state: "ready", made: "2026-07-01" },
  { ...SETTINGS, accs: ["deposit"], from: "2026-04-01", to: "2026-06-30", formats: ["pdf"], state: "ready", made: "2026-07-01" },
];
let nextId = 1;
const fresh = () => ({ ...SETTINGS, screen: "home", prev: "home", preset: "month", draft: null, unsent: null, isFromDraft: false, docs: EARLIER.map((d) => ({ ...d, id: nextId++ })), doc: null, offline: false, busy: false, sheet: null, pick: null, via: "mail", chat: null, email: "", error: "", done: null, isSaving: false });
let s = fresh(), scenario = "happy", createTimer, sendTimer, netTimer, saveTimer; // a background statement keeps its own timer in doc.timer
const peopleOf = (accs, types = []) => [...new Set(accs.flatMap((id) => ACCOUNTS[id].ops).filter((o) => !o.isFee && (!types.length || types.includes(TYPE_OF[o.who]))).map((o) => String(o.who)))];
const isSlow = (d) => s.busy || contents(d).ops.length > SLOW_FROM;

/* ── screens ────────────────────────────────────────────────────────── */
const bar = (title, right = "") => `<header class="bar"><button class="icon-btn" data-act="back" aria-label="${t.back}">${icon("back")}</button><h1 tabindex="-1">${title}</h1>${right || '<span class="bar__gap"></span>'}</header>`;
const opRow = (o) => `<li class="op"><span><b>${who(o)}</b><small>${dayMonth(o.day)}</small></span><span class="${o.sum > 0 ? "in" : ""}">${signed(o.sum)}</span></li>`;
const totals = (d) => { const p = contents(d); return `<span class="flow"><span>${t.cameIn}<em class="in">${signed(p.incoming)}</em></span><span>${t.wentOut}<em>${money(p.outgoing)}</em></span></span>`; };
const unsentRow = () => (s.unsent ? `<button class="row row--field unsent" data-act="resume" data-key="resume"><span class="row__text"><b>${t.unsent}</b><small>${range(s.unsent.from, s.unsent.to)}<br>${accsName(s.unsent.accs)}, ${formatNames(s.unsent)}</small></span>${icon("next")}</button>` : "");
const DOC_STATE = {
  ready: (d) => ["open", "doc", `${accsName(d.accs)}, ${formatNames(d)}${filters(d) && `, ${filters(d)}`}${totals(d)}`, icon("next")],
  pending: (d) => ["", "clock", `${accsName(d.accs)}, ${t.pending}`, '<i class="spin"></i>'],
  failed: (d) => ["retryDoc", "offline", `${accsName(d.accs)}, ${t.failed}`, `<span class="row__act">${t.retry}</span>`],
};
const docRow = (d, i) => {
  const [act, mark, note, end] = DOC_STATE[d.state](d);
  return `<li><button class="row" ${act ? `data-act="${act}"` : 'aria-disabled="true"'} data-i="${i}" data-key="doc${d.id}"><span class="row__icon row__icon--${mark}">${icon(mark)}</span><span class="row__text"><b>${range(d.from, d.to)}</b><small>${note}</small></span>${end}</button></li>`;
};
const HOME_STATE = { ready: ["open", "doc", "readyToast", icon("next")], pending: ["", "clock", "loading", '<i class="spin"></i>'], failed: ["retryDoc", "offline", "failedShort", icon("next")] };
const homeStatement = () => { // the latest statement takes one line on the home screen
  const d = s.unsent || s.docs.find(made);
  if (!d) return "";
  const [act, mark, title, end] = s.unsent ? ["resume", "doc", "unsent", icon("next")] : HOME_STATE[d.state];
  return `<button class="tile tile--wide${s.unsent ? " unsent" : ""}" ${act ? `data-act="${act}"` : 'aria-disabled="true"'} data-i="${s.docs.indexOf(d)}" data-key="${s.unsent ? "resume" : `doc${d.id}`}">${icon(mark)}<span class="row__text"><b>${t[title]}</b><small>${range(d.from, d.to)}, ${d.accs.map((id) => `··${NB}${ACCOUNTS[id].mask}`).join(", ")}</small></span>${end}</button>`;
};
const turnover = (p, kind = "all") => {
  const line = (name, sum, cls = "", end = "") => `<div${end}><dt>${name}</dt><dd class="${cls}">${rich(sum)}</dd></div>`;
  return `<dl class="turnover">${p.isFull ? line(t.opening, money(p.opening)) : ""}${kind === "out" ? "" : line(t.incoming, signed(p.incoming), "in")}${kind === "in" ? "" : line(t.outgoing, money(p.outgoing))}${p.isFull ? line(t.closing, money(p.closing), "", ' class="turnover__end"') : ""}</dl>`;
};
const docList = (keep, look = "") => { const rows = s.docs.map((d, i) => (keep(d, i) ? docRow(d, i) : "")).join(""); return rows && `<ul class="docs ${look}">${rows}</ul>`; };
const made = (d) => !d.made; // created during this visit
const chips = (name, items, current, look = "") => `<div class="chips ${look}">${items.map(([key, label]) => `<button class="chip" data-act="${name}" data-v="${key}" data-key="${name}-${key}" aria-pressed="${key === current}">${label}</button>`).join("")}</div>`;

const SCREENS = {
  home: () => `<header class="bar bar--home"><i class="avatar" aria-hidden="true">${t.owner.match(/[«“"]?(\p{L})/u)[1]}</i>
        <div class="who"><h1 tabindex="-1">${t.owner}</h1><small>${t.role}</small><button data-act="soon" data-key="profile" aria-label="${t.profile}"></button></div>
        <button class="round" data-act="soon" data-key="alerts" aria-label="${t.alerts}">${solid("bell")}</button></header>
      <div class="scroll home"><div class="total"><div class="total__meta"><i class="cards" aria-hidden="true"></i><span class="points">${t.pointsSum}${solid("star")}</span><small>${t.inAccounts}</small></div><strong>${money(balance("main") + balance("deposit"))}</strong><button class="offer" data-act="soon" data-key="offer">${icon("percent")}${t.offer}</button></div>
      <div class="pills">${[["add", icon("plus")], ["pay", icon("up")], ["qr", solid("qr")]].map(([key, mark]) => `<button class="pill" data-act="soon" data-key="q-${key}"${key === "qr" ? ` aria-label="${t.quick.qr}"` : ""}>${mark}${key === "qr" ? "" : t.quick[key]}</button>`).join("")}</div>
      <div class="facts">${t.facts.map(([name, value, rest]) => `<p><small>${name}</small><span><b>${value}</b>${rest}</span></p>`).join("")}</div>
      <section class="bonus"><h2>${t.pointsTitle}</h2><p>${t.pointsText}</p><button class="link" data-act="soon" data-key="points">${t.pointsAct}</button></section>
      <section><h2>${t.often}</h2><div class="tiles">${homeStatement()}${[["doc", "new"], ["self", "soon"], ["open", "soon"], ["all", "soon"]].map(([key, act]) => `<button class="tile" data-act="${act}" data-key="q-${key}">${icon({ self: "swap", open: "plus", all: "next" }[key] || key)}${t.quick[key]}</button>`).join("")}</div></section>
      <section><h2>${t.recent}</h2><ul class="list ops">${ACCOUNTS.main.ops.slice(-6).reverse().map(opRow).join("")}</ul></section></div>
      <nav class="tabs" aria-label="${t.tabsName}">${Object.entries(t.tabs).map(([key, name], i) => `<button data-act="soon" data-key="t-${key}"${i ? "" : ' aria-current="page" disabled'}>${solid(key)}${name}</button>`).join("")}</nav>`,
  setup: () => {
    const p = contents(s), near = p.ops.length ? null : nearestMonth(s), one = s.accs.length === 1 && s.accs[0];
    const people = peopleOf(s.accs, s.types);
    return `${bar(t.statement)}<div class="scroll">
      <section class="past"><header><h2>${t.past}</h2><button class="link" data-act="archive" data-key="archive">${t.all}</button></header>${s.busy ? `<p class="past__busy">${t.busyNote}</p>` : ""}${unsentRow()}${docList((d, i) => i < 2, "docs--cards")}</section>
      <div class="form"><h2>${t.newTitle}</h2>
      <section><h3>${t.account}</h3><button class="row row--field row--acc" data-act="accounts" data-key="acc"><i class="coin coin--ink" aria-hidden="true">₽</i><span class="row__text">${one && ACCOUNTS[one].isClosed ? `<b>${accName(one)}</b><small>${t.closedOn}</small>` : `<b>${rich(money(s.accs.reduce((sum, id) => sum + balance(id), 0)))}</b><small>${accsName(s.accs)}</small>`}</span>${icon("down")}</button></section>
      <section><h3>${t.period}</h3>${chips("preset", Object.entries(t.presets), s.preset, "chips--wrap")}<button class="row row--field row--slim" data-act="calendar" data-key="range"><span class="row__text">${range(s.from, s.to)}</span>${solid("cal")}</button>
        ${p.ops.length ? "" : `<div class="notice"><b>${p.isFull ? t.emptyTitle : t.emptyFilter}</b><p>${p.isFull ? `${t.emptyText}, ${money(p.closing)}` : t.emptyFilterText}</p>${near ? `<button class="link" data-act="near" data-from="${near[0]}" data-to="${near[1]}" data-key="near">${t.emptyFix(range(...near))}</button>` : ""}</div>`}</section>
      <section><h3>${t.format}</h3><div class="chips formats">${Object.entries(t.formats).map(([k, name]) => `<button class="chip" data-act="format" data-v="${k}" data-key="f-${k}" aria-pressed="${s.formats.includes(k)}">${name}</button>`).join("")}</div><p class="under">${t.formatLead}</p></section>
      <h2 class="include">${t.include}</h2>
      <section><h3>${t.kind}</h3>${chips("kind", Object.entries(t.kinds), s.kind)}</section>
      <section><h3>${t.type}</h3><div class="chips chips--wrap">${Object.entries(t.types).map(([k, name]) => `<button class="chip" data-act="type" data-v="${k}" data-key="type-${k}" aria-pressed="${s.types.includes(k)}">${name}</button>`).join("")}</div><p class="under">${t.typeLead}</p></section>
      <section class="pick"><h3><label for="who">${t.who}</label></h3><div class="pick__field"><select id="who" data-key="who"><option value="">${t.anyone}</option>${people.map((v) => `<option value="${v}"${v === s.who ? " selected" : ""}>${who({ who: /^\d/.test(v) ? Number(v) : v })}</option>`).join("")}</select>${icon("down")}</div><p class="under">${t.optional}</p></section>
      <button class="row row--switch" role="switch" data-act="fees" data-key="fees" aria-checked="${s.fees}"><span class="row__text">${t.fees}</span><i class="switch"></i></button>
      ${p.ops.length ? `<section class="inside"><h2>${t.inside}</h2><p class="inside__count">${t.ops(p.ops.length)}</p>${turnover(p, s.kind)}${p.isFull ? "" : `<p class="inside__count inside__note">${t.partial}</p>`}</section>` : ""}</div></div>
      <footer class="foot">${s.offline ? `<p class="foot__note">${t.offlineNote}</p>` : ""}<button class="btn" data-act="create" data-key="create">${t.create}</button></footer>`;
  },
  archive: () => `${bar(t.all)}<div class="scroll">${docList(() => true)}</div>`,
  loading: () => {
    const n = contents(s).ops.length, slow = isSlow(s);
    return `<div class="center"><i class="spin" aria-hidden="true"></i>
      <h1 tabindex="-1">${t.loading}</h1><p>${slow ? (n > SLOW_FROM ? t.slowText(n) : t.busyText) : t.loadingSub(n)}</p><p class="center__what">${accsName(s.accs)}<br>${range(s.from, s.to)}</p></div>
      <footer class="foot">${slow ? `<button class="btn" data-act="background">${t.background}</button>` : ""}<button class="btn btn--quiet" data-act="cancel">${t.cancel}</button></footer>`;
  },
  error: () => `<div class="center"><span class="badge">${icon("offline")}</span><h1 tabindex="-1">${t.errTitle}</h1><p>${t.errText}</p><p class="center__what">${accsName(s.doc.accs)}<br>${range(s.doc.from, s.doc.to)}, ${formatNames(s.doc)}</p></div>
      <footer class="foot"><button class="btn" data-act="retry">${t.retry}</button><button class="btn btn--quiet" data-act="later">${t.later}</button></footer>`,
  preview: () => `${bar(t.preview, `<button class="link bar__link" data-act="edit">${t.change}</button>`)}<div class="scroll scroll--paper">${paper(s.doc)}</div>
      <footer class="foot foot--pair"><button class="btn btn--quiet" data-act="save" data-key="save"${s.isSaving ? ' aria-disabled="true"' : ""}>${s.isSaving ? `${t.saving}…` : `${icon("save")}${t.save}`}</button><button class="btn" data-act="send" data-key="send">${icon("mail")}${t.send}</button></footer>`,
  done: () => {
    const mail = s.done !== "file";
    const actions = [["new", "add", t.another, "another"], mail ? ["save", "save", s.isSaving ? `${t.saving}…` : t.save, "save"] : ["view", "doc", t.openFile, "openFile"], ["send", "mail", t.sendToo, "send"]];
    return `<div class="result"><button class="result__close" data-act="home" data-key="home" aria-label="${t.close}">${icon("close")}</button>
      <div class="result__box"><div class="result__card"><span class="result__mark">${icon("check")}</span><h1 tabindex="-1">${mail ? t.sent[s.done] : t.saved}</h1>
        <p>${mail ? t.sentTo[s.done](esc(s.sentTo)) : t.savedTo(s.doc.formats.length)}</p><p>${range(s.doc.from, s.doc.to)}<br>${accsName(s.doc.accs)}${filters(s.doc) ? `<br>${filters(s.doc)}` : ""}</p>
        <div class="result__acts">${actions.map(([act, mark, label, key]) => `<button class="quick__btn" data-act="${act}" data-key="${key}"${act === "save" && s.isSaving ? ' aria-disabled="true"' : ""}><i>${icon(mark)}</i>${label}</button>`).join("")}</div></div>
        <button class="result__file file" data-act="view" data-key="view"><span><b>${fileName(s.doc)}</b>${s.doc.formats.length > 1 ? `<small>${formatNames(s.doc)}</small>` : ""}</span>${icon("next")}</button></div>
      <button class="btn result__all" data-act="archive" data-key="all">${t.toReady}</button></div>`;
  },
};

const EXT = { pdf: "pdf", xlsx: "xlsx", onec: "txt" };
const fileName = (d) => `${t.file}_${d.accs.map((id) => ACCOUNTS[id].mask).join("-")}_${d.from}_${d.to}${filters(d) && t.partFile}${d.formats.length > 1 ? "" : `.${EXT[d.formats[0]]}`}`;
const formatNames = (d) => d.formats.map((f) => t.formats[f]).join(", ");
const fileCard = (d) => `<div class="file"><b>${fileName(d)}</b><small>${d.formats.length > 1 ? `${formatNames(d)}<br>` : ""}${accsName(d.accs)}<br>${range(d.from, d.to)}</small></div>`;

const extras = (d) => [d.who !== "" && who({ who: /^\d/.test(d.who) ? Number(d.who) : d.who }), !d.fees && t.noFees].filter(Boolean).join(", ");
const filters = (d) => [d.kind !== "all" && t.kinds[d.kind].toLowerCase(), d.types.map((k) => t.types[k].toLowerCase()).join(", "), extras(d)].filter(Boolean).join(", ");
const PAPER_ROWS = 12;
function paper(d) {
  const p = contents(d), rows = p.ops.slice().reverse().slice(0, PAPER_ROWS), rest = p.ops.length - rows.length;
  const many = d.formats.length > 1, note = many ? t.filesNote(formatNames(d)) : d.formats[0] === "onec" ? t.onecNote : "";
  return `${note ? `<p class="paper-note">${note}</p>` : ""}<article class="paper paper--${d.formats[0]}">
    <header><h2>${t.docTitle}</h2><p><b>${range(d.from, d.to)}</b></p><p>${accsName(d.accs)}</p><p>${t.owner}</p>${p.isFull ? "" : `<p>${filters(d)}</p>`}</header>${turnover(p, d.kind)}
    ${rows.length ? `<table><thead><tr><th>${t.date}</th><th>${t.who}</th><th>${t.sum}</th></tr></thead><tbody>${rows.map((o) => `<tr><td>${short(o.day)}</td><td>${who(o)}</td><td class="${o.sum > 0 ? "in" : ""}">${signed(o.sum)}</td></tr>`).join("")}</tbody></table>` : `<p class="paper__none">${p.isFull ? t.none : t.noneFilter}</p>`}
    ${rest > 0 ? `<p class="paper__more">${t.more(rest)}</p>` : ""}</article>`;
}

/* ── sheets ─────────────────────────────────────────────────────────── */
const sheetBar = (title) => `<header class="sheet__bar"><h2 tabindex="-1">${title}</h2><button class="icon-btn" data-act="close" aria-label="${t.close}">${icon("close")}</button></header>`;
const accRow = (id) => `<li><button class="row" data-act="account" data-v="${id}" data-key="a-${id}" aria-pressed="${s.draft.includes(id)}"><span class="row__text"><b>${accName(id)}</b><small>${ACCOUNTS[id].isClosed ? t.closedOn : money(balance(id))}</small></span><i class="box">${icon("check")}</i></button></li>`;
const SHEETS = {
  accounts: () => `${sheetBar(t.chooseAccount)}<div class="sheet__body"><button class="row row--all" data-act="allAccs" data-key="allAccs" aria-pressed="${s.draft.length === Object.keys(ACCOUNTS).length}"><span class="row__text"><b>${t.allAccs}</b></span><i class="box">${icon("check")}</i></button>${[[t.open, false], [t.closed, true]].map(([name, closed]) => `<h3>${name}</h3><ul class="list">${Object.keys(ACCOUNTS).filter((id) => !!ACCOUNTS[id].isClosed === closed).map(accRow).join("")}</ul>`).join("")}</div>
      <footer class="foot"><button class="btn" data-act="applyAccs" data-key="applyAccs"${s.draft.length ? "" : " disabled"}>${s.draft.length ? t.chooseN(s.draft.length) : t.chooseAccount}</button></footer>`,
  calendar: () => {
    const [a, b] = s.pick, withOps = new Set(s.accs.flatMap((id) => ACCOUNTS[id].ops).map((o) => o.day));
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
      <div class="chips send__via">${Object.entries(t.ways).map(([k, name]) => `<button type="button" class="chip" data-act="via" data-v="${k}" data-key="via-${k}" aria-pressed="${k === s.via}"${s.sending ? " disabled" : ""}>${name}</button>`).join("")}</div>
      ${s.via === "chat" ? `<ul class="list">${t.chats.map((name, i) => `<li><button type="button" class="row" data-act="chat" data-v="${i}" data-key="chat${i}" aria-pressed="${s.chat === i}"${s.sending ? " disabled" : ""}><span class="row__text"><b>${name}</b></span><i class="radio"></i></button></li>`).join("")}</ul>` : `<label for="email">${t.email}</label><input id="email" data-key="email" type="email" inputmode="email" autocomplete="off" value="${esc(s.email)}" placeholder="name@example.com"${s.sending ? " readonly" : ""}${s.error ? ' aria-invalid="true" aria-describedby="mail-error"' : ""}>
      <button type="button" class="chip" data-act="recent" data-key="recent"${s.sending ? " disabled" : ""}>${t.recentMail}, buh@example.com</button>`}
      <p class="field-error" id="mail-error" role="alert">${s.error}</p><button class="btn" type="submit" data-key="submit"${s.sending ? ' aria-disabled="true"' : ""}>${s.sending ? t.sending : s.error === t.mailErr || s.error === t.chatErr ? t.retry : s.via === "chat" ? t.sendChat : t.sendMail}</button></form>`,
};

/* ── rendering ──────────────────────────────────────────────────────── */
const hintKey = () => s.sheet || (s.screen === "home" && s.docs.some((d) => made(d) && d.state === "ready") ? "ready" : "") || (s.screen === "loading" && isSlow(s) ? "slow" : "") || (s.screen === "setup" && s.offline ? "offline" : s.screen === "setup" && s.busy ? "busy" : s.screen === "home" && s.unsent ? "unsent" : s.screen);
let shownScreen, shownSheet, returnKey;
function render() {
  const key = document.activeElement?.dataset?.key, now = s.screen === "done" ? `done-${s.done}` : s.screen, newScreen = shownScreen !== now, newSheet = shownSheet !== s.sheet;
  const scroll = view.querySelector(".scroll")?.scrollTop, sheetScroll = sheet.querySelector(".sheet__body")?.scrollTop;
  view.innerHTML = nbsp(SCREENS[s.screen]());
  view.classList.toggle("is-new", newScreen);
  if (!newScreen && scroll) view.querySelector(".scroll").scrollTop = scroll;
  const chip = view.querySelector('.chips [data-act="preset"][aria-pressed="true"]');
  if (chip) {
    const row = chip.parentElement, hidden = chip.offsetLeft - row.offsetLeft + chip.offsetWidth + 20 - row.clientWidth;
    if (hidden > 0) row.scrollLeft = hidden;
  }
  if (s.sheet) {
    const old = !newSheet;
    sheet.innerHTML = nbsp(`<div class="scrim" data-act="close"></div><section class="sheet sheet--${s.sheet}${old ? " is-old" : ""}" role="dialog" aria-modal="true" aria-label="${{ accounts: t.chooseAccount, calendar: t.calendar, send: t.sendTitle }[s.sheet]}">${SHEETS[s.sheet]()}</section>`);
    const body = sheet.querySelector(".sheet__body");
    if (old) body.scrollTop = sheetScroll;
    else if (s.sheet === "calendar") body.scrollTop = body.querySelector(`[data-v="${s.from}"]`).offsetTop - 96;
  } else sheet.innerHTML = "";
  view.inert = !!s.sheet;
  showIsland();
  if (newScreen) hideToast();

  const [tag, text] = t.hints[hintKey()];
  guide.querySelector(".hint b").textContent = tag;
  guide.querySelector(".hint span").textContent = nbsp(text);
  guide.querySelectorAll("[data-scenario]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.scenario === scenario));

  if (booted) {
    const root = s.sheet ? sheet : view;
    const again = key && root.querySelector(`[data-key="${CSS.escape(key)}"]:not(:disabled)`);
    if (newSheet && !s.sheet && !newScreen && returnKey) view.querySelector(`[data-key="${returnKey}"]`)?.focus({ preventScroll: true });
    else if (newScreen || newSheet) root.querySelector("h1, h2")?.focus({ preventScroll: true });
    else again?.focus({ preventScroll: true });
  }
  if (newSheet && s.sheet) returnKey = key;
  shownScreen = now; shownSheet = s.sheet;
}
function set(patch) {
  Object.assign(s, patch);
  render();
  tellNews();
}

let toastTimer, toastDoc, news = [];
function hideToast() { clearTimeout(toastTimer); toast.innerHTML = ""; toastDoc = null; }
// Finished background statements are announced one by one, and never over an open sheet.
function tellNews() {
  if (s.sheet || toastDoc || !news.length) return;
  const doc = news.shift();
  if (doc.state === "ready") say(t.readyToast, "openReady", t.openIt);
  else say(t.failedToast);
  toastDoc = doc;
}
function say(text, act, label) {
  clearTimeout(toastTimer);
  toast.style.bottom = `${(view.querySelector(".foot, .tabs")?.offsetHeight || 12) + 12}px`;
  toast.innerHTML = `<div class="toast"><span>${nbsp(text)}</span>${act ? `<button data-act="${act}">${label}</button>` : ""}</div>`;
  toastDoc = null;
  toastTimer = setTimeout(() => { hideToast(); tellNews(); }, act ? 8000 : 3200);
}

/* ── dynamic island: a file being saved, a statement being made in the background ── */
let islandShows = "", islandTimer;
function showIsland() {
  const isMaking = s.docs.some((d) => d.state === "pending");
  const next = s.isSaving ? "saving" : islandShows === "saving" && s.screen === "done" ? "saved" : islandShows === "making" && !isMaking ? "made" : isMaking ? "making" : ["saved", "made"].includes(islandShows) ? islandShows : "";
  if (next === islandShows) return;
  islandShows = next;
  clearTimeout(islandTimer);
  island.className = `island${next && ` is-${next}`}`;
  if (next) island.innerHTML = `${icon("doc")}<span><b>${next === "saving" ? t.saving : t.inPhone}</b><small>${s.doc ? formatNames(s.doc) : ""}</small></span><svg class="ring" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="10" pathLength="1"/><path d="M7.500 12.500l3 3 6-6.500"/></svg>`;
  if (next === "saved" || next === "made") islandTimer = setTimeout(() => { islandShows = ""; island.className = "island"; }, 2200);
}

/* ── actions ────────────────────────────────────────────────────────── */
const NORMAL_MS = 1600, SLOW_MS = 7000, SEND_MS = 1100, NETWORK_MS = 4000, SAVE_MS = 1500;
const waitFor = (doc) => (isSlow(doc) ? SLOW_MS : NORMAL_MS);
function addDoc(doc) {
  const key = (d) => JSON.stringify(settingsOf(d)), same = (d) => d !== doc && key(d) === key(doc) && (doc.state === "ready" || d.state !== "ready");
  s.docs.filter(same).forEach((d) => clearTimeout(d.timer));
  s.docs = [doc, ...s.docs.filter((d) => d !== doc && !same(d))];
}
function create() {
  clearTimeout(createTimer);
  hideToast();
  const doc = { ...settingsOf(s), id: nextId++, state: "ready", startedAt: Date.now() };
  set({ screen: "loading", doc });
  createTimer = setTimeout(() => {
    if (s.offline) return set({ screen: "error", unsent: settingsOf(doc), isFromDraft: true });
    dropUsedDraft(doc);
    addDoc(doc);
    set({ screen: "preview", prev: "home" });
  }, waitFor(doc));
}
function dropUsedDraft(doc) {
  if (s.isFromDraft || JSON.stringify(s.unsent) === JSON.stringify(settingsOf(doc))) Object.assign(s, { unsent: null, isFromDraft: false });
}
function leaveToBackground() {
  dropUsedDraft(s.doc);
  clearTimeout(createTimer);
  runInBackground(s.doc, Math.max(0, waitFor(s.doc) - (Date.now() - s.doc.startedAt)));
}
function runInBackground(doc, ms) {
  doc.state = "pending";
  addDoc(doc);
  doc.timer = setTimeout(() => {
    doc.state = s.offline ? "failed" : "ready";
    s.offline = false;
    if (doc.state === "ready") addDoc(doc);
    news.push(doc);
    if (["home", "setup", "archive"].includes(s.screen)) render();
    else showIsland();
    tellNews();
  }, ms);
}
const choose = (from, to, preset) => set({ from, to, preset, sheet: null, pick: null });
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

function submitMail() {
  if (s.sending) return;
  const byChat = s.via === "chat", email = byChat ? s.email : $("email").value.trim();
  if (byChat && s.chat === null) return set({ error: t.noChat });
  if (!byChat && !isEmail(email)) { set({ email, error: t.badEmail }); $("email").focus({ preventScroll: true }); return; }
  set({ email, error: "", sending: true });
  sendTimer = setTimeout(() => {
    if (s.offline) return set({ sending: false, offline: false, error: byChat ? t.chatErr : t.mailErr });
    set({ sending: false, sheet: null, screen: "done", done: s.via, sentTo: byChat ? t.chats[s.chat] : email });
  }, SEND_MS);
}

const isDefault = () => JSON.stringify(settingsOf(s)) === JSON.stringify(SETTINGS);
function waitForNetwork() {
  clearTimeout(netTimer);
  if (!s.offline || !s.unsent) return;
  netTimer = setTimeout(() => {
    set({ offline: false });
    if (s.unsent && s.screen === "home" && !s.sheet) say(t.netBack, "resume", t.resume);
  }, NETWORK_MS);
}

const ACTIONS = {
  later: () => { set({ screen: "home" }); waitForNetwork(); },
  resume: () => { const { from, to } = s.unsent; hideToast(); set({ ...s.unsent, preset: presetOf(from, to), screen: "setup", isFromDraft: true }); },
  soon: () => say(t.soon),
  new: () => { if (toast.querySelector("[data-act=resume]")) hideToast(); set({ ...SETTINGS, preset: "month", screen: "setup", isFromDraft: false }); },
  archive: () => set({ screen: "archive", archiveBack: s.screen === "done" ? "home" : "setup" }),
  kind: (d) => set({ kind: d.v }),
  type: (d) => { const types = s.types.includes(d.v) ? s.types.filter((k) => k !== d.v) : Object.keys(t.types).filter((k) => k === d.v || s.types.includes(k)); set({ types, who: peopleOf(s.accs, types).includes(s.who) ? s.who : "" }); },
  fees: () => set({ fees: !s.fees }),
  back: () => {
    if (s.screen === "setup" && s.offline && !(s.unsent && isDefault())) s.unsent = settingsOf(s);
    set({ screen: s.screen === "archive" ? s.archiveBack : s.screen === "preview" ? s.prev : "home" });
    waitForNetwork();
  },
  home: () => set({ screen: "home", done: null }),
  accounts: () => set({ sheet: "accounts", draft: s.accs }),
  allAccs: () => { const ids = Object.keys(ACCOUNTS); set({ draft: s.draft.length === ids.length ? [] : ids }); },
  account: (d) => set({ draft: Object.keys(ACCOUNTS).filter((id) => (id === d.v) !== s.draft.includes(id)) }),
  applyAccs: () => set({ accs: s.draft, who: peopleOf(s.draft, s.types).includes(s.who) ? s.who : "", sheet: null }),
  preset: (d) => (d.v === "custom" ? ACTIONS.calendar() : choose(...PRESETS[d.v], d.v)),
  calendar: () => set({ sheet: "calendar", pick: [s.from, s.to] }),
  day: (d) => { const [a, b] = s.pick; set({ pick: !a || b ? [d.v, null] : d.v < a ? [d.v, a] : [a, d.v] }); },
  resetDays: () => set({ pick: [null, null] }),
  applyDays: () => choose(...s.pick, presetOf(...s.pick)),
  near: (d) => choose(d.from, d.to, "custom"),
  format: (d) => {
    const on = s.formats.includes(d.v);
    if (on && s.formats.length === 1) return say(t.oneFormat);
    set({ formats: Object.keys(t.formats).filter((k) => (k === d.v ? !on : s.formats.includes(k))) });
  },
  create,
  retry: () => { s.offline = false; create(); },
  cancel: () => { clearTimeout(createTimer); set({ screen: "setup" }); say(t.cancelled); },
  background: () => { leaveToBackground(); set({ screen: "home" }); },
  retryDoc: (d) => { runInBackground(s.docs[d.i], waitFor(s.docs[d.i])); render(); },
  edit: () => set({ ...settingsOf(s.doc), screen: "setup", preset: presetOf(s.doc.from, s.doc.to), isFromDraft: false }),
  open: (d) => set({ prev: s.screen, screen: "preview", doc: s.docs[d.i] }),
  view: () => set({ screen: "preview" }),
  openReady: () => {
    if (s.screen === "loading") leaveToBackground();
    const doc = toastDoc, prev = s.screen === "preview" ? s.prev : ["setup", "archive"].includes(s.screen) ? s.screen : "home";
    hideToast();
    set({ screen: "preview", prev, doc });
  },
  send: () => set({ sheet: "send", error: "" }),
  via: (d) => set({ via: d.v, error: "" }),
  chat: (d) => set({ chat: Number(d.v), error: "" }),
  save: () => {
    if (s.isSaving) return;
    set({ isSaving: true });
    saveTimer = setTimeout(() => set({ isSaving: false, screen: "done", done: "file" }), SAVE_MS);
  },
  recent: () => { set({ email: "buh@example.com", error: "" }); },
  close: () => { clearTimeout(sendTimer); set({ sheet: null, pick: null, sending: false, error: "" }); },
};

// Any other action stops the saving that is under way.
function act(data) {
  if (s.isSaving && data.act !== "save") { clearTimeout(saveTimer); s.isSaving = false; }
  ACTIONS[data.act](data);
}

const SCENARIOS = {
  happy: () => ({}),
  slow: () => ({ screen: "setup", preset: "year", from: PRESETS.year[0], to: PRESETS.year[1] }),
  busy: () => ({ busy: true }),
  empty: () => ({ screen: "setup", preset: "custom", from: "2026-11-01", to: "2026-11-08" }),
  offline: () => ({ screen: "setup", offline: true, preset: "quarter", from: PRESETS.quarter[0], to: PRESETS.quarter[1] }),
  mail: () => { const doc = { ...SETTINGS, state: "ready" }; return { screen: "preview", doc, docs: [doc], sheet: "send", email: "buh@example.com", offline: true }; },
};
function start(name, patch = {}) {
  [createTimer, sendTimer, netTimer, saveTimer, ...s.docs.map((d) => d.timer)].forEach(clearTimeout);
  hideToast();
  news = [];
  islandShows = "";
  island.className = "island";
  scenario = name;
  shownScreen = shownSheet = undefined;
  s = { ...fresh(), ...SCENARIOS[name](), ...patch };
  render();
  if (name === "empty") showSection(".notice");
}

function showSection(selector) {
  const scroll = view.querySelector(".scroll"), section = view.querySelector(selector).closest("section");
  scroll.scrollTop += section.getBoundingClientRect().top - scroll.getBoundingClientRect().top - parseFloat(getComputedStyle(scroll).paddingTop);
}

guide.innerHTML = `<h2>${t.guide}</h2><div class="guide__list">${Object.entries(t.scenarios).map(([k, label]) => `<button data-scenario="${k}">${label}</button>`).join("")}</div><p class="hint" aria-live="polite"><b></b><span></span></p><p class="guide__note">${t.note}</p>`;
guide.addEventListener("click", (e) => { const b = e.target.closest("[data-scenario]"); if (b) start(b.dataset.scenario); });
$("device").addEventListener("click", (e) => { const b = e.target.closest("[data-act]"); if (b && !b.disabled) act(b.dataset); });
let scrollTimer;
$("device").addEventListener("scroll", (e) => {
  if (!e.target.matches(".scroll, .sheet__body")) return;
  $("device").classList.add("is-scrolling");
  clearTimeout(scrollTimer);
  scrollTimer = setTimeout(() => $("device").classList.remove("is-scrolling"), 900);
}, true);
view.addEventListener("change", (e) => { if (e.target.id === "who") set({ who: e.target.value }); });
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

// The first render must not steal focus from the page that embeds the prototype.
let booted = false;
const sampleDoc = { ...SETTINGS, state: "ready" };
const UNSENT = { ...SETTINGS, from: PRESETS.quarter[0], to: PRESETS.quarter[1] };
const AT = { // ?at=… opens a ready screen, used by tools/capture-statement-shots.mjs
  setup: { screen: "setup" }, accounts: { screen: "setup", sheet: "accounts", draft: ["main", "closed"] }, calendar: { screen: "setup", sheet: "calendar", pick: PRESETS.month },
  preview: { screen: "preview", doc: sampleDoc, docs: [sampleDoc] }, send: { screen: "preview", doc: sampleDoc, sheet: "send", email: "buh@example.com" },
  saved: { docs: [sampleDoc, ...EARLIER] },
  busy: { screen: "setup" }, both: { screen: "setup" }, several: { screen: "setup", accs: ["main", "closed"], preset: "year", from: PRESETS.year[0], to: PRESETS.year[1] },
  closedEmpty: { screen: "setup", accs: ["closed"] }, closedPreview: { screen: "preview", doc: { ...sampleDoc, accs: ["closed"], from: "2026-06-01", to: "2026-06-30" } },
  offline: { ...SCENARIOS.offline() }, back: { unsent: UNSENT },
  saving: { screen: "preview", doc: sampleDoc, isSaving: true }, done: { screen: "done", done: "file", doc: sampleDoc },
  readyToast: { docs: [{ ...sampleDoc, from: PRESETS.year[0], id: 90 }] },
};
const wanted = params.get("scenario");
start(SCENARIOS[wanted] ? wanted : "happy", AT[params.get("at")]);
const at = params.get("at"), SHOW = { back: ".tiles", readyToast: ".tiles", both: ".formats", several: "[data-key=acc]", closedEmpty: "[data-key=acc]", offline: "[data-key=range]" };
if (SHOW[at]) showSection(SHOW[at]);
if (at === "back") say(t.netBack, "resume", t.resume);
if (at === "readyToast") say(t.readyToast, "openReady", t.openIt);
booted = !params.has("play");

/* ── the path plays by itself on the case page until somebody touches it ── */
const PLAY = [["q-doc", 1600], [".formats", 1700], ["create", 1900], ["send", 3800], ["recent", 1300], ["submit", 1200], ["save", 2400], ["home", 4600]];
const playButton = document.createElement("button"), finger = document.createElement("i");
let playTimer, playStep = 0, isPlaying = false, isWanted = params.has("play") && !matchMedia("(prefers-reduced-motion: reduce)").matches, isSeen = false, isTouched = true;
function setPlaying(on) {
  if (on === isPlaying) return;
  isPlaying = on;
  clearTimeout(playTimer);
  finger.remove();
  if (on) booted = isTouched = false;
  guide.querySelector(".hint").setAttribute("aria-live", on ? "off" : "polite");
  playButton.textContent = on ? t.pause : isTouched ? t.play : t.resume;
  if (on) playNext();
}
function playNext() {
  const [target, pause] = PLAY[playStep];
  playTimer = setTimeout(() => {
    if (target.startsWith(".")) view.querySelector(".scroll")?.scrollTo({ top: 9999, behavior: "smooth" });
    else {
      const button = $("device").querySelector(`[data-key="${target}"], .btn[data-act="${target}"]`);
      if (!button) { playStep = 0; start("happy"); return playNext(); }
      const box = button.getBoundingClientRect(), phone = $("device").getBoundingClientRect();
      finger.className = "finger";
      finger.style.cssText = `left:${box.x - phone.x + box.width / 2}px;top:${box.y - phone.y + box.height / 2}px`;
      $("device").append(finger);
      playTimer = setTimeout(() => { finger.remove(); target === "submit" ? submitMail() : button.click(); step(); }, 520);
      return;
    }
    step();
  }, pause);
}
function step() {
  playStep = (playStep + 1) % PLAY.length;
  if (isPlaying) playNext();
}
if (params.has("play")) {
  playButton.className = "play";
  playButton.textContent = t.play;
  playButton.addEventListener("click", () => {
    isWanted = !isPlaying;
    if (isWanted && isTouched) { playStep = 0; start("happy"); }
    setPlaying(isWanted);
  });
  guide.querySelector(".guide__list").prepend(playButton);
  for (const type of ["click", "keydown"]) {
    document.addEventListener(type, (e) => {
      if (!e.isTrusted || playButton.contains(e.target)) return;
      booted = isTouched = true; // from here on the prototype may move focus
      isWanted = false;
      setPlaying(false);
      playButton.textContent = t.play;
    }, { capture: true });
  }
  new IntersectionObserver(([e]) => { isSeen = e.isIntersecting; setPlaying(isWanted && isSeen); }, { threshold: 0.4 }).observe($("device"));
}
