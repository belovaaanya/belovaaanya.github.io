// CX-Suggest deck on synthetic signals: swipe a card or press ✕ / ♥ to send it to the backlog or past it
import { nbsp } from "../js/shared.js";

const T = {
  ru: {
    label: "Попробуйте · синтетические сигналы", hint: "Свайпни карточку или нажми ✕ / ♥", no: "Мимо", yes: "В бэклог",
    score: (n) => `в бэклог: ${n}`, done: (n, all) => `Разобрано. В бэклоге ${n} из ${all}`, again: "Ещё раз",
    weeks: "Жалобы по неделям", sources: "Источники · VOC · отзывы · релизы", sev: { high: "Критично", must: "Важно", nice: "Пожелание" },
    cards: [
      { sev: "high", where: "АБМ Android · вход", title: "Вылетает при входе на версии 12.4", meta: "Android · АБМ 12.4 · СБ",
        n: "96", nLabel: "жалоб за май 2026", drop: "0,07", dropLabel: "VOC СБ за неделю 18.05",
        weeks: [4, 5, 3, 6, 31, 47], dates: ["20.04", "27.04", "04.05", "11.05", "18.05", "25.05"],
        early: "Совет пришёл бы через день после раскатки", fix: "Остановить раскатку 12.4 на 50 % и вернуть сборку 12.3" },
      { sev: "high", where: "НИБ · вход", title: "Код подтверждения приходит с опозданием", meta: "Веб · ММБ, СБ",
        n: "141", nLabel: "жалоба за май 2026", drop: "0,05", dropLabel: "VOC ММБ за неделю 11.05",
        weeks: [9, 11, 10, 44, 39, 28], dates: ["20.04", "27.04", "04.05", "11.05", "18.05", "25.05"],
        early: "Совет пришёл бы в день сбоя у SMS-провайдера", fix: "Добавить резервного SMS-провайдера и повтор кода через 30 секунд" },
      { sev: "must", where: "АБМ · платежи", title: "Не найти шаблон платежа после обновления", meta: "iOS и Android · ММБ",
        n: "58", nLabel: "жалоб за май 2026", drop: "0,02", dropLabel: "VOC ММБ за неделю 25.05",
        weeks: [3, 4, 9, 12, 15, 15], dates: ["20.04", "27.04", "04.05", "11.05", "18.05", "25.05"],
        early: "Жалобы растут третью неделю подряд", fix: "Вернуть шаблоны на первый экран платежей" },
      { sev: "nice", where: "НИБ · выписки", title: "Выписка за квартал собирается дольше минуты", meta: "Веб · КИБ",
        n: "23", nLabel: "жалобы за май 2026", drop: "0,01", dropLabel: "VOC КИБ за май",
        weeks: [3, 4, 4, 3, 5, 4], dates: ["20.04", "27.04", "04.05", "11.05", "18.05", "25.05"],
        early: "На VOC влияет слабо, но жалуются крупные клиенты", fix: "Готовить квартальную выписку заранее и присылать ссылку на почту" },
    ],
  },
  en: {
    label: "Try it · synthetic signals", hint: "Swipe a card or press ✕ / ♥", no: "Pass", yes: "To backlog",
    score: (n) => `backlog: ${n}`, done: (n, all) => `Done. ${n} of ${all} in the backlog`, again: "Again",
    weeks: "Complaints by week", sources: "Sources · VOC · reviews · releases", sev: { high: "Critical", must: "Important", nice: "Nice to have" },
    cards: [
      { sev: "high", where: "Mobile · sign-in", title: "The app crashes on sign-in in version 12.4", meta: "Android · app 12.4 · mid-sized",
        n: "96", nLabel: "complaints in May 2026", drop: "0.07", dropLabel: "mid-sized VOC, week of 18.05",
        weeks: [4, 5, 3, 6, 31, 47], dates: ["20.04", "27.04", "04.05", "11.05", "18.05", "25.05"],
        early: "The tip would have come a day after the rollout", fix: "Stop the 12.4 rollout at 50 % and bring back build 12.3" },
      { sev: "high", where: "Web · sign-in", title: "Confirmation codes arrive late", meta: "Web · small, mid-sized",
        n: "141", nLabel: "complaints in May 2026", drop: "0.05", dropLabel: "small-business VOC, week of 11.05",
        weeks: [9, 11, 10, 44, 39, 28], dates: ["20.04", "27.04", "04.05", "11.05", "18.05", "25.05"],
        early: "The tip would have come on the day of the SMS outage", fix: "Add a backup SMS provider and resend the code after 30 seconds" },
      { sev: "must", where: "Mobile · payments", title: "Payment templates are hard to find after the update", meta: "iOS and Android · small",
        n: "58", nLabel: "complaints in May 2026", drop: "0.02", dropLabel: "small-business VOC, week of 25.05",
        weeks: [3, 4, 9, 12, 15, 15], dates: ["20.04", "27.04", "04.05", "11.05", "18.05", "25.05"],
        early: "Complaints have grown three weeks in a row", fix: "Put templates back on the first payments screen" },
      { sev: "nice", where: "Web · statements", title: "A quarterly statement takes over a minute", meta: "Web · corporate",
        n: "23", nLabel: "complaints in May 2026", drop: "0.01", dropLabel: "corporate VOC, May",
        weeks: [3, 4, 4, 3, 5, 4], dates: ["20.04", "27.04", "04.05", "11.05", "18.05", "25.05"],
        early: "Barely moves VOC, but large clients complain", fix: "Prepare quarterly statements in advance and email a link" },
    ],
  },
};

