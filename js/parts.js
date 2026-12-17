// Single components of the cases redrawn in HTML for the home tiles, so they stay sharp at any size.

const T = {
  ru: { ion: ["Калий, K", "22,0", "-2,4%", "В норме"], deleted: "Комментарий удалён", undo: "Отменить", points: "баллов", path: ["Счёт и период", "Форматы", "Проверка", "Отправка"], format: "Формат", several: "Можно выбрать несколько" },
  en: { ion: ["Potassium, K", "22.0", "-2.4%", "Normal"], deleted: "Comment deleted", undo: "Undo", points: "points", path: ["Account and period", "Formats", "Check", "Send"], format: "Format", several: "You can choose several" },
};

const svg = (body, view = "0 0 24 24") => `<svg viewBox="${view}" aria-hidden="true">${body}</svg>`;
const face = (color, mouth) => svg(`<circle cx="12" cy="12" r="10" fill="${color}"/><circle cx="8.6" cy="10" r="1.4" fill="#2b2100"/><circle cx="15.4" cy="10" r="1.4" fill="#2b2100"/><path d="${mouth}" fill="none" stroke="#2b2100" stroke-width="1.6" stroke-linecap="round"/>`);
const HEART = svg('<path d="M12 21C5 15.8 2 12.3 2 8.3 2 5.2 4.3 3 7.1 3c2 0 3.8 1 4.9 2.700C13.100 4 14.900 3 16.900 3 19.700 3 22 5.200 22 8.300c0 4-3 7.500-10 12.700z" fill="#ff5277"/>');
const FIRE = svg('<path d="M12.5 1.5c.6 3.6 6.9 6.3 6.9 12.6 0 4.700-3.300 8.400-7.400 8.400s-7.400-3.500-7.400-8c0-3 1.600-5 3-6.500.3 1.500 1 2.400 1.900 2.700-.3-3.700.7-7 3-9.200z" fill="#ff7a2f"/><path d="M12.2 12c.3 1.900 3.100 3 3.100 6 0 2-1.500 3.400-3.300 3.400S8.700 20 8.700 18c0-2.500 2.700-3.500 3.500-6z" fill="#ffc24a"/>');
const SMILE = face("#ffd02e", "M8 14.5c1.9 2.600 6.100 2.600 8 0");
const GREEN = face("#a4d832", "M8.5 15.5h7");
const SAD = face("#6f8dff", "M8.5 16.5c1.600-2.200 5.400-2.200 7 0");


// The onboarding ring of the desktop redesign: seven steps in three stages, a heat map drawn by the filter.
const DONE = [0, 2, 5, 7];
const points = (done) => (done < 7 ? Math.max(0, done - 1) : 7) * 500;
const angle = (i) => i * 330 / 7 + (i < 2 ? 0 : i < 5 ? 10 : 20) + 23.6;
const at = (deg, r) => [r * Math.sin(deg * Math.PI / 180), -r * Math.cos(deg * Math.PI / 180)].map((v) => v.toFixed(1)).join(" ");
const table = (values) => values.map((v, i) => `<feFunc${"RGB"[i]} type="table" tableValues="${v}"/>`).join("");
const HEAT = `<filter id="ring-heat" filterUnits="userSpaceOnUse" x="-95" y="-95" width="190" height="190" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="6.5"/><feColorMatrix values="0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0"/><feComponentTransfer>${table(["1 .98 .95 .72 .66 .86 1", ".9 .84 .68 .62 .78 .93 .97", ".97 .96 .92 .97 1 1 .9"])}<feFuncA type="table" tableValues="0 .7 1 1 1 1 1"/></feComponentTransfer></filter>`;
const SEVEN = [0, 1, 2, 3, 4, 5, 6];
const ring = (t) => `${svg(`<defs>${HEAT}</defs>
  <g filter="url(#ring-heat)" fill="none" stroke="#000" stroke-linecap="round"><circle r="66" stroke-width="27" opacity=".26"/>
    ${SEVEN.map((i) => { const h = 6 + (i % 3) * 3; return `<path class="ring__bead" data-i="${i}" style="--w:${30 + (i % 2) * 5}" d="M${at(angle(i) - h, 66)}A66 66 0 0 1 ${at(angle(i) + h, 66)}"/>`; }).join("")}
    <path class="ring__tip" d="M0 -66L0 -87" stroke-width="15" opacity=".36"/></g>
  <circle class="ring__tip ring__dot" cy="-88" r="3.5"/>
  ${SEVEN.map((i) => { const [x, y] = at(angle(i), 66).split(" "); return `<g class="ring__mark" data-i="${i}" transform="translate(${x} ${y})"><text dy="4.5" text-anchor="middle">${i + 1}</text><path d="M-5 0l3.500 3.500L5-4"/></g>`; }).join("")}`, "-95 -95 190 190")}
  <p><b data-live>0</b><small>${t.points}</small></p>`;

function countTo(el, to, jump) {
  const from = Number(el.dataset.value || 0), start = performance.now();
  el.dataset.value = to;
  const frame = (now) => {
    if (Number(el.dataset.value) !== to) return;
    const k = jump ? 1 : Math.min(1, (now - start) / 700);
    el.textContent = Math.round(from + (to - from) * (1 - (1 - k) ** 3)).toLocaleString("ru");
    if (k < 1) requestAnimationFrame(frame);
  };
  frame(start);
}

const STEP = {
  ring(el, step, calm) {
    const done = DONE[step];
    el.querySelectorAll("[data-i]").forEach((n) => n.classList.toggle("is-done", n.dataset.i < done));
    el.style.setProperty("--turn", `${angle(Math.min(done, 6))}deg`);
    el.classList.toggle("is-full", done === 7);
    countTo(el.querySelector("b"), points(done), calm);
  },
  path(el, step) { [...el.children].forEach((n, i) => { n.classList.toggle("is-done", i < step); n.classList.toggle("is-on", i === step); }); },
  formats(el, step) { el.querySelectorAll("i").forEach((n, i) => n.classList.toggle("is-on", i === 0 || (i === 2 && step > 0))); },
};
export const stepPart = (el, step, calm) => STEP[el.dataset.part](el, step, calm);

const BUILD = {
  ring,
  path: (t) => t.path.map((name) => `<span>${name}</span>`).join(""),
  formats: (t) => `<span>${t.format}</span><p><i>PDF</i><i>Excel</i><i>1C</i></p><small>${t.several}</small>`,
  ion: ({ ion: [name, value, delta, state] }) => `<span>${name}</span><p><b>${value}</b><em>${delta}</em></p><small>${state}</small>`,
  reactions: () => [[HEART, 12], [FIRE, 11], [SMILE, 11], [GREEN, 9], [SAD, 12]].map(([icon, count], i) => `<i${i ? "" : ' class="is-on"'}>${icon}${count}</i>`).join(""),
  undo: (t) => `<span class="undo-ring">${svg('<circle cx="17" cy="17" r="15"/><circle cx="17" cy="17" r="15" pathLength="3"/>', "0 0 34 34")}3</span><span>${t.deleted}</span><b>${t.undo}</b>`,
};

export function buildPart(name, lang, alt) {
  const el = document.createElement("div");
  el.className = `part part--${name}`;
  el.setAttribute("role", "img");
  el.setAttribute("aria-label", alt);
  el.innerHTML = BUILD[name](T[lang]);
  if (STEP[name]) { el.dataset.part = name; el.dataset.steps = 4; }
  return el;
}
