// Single components of the cases redrawn in HTML for the home cards, so they stay sharp at any size.

const T = {
  ru: { points: "баллов" },
  en: { points: "points" },
};

const svg = (body, view = "0 0 24 24") => `<svg viewBox="${view}" aria-hidden="true">${body}</svg>`;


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
    el.textContent = Math.round(from + (to - from) * (1 - (1 - k) ** 3)).toLocaleString(document.documentElement.lang === "en" ? "en" : "ru");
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
};
export const stepPart = (el, step, calm) => STEP[el.dataset.part](el, step, calm);

const BUILD = {
  ring,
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
