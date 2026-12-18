// A 3D character on a home card: turns by itself, follows a drag, rests while it is off the screen.
const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
const TURN = 0.75, LINGER = 0.55, GRIP = 0.011, SETTLE = 2.2;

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
  box.classList.add("is-alive");

  const card = box.closest(".is-live");
  let angle = 0, push = 0, grip = null, moved = 0, last = 0, frame = 0, pace = card ? 0 : 1;
  const tick = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (grip === null) {
      push *= Math.exp(-SETTLE * dt);
      const goal = !card || "turn" in card.dataset ? 1 : 0; // turns only on its card's turn
      pace = Math.abs(goal - pace) < 0.02 ? goal : pace + (goal - pace) * Math.min(1, 2 * SETTLE * dt);
      angle += (TURN * pace * (1 - LINGER * Math.cos(angle)) + push) * dt; // slower while the face is in front
    }
    model.draw(angle);
    frame = requestAnimationFrame(tick);
  };
  new ResizeObserver(() => { model.fit(box.clientWidth); model.draw(angle); }).observe(box);
  new IntersectionObserver(([{ isIntersecting }]) => {
    cancelAnimationFrame(frame);
    if (isIntersecting) { last = performance.now(); frame = requestAnimationFrame(tick); }
  }).observe(box);

  canvas.addEventListener("pointerdown", (e) => { grip = { x: e.clientX, at: e.timeStamp }; moved = push = 0; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener("pointermove", (e) => {
    if (grip === null) return;
    const turn = (e.clientX - grip.x) * GRIP, dt = Math.max(1, e.timeStamp - grip.at) / 1000;
    angle += turn;
    moved += Math.abs(e.clientX - grip.x);
    push = Math.max(-9, Math.min(9, turn / dt));
    grip = { x: e.clientX, at: e.timeStamp };
  });
  const release = () => { grip = null; };
  canvas.addEventListener("pointerup", release);
  canvas.addEventListener("pointercancel", release);
  // the model lies over the card link: a plain click still opens the case
  canvas.addEventListener("click", () => { if (moved < 6) box.closest(".cover")?.querySelector(".cover__link")?.click(); });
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
