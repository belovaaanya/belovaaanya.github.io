// Every scenario of the prototype: the one file to edit when a step, fork or note changes.
// Format and rules: `prototype/README.md` → «Прототип по сценариям» and ADR-0029.

// The ATM is a live app beside the phone (ADR-0058): with a live QR A1 starts the scan, Cancel on A3 or A14 ends the session with the QR active (C-34), Text me a code goes to bank-code.
const ATM_SCANS = { atm: { "scan.started": "happy/S9a" } };
// The code typed on A5 over A14 carries on to the cash (ADR-0074).
const ATM_WAITS_CODE = { atm: { "session.cancelled": "happy/S9", "code.entered": "happy/S12" } };
// Where the ATM acts, M76 still has its own Cancel QR (the same M20 sheet as on S7) and its close, which leaves for Home with the QR.
const PHONE_CANCELS = { phone: { "qr.cancel": "cancel/Q0", "ticket.closed": "happy/S8" } };
// The close (×) of a screen with a live QR behind it leaves for Home with the QR (ADR-0055, ADR-0057: a close always navigates).
const CLOSE_TO_QR = { "home.opened": "happy/S8" };
// The close of a finished flow starts the scenario over.
// The close of M77 folds the request back to M76; the session waits for the end of the window (C-34).
const FOLD_REQUEST = { "confirm.collapsed": "request-folded/R1" };
const CLOSE_TO_HOME = { "home.opened": "happy/S1" };
const ATM_CONFIRMS = { atm: { "session.cancelled": "happy/S9", "code.requested": "bank-code/K1" } };

