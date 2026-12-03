// The seven ATMs of the map, M2 and M3 (mockups.md, ADR-0033), in M2's row order; pin box and Map label corner as in the M2 frame. No library imports here.
// Antara and Masaryk 111 cards are from mockups.md M3 and M3b, Polanco and Oasis from prototype/cash-qr.html; the rest of the card data is an assumption (prototype/README.md → «Упрощения»).
export const ATMS = [
  { id: "polanco", label: "Polanco", place: "Polanco", name: "Plata ATM · Polanco", owner: "Plata", cash: "Available", status: "Cash available", open: true, small: true,
    distance: "350 m", hours: "Open 24/7", extra: "Small bills", pin: [241, 217], tag: [229, 261],
    address: "Av. Presidente Masaryk 123, Polanco", walk: "5 min walk", where: "Lobby of Torre Masaryk, street entrance", bills: "Bills $20–$500", busy: ["Usually quiet now", "Busy after 18:00"] },
  { id: "masaryk", label: "OXXO", place: "Masaryk 111", name: "OXXO ATM · Masaryk 111", owner: "Partner", cash: "Available", status: "Cash available", open: true, small: false,
    distance: "600 m", hours: "Open 24/7", extra: "Card only", pin: [301, 309], tag: [295, 353],
    address: "Av. Presidente Masaryk 111, Polanco", walk: "8 min walk", where: "Inside the store, by the entrance", busy: ["Usually quiet now", "Busy after 19:00"] },
  { id: "antara", label: "Antara", place: "Antara", name: "Plata ATM · Antara", owner: "Plata", cash: "Low", status: "Low on cash", open: true, small: false,
    distance: "1.2 km", hours: "Open until 22:00", pin: [57, 207], tag: [49, 251],
    address: "Antara Fashion Hall, Av. Ejército Nacional 843", walk: "15 min walk", where: "Level 1, by the escalators", bills: "Bills $50–$500", busy: ["Usually quiet now", "Busy after 18:00"] },
  { id: "homero", label: "OXXO", place: "Homero", name: "OXXO ATM · Homero", owner: "Partner", cash: "None", status: "Opens at 8:00", open: false, small: false,
    distance: "900 m", extra: "Card only", pin: [75, 359], tag: [69, 403],
    address: "Homero 1500, Polanco", walk: "12 min walk", where: "Inside the store, by the counter", busy: ["Closed now", "Opens at 8:00"] },
  { id: "ejercito", label: "OXXO", place: "Ejército", name: "OXXO ATM · Ejército", owner: "Partner", cash: "Available", status: "Cash available", open: true, small: false,
    distance: "1.5 km", hours: "Open 24/7", extra: "Card only", pin: [177, 171], tag: [171, 215],
    address: "Av. Ejército Nacional 650, Granada", walk: "19 min walk", where: "Inside the store, by the entrance", busy: ["Usually quiet now", "Busy after 19:00"] },
  { id: "mixcoac", label: "Mixcoac", place: "Mixcoac", name: "Plata ATM · Mixcoac", owner: "Plata", cash: "None", status: "Out of cash", open: true, small: true,
    distance: "2.4 km", hours: "Open 24/7", extra: "Small bills", pin: [319, 175], tag: [306, 219],
    address: "Av. Revolución 1267, Mixcoac", walk: "9 min by car", where: "Ground floor, by the elevators", bills: "Bills $20–$500", busy: ["Usually quiet now", "Busy after 18:00"] },
  { id: "oasis", label: "Oasis", place: "Oasis Coyoacán", name: "Plata ATM · Oasis Coyoacán", owner: "Plata", cash: "None", status: "Opens at 8:00", open: false, small: true,
    distance: "4.8 km", extra: "Small bills", pin: [229, 389], tag: [225, 433],
    address: "Av. Universidad 1778, Coyoacán", walk: "18 min by car", where: "Parking level, gate 2", bills: "Bills $20–$500", busy: ["Closed now", "Opens at 8:00"] },
];

// Cash comes out only where the ATM is Plata's, open and not empty; elsewhere the card says why.
export const givesCash = atm => atm.owner === "Plata" && atm.open && atm.cash !== "None";

// The ATM in an event, as M6 and M26 read it (ADR-0055): id when the map sends it, `name` — the place, as on the M6 chip.
export const atmEvent = atm => ({ id: atm.id, name: atm.place, distance: atm.distance });

// The ATM a card shows: by id, else by place; with none chosen (a deep link) — Antara, as on the M3 frame.
export const atmOf = given => ATMS.find(atm => atm.id === given?.id) ?? ATMS.find(atm => atm.place === given?.name) ?? ATMS.find(atm => atm.id === "antara");
