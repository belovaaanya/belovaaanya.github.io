import { nbsp } from "./shared.js";

// Comments of a portion light up their area on the screens: under the pointer, on focus, on a click and once by themselves when the portion comes into view.
const STEP_MS = 2400;
const calm = matchMedia("(prefers-reduced-motion: reduce)");

// The sharp area of a comment. Around it the screen goes to blur and shade in layers with ever wider edges: light blur, strong blur, shade. No step shows between light and dark.
const softHole = ([x, y, w, h], feather, W, H) => {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${W} ${H}' preserveAspectRatio='none'><filter id='f' x='-100%' y='-100%' width='300%' height='300%'><feGaussianBlur stdDeviation='${feather}'/></filter><mask id='m'><rect width='${W}' height='${H}' fill='#fff'/><rect x='${x - feather * 1.5}' y='${y - feather * 1.5}' width='${w + feather * 3}' height='${h + feather * 3}' rx='${20 + feather}' fill='#000' filter='url(#f)'/></mask><rect width='${W}' height='${H}' mask='url(#m)'/></svg>`;
  return `url(&quot;data:image/svg+xml,${encodeURIComponent(svg).replaceAll("'", "%27")}&quot;)`;
};
const veil = (area, n, W, H) => [["near", 20], ["far", 40], ["shade", 52]].map(([name, feather]) => { const hole = softHole(area, feather, W, H); return `<i class="veil veil--${name}" data-note="${n}" style="-webkit-mask-image:${hole};mask-image:${hole}"></i>`; }).join("");

// A number on a screen with the area it lights up: the place in percent, the area [x, y, w, h] in px of a `size` screen.
export const livePin = ([x, y], area, n, size) => `${veil(area, n, ...size)}<i class="pin" data-note="${n}" style="left:${x.toFixed(2)}%;top:${y.toFixed(2)}%">${n}</i>`;
export const liveNotes = (notes) => notes.map((x, i) => `<li><button type="button" class="note" data-note="${i + 1}">${nbsp(x)}</button></li>`).join("");

export function playPortions(root) {
  root.querySelectorAll(".portion--live").forEach((portion) => {
    const notes = [...portion.querySelectorAll(".note")], strip = portion.querySelector(".portion__screens");
    let current = 0, kept = 0, timer = 0, played = false;

    const show = (n) => {
      current = n;
      portion.classList.toggle("is-lit", n > 0);
      portion.querySelectorAll("[data-note]").forEach((el) => el.classList.toggle("is-on", +el.dataset.note === n));
      portion.querySelectorAll(".shot").forEach((shot) => shot.classList.toggle("is-on", !!shot.querySelector(".pin.is-on")));
      const shot = portion.querySelector(".shot.is-on");
      if (shot && strip.scrollWidth > strip.clientWidth) strip.scrollTo({ left: shot.offsetLeft - (strip.clientWidth - shot.offsetWidth) / 2, behavior: calm.matches ? "instant" : "smooth" });
    };
    const stop = () => { clearTimeout(timer); played = true; };
    const play = (n) => { show(n); timer = setTimeout(() => (n < notes.length ? play(n + 1) : show(0)), STEP_MS); };

    const noteAt = (target) => +target.closest?.("[data-note]")?.dataset.note || 0;
    portion.addEventListener("pointerover", (e) => { const n = noteAt(e.target); if (e.pointerType === "mouse" && n) { stop(); show(n); } });
    portion.addEventListener("pointerout", (e) => { if (e.pointerType === "mouse" && played && noteAt(e.target) && !noteAt(e.relatedTarget ?? document.body)) show(kept); });
    portion.addEventListener("focusin", (e) => { if (e.target.matches(":focus-visible.note")) { stop(); show(kept = noteAt(e.target)); } });
    portion.addEventListener("click", (e) => {
      const n = noteAt(e.target);
      if (!n && !e.target.closest(".shot")) return;
      stop();
      show(kept = n ? (n === kept ? 0 : n) : (current + 1) % (notes.length + 1)); // a screen leads to the next comment
    });

    new IntersectionObserver(([entry], observer) => {
      if (!entry.isIntersecting) { if (timer && !kept) { stop(); show(0); } return; }
      if (played || calm.matches) return;
      observer.unobserve(strip);
      timer = setTimeout(() => play(1), 500);
    }, { threshold: 0.7 }).observe(strip);
  });
}