export default {
  start: "happy",
  // The ATM stands on the stage all session; where a step shows no ATM screen it waits on A1, live (ADR-0058).
  // A phone that opens its QR while the ATM stands on a session screen goes to M76 beside that screen, not to S9: the ATM keeps its own buttons there (ADR-0073).
  atm: { idle: "a1-home", beside: { "a3-confirm-on-phone": "request-folded/R1", "a14-code-wait": "code-qr/Y1", "a15-not-confirmed": "locked-qr/Y2", "a8-checking": "checking-qr/Y3" } },
  phases: [
    { id: "find", title: "Find" },
    { id: "create", title: "Create QR" },
    { id: "wait", title: "Waiting" },
    { id: "atm", title: "At the ATM" },
    { id: "after", title: "After" },
  ],
  scenarios: [
    {
      id: "happy",
      title: "Happy path",
      steps: [
        // `entry` is the start picker's line (ADR-0060): the start step and each way in from it, the map's «Start».
        { id: "S1", phase: "find", title: "Home · M1", screens: { phone: "m1-home" }, enter: "fade", entry: "Tap Create QR",
          note: "Cash sits on Home, right next to the money. A tap opens the amount.", tag: "ADR-0054", done: "cash.opened",
          on: { "tab.opened": "payments-card/E3" },
          forks: [{ label: "Home after launch", to: "home-after-launch", hidden: true, entry: "Get cash on the Cuenta card" },
            { label: "From the account", to: "from-account", hidden: true, on: "account.opened", entry: "Cash QR withdrawal on Cuenta" },
            { label: "Payments tab", to: "payments-card", hidden: true, entry: "The Cash card in Payments" },
            { label: "Payments search", to: "payments-search", hidden: true, entry: "Search for cash" },
            { label: "ATM map", to: "atm-map", hidden: true, entry: "Pick the ATM first" },
            { label: "Several QRs", to: "several-qrs", hidden: true, entry: "Home with two live QRs" }] },
        { id: "S5", phase: "create", title: "Amount · M6", screens: { phone: "m6-amount" },
          note: "Hundreds only, capped by balance plus fee.", tag: "C-08", done: "qr.requested",
          forks: [{ label: "From Cuenta", to: "choose-account", hidden: true, on: "account.change" },
            { label: "Crédito", to: "credito", hidden: true, on: "consent.needed" }] },
        { id: "S6", phase: "create", title: "Creating your QR · M19", screens: { phone: "m19-creating" }, enter: "fade",
          note: "Every Create QR waits for the answer here. No percent, no second hold.", tag: "C-12", done: "qr.created" },
        { id: "S7", phase: "create", title: "Your QR · M76", screens: { phone: "m8-qr-ticket" }, enter: "fade",
          note: "The QR is ready, live for 24 hours.", tag: "qr-lifecycle", done: "ticket.closed",
          forks: [{ label: "Cancel QR", to: "cancel", on: "qr.cancel" }], by: ATM_SCANS },
        { id: "S8", phase: "wait", title: "Home with QR · M9", screens: { phone: "m9-home-qr" },
          note: "A live QR takes the widget's spot, timer on.", tag: "ADR-0016", done: "qr.opened",
          forks: [{ label: "Phone locked", to: "lock-screen" }, { label: "On the account", to: "account-qr", on: "account.qr.opened" }],
          on: { "account.opened": "from-account/E1", "tab.opened": "payments-card/E3" }, by: ATM_SCANS },
        { id: "S9", phase: "atm", title: "No card? Use QR · M76, A1", screens: { phone: "m8-qr-ticket", atm: "a1-home" }, enter: "fade", act: "atm",
          note: "Tap No card? Use QR. That is all the ATM needs.", tag: "entry-points", done: "scan.started", by: PHONE_CANCELS },
        { id: "S9a", phase: "atm", title: "Show your QR · M76, A2", screens: { phone: "m8-qr-ticket", atm: "a2-show-qr" }, act: "atm",
          note: "The ATM reads the QR. Cash waits for the owner.", tag: "ADR-0003", done: "qr.scanned", by: PHONE_CANCELS },
        { id: "S10", phase: "atm", title: "Request on the phone · M77, A3", screens: { phone: "m13-confirm", atm: "a3-confirm-on-phone" }, enter: "fade",
          note: "Only the phone that made the QR can say yes.", tag: "ADR-0003", done: "confirm.opened", given: { request: "new", biometry: "face" },
          forks: [{ label: "It wasn't me", to: "not-me", on: "withdrawal.declined", hidden: true }, { label: "Fold the request", to: "request-folded", hidden: true, on: "confirm.collapsed" }], by: ATM_CONFIRMS },
        // The phone sets the method (ADR-0020): Face ID here, as on the board's iPhone; Touch ID and no biometrics are forks.
        { id: "S11", phase: "atm", title: "Biometrics · M77", screens: { phone: "m13-confirm", atm: "a3-confirm-on-phone" },
          note: "Amount and account up front, then Face ID.", tag: "C-34", done: "withdrawal.confirmed", given: { request: "open", biometry: "face" }, on: { "withdrawal.declined": "not-me/W1", ...FOLD_REQUEST },
          ok: "Recognised", forks: [{ label: "Not recognised", to: "bio-retry" }, { label: "Touch ID", to: "touch-id" }, { label: "No biometrics", to: "bank-code" }], by: ATM_CONFIRMS },
        { id: "S12", phase: "atm", title: "Take your cash · A4", screens: { atm: "a4-take-cash" },
          note: "Cash is out. Grab it before the slot takes it back.", tag: "C-39", done: "cash.taken", given: { request: "confirmed" },
          ok: "Cash taken", forks: [{ label: "Cash not taken", to: "not-taken" }] },
        { id: "S13", phase: "after", title: "Success · M14", screens: { phone: "m14-success" },
          note: "Done only once the ATM confirms the payout.", tag: "ADR-0008", on: { "home.opened": "happy/S1" } },
      ],
      end: "Cash withdrawn, receipt in the app",
    },
    {
      id: "atm-map",
      title: "From the ATM map",
      steps: [
        { id: "S2", title: "ATM map · M2", screens: { phone: "m2-map" },
          note: "Already on the map: pick the ATM first.", tag: "ADR-0054", done: "atm.selected", on: { "amount.opened": "happy/S5" } },
        { id: "S3", title: "ATM card · M3", screens: { phone: "m3-atm-card" }, enter: "up",
          note: "Live cash status, so nobody walks to an empty ATM.", tag: "C-03", done: "atm.picked" },
      ],
      rejoin: { scenario: "happy", step: "S5" },
    },
    {
      id: "choose-account",
      title: "Another account",
      steps: [
        { id: "S4", title: "Choose account · M4", screens: { phone: "m4-account" }, enter: "up",
          note: "Only from the pill on the amount. Crédito asks for consent at Create QR.", tag: "ADR-0054", done: "account.picked" },
      ],
      rejoin: { scenario: "happy", step: "S5" },
    },
    {
      id: "from-account",
      title: "From the account",
      steps: [
        { id: "E1", title: "Cuenta · M40", screens: { phone: "m40-account" },
          note: "Account first: the account is set, only the amount is left.", tag: "entry-points", done: "cash.opened" },
      ],
      rejoin: { scenario: "happy", step: "S5" },
    },
    {
      id: "home-after-launch",
      title: "Home after launch",
      steps: [
        { id: "E2", title: "Home after launch · M1b", screens: { phone: "m1b-home" },
          note: "The widget is gone from Home; the Cuenta card keeps a Get cash row.", tag: "entry-points", done: "cash.opened",
          on: { "tab.opened": "payments-card/E3" } },
      ],
      rejoin: { scenario: "happy", step: "S5" },
    },
    {
      id: "payments-card",
      title: "Payments tab",
      steps: [
        { id: "E3", title: "Payments · M35", screens: { phone: "m35-payments-cash" }, enter: "fade",
          note: "The same Cash card sits in Payments. A tap opens the amount.", tag: "ADR-0054", done: "cash.opened",
          on: { "tab.opened": "happy/S1", "search.opened": "payments-search/E4" } },
      ],
      rejoin: { scenario: "happy", step: "S5" },
    },
    {
      id: "payments-search",
      title: "Payments search",
      steps: [
        { id: "E4", title: "Search in Payments · M26", screens: { phone: "m26-payments-search" },
          note: "Cash is the first result and opens the amount. The ATM result opens its card.", tag: "ADR-0054", done: "cash.opened",
          on: { "atm.selected": "atm-map/S3", "search.cancelled": "payments-card/E3", "tab.opened": "happy/S1" }, closes: ["search.cancelled"] },
      ],
      rejoin: { scenario: "happy", step: "S5" },
    },
    {
      id: "account-qr",
      title: "QR on the account",
      steps: [
        { id: "U1", title: "Cuenta with QR · M12", screens: { phone: "m12-account-qr" },
          note: "The account shows its own QR: one per account.", tag: "ADR-0016", done: "qr.opened", by: ATM_SCANS },
      ],
      rejoin: { scenario: "happy", step: "S9" },
    },
    {
      id: "several-qrs",
      title: "Several active QRs",
      steps: [
        { id: "V1", title: "Home with two QRs · M36", screens: { phone: "m36-home-qrs" },
          note: "One stacked card for both QRs: the one that expires first is named.", tag: "ADR-0016", done: "qr.list.opened",
          given: { account: "Cuenta", amount: 1000 }, by: ATM_SCANS },
        { id: "V2", title: "Your withdrawal QRs · M37", screens: { phone: "m37-cash-hub" }, enter: "up",
          note: "A sheet over Home lists every live QR, the first to expire first, and the ATMs. A card opens its ticket, an ATM its card.", tag: "ADR-0016", done: "qr.opened",
          on: { "amount.opened": "happy/S5" }, forks: [{ label: "ATM card", to: "several-qrs-atm", on: "atm.selected", hidden: true }], by: ATM_SCANS },
        { id: "V3", title: "Your QR · M76", screens: { phone: "m8-qr-ticket" }, enter: "fade",
          note: "Each QR has its own ticket and its own timer. The close goes back to Home.", tag: "ADR-0016",
          on: { "ticket.closed": "several-qrs/V1", "qr.cancel": "cancel/Q0" }, by: ATM_SCANS },
      ],
      end: "Two live QRs, a ticket for each",
    },
    {
      id: "several-qrs-atm",
      title: "ATM from the Cash hub",
      steps: [
        { id: "V4", title: "ATM card · M3", screens: { phone: "m3-atm-card" }, enter: "up",
          note: "A row in the sheet opens the same ATM card over the map. Back returns to the sheet; two QRs stay live.", tag: "ADR-0016", done: "atm.picked" },
        { id: "V5", title: "Amount · M6", screens: { phone: "m6-amount" },
          note: "The same create-QR steps as from the ATM map. The new QR is the third.", tag: "ADR-0016", done: "qr.requested",
          on: { "account.change": "choose-account/S4", "consent.needed": "credito/C1" } },
        { id: "V6", title: "Creating your QR · M19", screens: { phone: "m19-creating" }, enter: "fade",
          note: "The same wait as on the happy path. The new QR is the third.", tag: "C-12", done: "qr.created" },
      ],
      rejoin: { scenario: "several-qrs", step: "V3" },
    },
    {
      id: "lock-screen",
      title: "Phone locked",
      steps: [
        { id: "S8a", title: "Going to the ATM · M10", screens: { phone: "m10-live-activity" }, enter: "fade",
          note: "Phone locked, the QR still waits on the lock screen.", tag: "ADR-0009", done: "qr.opened", by: ATM_SCANS },
      ],
      rejoin: { scenario: "happy", step: "S9" },
    },
    {
      id: "cancel",
      title: "Cancel QR",
      steps: [
        { id: "Q0", title: "Cancel this QR? · M20", screens: { phone: "m20-cancel-confirm" }, enter: "up",
          note: "One more tap. Once Plata lets go of the hold, there is no undo.", tag: "mockups", done: "cancel.confirmed" },
        { id: "Q1", title: "Cancelling · M78", screens: { phone: "m78-cancelling" }, enter: "fade",
          note: "Not cancelled until Plata says so.", tag: "ADR-0008", done: "qr.cancelled", on: { "home.opened": "happy/S1" } },
        { id: "Q2", title: "QR cancelled · M22", screens: { phone: "m22-cancelled" }, enter: "fade",
          note: "Plata said yes. The hold is gone, a new QR is one tap away.", tag: "qr-lifecycle",
          on: { "amount.opened": "happy/S5", "home.opened": "happy/S1" }, restarts: ["amount.opened"] },
      ],
      end: "QR cancelled, hold released",
    },
    {
      id: "credito",
      title: "Crédito · cash advance",
      steps: [
        { id: "C1", title: "Cash advance · M5", screens: { phone: "m5-cash-advance" }, enter: "up",
          note: "At Create QR, once the amount is known: fee and interest up front, then a clear yes.", tag: "ADR-0054", done: "consent.answered",
          given: { account: "Crédito" } },
      ],
      rejoin: { scenario: "happy", step: "S6" },
    },
    {
      id: "not-me",
      title: "It wasn't me",
      steps: [
        { id: "W1", title: "We stopped it · M16", screens: { phone: "m16-stopped" },
          note: "Not the owner? The QR is blocked on the spot.", tag: "C-21",
          on: { "amount.opened": "happy/S5" }, restarts: ["amount.opened"] },
      ],
      end: "QR blocked, hold released",
    },
    {
      id: "request-folded",
      title: "Request folded",
      steps: [
        { id: "R1", title: "QR with a request · M76, A3", screens: { phone: "m8-qr-ticket", atm: "a3-confirm-on-phone" }, enter: "fade",
          note: "The × only folds the request. The ATM keeps waiting, Cancel QR still works.", tag: "C-34", on: PHONE_CANCELS.phone, by: ATM_CONFIRMS },
      ],
      rejoin: { scenario: "happy", step: "S10" },
    },
    {
      id: "bio-retry",
      title: "Face ID not recognised",
      steps: [
        { id: "F1", title: "Try again · M77", screens: { phone: "m13-confirm", atm: "a3-confirm-on-phone" }, given: { biometricsMiss: true },
          note: "Try again in the same window. No code as a way around.", tag: "C-45", done: "withdrawal.confirmed", ok: "Recognised", on: { "withdrawal.declined": "not-me/W1", ...FOLD_REQUEST }, by: ATM_CONFIRMS },
      ],
      rejoin: { scenario: "happy", step: "S12" },
    },
    {
      id: "touch-id",
      title: "Touch ID",
      steps: [
        { id: "B1", title: "Confirm with Touch ID · M77", screens: { phone: "m13-confirm", atm: "a3-confirm-on-phone" }, given: { request: "open", biometry: "touch" },
          note: "iPhone with Touch ID: the same request, the words say Touch ID.", tag: "C-43", done: "withdrawal.confirmed", on: { "withdrawal.declined": "not-me/W1", ...FOLD_REQUEST },
          ok: "Recognised", forks: [{ label: "Not recognised", to: "touch-retry" }], by: ATM_CONFIRMS },
      ],
      rejoin: { scenario: "happy", step: "S12" },
    },
    {
      id: "touch-retry",
      title: "Touch ID not recognised",
      steps: [
        { id: "B2", title: "Try again · M77", screens: { phone: "m13-confirm", atm: "a3-confirm-on-phone" }, given: { biometricsMiss: true },
          note: "Try again in the same window. No code as a way around.", tag: "C-45", done: "withdrawal.confirmed", ok: "Recognised", on: { "withdrawal.declined": "not-me/W1", ...FOLD_REQUEST }, by: ATM_CONFIRMS },
      ],
      rejoin: { scenario: "happy", step: "S12" },
    },
    {
      id: "bank-code",
      title: "Code from the bank",
      steps: [
        { id: "K1", title: "Enter the code · M53, A14", screens: { phone: "m53-bank-code", atm: "a14-code-wait" }, given: { request: "open" },
          note: "No trusted biometrics: a code from the bank, two minutes.", tag: "C-44", done: "code.entered", ok: "Code accepted",
          forks: [{ label: "Wrong code", to: "wrong-code", on: "code.rejected" }, { label: "QR on the phone", to: "code-qr", hidden: true }], on: CLOSE_TO_QR, by: ATM_WAITS_CODE },
      ],
      rejoin: { scenario: "happy", step: "S12" },
    },
    {
      id: "wrong-code",
      title: "Wrong code",
      steps: [
        { id: "X1", title: "Code doesn't match · M55", screens: { phone: "m55-wrong-code", atm: "a14-code-wait" }, given: { request: "open" },
          note: "Two attempts left, same window.", tag: "C-53", done: "code.resent",
          forks: [{ label: "Third miss", to: "code-locked", on: "code.locked" }], on: CLOSE_TO_QR, by: ATM_WAITS_CODE },
      ],
      rejoin: { scenario: "bank-code", step: "K1" },
    },
    {
      id: "code-locked",
      title: "Three wrong codes",
      steps: [
        { id: "Z1", title: "Not confirmed · M56, A15", screens: { phone: "m56-not-confirmed", atm: "a15-not-confirmed" },
          note: "Three misses close the session. The QR stays live.", tag: "C-53", done: "qr.shown", on: CLOSE_TO_QR, by: ATM_SCANS,
          forks: [{ label: "QR on the phone", to: "locked-qr", hidden: true }] },
      ],
      // Show my QR goes back to M76 to scan again (mockups.md → M56).
      rejoin: { scenario: "happy", step: "S9" },
    },
    {
      id: "not-taken",
      title: "Cash not taken",
      steps: [
        { id: "T1", title: "Checking · A8, M23", screens: { phone: "m23-checking", atm: "a8-checking" },
          note: "Cash goes back in. A check first, no promises yet.", tag: "C-39", on: CLOSE_TO_HOME,
          forks: [{ label: "QR on the phone", to: "checking-qr", hidden: true }] },
        { id: "T2", title: "Refund in progress · M24", screens: { phone: "m24-refund" },
          note: "Check done: the money heads back to the account.", tag: "C-39", on: CLOSE_TO_HOME },
        { id: "T3", title: "Refunded · M25", screens: { phone: "m25-refunded" },
          note: "Back in the account, receipt updated.", tag: "C-39", on: CLOSE_TO_HOME },
      ],
      end: "Money back on Cuenta",
    },
    // M76 beside the ATM's session screen (atm.beside): the phone acts, the ATM keeps its own edges.
    {
      id: "code-qr",
      title: "QR during the code",
      steps: [
        { id: "Y1", title: "Your QR · M76, A14", screens: { phone: "m8-qr-ticket", atm: "a14-code-wait" }, enter: "fade", given: { request: "open" },
          note: "The ATM keeps waiting for the code. The QR is still there.", tag: "ADR-0073", on: PHONE_CANCELS.phone, by: ATM_WAITS_CODE },
      ],
      rejoin: { scenario: "bank-code", step: "K1" },
    },
    {
      id: "locked-qr",
      title: "QR after three wrong codes",
      steps: [
        { id: "Y2", title: "Your QR · M76, A15", screens: { phone: "m8-qr-ticket", atm: "a15-not-confirmed" }, enter: "fade",
          note: "The ATM still shows its notice. Exit, then scan again.", tag: "ADR-0073", on: PHONE_CANCELS.phone, by: ATM_SCANS },
      ],
      rejoin: { scenario: "happy", step: "S9" },
    },
    {
      id: "checking-qr",
      title: "QR while the ATM checks",
      steps: [
        { id: "Y3", title: "Your QR · M76, A8", screens: { phone: "m8-qr-ticket", atm: "a8-checking" }, enter: "fade",
          note: "The ATM is still checking. Exit, then scan again.", tag: "ADR-0073", on: PHONE_CANCELS.phone, by: ATM_SCANS },
      ],
      rejoin: { scenario: "happy", step: "S9" },
    },
  ],
};
