// The card of a ready QR, shared by the light screens and the prototype's Home; `app` is the address of cash-qr/app/components/.
export const ready = (app, amount = "$1,000", details = "Cuenta · 23 h left") => `<div class="ready"><b>${amount} cash QR</b><span>${details}</span>
  <div class="ready__art"><img class="ready__coins" src="${app}assets/cash-widget-coins.svg" alt=""><i class="ready__qr" style="background-image:url(${app}assets/qr-plate-active.svg)"></i></div></div>`;
