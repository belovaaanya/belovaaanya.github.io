// A 3D character on a home card: on its card's turn it leans out from behind the phone, looks at you and hides again.
const calm = window.matchMedia("(prefers-reduced-motion: reduce)"), mouse = window.matchMedia("(hover: hover) and (pointer: fine)");
const AWAY = -0.2, LOOK = -0.35, SWAY = 0.06, SETTLE = 2.2, OUT = 2600, IN = 1800, FIRST = 250;

export async function createModel(canvas, src) {
  const [T, { GLTFLoader }] = await Promise.all([import("./three/three.module.min.js"), import("./three/GLTFLoader.js")]);
  const { scene: model } = await new GLTFLoader().loadAsync(src);
  const gl = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
  gl.shadowMap.enabled = true;
  gl.shadowMap.type = T.PCFSoftShadowMap;
  const box = new T.Box3().setFromObject(model), size = box.getSize(new T.Vector3()), middle = box.getCenter(new T.Vector3());
  model.position.sub(middle);
  model.traverse((m) => { m.castShadow = m.receiveShadow = true; });
  const pivot = new T.Group(), scene = new T.Scene();
  pivot.add(model);
  scene.add(pivot, new T.HemisphereLight("#ffffff", "#c9c4d8", 2.1));
  const reach = Math.max(size.y, Math.hypot(size.x, size.z) * 0.94) / 2;
  const key = new T.DirectionalLight("#fff6ea", 2.3), rim = new T.DirectionalLight("#ffffff", 1.6);
  key.position.set(-2, 3, 4).multiplyScalar(reach);
  rim.position.set(3, 2, -3).multiplyScalar(reach);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.radius = 6;
  key.shadow.normalBias = reach * 0.02;
  Object.assign(key.shadow.camera, { left: -reach * 1.5, right: reach * 1.5, top: reach * 1.5, bottom: -reach * 1.5, near: 0.01, far: reach * 12 });
  scene.add(key, rim);
  const camera = new T.PerspectiveCamera(22, 1, reach / 50, reach * 40), away = reach * 1.06 / Math.tan(T.MathUtils.degToRad(11)) + reach * 0.5;
  camera.position.set(0, reach * 0.55, away);
  camera.lookAt(0, 0, 0);
  return {
    fit(side) { gl.setPixelRatio(Math.min(devicePixelRatio, 2)); gl.setSize(side, side, false); },
    draw(angle) { pivot.rotation.y = angle; gl.render(scene, camera); },
  };
}

async function bringToLife(box) {
  const canvas = document.createElement("canvas");
  canvas.setAttribute("data-live", "");
  canvas.setAttribute("aria-hidden", "true");
  const model = await createModel(canvas, box.dataset.model);
  box.append(canvas);
  box.style.transition = "none"; // it goes behind the phone at once, not in a slide nobody asked for
  box.classList.add("is-alive");
  requestAnimationFrame(() => requestAnimationFrame(() => box.style.removeProperty("transition")));

  const card = box.closest(".is-live");
  let angle = AWAY, last = 0, frame = 0, out = false, next = 0, drawn = null, peeks = 0;
  const tick = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const turn = !card || "turn" in card.dataset;
    if (!turn) { out = false; peeks = 0; next = now + FIRST; }
    else if (now >= next && (out || mouse.matches || !peeks)) { out = !out; peeks += out; next = now + (out ? OUT : IN); } // a touch screen sees one peek
    box.classList.toggle("is-out", out);
    const goal = out ? LOOK + SWAY * Math.sin(now / 520) : AWAY;
    angle += (goal - angle) * Math.min(1, SETTLE * dt);
    if (drawn === null || Math.abs(angle - drawn) > 1e-3) { model.draw(angle); drawn = angle; }
    frame = requestAnimationFrame(tick);
  };
  new ResizeObserver(() => { model.fit(box.clientWidth); model.draw(angle); drawn = angle; }).observe(box);
  new IntersectionObserver(([{ isIntersecting }]) => {
    cancelAnimationFrame(frame);
    if (isIntersecting) { last = performance.now(); frame = requestAnimationFrame(tick); }
  }).observe(box);
}

// The still picture stays when motion is off or 3D does not start.
export function runModels(root) {
  if (calm.matches) return;
  const io = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
    if (!isIntersecting) return;
    io.unobserve(target);
    bringToLife(target).catch(() => {});
  }), { rootMargin: "600px" });
  root.querySelectorAll("[data-model]").forEach((box) => io.observe(box));
}
