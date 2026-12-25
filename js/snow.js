// New Year snow over every page of the portfolio, the same as in the VOC dashboard. It stops by itself on SEASON_END;
// then this file, css/snow.css and the script tag in the pages can go

const SEASON_END = new Date(2027, 0, 21); // the first day without snow, by the visitor's clock
const LARGEST = 18, WIDE = 32, NARROW = 16;
const SHAPES = [
  "M8 1.5 8 14.5M13.63 4.75 2.37 11.25M13.63 11.25 2.37 4.75M6.15 2.93 8 4.6 9.85 2.93M11.47 3.86 10.94 6.3 13.32 7.06M13.32 8.94 10.94 9.7 11.47 12.14M9.85 13.07 8 11.4 6.15 13.07M4.53 12.14 5.06 9.7 2.68 8.94M2.68 7.06 5.06 6.3 4.53 3.86",
  "M8 1.5 8 14.5M13.63 4.75 2.37 11.25M13.63 11.25 2.37 4.75M8 5 10.6 6.5 10.6 9.5 8 11 5.4 9.5 5.4 6.5z",
  "M8 2.5 8 13.5M12.76 5.25 3.24 10.75M12.76 10.75 3.24 5.25",
  "M8 1.25 8 14.75M13.85 4.62 2.15 11.38M13.85 11.37 2.15 4.62M6.5 4.62 8 5.8 9.5 4.62M6.67 2.25 8 3.6 9.33 2.25M10.17 5.01 9.91 6.9 11.68 7.61M12.31 3.98 11.81 5.8 13.64 6.28M11.68 8.39 9.91 9.1 10.17 10.99M13.64 9.72 11.81 10.2 12.31 12.02M9.5 11.38 8 10.2 6.5 11.38M9.33 13.75 8 12.4 6.67 13.75M5.83 10.99 6.09 9.1 4.32 8.39M3.69 12.02 4.19 10.2 2.36 9.72M4.32 7.61 6.09 6.9 5.83 5.01M2.36 6.28 4.19 5.8 3.69 3.98",
];
const between = (from, to) => from + Math.random() * (to - from);

function flake(index) {
  const node = document.createElement("span");
  const size = between(8, LARGEST), fall = between(12, 26), spin = between(6, 30), twinkle = between(2, 5);
  const look = {
    left: `${between(-35, 100)}%`, // the wind only blows to the right, so some flakes wait beyond the left edge
    size: `${size}px`,
    opacity: between(0.25, 0.6),
    drift: `${between(-60, 60)}px`,
    fall: `${fall}s`,
    delay: `${-between(0, fall)}s`, // negative: the snow is already falling when the page opens
    spin: `${spin}s`,
    "spin-delay": `${-between(0, spin)}s`,
    "spin-direction": Math.random() < 0.5 ? "normal" : "reverse",
    twinkle: `${twinkle}s`,
    "twinkle-delay": `${-between(0, 2 * twinkle)}s`,
  };
  node.className = "snow__flake";
  for (const [name, value] of Object.entries(look)) node.style.setProperty(`--snow-${name}`, value);
  node.innerHTML = `<svg class="snow__shape" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="${SHAPES[index % SHAPES.length]}"/></svg>`;
  const item = { node, size, blown: 0 };
  // A new fall starts above the window, where the shift can be dropped unseen
  node.addEventListener("animationiteration", (e) => {
    if (e.animationName !== "snow-fall") return;
    item.blown = 0;
    node.style.transition = node.style.transform = "none";
  });
  return item;
}

// A gust carries every flake on from where it is; large ones go further, as if they were closer
function blow(flakes) {
  const power = between(120, 360);
  for (const item of flakes) {
    item.blown += power * (item.size / LARGEST) * between(0.8, 1.2);
    item.node.style.transition = `transform ${between(2.5, 4.5)}s ease-in-out ${between(0, 0.6)}s`;
    item.node.style.transform = `translateX(${item.blown}px)`;
  }
}

function gusts(flakes) {
  setTimeout(() => { if (!document.hidden) blow(flakes); gusts(flakes); }, between(5000, 14000));
}

if (new Date() < SEASON_END && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const layer = document.createElement("div"), styles = document.createElement("link");
  layer.className = "snow";
  layer.setAttribute("aria-hidden", "true");
  const flakes = Array.from({ length: innerWidth < 700 ? NARROW : WIDE }, (_, i) => flake(i));
  layer.append(...flakes.map((item) => item.node));
  styles.rel = "stylesheet";
  styles.href = new URL("../css/snow.css", import.meta.url);
  styles.addEventListener("load", () => { document.body.append(layer); gusts(flakes); });
  document.head.append(styles);
}
