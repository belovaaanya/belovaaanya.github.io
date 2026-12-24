// The characters in 3D, for the game page, the badges of the game and the home card. One hidden WebGL canvas draws them all, every cat keeps its own flat canvas with the last frame. The files come from tools/pack-cats.mjs.
const FILES = new URL("../assets/friday/3d/", import.meta.url).href, SPACE = 1.2; // the canvas is wider than the picture, a turned cat needs room
const KEEP = 8; // models in memory; the others wait in the browser cache, their last frame stays on the page
const PATIENCE = 15000, TRIES = 3; // milliseconds for one file, attempts for one cat
const AHEAD = "300px"; // how far below the screen a cat gets ready
const SWAY = { seconds: 2.4, turn: 0.3, lean: 2.6, nod: 0.05, rise: 0.45, fade: 0.75 }; // one swing, its angles, how fast it grows and calms down

const VERTEX = `#version 300 es
in vec3 p,n;in vec2 uv;in vec4 lc;out vec4 Lc;uniform float yaw,tilt,space;uniform vec3 fit;out vec3 P,V;out vec2 U;
vec3 turn(vec3 q){float c=cos(yaw),s=sin(yaw),g=cos(tilt),h=sin(tilt);q=vec3(c*q.x+s*q.z,q.y,c*q.z-s*q.x);return vec3(q.x,g*q.y-h*q.z,h*q.y+g*q.z);}
void main(){P=p;Lc=lc;V=turn(n);U=uv;vec3 q=turn(p);gl_Position=vec4((q.xy*fit.x+fit.yz)/space,-q.z*.4,1.);}`;
// The glaze of the models: paint, cracks, grain and studio lights.
const FRAGMENT = `#version 300 es
precision highp float;
// Chosen by Anna on the sliders of the model viewer, 1. is the look of the source models.
#define GLAZE 1.5
#define CRACKS .36
#define GRAIN .59
#define DEPTH .56 // how dark the bottom gets under the light from above
in vec3 P,V;in vec2 U;in vec4 Lc;out vec4 color;uniform sampler2D map;
float hash(vec3 p){p=fract(p*.1031);p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float noise(vec3 v){vec3 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);vec2 q=vec2(1.,0.);
 return mix(mix(mix(hash(i),hash(i+q.xyy),f.x),mix(hash(i+q.yxy),hash(i+q.xxy),f.x),f.y),mix(mix(hash(i+q.yyx),hash(i+q.xyx),f.x),mix(hash(i+q.yxx),hash(i+q.xxx),f.x),f.y),f.z);}
float hairs(vec3 q,float s){vec3 w=vec3(noise(q*s*.41),noise(q*s*.41+7.),noise(q*s*.41+19.));float f=noise(q*s+2.7*w)-.5,e=max(fwidth(f),.004);
 return (1.-smoothstep(e*.75,e*2.2,abs(f)))*smoothstep(.44,.62,noise(q*s*.73+31.));}
float strip(vec2 h,vec2 at,vec2 dir,vec2 size,float rag){vec2 d=h-at,q=vec2(dot(d,dir),dot(d,vec2(-dir.y,dir.x)));q.x=max(abs(q.x)-size.x,0.);return 1.-smoothstep(.72,1.12,length(q)/size.y+rag);}
void main(){
 vec3 n=normalize(V);float nz=clamp(n.z,0.,1.);
 vec3 col=texture(map,U).rgb;
 float speck=noise(P*78.),fine=noise(P*165.),wash=noise(P*21.);
 float hair=CRACKS*clamp(hairs(P,22.)+.85*hairs(P+4.,29.),0.,1.);
 col+=GRAIN*(.030*(speck-.5)+.026*(fine-.5));
 col+=hair*mix(vec3(.040,.035,.031),vec3(.058,.052,.044),dot(col,vec3(.3,.6,.1)));
 float light=smoothstep(-1.,.35,P.y)*.6+smoothstep(-.95,.45,n.y)*.4;
 float shade=(.80+.26*max(0.,dot(n,vec3(-.22,.68,.70))))*mix(1.-DEPTH,1.03,light);
 vec3 rgb=col*shade*mix(vec3(.94,.92,1.),vec3(1.),light)+.31*mix(.12,1.,light)*pow(1.-nz,2.3)*vec3(.95,1.,.88);
 float cup=Lc.w;vec2 bend=vec2(noise(P*9.5)-.5,noise(P*9.5+8.)-.5);
 vec2 h=n.xy+bend*.055+vec2(wash-.5,speck-.5)*.017+.02*hair;
 float rag=(fine-.5)*.42+(speck-.5)*.42,chip=1.-.6*smoothstep(.62,.76,.5*speck+.5*noise(P*41.+3.));
 float outer=smoothstep(.33,.42,abs(Lc.x)),top=smoothstep(.765,.785,Lc.y+.02*(fine-.5))*outer,left=1.-smoothstep(-.05,.05,Lc.x);
 float s=top*left*strip(h,vec2(.14,.735),vec2(.985,-.17),vec2(.17,.046),rag);
 s+=top*(1.-left)*strip(h,vec2(-.26,.69),vec2(.90,.43),vec2(.15,.050),rag);
 float bowl=smoothstep(.0,.12,Lc.z)*(1.-smoothstep(.75,1.15,length(vec2((abs(Lc.x)-.50)/.19,(Lc.y-.62)/.22))));
 s+=smoothstep(.42,.54,Lc.y)*left*outer*(1.-bowl)*strip(h,vec2(-.63,.40),vec2(.42,.907),vec2(.13,.030),rag);
 s+=(1.-cup)*(1.-smoothstep(-.28,-.18,Lc.y))*strip(n.xy+bend*vec2(.012,.05),vec2(-.905,-.03),vec2(.0,1.),vec2(.075,.014),rag*.55);
 s+=cup*strip(h,vec2(-.60,.05),vec2(.12,.99),vec2(.13,.036),rag);
 rgb=mix(rgb,vec3(1.,.992,.975),clamp(s*chip*GLAZE,0.,1.)*.96);
 float sheen=pow(max(0.,dot(normalize(n+vec3(wash-.5,speck-.5,0.)*.06),normalize(vec3(-.30,.62,.72)))),26.);
 rgb+=GLAZE*sheen*(.035+.07*hair)*vec3(1.,.95,.87);
 color=vec4(rgb,1.);
}`;

