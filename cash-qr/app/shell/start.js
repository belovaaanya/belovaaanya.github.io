// Start picker (ADR-0060): the presenter's dialog with every way to start, opened only by «All ways»; the shell's voice, not Plata's.
import { motionMs } from "../components/lib/motion.js";

// entries: [{ at, title, line }]; pick(entry) opens it. Returns { open, close, isOpen }.
export function createStartPicker(host, entries, pick) {
  let box = null, opener = null;

  function close({ restoreFocus = true } = {}) {
    if (!box) return;
    const leaving = box;
    box = null;
    leaving.dataset.leaving = "";
    setTimeout(() => leaving.remove(), motionMs("--motion-quick"));
    if (restoreFocus && opener?.isConnected) opener.focus();
    opener = null;
  }

  function open() {
    if (box) return;
    opener = document.activeElement;
    box = document.createElement("div");
    box.className = "chrome start";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-labelledby", "start-title");
    const head = document.createElement("div");
    head.className = "start__head";
    const title = Object.assign(document.createElement("h2"), { id: "start-title", className: "start__title", textContent: "Start from" });
    const shut = Object.assign(document.createElement("button"), { className: "start__close", textContent: "×", ariaLabel: "Close" });
    shut.addEventListener("click", () => close());
    head.append(title, shut);
    const list = document.createElement("ul");
    list.className = "start__list";
    for (const entry of entries) {
      const b = document.createElement("button");
      b.className = "start__option";
      b.dataset.goto = `${entry.at.scenario}/${entry.at.step}`;
      b.append(Object.assign(document.createElement("span"), { className: "start__name", textContent: entry.title }),
        Object.assign(document.createElement("span"), { className: "start__line", textContent: entry.line }));
      b.addEventListener("click", () => { close({ restoreFocus: false }); pick(entry); });
      const li = document.createElement("li");
      li.append(b);
      list.append(li);
    }
    box.append(head, list, Object.assign(document.createElement("p"), { className: "start__foot", textContent: "Back here any time from the map" }));
    box.addEventListener("keydown", e => {
      if (e.key === "Escape") { e.stopPropagation(); close(); }
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        e.stopPropagation();
        const all = [...list.querySelectorAll("button")], i = all.indexOf(document.activeElement);
        all[(i + (e.key === "ArrowDown" ? 1 : all.length - 1)) % all.length].focus();
      }
      // Next and Back keys stay with the picker while it is open.
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") e.stopPropagation();
    });
    host.append(box);
    list.querySelector("button").focus({ preventScroll: true });
  }

  return { open, close, isOpen: () => !!box };
}
