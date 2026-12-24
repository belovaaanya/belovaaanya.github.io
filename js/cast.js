// The 3D characters on the card of the game: they sway a little in turn while the card is on the screen, the one under the mouse turns its head.
// The renderer of the game page draws them, it loads only when the card is near.
const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
const NEAR = "1200px", TURN = 1700; // milliseconds between the characters

async function bringToLife(card) {
  const { createCats3D } = await import("../friday/cats3d.js");
  const stage = createCats3D({ still: calm });
  if (!stage) return;
  const cats = [...card.querySelectorAll(".cat")], link = card.querySelector(".cover__link");
  let pointed = null, turn = 0, resting = null, visible = false;
  const wake = (cat) => { cat.classList.add("is-on"); stage.sway(cat); };
  const rest = (cat) => { cat.classList.remove("is-on"); stage.calm(cat); };
  const focused = () => link.matches(":focus-visible");
  const point = (cat) => {
    if (cat === pointed) return;
    const old = pointed;
    pointed = cat;
    if (old && !focused()) rest(old);
    if (cat) wake(cat);
  };

  stage.watch(card);
  // The link covers the card, so the character under the mouse is found by its place.
  card.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    point(cats.findLast((cat) => {
      const r = cat.getBoundingClientRect();
      return Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2) < r.width / 2;
    }) ?? null);
  });
  card.addEventListener("pointerleave", () => point(null));
  link.addEventListener("focus", () => { if (focused()) cats.forEach(wake); });
  link.addEventListener("blur", () => cats.forEach((cat) => cat !== pointed && rest(cat)));

  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.3 }).observe(card);
  setInterval(() => {
    if (resting && resting !== pointed && !focused()) stage.calm(resting);
    resting = null;
    if (!visible || document.hidden || calm.matches || pointed || focused()) return;
    resting = cats[turn++ % cats.length];
    stage.sway(resting);
  }, TURN);
}

export function runCast(root) {
  const near = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    near.unobserve(e.target);
    bringToLife(e.target).catch(() => {}); // the pictures stay
  }), { rootMargin: `${NEAR} 0px` });
  root.querySelectorAll(".cover--game").forEach((card) => near.observe(card));
}
