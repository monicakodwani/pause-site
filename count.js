// Counts one visit to one page with GoatCounter (goatcounter.com).
// Written for PAUSE in place of GoatCounter's own script, which also sends the
// ?query part of an address. In the atlases that holds what people search for.
// Sent: the page's path and title, and the outside page that linked here.
{
  const { host, to } = document.currentScript.dataset;
  const count = () => {
    const query = new URLSearchParams({ p: location.pathname, t: document.title, rnd: Math.random().toString(36).slice(2, 7) });
    try {
      const from = new URL(document.referrer);
      if (from.hostname !== host) query.set('r', from.origin + from.pathname);
    } catch { /* no referring page */ }
    navigator.sendBeacon(`${to}?${query}`);
  };
  // Never on a local copy, in someone else's frame, or for automated browsers.
  if (location.hostname === host && window === window.top && !navigator.webdriver) {
    if (document.visibilityState === 'visible') count();
    else document.addEventListener('visibilitychange', count, { once: true });
  }
}
