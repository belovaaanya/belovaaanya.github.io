// Makes light copies of the 3D cats for friday/. Run where `npm i sharp meshoptimizer` was done: node pack-cats.mjs <folder with "NN Name.glb"> <assets/friday> [id] (writes 3d/NN.bin and 3d/NN.webp).
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import sharp from "sharp";
import { MeshoptSimplifier, MeshoptEncoder } from "meshoptimizer";

const [src, dst] = process.argv.slice(2), KEEP = 0.04, TEXTURE = 1152, TURN = 0.45; // a cat never turns further than TURN, so its back stays out of the file
await Promise.all([MeshoptSimplifier.ready, MeshoptEncoder.ready]);
fs.mkdirSync(path.join(dst, "3d"), { recursive: true });

// Whole steps, differences between neighbours, low and high bytes apart: gzip likes it. js: unpack() in friday/cats3d.js.
function pack(values, size, step) {
  const n = values.length, out = Buffer.alloc(2 * n), rows = n / size;
  for (let i = 0; i < n; i++) {
    const now = Math.round(values[i] * step), before = i >= size ? Math.round(values[i - size] * step) : 0, d = (now - before) & 65535, at = (i % size) * rows + Math.floor(i / size);
    out[at] = d & 255; out[n + at] = d >> 8;
  }
  return out;
}

// Where the cat stands in its picture, so that the model takes exactly the same place.
async function pictureBox(file) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let l = info.width, r = 0, t = info.height, b = 0;
  for (let y = 0; y < info.height; y++) for (let x = 0; x < info.width; x++) if (data[(y * info.width + x) * 4 + 3] > 127) { l = Math.min(l, x); r = Math.max(r, x + 1); t = Math.min(t, y); b = Math.max(b, y + 1); }
  return { x: (l + r) / info.width - 1, y: 1 - (t + b) / info.height, w: (r - l) / info.width * 2, h: (b - t) / info.height * 2 };
}

// The two front cats of the team chat lean towards each other as in the drawing; the black one behind them stays.
const LEAN = { 26: 0.1 };
function lean(P, N, angle) {
  const smooth = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
  for (let i = 0; i < P.length; i += 3) {
    const [x, y, z] = P.subarray(i, i + 3), side = Math.sign(x), out = Math.abs(x);
    const black = 0.3 - 1.1 * out * out; // how far forward the black one comes here
    const turn = side * angle * smooth(black - 0.02, black + 0.05, z) * smooth(0, 0.55, out); // the inner sides already touch
    P[i] -= turn * Math.max(0, y + 0.8);
    P[i + 1] += turn * (x - side * 0.49) * smooth(-0.9, -0.2, y);
    const [nx, ny] = N.subarray(i, i + 2);
    N[i] = nx * Math.cos(turn) - ny * Math.sin(turn);
    N[i + 1] = nx * Math.sin(turn) + ny * Math.cos(turn);
  }
}

const only = process.argv[4]; // one id, when a single model has changed
for (const file of fs.readdirSync(src).filter((f) => f.endsWith(".glb") && (!only || f.startsWith(only))).sort()) {
  const id = file.slice(0, 2), g = fs.readFileSync(path.join(src, file)), n = g.readUInt32LE(12), json = JSON.parse(g.subarray(20, 20 + n));
  const view = (i) => { const v = json.bufferViews[i], at = g.byteOffset + 28 + n + (v.byteOffset || 0); return g.buffer.slice(at, at + v.byteLength); };
  const mesh = json.meshes[0].primitives[0], floats = (k) => new Float32Array(view(json.accessors[mesh.attributes[k]].bufferView));
  const P = floats("POSITION"), N = floats("NORMAL"), U = floats("TEXCOORD_0"), L = floats("_LOCAL"), I = new Uint32Array(view(json.accessors[mesh.indices].bufferView));
  if (LEAN[id]) lean(P, N, LEAN[id]);
  const count = P.length / 3, extra = new Float32Array(count * 9);
  for (let i = 0; i < count; i++) { extra.set(N.subarray(i * 3, i * 3 + 3), i * 9); extra.set(U.subarray(i * 2, i * 2 + 2), i * 9 + 3); extra.set(L.subarray(i * 4, i * 4 + 4), i * 9 + 5); }
  const seen = (a, b, c) => { // some angle of the turn shows the triangle
    const e = (k, i, j) => P[i * 3 + k] - P[j * 3 + k], nx = e(1, b, a) * e(2, c, a) - e(2, b, a) * e(1, c, a), ny = e(2, b, a) * e(0, c, a) - e(0, b, a) * e(2, c, a), nz = e(0, b, a) * e(1, c, a) - e(1, b, a) * e(0, c, a);
    return nz * Math.cos(TURN) + Math.abs(nx) * Math.sin(TURN) + 0.15 * Math.abs(ny) > 0;
  };
  const [whole] = MeshoptSimplifier.simplifyWithAttributes(I, P, 3, extra, 9, [0.5, 0.5, 0.5, 1, 1, 0.2, 0.2, 0.2, 0.2], null, Math.floor(I.length * KEEP / 3) * 3, 0.01, []), index = whole.filter((_, i) => { const t = i - i % 3; return seen(whole[t], whole[t + 1], whole[t + 2]); });
  const [order, used] = MeshoptEncoder.reorderMesh(index, true, true);
  if (used > 65535) throw Error(`${file}: ${used} vertices`);
  const take = (a, s) => { const out = new Float32Array(used * s); order.forEach((to, from) => { if (to < used) for (let k = 0; k < s; k++) out[to * s + k] = a[from * s + k]; }); return out; };
  const p = take(P, 3), ends = [0, 1].map((k) => { let a = Infinity, b = -Infinity; for (let i = k; i < p.length; i += 3) { a = Math.min(a, p[i]); b = Math.max(b, p[i]); } return [a, b]; });
  const box = await pictureBox(path.join(dst, `${id}.webp`)), zoom = (box.w / (ends[0][1] - ends[0][0]) + box.h / (ends[1][1] - ends[1][0])) / 2;
  const head = Buffer.alloc(20);
  head.writeUInt32LE(used, 0); head.writeUInt32LE(index.length, 4);
  [zoom, box.x - zoom * (ends[0][0] + ends[0][1]) / 2, box.y - zoom * (ends[1][0] + ends[1][1]) / 2].forEach((v, i) => head.writeFloatLE(v, 8 + i * 4));
  const body = zlib.gzipSync(Buffer.concat([head, pack(p, 3, 28000), pack(take(N, 3), 3, 8000), pack(take(U, 2), 2, 32000), pack(take(L, 4), 4, 16000), pack(index, 1, 1)]), { level: 9 });
  fs.writeFileSync(path.join(dst, "3d", `${id}.bin`), body);
  const paint = await sharp(Buffer.from(view(json.images[0].bufferView))).resize(TEXTURE).webp({ quality: 84 }).toBuffer();
  fs.writeFileSync(path.join(dst, "3d", `${id}.webp`), paint);
  console.log(id, used, "vertices", Math.round((body.length + paint.length) / 1024), "KB, zoom", zoom.toFixed(3), "w/h", (box.w / (ends[0][1] - ends[0][0]) / (box.h / (ends[1][1] - ends[1][0]))).toFixed(3));
}
