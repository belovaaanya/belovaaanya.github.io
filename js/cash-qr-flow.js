// SVG flow diagrams of the cash QR case. "*" marks a bold line, "|" a line break, "!" the end node.
const LINE = 23;
const label = (text, cx, cy) => {
  const lines = text.split("|");
  return `<text>${lines.map((l, i) => `<tspan x="${cx}" y="${cy + 6 + (i - (lines.length - 1) / 2) * LINE}"${l[0] === "*" ? ' class="b"' : ""}>${l.replace("*", "")}</tspan>`).join("")}</text>`;
};
const shape = (kind, x, y, w, h) => {
  if (kind === "ask") return `<polygon class="ask" points="${x + 26},${y} ${x + w - 26},${y} ${x + w},${y + h / 2} ${x + w - 26},${y + h} ${x + 26},${y + h} ${x},${y + h / 2}"/>`;
  return `<rect class="${kind}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${kind === "end" ? Math.min(h / 2, 31) : 14}"/>`;
};
const node = (kind, x, y, w, h, text) => shape(kind, x, y, w, h) + label(text, x + w / 2, y + h / 2);
const right = (kind, x1, x2, y) => `<path class="${kind}" d="M${x1} ${y}H${x2 - 8}"/><path class="head ${kind}" d="M${x2} ${y}l-10 -5v10z"/>`;
const down = (kind, x, y1, y2) => `<path class="${kind}" d="M${x} ${y1}V${y2 - 8}"/><path class="head ${kind}" d="M${x} ${y2}l-5 -10h10z"/>`;

export function userFlow({ lanes, flowLabels: [cancelled, no, meanwhile], flowNodes: n, flow }) {
  const W = 141, APP = 160, ATM = 463;
  const badge = (i, x, y) => `<circle class="badge" cx="${x}" cy="${y}" r="16"/><text x="${x}" y="${y + 6}">${i}</text>`;
  return `<svg class="flow flow--user" viewBox="0 0 1620 604" role="img" aria-label="${flow.join("")}">
    <rect class="lane-bg" x="1" y="1" width="1618" height="297" rx="24"/><rect class="lane-bg" x="1" y="317" width="1618" height="286" rx="24"/>
    <text class="b lane-name" x="30" y="42">${lanes[0]}</text><text class="b lane-name" x="30" y="358">${lanes[1]}</text>
    <path class="back" d="M728 115V77H241V105"/><path class="head back" d="M241 113l-5 -10h10z"/><text x="530" y="66">${cancelled}</text>
    <path class="back" d="M403 196V257H241V214"/><path class="head back" d="M241 206l-5 10h10z"/><text x="322" y="248">${no}</text>
    ${right("back", 150, 820, ATM)}<text x="485" y="451">${meanwhile}</text>
    ${down("qr", 890, 205, 418)}<text class="b qr-name" x="916" y="313">QR</text>
    ${[[150, 171], [312, 331], [475, 496], [637, 658], [799, 820], [961, 1143], [1284, 1305], [1446, 1467]].map(([a, b]) => right("main", a, b, APP)).join("")}
    ${[[961, 981], [1122, 1143], [1284, 1305], [1446, 1467]].map(([a, b]) => right("main", a, b, ATM)).join("")}
    ${[9, 171, 331, 496, 658, 820].map((x, i) => (i === 2 ? node("ask", x, 118, 144, 84, n[i]) : node("box", x, 115, W, 90, n[i]))).join("")}
    ${node("box", 9, 418, W, 90, n[6])}${node("box", 820, 418, W, 90, n[7])}
    ${node("step", 981, 371, W, 184, n[8])}${node("step", 1143, 87, W, 448, n[9])}${node("step", 1305, 87, W, 448, n[10])}
    ${badge(1, 1051, 405)}${badge(2, 1213, 121)}${badge(3, 1375, 121)}
    ${node("end", 1467, 115, W, 90, n[11])}${node("end", 1467, 418, W, 90, n[12])}</svg>`;
}

export function checkFlow(rows, no, title) {
  const W = 218, H = 64, GAP = 30, X2 = 250, W2 = 222, mid = W / 2;
  const body = rows.map((row, i) => {
    const y = 1 + i * (H + GAP), c = y + H / 2;
    const next = i < rows.length - 1 ? down("main", mid, y + H, y + H + GAP) : "";
    if (Array.isArray(row)) return node("ask", 1, y, W, H, row[0]) + right("back", W + 1, X2, c) + `<text x="234" y="${c - 9}">${no}</text>` + node("bad", X2, y, W2, H, row[1]) + next;
    return (row[0] === "!" ? node("end", 1, y, W, H, row.slice(1)) : node("box", 1, y, W, H, row)) + next;
  });
  return `<svg class="flow" viewBox="0 0 473 ${rows.length * (H + GAP) - GAP + 2}" role="img" aria-label="${title}">${body.join("")}</svg>`;
}
