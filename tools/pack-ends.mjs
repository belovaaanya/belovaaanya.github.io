// Makes light copies of the 3D endings for the game: cuts the margins, so the cats stand where the old pictures stood. Run where `npm i sharp` was done: node pack-ends.mjs <folder with "Имена для игры.md" and "Рендеры"> <friday/play/cats>.
import fs from "node:fs";import sharp from "sharp";
const [dir,dst]=process.argv.slice(2),rows=[...fs.readFileSync(dir+"/Имена для игры.md","utf8").matchAll(/^\| (\d\d) \|.*\| ([\w-]+\.webp) \|/gm)];
for(const[,n,f]of rows){const p=dir+"/Рендеры/"+fs.readdirSync(dir+"/Рендеры").find(x=>x.startsWith(n+" "));const t=await sharp(p).trim({threshold:4}).toBuffer(),m=await sharp(t).metadata(),wide=m.width>m.height*1.3;await sharp(t).resize(wide?{width:640}:{height:500}).webp({quality:86,alphaQuality:95}).toFile(dst+"/"+f)}
console.log(rows.length);
