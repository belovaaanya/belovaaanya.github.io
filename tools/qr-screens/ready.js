// The card of a ready QR, shared by the light screens and the prototype's Home; `here` is the address of this folder.
export const ready = (here, amount = "$1,000", details = "Cuenta · 23 h left") => `<div class="ready"><b>${amount} cash QR</b><span>${details}</span><img src="${here}cash-qr.svg" alt=""></div>`;
