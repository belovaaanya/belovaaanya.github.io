// Fails when a site stylesheet steps off the design-system scale. Run: node tools/check-tokens.mjs [files…]
// Token values are declared only in :root blocks. A product screen inside a case keeps its own values
// between a comment that starts with @product-screen and one that is exactly @end.
// Black or white with alpha (rgb(0 0 0 / a), rgb(255 255 255 / a)) is a shade or a veil, not a palette colour.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const files = process.argv.length > 2 ? process.argv.slice(2) : [
  ...readdirSync(join(root, "css")).filter((f) => f.endsWith(".css")).map((f) => `css/${f}`),
  ...["statement/case.css", "squeven/case.css", "voc-dashboard/case.css", "friday/friday.css", "design/design.css"].filter((f) => existsSync(join(root, f))),
];

const RADII = [4, 8, 12, 16, 24, 32], TEXT = [12, 14, 16, 18, 24, 32, 40, 56], SPACE = [4, 8, 12, 16, 20, 24, 32, 40, 56, 72];
const px = (s) => [...s.matchAll(/(-?\d*\.?\d+)px/g)].map((m) => Math.abs(Number(m[1])));
const unwrapVar = (v) => v.replace(/var\(--[\w-]+\s*,?/g, "(");
const onSpace = (n) => n <= 1 || SPACE.includes(n) || (n > 72 && n % 8 === 0);
const NAMED = new RegExp(`(?<![\\w-])(${"aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk crimson cyan darkblue darkcyan darkgoldenrod darkgray darkgreen darkgrey darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen darkslateblue darkslategray darkslategrey darkturquoise darkviolet deeppink deepskyblue dimgray dimgrey dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro ghostwhite gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki lavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan lightgoldenrodyellow lightgray lightgreen lightgrey lightpink lightsalmon lightseagreen lightskyblue lightslategray lightslategrey lightsteelblue lightyellow lime limegreen linen magenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream mistyrose moccasin navajowhite navy oldlace olive olivedrab orange orangered orchid palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink plum powderblue purple rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown seagreen seashell sienna silver skyblue slateblue slategray slategrey snow springgreen steelblue tan teal thistle tomato turquoise violet wheat white whitesmoke yellow yellowgreen".split(" ").join("|")})(?![\\w-])`, "i");
const COLOUR = /#[0-9a-f]{3,8}\b|\b(hsla?|oklch|oklab|lab|lch|hwb)\(|rgba?\((?!\s*(?<n>0|255)[ ,]+\k<n>[ ,]+\k<n>\s*[/,)])/i;

const rules = [
  { name: "radius off the scale", prop: /^(border(-\w+)*-radius|--[\w-]*(corner|radius)[\w-]*)$/, bad: (v) => px(unwrapVar(v)).some((n) => n !== 0 && !RADII.includes(n)) },
  { name: "font size off the scale", prop: /^font(-size)?$/, bad: (v, p) => { v = unwrapVar(v); if (p === "font") v = v.replace(/\/\S+/, ""); return /clamp\(/.test(v) || px(v).some((n) => !TEXT.includes(n)); } },
  { name: "spacing off the scale", prop: /^((padding|margin)(-[\w-]+)?|gap|row-gap|column-gap|--[\w-]*(pad|gap)[\w-]*)$/, bad: (v) => px(unwrapVar(v)).some((n) => !onSpace(n)) },
  { name: "raw duration", prop: /^(transition|animation)(-[\w-]+)?$/, bad: (v) => /(?<![\w-])(?!0m?s\b)\d*\.?\d+m?s\b/.test(unwrapVar(v)) },
  { name: "raw curve", prop: /^(transition|animation)(-timing-function)?$/, bad: (v) => /cubic-bezier|steps\(|(?<![\w-])(ease|ease-in|ease-out|ease-in-out)(?![\w-])/.test(unwrapVar(v)) },
  { name: "raw colour", prop: /^(?!.*mask)/, bad: (v) => { v = unwrapVar(v).replace(/url\([^)]*\)/g, ""); return COLOUR.test(v) || NAMED.test(v); } },
];

// Yields every declaration outside :root and outside product fences, with its line.
function* declarations(text, file) {
  const skip = [];
  let open = null;
  for (const f of text.matchAll(/\/\*\s*@(product-screen|end)\b[^]*?\*\//g)) {
    if (f[1] === "product-screen") { if (open !== null) throw new Error(`${file}: @product-screen opened twice`); open = f.index; }
    else { if (open === null) throw new Error(`${file}: @end without @product-screen`); skip.push([open, f.index]); open = null; }
  }
  if (open !== null) throw new Error(`${file}: @product-screen is never closed`);
  const blank = (s) => s.replace(/[^\n]/g, " ");
  let src = text.replace(/\/\*[^]*?\*\//g, blank);
  for (const [a, b] of skip) src = src.slice(0, a) + blank(src.slice(a, b)) + src.slice(b);
  const stack = [];
  let start = 0;
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (ch === "{") { stack.push(/:root\b/.test(src.slice(start, i)) || stack.at(-1) === true); start = i + 1; }
    else if (ch === ";" || ch === "}") {
      const chunk = src.slice(start, i), m = chunk.match(/^\s*([\w-]+)\s*:\s*([^]+?)\s*$/);
      if (m && stack.length && !stack.at(-1) && !/^(initial-value|syntax|inherits)$/.test(m[1])) {
        yield { prop: m[1], value: m[2].replace(/\s+/g, " "), line: src.slice(0, start + chunk.search(/\S/)).split("\n").length };
      }
      if (ch === "}") stack.pop();
      start = i + 1;
    }
  }
}

let total = 0;
for (const file of files) {
  for (const d of declarations(readFileSync(resolve(root, file), "utf8"), file)) {
    for (const r of rules) if (r.prop.test(d.prop) && r.bad(d.value, d.prop)) { console.log(`${file}:${d.line}  ${r.name}  ${d.prop}: ${d.value}`); total++; }
  }
}
console.log(total ? `\n${total} off-scale values` : "tokens ok");
process.exit(total ? 1 : 0);
