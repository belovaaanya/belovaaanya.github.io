// Takes the front pictures of the 3D characters for friday/ with the page's own shader. Run where `npm i playwright sharp` was done, with serve.py on: node shoot-cats.mjs <http://127.0.0.1:port/> <assets/friday/3d>
import path from "node:path";
import { chromium } from "playwright";
import sharp from "sharp";

const [site, dst] = process.argv.slice(2), SIZE = 480, SPACE = 1.5;
const browser = await chromium.launch({ channel: "chrome" }), page = await browser.newPage({ deviceScaleFactor: 2 });
await page.addInitScript(() => {
  const get = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (type, options) { return get.call(this, type, { ...options, preserveDrawingBuffer: true }); };
});
await page.goto(`${site}friday/`);
for (let i = 1; i <= 26; i++) {
  const id = String(i).padStart(2, "0");
  const url = await page.evaluate(async ([id, width]) => {
    const { createCats3D } = await import("./cats3d.js");
    window.shoot ??= createCats3D({ still: { matches: true } });
    const cat = document.createElement("div");
    cat.dataset.id = id;
    cat.style.cssText = `position:absolute;left:0;top:0;width:${width}px;height:${width}px`;
    document.body.append(cat);
    window.shoot.show(cat);
    while (!cat.classList.contains("is-3d")) await new Promise(requestAnimationFrame);
    const shot = cat.querySelector("canvas").toDataURL();
    window.shoot.drop();
    cat.remove();
    return shot;
  }, [id, SIZE / 2]);
  const image = sharp(Buffer.from(url.split(",")[1], "base64")), { width } = await image.metadata(), edge = Math.round(width * (1 - 1 / SPACE) / 2);
  await image.extract({ left: edge, top: edge, width: width - 2 * edge, height: width - 2 * edge }).resize(SIZE).webp({ quality: 90, alphaQuality: 95 }).toFile(path.join(dst, `${id}-front.webp`));
}
await browser.close();
