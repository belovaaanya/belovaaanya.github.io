// One rule for every card with a story. With a mouse the story runs while the pointer is on the card and stops when it leaves;
// on a touch screen it plays once when the card comes into view, one card at a time. The card itself never moves.
// Within a step the screen is shown whole, the part that matters flies out with its note, the finger taps, and the next step begins.
import { stepPart } from "./parts.js";

const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
const mouse = window.matchMedia("(hover: hover) and (pointer: fine)");
const LIFT = 600, LAND = 2900, TAP = 2950, LONG = 3700, SHORT = 1700, SHORT_TAP = 1000, REACT = 3000, PAUSE = 700, DECK_LATER = 300;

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
  const faces = card.querySelector(".extra-card--metric")?.querySelectorAll(".extra__face").length || 0;
  return Array(Math.max(faces, card.querySelector(".deck")?.children.length || 1)).fill(REACT);
}

export function runLive(root) {
  const cards = [...root.querySelectorAll(".is-live")];
  const still = (card) => { card.step = Number(card.dataset.still || 1); show(card, card.step, false); };
  cards.forEach((card) => {
    card.querySelectorAll(".deck").forEach((deck) => { deck.turn = 0; placeDeck(deck); });
    still(card);
  });
  if (calm.matches) return;

  const stop = (card) => { clearTimeout(card.storyTimer); delete card.dataset.turn; still(card); };
  const tell = (card, again, done) => {
    const steps = story(card);
    card.dataset.turn = "";
    const run = (i) => {
      if (i === steps.length) {
        if (again) { card.storyTimer = setTimeout(() => run(0), PAUSE); return; }
        stop(card);
        return done();
      }
      card.step = i;
      show(card, i);
      card.storyTimer = setTimeout(() => run(i + 1), steps[i]);
    };
    run(0);
  };

  if (mouse.matches) {
    cards.forEach((card) => {
      // a touch on a laptop with a touchscreen plays the story once, as on a phone
      card.addEventListener("pointerenter", ({ pointerType }) => { if (!("turn" in card.dataset)) tell(card, pointerType === "mouse", () => {}); });
      card.addEventListener("pointerleave", ({ pointerType }) => pointerType === "mouse" && stop(card));
    });
    return;
  }

  // a card scrolled away mid-story is not counted as told and plays again when it comes back
  const told = new Set(), queue = [];
  let playing = null;
  const next = () => {
    playing = queue.shift() || null;
    if (playing) tell(playing, false, () => { told.add(playing); next(); });
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting && !told.has(target) && target !== playing && !queue.includes(target)) queue.push(target);
      if (!isIntersecting) {
        const waiting = queue.indexOf(target);
        if (waiting >= 0) queue.splice(waiting, 1);
        if (target === playing) { stop(target); next(); }
      }
    });
    if (!playing) next();
  }, { threshold: 0.55 });
  cards.forEach((card) => io.observe(card));
}
