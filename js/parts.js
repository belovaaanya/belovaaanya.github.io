// Single components of the cases redrawn in HTML for the home tiles, so they stay sharp at any size.

const T = {
  ru: { ion: ["Натрий, Na", "25,2", "+12,4%", "Выше нормы"], deleted: "Комментарий удалён", undo: "Отменить", to: "Анна", reply: ", очень классно!", menu: ["Ответить", "Редактировать", "Удалить"], pay: "Confirm with Face ID" },
  en: { ion: ["Sodium, Na", "25.2", "+12.4%", "Above normal"], deleted: "Comment deleted", undo: "Undo", to: "Anna", reply: ", so cool!", menu: ["Reply", "Edit", "Delete"], pay: "Confirm with Face ID" },
};

const svg = (body, view = "0 0 24 24") => `<svg viewBox="${view}" aria-hidden="true">${body}</svg>`;
const line = (d) => svg(`<path d="${d}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>`);
const face = (color, mouth) => svg(`<circle cx="12" cy="12" r="10" fill="${color}"/><circle cx="8.6" cy="10" r="1.4" fill="#2b2100"/><circle cx="15.4" cy="10" r="1.4" fill="#2b2100"/><path d="${mouth}" fill="none" stroke="#2b2100" stroke-width="1.6" stroke-linecap="round"/>`);
const HEART = svg('<path d="M12 21C5 15.8 2 12.3 2 8.3 2 5.2 4.3 3 7.1 3c2 0 3.8 1 4.9 2.700C13.100 4 14.900 3 16.900 3 19.700 3 22 5.200 22 8.300c0 4-3 7.500-10 12.700z" fill="#ff5277"/>');
const FIRE = svg('<path d="M12.5 1.5c.6 3.6 6.9 6.3 6.9 12.6 0 4.700-3.300 8.400-7.400 8.400s-7.400-3.500-7.400-8c0-3 1.600-5 3-6.500.3 1.500 1 2.400 1.900 2.700-.3-3.700.7-7 3-9.200z" fill="#ff7a2f"/><path d="M12.2 12c.3 1.900 3.100 3 3.100 6 0 2-1.500 3.400-3.300 3.400S8.700 20 8.700 18c0-2.500 2.700-3.500 3.500-6z" fill="#ffc24a"/>');
const SMILE = face("#ffd02e", "M8 14.5c1.9 2.600 6.100 2.600 8 0");
const GREEN = face("#a4d832", "M8.5 15.5h7");
const SAD = face("#6f8dff", "M8.5 16.5c1.600-2.200 5.400-2.200 7 0");

const MENU = [line("M9 7 4 12l5 5M4 12h10c4 0 6-2 6-6"), line("M4 20l1-4L16.5 4.5l3 3L8 19z"), line("M4 7h16M9 7V4h6v3M6.500 7l1 13h9l1-13")];
const SEND = line("M20.500 3.500 10 14M20.500 3.500 14 21l-4-7-7-4z");
const FACE_ID = line("M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M9 9v1.500M15 9v1.500M12 9v4h-1M9 15.500c1.700 1.300 4.300 1.300 6 0");

const BUILD = {
  field: (t) => `<p><u>${t.to}</u>${t.reply}</p><footer>${SMILE}<b>${SEND}</b></footer>`,
  menu: (t) => t.menu.map((item, i) => `<span>${MENU[i]}${item}</span>`).join(""),
  pay: (t) => `<small>$1,000</small><b>0:51</b><span>${FACE_ID}${t.pay}</span>`,
  ion: ({ ion: [name, value, delta, state] }) => `<span>${name}</span><p><b>${value}</b><em>${delta}</em></p><small>${state}</small>`,
  reactions: () => `<div class="rx-picker">${[HEART, FIRE, SMILE, GREEN, SAD].join("")}</div><div class="rx-row"><i class="is-on">${HEART}9</i><i>${FIRE}4</i><i>${SMILE}2</i></div>`,
  undo: (t) => `<span class="undo-ring">${svg('<circle cx="17" cy="17" r="15"/><circle cx="17" cy="17" r="15" pathLength="3"/>', "0 0 34 34")}3</span><span>${t.deleted}</span><b>${t.undo}</b>`,
};

export function buildPart(name, lang, alt) {
  const el = document.createElement("div");
  el.className = `part part--${name}`;
  el.setAttribute("role", "img");
  el.setAttribute("aria-label", alt);
  el.innerHTML = BUILD[name](T[lang]);
  return el;
}
