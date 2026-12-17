// Cases that move by themselves: the pictures and the drawn components of one group go through the same steps together.
import { stepPart } from "./parts.js";

const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

function show(group, step) {
  group.querySelectorAll(".tile__pic--frames").forEach((box) => {
    [...box.children].forEach((img, i) => img.classList.toggle("is-on", i === step % box.children.length));
  });
  group.querySelectorAll(".part[data-steps]").forEach((part) => stepPart(part, step % part.dataset.steps, calm.matches));
}

export function runLive(root) {
  const io = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
    clearInterval(target.timer);
    if (isIntersecting && !calm.matches) target.timer = setInterval(() => show(target, ++target.step), 2800);
  }), { threshold: 0.35 });
  root.querySelectorAll(".group--live").forEach((group) => {
    group.step = calm.matches ? 1 : 0;
    show(group, group.step);
    io.observe(group);
  });
}
