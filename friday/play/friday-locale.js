// A link has priority. Only an explicit choice sticks across visits.
const FridayLocale = (() => {
  const valid = value => value === 'ru' || value === 'en';
  const key = 'friday-language';
  function remember(value) {
    if (!valid(value)) return;
    try { localStorage.setItem(key, value); } catch {}
  }
  const link = new URLSearchParams(location.search).get('lang');
  if (valid(link) && window === window.top) remember(link);
  let choice;
  try { choice = localStorage.getItem(key); } catch {}
  const device = navigator.language || navigator.languages?.[0] || '';
  const lang = valid(link) ? link : valid(choice) ? choice : /^ru(?:[-_]|$)/i.test(device) ? 'ru' : 'en';
  document.documentElement.lang = lang;
  return {lang, remember};
})();
