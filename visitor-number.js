(() => {
  const label = document.querySelector('.visitor-number');
  if (!label || location.origin !== 'https://phykai.github.io' || window.top !== window.self) return;
  if (/bot\b|crawler|spider|headless|lighthouse|pagespeed|preview/i.test(navigator.userAgent)) return;

  // Each browser keeps its assigned number. Only a first visit calls Abacus.
  const key = 'home-8876504425a54362';
  const storageKey = 'kai-visitor-' + key;
  const valid = n => Number.isSafeInteger(n) && n > 0;

  function show(n) {
    label.querySelector('b').textContent = n.toLocaleString('en-US');
    label.hidden = false;
  }

  async function assign() {
    // Check inside the lock so two tabs opened together share one number.
    const saved = Number(localStorage.getItem(storageKey));
    if (valid(saved)) return show(saved);
    if (document.visibilityState !== 'visible') return;

    // Skip counting if the browser cannot persist a number across reloads.
    localStorage.setItem(storageKey, '0');
    if (localStorage.getItem(storageKey) !== '0') return;

    // The corresponding /get/ endpoint reads the total without incrementing.
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      const response = await fetch('https://abacus.jasoncameron.dev/hit/phykai.github.io/' + key, {
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        cache: 'no-store',
        signal: controller.signal
      });
      if (!response.ok) return;
      const { value } = await response.json();
      if (!valid(value)) return;
      localStorage.setItem(storageKey, String(value));
      show(value);
    } finally {
      clearTimeout(timer);
    }
  }

  async function start() {
    if (document.prerendering || document.visibilityState !== 'visible') return;
    document.removeEventListener('visibilitychange', start);
    document.removeEventListener('prerenderingchange', start);
    try {
      if (navigator.locks) await navigator.locks.request(storageKey, assign);
      else await assign();
    } catch {
      // Storage or the counter may be unavailable. Leave the footer unchanged.
    }
  }
  document.addEventListener('visibilitychange', start);
  document.addEventListener('prerenderingchange', start);
  start();
})();
