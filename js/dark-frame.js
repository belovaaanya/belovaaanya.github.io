// The QR prototype follows the visitor's system theme; the site is dark only, so its light rules are switched off.
export function darkenFrame(frame) {
  for (const sheet of frame.contentDocument.styleSheets) {
    try {
      for (const rule of sheet.cssRules)
        if (rule.media?.mediaText.includes("prefers-color-scheme: light")) rule.media.mediaText = "not all";
    } catch (e) {} // a stylesheet that failed to load has no readable rules
  }
  frame.classList.add("is-ready");
}
