// A small working copy of the VOC dashboard for the home card: the product manager's first screen with synthetic data
// from the public demo. It reacts to the pointer and to a tap, nothing runs on a timer.
// Built at the dashboard's own width (DESIGN px) and scaled to the card, so every size matches the real app.

const DESIGN = 1440;
const WEEKS = ["27.04", "04.05", "11.05", "18.05", "25.05"];
const PLAN = [4.88, 4.95];

const SEGMENTS = {
  abm: { value: 4.88, delta: -0.04, tone: "plan", count: 2446, series: [4.85, 4.90, 4.91, 4.89, 4.88], ratings: [2310, 2580, 2490, 2620, 2446] },
  mmb: { value: 4.90, delta: -0.04, tone: "plan", count: 1459, series: [4.93, 4.94, 4.92, 4.94, 4.90], ratings: [1380, 1420, 1510, 1490, 1459] },
  sb: { value: 4.86, delta: -0.04, tone: "down", count: 985, series: [4.92, 4.91, 4.90, 4.83, 4.86], ratings: [960, 1010, 990, 1040, 985] },
  kib: { value: 5.00, delta: 0.33, tone: "up", count: 2, series: [4.67, 4.80, 4.75, 4.67, 5.00], ratings: [3, 2, 4, 3, 2] },
};
const ORDER = ["abm", "mmb", "sb", "kib"];
// Events point at a week of the chart and, when they have one, at a segment.
const EVENTS = [
  { date: "27.05.26", kind: "crash", week: 4, text: "affectedNib" },
  { date: "21.05.26", kind: "crash", week: 3, segment: "sb", text: "affectedAbm" },
  { date: "21.05.26", kind: "drop", week: 3, segment: "sb", text: "dropTrigger", voc: 4.57 },
];

const T = {
  ru: {
    channel: "Канал", nib: "НИБ", abm: "АБМ", period: "17.05.26–23.05.26", filters: ["Все сегменты", "Все триггеры", "Все опер. системы"], more: "Ещё фильтры",
    cashback: "С кэшбеком", title: "Для продакта", since: "Изменения в карточках метрик к 10.05–16.05.26",
    names: { abm: "VOC АБМ", mmb: "VOC ММБ", sb: "VOC СБ", kib: "VOC КИБ" },
    tones: { plan: "В плане", down: "Ниже плана", up: "Выше плана" }, plan: "План 4,88–4,95", ratings: (n) => `${fmtInt(n, "ru")} ${n % 10 === 1 && n % 100 !== 11 ? "оценка" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? "оценки" : "оценок"}`,
    conversion: "Конверсия опроса", collecting: "Данные в процессе сбора",
    finding: "Главный вывод", noLlm: "Вывод без LLM", findingLead: "VOC снизился, антидрайвер", findingText: "Экспорт выписки из раздела", findingNote: "ОС Android · Авария 21.05.26",
    dynamics: "Динамика и проблемы", chart: "Динамика VOC", byDay: "Дни", byWeek: "Недели", byMonth: "Месяцы", events: "Календарь событий",
    kinds: { crash: "Авария", drop: "Снижение VOC ниже плана" },
    affectedNib: "Затронуто 3 % пользователей · канал НИБ", affectedAbm: "Затронуто 12 % пользователей · сбой отправки платежей", dropTrigger: "Триггер отправка платежа · 114 оценок",
    synthetic: "Синтетические данные",
  },
  en: {
    channel: "Channel", nib: "NIB", abm: "ABM", period: "17.05.26–23.05.26", filters: ["All segments", "All triggers", "All OS"], more: "More filters",
    cashback: "With cashback", title: "For the product manager", since: "Metric cards compare with 10.05–16.05.26",
    names: { abm: "VOC ABM", mmb: "VOC SMB", sb: "VOC SB", kib: "VOC CIB" },
    tones: { plan: "On plan", down: "Below plan", up: "Above plan" }, plan: "Plan 4.88–4.95", ratings: (n) => `${fmtInt(n, "en")} rating${n === 1 ? "" : "s"}`,
    conversion: "Survey conversion", collecting: "Data is being collected",
    finding: "Key finding", noLlm: "Found without an LLM", findingLead: "VOC dropped, anti-driver", findingText: "Statement export from the section", findingNote: "Android · Crash 21.05.26",
    dynamics: "Trends and problems", chart: "VOC trend", byDay: "Days", byWeek: "Weeks", byMonth: "Months", events: "Event calendar",
    kinds: { crash: "Crash", drop: "VOC below plan" },
    affectedNib: "3 % of users affected · NIB channel", affectedAbm: "12 % of users affected · payments failed to send", dropTrigger: "Trigger payment sending · 114 ratings",
    synthetic: "Synthetic data",
  },
};