const ICON = {
  no: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  yes: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>',
  bulb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/></svg>',
};

const bars = (c, t) => {
  const max = Math.max(...c.weeks), peak = c.weeks.indexOf(max), last = c.weeks.length - 1;
  return `<div class="sg-bars" role="img" aria-label="${t.weeks}: ${c.weeks.join(", ")}">${c.weeks.map((v, i) => `<div class="sg-bar${i === peak ? " is-peak" : ""}">
    <b>${i === peak || i === last ? v : ""}</b><i style="--h:${Math.max(4, (v / max) * 100)}%"></i><span>${c.dates[i]}</span></div>`).join("")}</div>`;
};

const cardHtml = (c, t) => `<article class="sgc">
  <header class="sgc__top"><span>${c.where}</span><i class="sgc__sev sgc__sev--${c.sev}">${t.sev[c.sev]}</i></header>
  <h3 class="sgc__title">${nbsp(c.title)}</h3><p class="sgc__meta">${c.meta}</p>
  <div class="sgc__kpis"><p><b>${c.n}</b>${nbsp(c.nLabel)}</p><p class="is-bad"><b><i class="tri" aria-hidden="true"></i>${c.drop}</b>${nbsp(c.dropLabel)}</p></div>
  <p class="sgc__cap">${t.weeks}</p>${bars(c, t)}
  <p class="sgc__early${c.sev === "high" ? " is-bad" : ""}">${nbsp(c.early)}</p>
  <p class="sgc__fix">${ICON.bulb}<span>${nbsp(c.fix)}</span></p>
  <p class="sgc__src">${t.sources}</p></article>`;

export function mountSuggest(root, lang) {
  const t = T[lang];
  root.innerHTML = `<p class="sg-label">${t.label}</p><div class="sg-deck" aria-live="polite"></div>
    <div class="sg-ctl"><button type="button" class="sg-vote sg-vote--no" aria-label="${t.no}">${ICON.no}</button><span class="sg-score"></span><button type="button" class="sg-vote sg-vote--yes" aria-label="${t.yes}">${ICON.yes}</button></div>
    <p class="sg-hint">${t.hint}</p>`;
  const deck = root.querySelector(".sg-deck"), score = root.querySelector(".sg-score");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  let liked = 0, busy = false;

  const cards = () => [...deck.querySelectorAll(".sgc:not([data-gone])")];
  const layout = () => cards().forEach((c, k) => { c.style.zIndex = 10 - k; c.style.setProperty("--depth", Math.min(k, 2)); c.inert = k > 0; });
  // the deck is as tall as its tallest card plus the peeking edges, so long text on a narrow screen never spills
  const fit = () => { deck.style.height = ""; deck.style.height = `${Math.max(0, ...cards().map((c) => c.scrollHeight)) + 16}px`; };
  const build = () => {
    liked = 0; score.textContent = t.score(0);
    deck.innerHTML = t.cards.map((c) => cardHtml(c, t)).join("");
    layout(); fit(); bind();
  };
  const finish = () => {
    deck.insertAdjacentHTML("beforeend", `<div class="sg-end"><p>${t.done(liked, t.cards.length)}</p><button type="button" class="action action--ghost">${t.again}</button></div>`);
    deck.querySelector(".sg-end button").onclick = build;
  };
  const fly = (dir) => {
    const c = cards()[0]; if (!c || busy) return;
    busy = true; c.dataset.gone = dir;
    if (dir === "yes") score.textContent = t.score(++liked);
    const done = () => { c.remove(); busy = false; layout(); if (!cards().length) finish(); else bind(); };
    if (still.matches) return done();
    c.style.transition = "transform .45s cubic-bezier(.23,1,.32,1), opacity .45s ease";
    c.style.transform = `translate(${dir === "yes" ? 120 : -120}%, 0) rotate(${dir === "yes" ? 12 : -12}deg)`;
    c.style.opacity = "0";
    setTimeout(done, 420);
  };
  const bind = () => {
    const c = cards()[0]; if (!c || c.dataset.bound) return;
    c.dataset.bound = "1";
    let x0 = null, dx = 0;
    c.addEventListener("pointerdown", (e) => { if (busy) return; x0 = e.clientX; dx = 0; c.setPointerCapture(e.pointerId); c.style.transition = "none"; });
    c.addEventListener("pointermove", (e) => { if (x0 === null) return; dx = e.clientX - x0; c.style.transform = `translateX(${dx}px) rotate(${dx / 24}deg)`; });
    const up = () => { if (x0 === null) return; x0 = null; if (Math.abs(dx) > 100) return fly(dx > 0 ? "yes" : "no"); c.style.transition = "transform .3s cubic-bezier(.23,1,.32,1)"; c.style.transform = ""; };
    c.addEventListener("pointerup", up); c.addEventListener("pointercancel", up);
  };
  root.querySelector(".sg-vote--no").onclick = () => fly("no");
  root.querySelector(".sg-vote--yes").onclick = () => fly("yes");
  root.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") fly("no"); if (e.key === "ArrowRight") fly("yes"); });
  new ResizeObserver(fit).observe(deck);
  document.fonts?.ready.then(fit);
  build();
}
