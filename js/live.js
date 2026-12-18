// Cases that move by themselves. They take turns: one card in view tells its whole story, then the next one does,
// so only one thing moves at a time. The card under the pointer goes first.
// Within a step the screen is shown whole, the part that matters flies out with its note, the finger taps, and the next step begins.
import { stepPart } from "./parts.js";

const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
const LIFT = 600, LAND = 2900, TAP = 2950, LONG = 3700, SHORT = 1700, SHORT_TAP = 1000, REACT = 3000, PAUSE = 700, DECK_LATER = 1300;

// Phones show a wide screen cropped, a part outside the card stays where it is.
const inside = (lift, card) => {
  const a = lift.getBoundingClientRect(), b = card.getBoundingClientRect();
  return a.left >= b.left - 1 && a.right <= b.right + 1;
};

function rest(card) {
  (card.timers || []).forEach(clearTimeout);
  card.timers = [];
  card.querySelectorAll(".is-lifted, .is-up, .is-tapped").forEach((el) => el.classList.remove("is-lifted", "is-up", "is-tapped"));
}

function play(card, box, { lift, note, tap }) {
  const at = (ms, run) => card.timers.push(setTimeout(run, ms));
  const up = lift && inside(lift, card);
  if (up) {
    at(LIFT, () => { box.classList.add("is-lifted"); [lift, note].forEach((el) => el?.classList.add("is-up")); });
    at(LAND, () => { box.classList.remove("is-lifted"); [lift, note].forEach((el) => el?.classList.remove("is-up")); });
  }
  if (tap && inside(tap, card)) at(up ? TAP : SHORT_TAP, () => tap.classList.add("is-tapped"));
}

function placeDeck(deck) {
  const cards = [...deck.children];
  cards.forEach((c, i) => { c.dataset.place = (i - deck.turn % cards.length + cards.length) % cards.length; });
}

// The front card travels to the back in one motion while the others move up.
function stepDeck(deck) {
  const front = deck.querySelector('[data-place="0"]');
  front.classList.add("is-leaving");
  front.addEventListener("animationend", () => front.classList.remove("is-leaving"), { once: true });
  deck.turn += 1;
  placeDeck(deck);
}

function show(card, step, moving = true) {
  rest(card);
  let now = step;
  card.querySelectorAll(".pic--frames").forEach((box) => {
    const images = box.querySelectorAll(":scope > img");
    const shot = box.shots?.[step % box.shots.length];
    if (shot) now = shot.frame;
    images.forEach((img, i) => img.classList.toggle("is-on", i === (shot ? shot.frame : step % images.length)));
    if (shot && moving) play(card, box, shot);
  });
  card.querySelectorAll(".part[data-steps]").forEach((part) => stepPart(part, now % part.dataset.steps, calm.matches));
  if (moving) card.querySelectorAll(".deck").forEach((deck) => card.timers.push(setTimeout(() => stepDeck(deck), DECK_LATER)));
  card.querySelectorAll(".extra-card--metric").forEach((metric) => {
    const faces = [...metric.querySelectorAll(".extra__face")];
    if (faces.length < 2) return;
    const on = step % faces.length;
    faces.forEach((face, i) => face.classList.toggle("is-on", i === on));
    metric.className = metric.className.replace(/tone--\w+/, `tone--${faces[on].dataset.tone}`);
    card.classList.toggle("is-alarm", faces[on].dataset.tone === "down");
  });
}

// How long each step of a card lasts.
function story(card) {
  const shots = [...card.querySelectorAll(".pic--frames")].find((box) => box.shots)?.shots;
  if (shots) return shots.map(({ lift }) => (lift && inside(lift, card) ? LONG : SHORT));
  const faces = card.querySelector(".extra-card--metric")?.querySelectorAll(".extra__face").length;
  return Array(faces || 1).fill(REACT);
}

export function runLive(root) {
  const cards = [...root.querySelectorAll(".is-live")], seen = new Set();
  let active = null, timer;

  const still = (card) => { card.step = Number(card.dataset.still || 1); show(card, card.step, false); };

  const next = () => {
    clearTimeout(timer);
    const from = cards.indexOf(active), order = [...cards.slice(from + 1), ...cards.slice(0, from + 1)];
    if (active) delete active.dataset.turn;
    active = cards.find((card) => seen.has(card) && card.matches(":hover")) || order.find((card) => seen.has(card)) || null;
    if (active) { active.dataset.turn = ""; tell(active); }
  };

  const tell = (card) => {
    const steps = story(card), single = steps.length === 1;
    const run = (i) => {
      if (i === steps.length) {
        if (!single) still(card);
        timer = setTimeout(next, PAUSE);
        return;
      }
      card.step = single ? (card.step || 0) + 1 : i;
      show(card, card.step);
      timer = setTimeout(() => run(i + 1), steps[i]);
    };
    run(0);
  };

  const leave = (card) => { clearTimeout(timer); still(card); delete card.dataset.turn; active = card; };

  cards.forEach((card) => {
    card.querySelectorAll(".deck").forEach((deck) => { deck.turn = 0; placeDeck(deck); });
    still(card);
  });
  if (calm.matches) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => (isIntersecting ? seen.add(target) : seen.delete(target)));
    if (active && seen.has(active)) return;
    if (active) leave(active);
    next();
  }, { threshold: window.matchMedia("(max-width: 720px)").matches ? 0.55 : 0.35 });
  cards.forEach((card) => {
    io.observe(card);
    card.addEventListener("pointerenter", ({ pointerType }) => {
      if (pointerType !== "mouse" || card === active || !seen.has(card)) return;
      if (active) leave(active);
      next();
    });
  });
}
