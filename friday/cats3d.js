// The cats of the crowd in 3D. One canvas with one WebGL context moves to the cat that is pointed at and stands exactly over its picture. The files come from tools/pack-cats.mjs.
const FILES = "../assets/friday/3d/", SPACE = 1.5; // the canvas is wider than the picture, a turned cat needs room
const REACH = 0.32, KEEP = 6; // how far a cat looks after the pointer, how many models stay in memory
const SPRING = { follow: 6, held: 24, back: 8, hurry: 14 }; // speed of the turn; it starts and stops softly, without overshoot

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
 float shade=.80+.215*max(0.,dot(n,vec3(-.23,.50,.835)));
 vec3 rgb=col*shade+.31*(.5+.5*smoothstep(-.9,-.1,n.y))*pow(1.-nz,2.3)*vec3(.95,1.,.88);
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
  const file = await fetch(url);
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
  const file = await fetch(url);
  if (!file.ok) throw Error(`${file.status} ${url}`);
  return createImageBitmap(await file.blob()); // decoded off the main thread, so the page does not stutter
}

// Returns null where there is no WebGL 2: the pictures stay.
export function createCats3D({ still }) {
  if (!("DecompressionStream" in window)) return null;
  const canvas = document.createElement("canvas"), gl = canvas.getContext("webgl2", { antialias: true });
  if (!gl) return null;
  canvas.className = "cat__model";
  canvas.style.setProperty("--space", SPACE);

  let program, uniform;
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
  if (!init()) return null;

  const loaded = new Map();
  const load = (id) => {
    const ready = loaded.get(id) ?? Promise.all([unpack(`${FILES}${id}.bin`), paint(`${FILES}${id}.webp`)]).then(upload);
    loaded.delete(id);
    loaded.set(id, ready); // the latest is the last
    ready.catch(() => { if (loaded.get(id) === ready) loaded.delete(id); });
    return ready;
  };
  async function forgetOld() {
    for (const [id, ready] of [...loaded].slice(0, -KEEP)) {
      const old = await ready.catch(() => null);
      if (!old || old === model || old === next || loaded.get(id) !== ready || [...loaded.keys()].indexOf(id) >= loaded.size - KEEP) continue;
      loaded.delete(id);
      gl.deleteTexture(old.texture);
      gl.deleteVertexArray(old.vao);
      old.buffers.forEach((b) => gl.deleteBuffer(b));
    }
  }
  function upload([mesh, img]) {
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
    return { vao, buffers, texture, fit: mesh.fit, count: mesh.index.length };
  }

  let wanted = null, on = null, model = null, next = null, frame = 0, last = 0, held = null, dragged = false, left = false;
  const now = { yaw: 0, tilt: 0 }, aim = { yaw: 0, tilt: 0 }, speed = { yaw: 0, tilt: 0 };
  function draw() {
    const side = Math.round(on.clientWidth * SPACE * Math.min(devicePixelRatio, 2));
    if (canvas.width !== side) canvas.width = canvas.height = side;
    gl.viewport(0, 0, side, side);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform1f(uniform.yaw, now.yaw);
    gl.uniform1f(uniform.tilt, now.tilt);
    gl.uniform3fv(uniform.fit, model.fit);
    gl.bindTexture(gl.TEXTURE_2D, model.texture);
    gl.bindVertexArray(model.vao);
    gl.drawElements(gl.TRIANGLES, model.count, gl.UNSIGNED_SHORT, 0);
  }
  function take() {
    on?.classList.remove("is-3d");
    canvas.remove();
    on = model = null;
  }
  function step(time) {
    frame = 0;
    if (!on) return;
    const seconds = Math.min(last ? (time - last) / 1000 : 1 / 60, 1 / 30), w = held ? SPRING.held : on === wanted ? SPRING.follow : wanted ? SPRING.hurry : SPRING.back;
    let settled = true;
    for (const k of ["yaw", "tilt"]) {
      if (still.matches) { now[k] = aim[k]; speed[k] = 0; continue; }
      speed[k] += (w * w * (aim[k] - now[k]) - 2 * w * speed[k]) * seconds;
      now[k] += speed[k] * seconds;
      settled &&= Math.abs(aim[k] - now[k]) < 0.002 && Math.abs(speed[k]) < 0.01;
    }
    last = settled ? 0 : time;
    if (settled && on !== wanted) { take(); return put(); }
    draw();
    if (!settled) run();
  }
  const run = () => { frame ||= requestAnimationFrame(step); };
  const turnTo = (yaw, tilt) => { aim.yaw = yaw; aim.tilt = Math.max(-0.5, Math.min(0.6, tilt)); run(); };

  let mouse = null;
  function look() {
    if (!mouse || dragged || still.matches || !on.contains(mouse.over)) return;
    const r = on.getBoundingClientRect();
    turnTo((mouse.x - r.left - r.width / 2) / r.width * 2 * REACH, (mouse.y - r.top - r.height / 2) / r.height * REACH);
  }

  async function show(cat) {
    if (wanted === cat) return;
    wanted = cat;
    next = null;
    if (on === cat) return;
    let ready;
    try { ready = await load(cat.dataset.id); } catch (e) { return; }
    if (wanted !== cat || on === cat) return;
    next = ready;
    requestAnimationFrame(() => { if (!on && next === ready) put(); }); // the upload has its own frame
  }
  function put() {
    if (!next || !wanted?.isConnected || gl.isContextLost()) return;
    on = wanted;
    model = next;
    next = null;
    dragged = false;
    now.yaw = now.tilt = aim.yaw = aim.tilt = speed.yaw = speed.tilt = last = 0;
    draw();
    on.append(canvas);
    on.classList.add("is-3d");
    look();
    forgetOld();
  }
  function hide() {
    if (held) { left = true; return; }
    wanted = next = null;
    if (!on) return;
    now.yaw = Math.atan2(Math.sin(now.yaw), Math.cos(now.yaw)); // the short way back to the face
    turnTo(0, 0);
  }

  canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); held = null; loaded.clear(); drop(); });
  canvas.addEventListener("webglcontextrestored", init);
  document.addEventListener("pointermove", (e) => {
    mouse = e.pointerType === "mouse" ? { x: e.clientX, y: e.clientY, over: e.target } : null;
    if (!on || on !== wanted) return;
    if (held) {
      if (e.pointerId !== held.id) return;
      const dx = e.clientX - held.x, dy = e.clientY - held.y;
      dragged ||= Math.hypot(dx, dy) > 6 && (e.pointerType === "mouse" || Math.abs(dx) > Math.abs(dy));
      if (dragged) turnTo(held.yaw + dx * 4 / held.width, held.tilt + dy * 2 / held.width);
    } else look();
  });
  document.addEventListener("pointerdown", (e) => {
    dragged = left = false;
    if (!on || on !== wanted || e.button || !on.contains(e.target)) return;
    held = { id: e.pointerId, x: e.clientX, y: e.clientY, yaw: now.yaw, tilt: now.tilt, width: on.clientWidth };
    on.setPointerCapture(e.pointerId);
  });
  const release = (e) => { if (e.pointerId !== held?.id) return; if (e.type === "pointercancel") turnTo(held.yaw, held.tilt); held = null; if (left) hide(); };
  document.addEventListener("pointerup", release);
  document.addEventListener("pointercancel", release);
  function drop() { wanted = next = held = null; take(); }

  return {
    show, hide, drop,
    turn: (by) => { if (on && on === wanted) turnTo(aim.yaw + by, aim.tilt); },
  };
}