const fmt = (v, lang, digits = 2) => v.toFixed(digits).replace(".", lang === "en" ? "." : ",");
const fmtInt = (n, lang) => n.toLocaleString(lang === "en" ? "en" : "ru").replace(/\s/g, " ");
const signed = (v, lang) => `${v > 0 ? "+" : "−"}${fmt(Math.abs(v), lang)}`;
const ARROW = { up: "M7 17 17 7M8.5 7H17v8.5", down: "M7 7l10 10M17 8.5V17H8.5" };
const arrow = (dir) => `<svg class="dash__arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="${ARROW[dir]}"/></svg>`;
const ICONS = ["M4 11l8-7 8 7v9h-5v-6H9v6H4z", "M5 20V10M12 20V4M19 20v-7", "M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 20c0-3 3-5 6-5s6 2 6 5M16 11a3 3 0 1 0 0-6M18 15c2 .5 4 2 4 5"];

function metric(id, t, lang) {
  const m = SEGMENTS[id];
  return `<button type="button" class="dash__metric tone--${m.tone}${id === "abm" ? " dash__metric--lead" : ""}" data-segment="${id}">
    <span class="dash__head"><span class="dash__label">${t.names[id]}</span><span class="dash__badge">${t.tones[m.tone]}</span></span>
    ${id === "abm" ? `<span class="dash__plan">${t.plan}</span>` : ""}
    <span class="dash__value"><b>${fmt(m.value, lang)}</b><span class="dash__delta is-${m.delta > 0 ? "rise" : "fall"}">${signed(m.delta, lang)}${arrow(m.delta > 0 ? "up" : "down")}</span></span>
    <span class="dash__count">${t.ratings(m.count)}</span>
  </button>`;
}

