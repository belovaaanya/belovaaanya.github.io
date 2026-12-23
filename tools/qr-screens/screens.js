import wallpaper from "../../cash-qr/app/screens/assets/m10-wallpaper.js";

const app = "../../cash-qr/app/components/";
// Everyday apps with drawn icons, no real brands: [name, gradient, icon on a 24 px grid]. The calendar shows the date of the lock screen.
const APPS = [
  ["Calendar", "#fdfdfd,#e9eaee", ""],
  ["Photos", "#fff,#eef0f4", "<g fill=\"none\" stroke-width=\"3.2\"><path stroke=\"#ff8a3d\" d=\"M12 9V4.8\"/><path stroke=\"#f3c13a\" d=\"m14.2 9.8 3-3\"/><path stroke=\"#5bbf6a\" d=\"M15 12h4.2\"/><path stroke=\"#3fa9c9\" d=\"m14.2 14.2 3 3\"/><path stroke=\"#5b7cf0\" d=\"M12 15v4.2\"/><path stroke=\"#8d63e0\" d=\"m9.8 14.2-3 3\"/><path stroke=\"#d45cab\" d=\"M9 12H4.8\"/><path stroke=\"#ee5a5a\" d=\"m9.8 9.8-3-3\"/></g>"],
  ["Camera", "#8d929c,#5c616b", "<path d=\"M4 8.5h3l1.6-2.5h6.8L17 8.5h3v9.500H4z\"/><circle cx=\"12\" cy=\"13\" r=\"3.2\"/>"],
  ["Weather", "#5aa9f0,#2f74d0", "<circle cx=\"9\" cy=\"9\" r=\"2.800\" fill=\"#ffd65a\" stroke=\"none\"/><path fill=\"#fff\" stroke=\"none\" d=\"M8.500 18a3.300 3.300 0 0 1-.2-6.600 4.600 4.600 0 0 1 8.800 1.200A2.750 2.750 0 0 1 16.800 18z\"/>"],
  ["Clock", "#2b2d33,#0f1013", "<circle cx=\"12\" cy=\"12\" r=\"7.500\"/><path d=\"M12 7.500V12l3 2\"/>"],
  ["Maps", "#7fd08b,#3da55b", "<path d=\"M12 20s5.500-5.200 5.500-9.500a5.500 5.500 0 0 0-11 0C6.500 14.800 12 20 12 20z\"/><circle cx=\"12\" cy=\"10.500\" r=\"1.800\"/>"],
  ["Notes", "#ffd968,#f5b52e", "<path d=\"M7 8h10M7 12h10M7 16h6\"/>"],
  ["Mail", "#5cb3ff,#2476e6", "<rect x=\"4\" y=\"6.500\" width=\"16\" height=\"11\" rx=\"2\"/><path d=\"m4.500 8 7.500 5.500L19.500 8\"/>"],
  ["Fitness", "#2a2c31,#101114", "<circle cx=\"12\" cy=\"12\" r=\"7.500\" stroke=\"#ff4f6d\"/><circle cx=\"12\" cy=\"12\" r=\"4.200\" stroke=\"#a7e84a\"/>"],
  ["Books", "#ffa552,#f07a1f", "<path d=\"M12 7.500C10 6 7.500 5.700 5 6v11c2.500-.3 5 0 7 1.500 2-1.500 4.500-1.800 7-1.500V6c-2.500-.3-5 0-7 1.500zM12 7.500v11\"/>"],
  ["Podcasts", "#b77cf2,#7d43cf", "<circle cx=\"12\" cy=\"10.500\" r=\"1.800\"/><path d=\"M12 14v5M8.300 14a5 5 0 1 1 7.400 0\"/>"],
  ["Translate", "#4fc9c2,#1f8f95", "<path d=\"M4.500 7h8M8.500 5v2M11 7c-.8 3.500-3 6-6 7.500M6.500 10c1 2 2.800 3.500 5 4.500M12 19l3.500-8.500L19 19M13.200 16h4.600\"/>"],
  ["Files", "#8fc4ff,#4a8be8", "<path d=\"M4 17.500v-11h5.500l1.800 2H20v9z\"/>"],
  ["Home", "#fff,#f0f1f4", "<path stroke=\"#f39a2c\" d=\"M5 11.500 12 5.500l7 6V19H5z\"/><path stroke=\"#f39a2c\" d=\"M10 19v-5h4v5\"/>"],
  ["Games", "#ff7d9c,#e0406c", "<path d=\"M8 8.500h8a4.500 4.500 0 0 1 0 8c-1.500 0-2-1.500-3-1.500h-2c-1 0-1.500 1.500-3 1.500a4.500 4.500 0 0 1 0-8zM8.500 11v2.500M7.250 12.250h2.500M15.500 12.300h.01\"/>"],
];
const DOCK = [
  ["Phone", "#6fdc7d,#2fb350", "<path d=\"M7 4.500 9.500 9 8 10.800c1 2.300 2.900 4.200 5.200 5.200L15 14.500l4.500 2.500c-.3 1.700-1.500 2.800-3.200 2.700C9.800 19.200 4.800 14.200 4.300 7.700 4.200 6 5.300 4.800 7 4.500z\"/>"],
  ["Browser", "#6db9ff,#2f7be6", "<circle cx=\"12\" cy=\"12\" r=\"7.500\"/><path d=\"m15.200 8.800-2 4.400-4.400 2 2-4.400z\" fill=\"#fff\"/>"],
  ["Messages", "#6fdc7d,#2fb350", "<path d=\"M12 5.500c4.500 0 8 2.700 8 6.200s-3.500 6.200-8 6.200c-.9 0-1.700-.1-2.500-.3L5.500 19l.9-3C4.900 14.900 4 13.400 4 11.700c0-3.500 3.500-6.200 8-6.200z\"/>"],
  ["Music", "#ff6f86,#e8364f", "<path d=\"M9.500 17V7l8-1.700v9.500\"/><circle cx=\"7.500\" cy=\"17\" r=\"2\"/><circle cx=\"15.500\" cy=\"15\" r=\"2\"/>"],
];
const icon = ([name, fill, art]) => `<li><i style="background:linear-gradient(${fill})">${art ? `<svg viewBox="0 0 24 24">${art}</svg>` : "<small>THU</small><b>22</b>"}</i><span>${name}</span></li>`;
const plata = `<li><i class="plata"><i class="icon" style="--icon:url(${app}icons/cash.svg)"></i></i><span>Plata</span></li>`;
document.getElementById("phone").innerHTML = `<img class="wall" src="${wallpaper.photo}" alt=""><div class="shade"></div>
  <ul class="apps">${APPS.slice(0, 9).map(icon).join("")}${plata}${APPS.slice(9).map(icon).join("")}</ul>
  <ul class="apps apps--dock">${DOCK.map(icon).join("")}</ul>
  <div class="live"><img src="${app}assets/cash-qr.svg" alt=""><p>$1,000 cash QR<span>Any Plata ATM</span></p><b>22:51</b></div>`;
