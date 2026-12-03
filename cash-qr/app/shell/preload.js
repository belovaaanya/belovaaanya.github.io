// Loads what any step can ask for before the first one opens, from the hints of index.html and the manifest: prototype/README.md → «Как открыть».
const held = [];

export function screenIdsOf(manifest) {
  const ids = new Set(manifest.atm?.idle ? [manifest.atm.idle] : []);
  for (const scenario of manifest.scenarios) for (const step of scenario.steps || []) for (const id of Object.values(step.screens || {})) ids.add(id);
  return [...ids];
}

const hrefs = selector => [...document.head.querySelectorAll(selector)].map(link => link.href);

// `held` keeps each Image alive, so the file stays in the browser cache.
async function decode(src, crossOrigin = null) {
  const img = new Image();
  held.push(img);
  img.crossOrigin = crossOrigin;
  img.src = src;
  await img.decode();
}

function stylesheet(link) {
  if (link.sheet) return Promise.resolve();
  return new Promise((resolve, reject) => {
    link.addEventListener("load", resolve, { once: true });
    link.addEventListener("error", () => reject(new Error(`cannot load ${link.href}`)), { once: true });
  });
}

// Resolves with every screen module by id once all modules, images and stylesheets are in; onProgress(done, total) after each piece.
export async function preload({ screenIds, onProgress = () => {} }) {
  const modules = new Map();
  const failed = [];
  const dataModules = hrefs('link[rel="modulepreload"][data-images]');
  const images = [...document.head.querySelectorAll('link[rel="preload"][as="image"]')];
  const sheets = [...document.head.querySelectorAll('link[rel="stylesheet"][data-preload]')];
  const pieces = [
    ...screenIds.map(id => [`screen ${id}`, async () => modules.set(id, await import(`../screens/${id}.js`))]),
    ...dataModules.map(href => [href, async () => {
      const { default: uris } = await import(href);
      await Promise.all(Object.values(uris).map(uri => decode(uri)));
    }]),
    ...images.map(link => [link.href, () => decode(link.href, link.crossOrigin)]),
    ...sheets.map(link => [link.href, () => stylesheet(link)]),
  ];
  let done = 0;
  onProgress(done, pieces.length);
  await Promise.all(pieces.map(async ([name, piece]) => {
    try { await piece(); } catch (e) { failed.push(name); console.error(`Preload failed on ${name}: ${e.message}`); }
    onProgress(++done, pieces.length);
  }));
  return { modules, failed };
}