// The chart is drawn like the dashboard's own (core/chart-geometry.js, runSegments): a smooth line that never overshoots.
const CHART = { w: 820, h: 300, left: 56, right: 24, top: 24, bottom: 36 };
let chartId = 0;
function smoothPath(points) {
  const within = (v, a, b) => Math.min(Math.max(v, Math.min(a.y, b.y)), Math.max(a.y, b.y));
  return points.slice(0, -1).reduce((d, start, i) => {
    const before = points[i - 1] ?? start, end = points[i + 1], after = points[i + 2] ?? end;
    const c1 = [start.x + (end.x - before.x) / 6, within(start.y + (end.y - before.y) / 6, start, end)];
    const c2 = [end.x - (after.x - start.x) / 6, within(end.y - (after.y - start.y) / 6, start, end)];
    return `${d} C ${c1.map((n) => n.toFixed(1)).join(" ")} ${c2.map((n) => n.toFixed(1)).join(" ")} ${end.x.toFixed(1)} ${end.y.toFixed(1)}`;
  }, `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`);
}
function chartSvg(id, lang, mark) {
  const { series, ratings } = SEGMENTS[id];
  const hi = 5.0, lo = Math.floor((Math.min(PLAN[0], ...series) - 0.02) / 0.05) * 0.05;
  const plotW = CHART.w - CHART.left - CHART.right, base = CHART.h - CHART.bottom;
  const x = (i) => CHART.left + i * plotW / (WEEKS.length - 1);
  const y = (v) => CHART.top + (hi - v) / (hi - lo) * (base - CHART.top);
  const ticks = Array.from({ length: Math.round((hi - lo) / 0.05) + 1 }, (_, i) => hi - i * 0.05);
  const points = series.map((v, i) => ({ x: x(i), y: y(v) }));
  const maxR = Math.max(...ratings), top = y(PLAN[1]), bottom = y(PLAN[0]), fade = 6;
  const zone = (v) => (v < PLAN[0] ? "below" : v > PLAN[1] ? "above" : "in-plan");
  const n = ++chartId, ids = { band: `dash-band-${n}`, zones: `dash-zones-${n}`, bars: `dash-bars-${n}` };
  const stop = (offset, cls, extra = "") => `<stop class="${cls}" offset="${Math.min(1, Math.max(0, offset)).toFixed(4)}"${extra}/>`;
  return `<svg viewBox="0 0 ${CHART.w} ${CHART.h}" class="dash__svg" role="img" aria-label="${T[lang].chart}">
    <defs>
      <linearGradient id="${ids.band}" gradientUnits="userSpaceOnUse" x1="${CHART.left}" x2="${CHART.left + plotW}" y1="0" y2="0">
        ${stop(0, "dash__band-clear")}${stop(0.3, "dash__band-mid")}${stop(0.75, "dash__band-high")}${stop(1, "dash__band-full")}
      </linearGradient>
      <linearGradient id="${ids.zones}" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="${CHART.h}">
        ${stop((top - fade / 2) / CHART.h, "dash__zone--above")}${stop((top + fade / 2) / CHART.h, "dash__zone--in-plan")}${stop((bottom - fade / 2) / CHART.h, "dash__zone--in-plan")}${stop((bottom + fade / 2) / CHART.h, "dash__zone--below")}
      </linearGradient>
      <linearGradient id="${ids.bars}" x1="0" x2="0" y1="0" y2="1">${stop(0, "dash__bar-strong")}${stop(1, "dash__bar-clear")}</linearGradient>
    </defs>
    ${ticks.map((v) => `<line class="dash__grid" x1="${CHART.left}" x2="${CHART.left + plotW}" y1="${y(v)}" y2="${y(v)}"/><text class="dash__tick" x="${CHART.left - 12}" y="${y(v) + 4}" text-anchor="end">${fmt(v, lang)}</text>`).join("")}
    <rect class="dash__band" x="${CHART.left}" y="${top}" width="${plotW}" height="${bottom - top}" rx="4" fill="url(#${ids.band})"/>
    ${ratings.map((r, i) => `<rect class="dash__bar" x="${x(i) - 3}" y="${base - r / maxR * 44}" width="6" height="${r / maxR * 44}" rx="3" fill="url(#${ids.bars})"/>`).join("")}
    ${mark == null ? "" : `<rect class="dash__mark" x="${x(mark) - 34}" y="${CHART.top - 8}" width="68" height="${base - CHART.top + 8}" rx="10"/>`}
    <path class="dash__line" d="${smoothPath(points)}" stroke="url(#${ids.zones})"/>
    ${series.map((v, i) => `<g class="dash__point is-${zone(v)}${i === mark ? " is-on" : ""}" data-week="${i}">
      <rect class="dash__hit" x="${x(i) - 40}" y="0" width="80" height="${CHART.h}"/>
      <circle cx="${x(i)}" cy="${y(v)}" r="${i === mark ? 3 : 1.5}"/>
      <text x="${x(i)}" y="${y(v) - 14}" text-anchor="middle">${fmt(v, lang)}</text>
      <text class="dash__week" x="${x(i)}" y="${CHART.h - 10}" text-anchor="middle">${WEEKS[i]}</text></g>`).join("")}
  </svg>`;
}

