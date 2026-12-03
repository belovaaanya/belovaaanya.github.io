// Shared by the Payments and Home-after-launch entries to QR creation (ADR-0054).
// The context an entry sets itself, so nothing of an earlier entry reaches M6 (ADR-0055).
export const CASH_ENTRY = { atm: null, account: "Cuenta", amount: null };

// What each account shows as its balance, on M6 and on the account screen M40.
export const BALANCE = { Cuenta: "$15,104.57", "Crédito": "$5,289.39", "Ahorro Flexible": "$8,483.91" };

// A tappable block that is not a <button>: role, focus, Enter and Space, the press bounce (ADR-0063).
export function tappable(node, onClick) {
  Object.assign(node, { tabIndex: 0, onclick: onClick, onkeydown: e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onClick(); } } });
  node.setAttribute("role", "button");
  node.dataset.press = "";
  node.style.cursor = "pointer";
  return node;
}
