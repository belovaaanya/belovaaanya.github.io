import { ready } from "./ready.js";
import wallpaper from "../../cash-qr/app/screens/assets/m10-wallpaper.js";

const app = new URL("../../cash-qr/app/components/", import.meta.url).href;
const icon = (name) => `<i class="icon" style="--icon:url(${app}icons/${name}.svg)"></i>`;
const art = (state) => `background-image:url(${app}assets/qr-plate-${state}.svg)`;

const bar = (color = "", time = "9:41", island = `<div class="island"></div>`) => `<div class="bar" style="color:${color}"><span class="bar__time">${time}</span><span class="bar__levels"></span></div>${island}`;
const round = (side, name) => `<div class="control round round--${side}">${icon(name)}</div>`;
const sum = `<p class="sum"><span>Cash from Cuenta</span><b>$1,000</b></p>`;
const state = (title, text, cls = "") => `<p class="state ${cls}"><b>${title}</b><span>${text}</span></p>`;

const photo = `<img class="wall" src="${wallpaper.photo}" alt=""><div class="shade"></div>`;

const SCREENS = {
  "qr": `${bar()}${round("left", "close")}${round("right", "share")}${sum}<i class="code" style="${art("active")}"></i>
    ${state("23:41:06 left", "Show it to the scanner on any Plata ATM")}
    <div class="actions actions--row"><span class="control">Find a Plata ATM</span><span class="control">Cancel QR</span></div>`,
  "creating": `${bar()}${sum}<i class="code" style="${art("loading")}"></i>
    ${state("Creating your QR", "Taking longer than usual.<br>Your $1,000 will only be held once")}`,
  "confirm": `${bar()}${round("left", "close")}${sum}<i class="code code--used" style="${art("active")}"></i>
    ${state("Is it you at the ATM?", "0:51 to confirm", "state--high")}
    <div class="rows"><p><span>ATM</span><b>Plata ATM · Polanco</b></p><p><span>Address</span><b>Av. Presidente Masaryk 123</b></p><p><span>Fee</span><b>$0.00</b></p><p><span>Total</span><b>$1,000.00</b></p></div>
    <div class="actions"><span class="primary">${icon("face-id")}Confirm with Face ID</span><span class="control danger">It wasn’t me</span></div>`,
  "confirmed": `${bar()}${sum}<i class="done">${icon("check")}</i>${state("Confirmed", "Take your cash at the ATM", "state--high")}`,
  "lock-screen": `${photo}${bar("#fff", "")}<p class="lock">Thursday, October 22<b>10:31</b></p><div class="lock-card">${ready("")}</div>
    <i class="tool" style="left:46px"></i><i class="tool" style="right:46px"></i>`,
  "island": `${photo}<div class="apps">${"<i></i>".repeat(9)}<i class="plata">${icon("cash")}</i>${"<i></i>".repeat(6)}</div>
    <div class="island live"><i style="background-image:url(cash-qr.svg)"></i><p>$1,000 cash QR<span>Any Plata ATM</span></p><b>22:51</b></div>`,
};

const phone = document.getElementById("phone");
phone.innerHTML = SCREENS[new URLSearchParams(location.search).get("screen")] ?? "";
