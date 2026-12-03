// Regenerate both downloadable CV PDFs (RU + EN) from cv.html (run after editing `cv` in js/data.js):
//   python3 serve.py 5555 &   then   node tools/build-cv-pdf.mjs [http://localhost:5555]
// Prints with the installed Google Chrome; set CHROME to use another Chromium binary.
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const chrome = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const base = process.argv[2] || "http://localhost:5555";

for (const lang of ["ru", "en"]) {
  const out = fileURLToPath(new URL(`../assets/cv/anna-belova-cv-${lang}.pdf`, import.meta.url));
  execFileSync(chrome, [
    "--headless=new", "--no-pdf-header-footer", "--virtual-time-budget=10000",
    `--print-to-pdf=${out}`, `${base}/cv.html?lang=${lang}`,
  ], { stdio: "ignore" });
  console.log("wrote", out);
}