async function unpack(url) {
  const file = await fetch(url, { signal: AbortSignal.timeout(PATIENCE) });
  if (!file.ok) throw Error(`${file.status} ${url}`);
  const bytes = new Uint8Array(await new Response(file.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());
  const head = new DataView(bytes.buffer), vertices = head.getUint32(0, true), indices = head.getUint32(4, true);
  let at = 20;
  const read = (rows, size, Type, step) => {
    const n = rows * size, out = new Type(n);
    for (let c = 0; c < size; c++) for (let r = 0, sum = 0; r < rows; r++) {
      const i = at + c * rows + r;
      sum = (sum + (bytes[i] | bytes[i + n] << 8)) & 65535;
      out[r * size + c] = step ? (sum << 16 >> 16) / step : sum;
    }
    at += 2 * n;
    return out;
  };
  return { fit: [8, 12, 16].map((i) => head.getFloat32(i, true)), p: read(vertices, 3, Float32Array, 28000), n: read(vertices, 3, Float32Array, 8000), uv: read(vertices, 2, Float32Array, 32000), lc: read(vertices, 4, Float32Array, 16000), index: read(indices, 1, Uint16Array) };
}
async function paint(url) {
  const file = await fetch(url, { signal: AbortSignal.timeout(PATIENCE) });
  if (!file.ok) throw Error(`${file.status} ${url}`);
  return createImageBitmap(await file.blob()); // decoded off the main thread, so the page does not stutter
}

// The page comes first: graphics and models wait until it has loaded and the browser has nothing to do.
const quiet = new Promise((done) => { if (document.readyState === "complete") done(); addEventListener("load", done, { once: true }); setTimeout(done, 5000); }) // a file that hangs does not hold them back forever
  .then(() => new Promise((done) => (window.requestIdleCallback ? requestIdleCallback(done, { timeout: 2000 }) : setTimeout(done, 200))));

// Returns null in old browsers: the pictures stay, as they do when the graphics do not start.
export function createCats3D({ still }) {
  if (!("DecompressionStream" in window && "WebGL2RenderingContext" in window)) return null;
  const stage = document.createElement("canvas");
  let gl = null, program, uniform, refused = false;
  function start() {
    gl ??= stage.getContext("webgl2", { antialias: true });
    refused = !gl;
    if (refused || !(uniform || init())) throw Error("no WebGL 2");
  }
  function init() {
    program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return false;
    gl.useProgram(program);
    gl.enable(gl.DEPTH_TEST);
    uniform = Object.fromEntries(["yaw", "tilt", "space", "fit"].map((k) => [k, gl.getUniformLocation(program, k)]));
    gl.uniform1f(uniform.space, SPACE);
    return true;
  }
  const loaded = new Map();
  const load = (id) => {
    const ready = loaded.get(id) ?? quiet.then(start).then(() => Promise.all([unpack(`${FILES}${id}.bin`), paint(`${FILES}${id}.webp`)])).then(upload);
    loaded.delete(id);
    loaded.set(id, ready); // the latest is the last
    ready.catch(() => { if (loaded.get(id) === ready) loaded.delete(id); });
    return ready;
  };
  async function forgetOld() {
    for (const [id, ready] of [...loaded].slice(0, -KEEP)) {
      const old = await ready.catch(() => null);
      if (!old || [...swaying.values()].some((s) => s.model === old) || held?.model === old || loaded.get(id) !== ready || [...loaded.keys()].indexOf(id) >= loaded.size - KEEP) continue;
      loaded.delete(id);
      gl.deleteTexture(old.texture);
      gl.deleteVertexArray(old.vao);
      old.buffers.forEach((b) => gl.deleteBuffer(b));
    }
  }
  function upload([mesh, img]) {
    if (gl.isContextLost()) throw Error("no context");
    const vao = gl.createVertexArray(), buffers = [];
    const buffer = (type, data) => { gl.bindBuffer(type, buffers[buffers.push(gl.createBuffer()) - 1]); gl.bufferData(type, data, gl.STATIC_DRAW); };
    gl.bindVertexArray(vao);
    for (const [name, size] of [["p", 3], ["n", 3], ["uv", 2], ["lc", 4]]) {
      const place = gl.getAttribLocation(program, name);
      buffer(gl.ARRAY_BUFFER, mesh[name]);
      gl.enableVertexAttribArray(place);
      gl.vertexAttribPointer(place, size, gl.FLOAT, false, 0, 0);
    }
    buffer(gl.ELEMENT_ARRAY_BUFFER, mesh.index);
    gl.bindVertexArray(null);
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return { vao, buffers, texture, fit: mesh.fit, box: boxOf(mesh), count: mesh.index.length };
  }

  // Where the cat stands on its canvas, in shares of the canvas: the middle, the bottom, the size.
  function boxOf({ p, fit }) {
    const ends = [0, 1].map((k) => { let a = Infinity, b = -Infinity; for (let i = k; i < p.length; i += 3) { a = Math.min(a, p[i]); b = Math.max(b, p[i]); } return [a, b].map((v) => 0.5 + (v * fit[0] + fit[k + 1]) / 2 / SPACE); });
    return { x: (ends[0][0] + ends[0][1]) / 2, bottom: ends[1][0], w: ends[0][1] - ends[0][0], h: ends[1][1] - ends[1][0] };
  }

  const swaying = new Map(); // cat -> { model, time, size, on }
  function draw(canvas, model, yaw, tilt) {
    const side = canvas.width;
    if (Math.min(stage.width, stage.height) < side) stage.width = stage.height = side;
    gl.viewport(0, 0, side, side);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform1f(uniform.yaw, yaw);
    gl.uniform1f(uniform.tilt, tilt);
    gl.uniform3fv(uniform.fit, model.fit);
    gl.bindTexture(gl.TEXTURE_2D, model.texture);
    gl.bindVertexArray(model.vao);
    gl.drawElements(gl.TRIANGLES, model.count, gl.UNSIGNED_SHORT, 0);
    const flat = canvas.getContext("2d");
    flat.clearRect(0, 0, side, side);
    flat.drawImage(stage, 0, stage.height - side, side, side, 0, 0, side, side);
  }

  let frame = 0, last = 0;
  function step(now) {
    frame = 0;
    if (gl.isContextLost()) return;
    const seconds = Math.min(last ? (now - last) / 1000 : 1 / 60, 1 / 20);
    last = now;
    for (const [cat, s] of swaying) {
      if (!s.model) continue;
      s.time += seconds;
      s.size += ((s.on ? 1 : 0) - s.size) * (1 - Math.exp(-seconds / (s.on ? SWAY.rise : SWAY.fade)));
      const over = !s.on && s.size < 0.01, size = over ? 0 : s.size, phase = s.time / SWAY.seconds * 2 * Math.PI;
      if (cat.isConnected) {
        draw(cat.querySelector("canvas"), s.model, size * SWAY.turn * Math.sin(phase), size * SWAY.nod * Math.sin(2 * phase));
        cat.querySelector("canvas").style.rotate = `${size * SWAY.lean * Math.sin(phase - 0.5)}deg`; // the body follows the face a little later
      }
      if (over || !cat.isConnected) swaying.delete(cat);
    }
    if ([...swaying.values()].some((s) => s.model)) run(); else last = 0;
  }
  const run = () => { frame ||= requestAnimationFrame(step); };

  async function sway(cat) {
    if (still.matches) return;
    if (!cat.classList.contains("is-3d")) {
      if (cat.classList.contains("is-on")) appear(cat).catch(() => {}); // the one that is pointed at does not wait for the others
      return;
    }
    const s = swaying.get(cat) ?? { model: null, time: 0, size: 0 };
    s.on = true;
    swaying.set(cat, s);
    if (s.model) return;
    s.model = await load(cat.dataset.id).catch(() => null);
    if (!s.model || !s.on || gl.isContextLost()) swaying.delete(cat); else run();
    forgetOld();
  }
  function calm(cat) {
    const s = swaying.get(cat);
    if (s) s.on = false;
  }
  still.addEventListener?.("change", () => { if (still.matches) [...swaying.keys()].forEach(calm); });

  // The badge of the game turns its cat itself. `gone` is called when the graphics are lost.
  let held = null;
  async function hold(canvas, id, gone) {
    const model = await load(id);
    if (!canvas.isConnected || gl.isContextLost()) throw Error("too late");
    held = { canvas, model, gone };
    forgetOld();
    return { box: model.box, turn: (yaw, tilt) => { if (held?.canvas === canvas && !gl.isContextLost()) draw(canvas, model, yaw, tilt); } };
  }

  // Cats turn into 3D one after another, before they come into view.
  let queue = Promise.resolve();
  const tries = new WeakMap();
  const near = new IntersectionObserver((entries) => {
    for (const { target: cat, isIntersecting } of entries) if (isIntersecting) {
      near.unobserve(cat);
      queue = queue.then(() => appear(cat)).catch(() => {
        if (refused || gl?.isContextLost()) return; // all cats start over when it is back
        tries.set(cat, (tries.get(cat) ?? 0) + 1);
        if (tries.get(cat) < TRIES) setTimeout(() => near.observe(cat), 2000 * tries.get(cat));
      });
    }
  }, { rootMargin: `${AHEAD} 0px` });
  async function appear(cat) {
    if (!cat.isConnected || cat.classList.contains("is-3d")) return;
    const model = await load(cat.dataset.id);
    await new Promise(requestAnimationFrame); // the upload has its own frame
    if (!cat.isConnected || cat.classList.contains("is-3d") || gl.isContextLost()) return;
    const canvas = document.createElement("canvas");
    canvas.className = "cat__model";
    canvas.dataset.live = "";
    canvas.style.setProperty("--space", SPACE);
    canvas.width = canvas.height = Math.round(cat.clientWidth * SPACE * Math.min(devicePixelRatio, 2));
    cat.append(canvas);
    draw(canvas, model, 0, 0);
    cat.classList.add("is-3d");
    if (cat.classList.contains("is-on")) sway(cat);
    forgetOld();
  }

  // A crash of the graphics takes the last frames too, so the pictures come back until the cats are drawn again.
  const asked = new Set();
  stage.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    loaded.clear();
    swaying.clear();
    held?.gone();
    held = null;
    for (const cat of asked) {
      cat.classList.remove("is-3d");
      cat.querySelector("canvas")?.remove();
    }
  });
  stage.addEventListener("webglcontextrestored", () => {
    stage.width = stage.height = 1; // without a new size Chrome keeps copying an empty stage
    loaded.clear();
    if (init()) asked.forEach((cat) => near.observe(cat));
  });
  function watch(root) {
    for (const cat of asked) if (!cat.isConnected) { near.unobserve(cat); asked.delete(cat); }
    root.querySelectorAll(".cat").forEach((cat) => { if (!asked.has(cat)) { asked.add(cat); near.observe(cat); } });
  }

  return { sway, calm, watch, hold };
}