export function buildDash(lang, alt) {
  const t = T[lang];
  const el = document.createElement("div");
  el.className = "dash-frame";
  el.setAttribute("role", "group");
  el.setAttribute("aria-label", alt);
  el.innerHTML = `<div class="dash" data-segment="abm">
    <nav class="dash__rail" aria-hidden="true"><b>VOC</b>${ICONS.map((d, i) => `<span class="${i ? "" : "is-on"}"><svg viewBox="0 0 24 24"><path d="${d}"/></svg></span>`).join("")}</nav>
    <div class="dash__main">
      <div class="dash__bar">
        <span class="dash__muted">${t.channel}</span>
        <span class="dash__seg"><span class="is-on">${t.abm}</span><span>${t.nib}</span></span>
        <span class="dash__pill">${t.period}</span>
        <span class="dash__pill dash__pill--group">${t.filters.map((f) => `<span>${f}</span>`).join("")}<span>${t.more} ›</span></span>
        <span class="dash__switch"><i></i>${t.cashback}</span>
        <span class="dash__tag">${t.synthetic}</span>
      </div>
      <h3 class="dash__title">${t.title}<small>${t.since}</small></h3>
      <div class="dash__grid">
        ${ORDER.map((id) => metric(id, t, lang)).join("")}
        <div class="dash__card dash__conversion"><span class="dash__label">${t.conversion}</span><p>${t.collecting}</p></div>
        <button type="button" class="dash__card dash__finding" data-segment="sb" data-week="3">
          <span class="dash__head"><span class="dash__label">${t.finding}</span><span class="dash__muted">${t.noLlm}</span></span>
          <span class="dash__finding-text"><span>${t.findingLead}</span><b>${t.findingText}</b></span>
          <span class="dash__muted">${t.findingNote}</span>
        </button>
      </div>
      <h4 class="dash__section">${t.dynamics}</h4>
      <div class="dash__card dash__dynamics">
        <div class="dash__chart">
          <span class="dash__head"><span class="dash__label">${t.chart} · <span class="dash__name" data-live>${t.names.abm}</span></span><span class="dash__seg dash__seg--scale"><span>${t.byDay}</span><span class="is-on">${t.byWeek}</span><span>${t.byMonth}</span></span></span>
          <div class="dash__plot" data-live>${chartSvg("abm", lang, null)}</div>
        </div>
        <div class="dash__events"><span class="dash__label">${t.events}</span>
          ${EVENTS.map((e) => `<button type="button" class="dash__event is-${e.kind}" data-week="${e.week}"${e.segment ? ` data-segment="${e.segment}"` : ""}>
            <span><i></i>${e.date} <em>${t.kinds[e.kind]}</em></span><small>${t[e.text]}</small>${e.voc ? `<b>VOC ${fmt(e.voc, lang)}</b>` : ""}</button>`).join("")}
        </div>
      </div>
    </div>
  </div>`;
  return el;
}

// Wires one dashboard: scale to the card, focus a segment or a week under the pointer, back to the lead segment on leave.
function wire(frame) {
  const dash = frame.firstElementChild;
  const fit = () => {
    const k = frame.clientWidth / DESIGN;
    dash.style.transform = `scale(${k})`;
    frame.style.height = `${dash.offsetHeight * k}px`;
  };
  new ResizeObserver(fit).observe(frame);
  fit();

  const lang = () => (document.documentElement.lang === "en" ? "en" : "ru");
  let segment = "abm", week = null;
  const draw = () => {
    dash.dataset.segment = segment;
    dash.querySelectorAll("[data-segment]").forEach((n) => n.classList.toggle("is-focus", n.dataset.segment === segment && n.classList.contains("dash__metric")));
    dash.querySelectorAll(".dash__event").forEach((n) => n.classList.toggle("is-focus", week != null && Number(n.dataset.week) === week && (!n.dataset.segment || n.dataset.segment === segment)));
    dash.querySelector(".dash__finding").classList.toggle("is-focus", segment === "sb" && week === 3);
    dash.querySelector(".dash__name").textContent = T[lang()].names[segment];
    dash.querySelector(".dash__plot").innerHTML = chartSvg(segment, lang(), week);
  };
  const focus = (target) => {
    const node = target.closest("[data-segment], [data-week]");
    if (!node || !dash.contains(node)) return;
    const next = node.dataset.segment || segment, at = node.dataset.week != null ? Number(node.dataset.week) : node.classList.contains("dash__metric") ? null : week;
    if (next === segment && at === week) return;
    segment = next; week = at;
    draw();
  };
  dash.addEventListener("pointerover", (e) => focus(e.target));
  dash.addEventListener("focusin", (e) => focus(e.target));
  dash.addEventListener("pointerleave", (e) => { if (e.pointerType !== "mouse") return; segment = "abm"; week = null; draw(); });
  // The language switch changes the texts in place; the drawn chart and the segment name follow it here.
  new MutationObserver(() => draw()).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  draw();
}

export function runDashes(root) {
  root.querySelectorAll(".dash-frame").forEach(wire);
}
