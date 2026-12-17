// Cases that move by themselves: the pictures and the drawn components of one card go through the same steps together.
// Within a step the screen is shown whole, a part of it flies out, the finger taps, and the next step begins.
import { stepPart } from "./parts.js";

const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
const STEP = 3600, LIFT = 700, LAND = 2600, TAP = 2750, DECK_LEAVE = 420;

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

function play(card, box, { lift, tap }) {
  const at = (ms, run) => card.timers.push(setTimeout(run, ms));
  if (lift && inside(lift, card)) {
    at(LIFT, () => { box.classList.add("is-lifted"); lift.classList.add("is-up"); });
    at(LAND, () => { box.classList.remove("is-lifted"); lift.classList.remove("is-up"); });
  }
  if (tap && inside(tap, card)) at(TAP, () => tap.classList.add("is-tapped"));
}

function stepDeck(deck, step) {
  const cards = [...deck.children], place = () => cards.forEach((c, i) => { c.dataset.place = (i - step % cards.length + cards.length) % cards.length; });
  if (!step || calm.matches) return place();
  const front = deck.querySelector('[data-place="0"]');
  front.dataset.place = "out";
  setTimeout(place, DECK_LEAVE);
}

function show(card, step) {
  rest(card);
  let now = step;
  card.querySelectorAll(".pic--frames").forEach((box) => {
    const images = box.querySelectorAll(":scope > img");
    const shot = box.shots?.[step % box.shots.length];
    if (shot) now = shot.frame;
    images.forEach((img, i) => img.classList.toggle("is-on", i === (shot ? shot.frame : step % images.length)));
    if (shot && !calm.matches) play(card, box, shot);
  });
  card.querySelectorAll(".part[data-steps]").forEach((part) => stepPart(part, now % part.dataset.steps, calm.matches));
  card.querySelectorAll(".deck").forEach((deck) => stepDeck(deck, step));
  card.querySelectorAll(".extra-card--metric").forEach((metric) => {
    const faces = [...metric.querySelectorAll(".extra__face")];
    if (faces.length < 2) return;
    const on = step % faces.length;
    faces.forEach((face, i) => face.classList.toggle("is-on", i === on));
    metric.className = metric.className.replace(/tone--\w+/, `tone--${faces[on].dataset.tone}`);
    card.classList.toggle("is-alarm", faces[on].dataset.tone === "down");
  });
}

export function runLive(root) {
  const io = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
    clearInterval(target.timer);
    if (calm.matches) return;
    if (!isIntersecting) return rest(target);
    show(target, target.step);
    target.timer = setInterval(() => show(target, ++target.step), STEP);
  }), { threshold: 0.35 });
  root.querySelectorAll(".is-live").forEach((card) => {
    card.step = calm.matches ? Number(card.dataset.still || 1) : 0;
    show(card, card.step);
    io.observe(card);
  });
}
