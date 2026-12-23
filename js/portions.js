// Comments of a portion light up their area on the screens: under the pointer, on focus, on a click and once by themselves when the portion comes into view.
const STEP_MS = 2400;
const calm = matchMedia("(prefers-reduced-motion: reduce)");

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
