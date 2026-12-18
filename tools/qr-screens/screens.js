import wallpaper from "../../cash-qr/app/screens/assets/m10-wallpaper.js";

const app = "../../cash-qr/app/components/";
document.getElementById("phone").innerHTML = `<img class="wall" src="${wallpaper.photo}" alt=""><div class="shade"></div>
  <div class="apps">${"<i></i>".repeat(9)}<i class="plata"><i class="icon" style="--icon:url(${app}icons/cash.svg)"></i></i>${"<i></i>".repeat(6)}</div>
  <div class="live"><img src="${app}assets/cash-qr.svg" alt=""><p>$1,000 cash QR<span>Any Plata ATM</span></p><b>22:51</b></div>`;
