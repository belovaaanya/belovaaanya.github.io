// Made-up accounts and operations; amounts are integer kopecks.
export const TODAY = "2026-12-15";
export const addDays = (iso, n) => { const d = new Date(`${iso}T00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };

const SILENT = ["2026-11-01", "2026-11-08"];
// [person index, amount in roubles]: negative is money out
const PATTERN = [[0, 18400], [4, -12650.4], [1, 46200], [5, -2380], [2, 73500], [3, -55000], [0, 21900], [6, -14820.15], [7, -64000], [1, 38750]];

function mainOps() {
  const list = [];
  for (let day = "2026-01-12", i = 0; day <= TODAY; i++, day = addDays(day, 2 + (i % 3))) {
    if (day >= SILENT[0] && day <= SILENT[1]) continue;
    const [who, sum] = PATTERN[(i * 7) % PATTERN.length];
    list.push({ day, who, sum: Math.round(sum * 100) + (i % 4) * 11000 * Math.sign(sum) });
  }
  return list;
}
const byDay = (a, b) => (a.day < b.day ? -1 : a.day > b.day ? 1 : 0);
const monthly = (from, to, make) => {
  const list = [];
  for (let m = from; m <= to; m++) list.push(make(`2026-${String(m).padStart(2, "0")}`, m));
  return list;
};

export const ACCOUNTS = {
  main: { mask: "2741", start: 21450000, ops: [...mainOps(), ...monthly(1, 12, (m) => ({ day: `${m}-10`, who: "fee", isFee: true, sum: -49000 }))].sort(byDay) },
  deposit: { mask: "5530", start: 60000000, ops: monthly(1, 11, (m, i) => ({ day: `${m}-28`, who: i % 4 ? "interest" : "deposit", sum: i % 4 ? 640000 + i * 4100 : 5000000 })) },
  closed: { mask: "0918", isClosed: true, start: 7840000, ops: monthly(1, 6, (m, i) => ({ day: `${m}-${String(5 + i * 3).padStart(2, "0")}`, who: i % 2 ? 2 : 5, sum: i === 6 ? -9010000 : i % 2 ? 1240000 : i === 4 ? -1380000 : -1170000 })) },
};

const total = (list) => list.reduce((s, o) => s + o.sum, 0);
export const balance = (id) => ACCOUNTS[id].start + total(ACCOUNTS[id].ops);

// Payment type of each counterparty in PATTERN, by person index
export const TYPE_OF = ["firm", "self", "firm", "person", "firm", "card", "budget", "person"];

const KIND = { all: () => true, in: (o) => o.sum > 0, out: (o) => o.sum < 0 };
const opsOf = ({ accs, kind, types, fees, who }) => accs.flatMap((id) => ACCOUNTS[id].ops).filter((o) => KIND[kind](o) && (fees || !o.isFee) && (!types.length || types.includes(TYPE_OF[o.who])) && (who === "" || String(o.who) === who)).sort(byDay);

// What a statement with these settings contains. Balances only add up when nothing is filtered out.
export function contents(d) {
  const ops = opsOf(d).filter((o) => o.day >= d.from && o.day <= d.to);
  const opening = d.accs.reduce((sum, id) => sum + ACCOUNTS[id].start + total(ACCOUNTS[id].ops.filter((o) => o.day < d.from)), 0);
  const incoming = total(ops.filter((o) => o.sum > 0)), outgoing = total(ops.filter((o) => o.sum < 0));
  return { ops, opening, incoming, outgoing, closing: opening + incoming + outgoing, isFull: d.kind === "all" && !d.types.length && d.fees && d.who === "" };
}

const monthStart = (iso) => `${iso.slice(0, 7)}-01`;
const monthEnd = (iso) => { const d = new Date(`${monthStart(iso)}T00:00Z`); d.setUTCMonth(d.getUTCMonth() + 1, 0); return d.toISOString().slice(0, 10); };
export const PRESETS = {
  month: [monthStart(TODAY), TODAY],
  prev: ["2026-11-01", "2026-11-30"],
  quarter: ["2026-10-01", TODAY],
  year: ["2026-01-01", TODAY],
};

// The month closest to an empty range that does have matching operations.
export function nearestMonth(d) {
  const gap = (o) => (o.day < d.from ? Date.parse(d.from) - Date.parse(o.day) : Date.parse(o.day) - Date.parse(d.to)), ops = opsOf(d);
  if (!ops.length) return null;
  const near = ops.reduce((a, b) => (gap(b) < gap(a) ? b : a));
  const end = monthEnd(near.day);
  return [monthStart(near.day), end > TODAY ? TODAY : end];
}
