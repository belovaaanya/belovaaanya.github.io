// Takes the front pictures of the 3D characters for friday/ with the page's own shader. Run where `npm i playwright sharp` was done, with serve.py on: node shoot-cats.mjs <http://127.0.0.1:port/> <assets/friday/3d> [friday/play/cats] (the last one also gets the pictures of the 3D pictures of the 3D badges, by MODEL in the game)
import path from "node:path";
import { chromium } from "playwright";
import sharp from "sharp";

const [site, dst, badges] = process.argv.slice(2), SIZE = 480, SPACE = 1.2;
const browser = await chromium.launch({ channel: "chrome" }), page = await browser.newPage({ deviceScaleFactor: 2 });
await page.goto(`${site}friday/`);
const model = badges ? (await (await fetch(`${site}friday/play/index.html`)).text()).match(/const MODEL=\{(.+?)\}/)[1] : "";
const badgeOf = Object.fromEntries([...model.matchAll(/(\w+):'(\d+)'/g)].map(([, who, id]) => [id, who]));
await page.evaluate(() => document.body.replaceChildren());
const shoot = (id, size) => page.evaluate(async ([id, width]) => {
    const { createCats3D } = await import("./cats3d.js");
    window.shoot ??= createCats3D({ still: { matches: true } });
    const cat = document.createElement("div");
    cat.dataset.id = id;
    cat.style.cssText = `position:absolute;left:0;top:0;width:${width}px;height:${width}px`;
    document.body.append(cat);
    cat.className = "cat";
    window.shoot.watch(document.body);
    while (!cat.classList.contains("is-3d")) await new Promise(requestAnimationFrame);
    const shot = cat.querySelector("canvas").toDataURL();
    cat.remove();
    return shot;
  }, [id, size / 2]);
for (let i = 1; i <= 26; i++) {
  const id = String(i).padStart(2, "0"), url = await shoot(id, SIZE);
  const image = sharp(Buffer.from(url.split(",")[1], "base64")), { width } = await image.metadata(), edge = Math.round(width * (1 - 1 / SPACE) / 2);
  await image.extract({ left: edge, top: edge, width: width - 2 * edge, height: width - 2 * edge }).resize(SIZE).webp({ quality: 90, alphaQuality: 95 }).toFile(path.join(dst, `${id}-front.webp`));
  if (badgeOf[id]) await sharp(await sharp(Buffer.from((await shoot(id, 960)).split(",")[1], "base64")).trim().toBuffer()).resize(800).webp({ quality: 88, alphaQuality: 95 }).toFile(path.join(badges, `${badgeOf[id]}.webp`));
}
await browser.close();
