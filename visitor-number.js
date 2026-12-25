(() => {
  const label = document.querySelector('.visitor-number');
  if (!label || location.origin !== 'https://phykai.github.io' || window.top !== window.self) return;

  const key = 'home-8876504425a54362';
  const storageKey = 'kai-visitor-' + key;
  const valid = n => Number.isSafeInteger(n) && n > 0;
  const visible = () => !document.prerendering && document.visibilityState === 'visible' && navigator.onLine;
  const automated = /bot\b|crawler|spider|headless|lighthouse|pagespeed|preview/i.test(navigator.userAgent);
  let checked = false;
  let busy = false;
  let lastRead = 0;
  let nearFooter = !('IntersectionObserver' in window);

  // Old positive visitor numbers are receipts, never the total. Claim the first
  // visit before sending it so concurrent tabs and fast reloads do not replay it.
  function claimVisit() {
    if (!visible() || automated) return false;
    try {
      if (valid(Number(localStorage.getItem(storageKey)))) return false;
      localStorage.setItem(storageKey, '1');
      return localStorage.getItem(storageKey) === '1';
    } catch {
      // Without persistent storage, just read the total.
      return false;
    }
  }

  async function refresh() {
    if (busy || !visible()) return;
    busy = true;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      let first = false;
      if (!checked) {
        first = navigator.locks ? await navigator.locks.request(storageKey, claimVisit) : claimVisit();
        if (!first && !visible()) return;
        checked = true;
      }

      // /hit increments and returns the total. Every other request is read-only.
      const action = first ? 'hit' : 'get';
      const response = await fetch(`https://abacus.jasoncameron.dev/${action}/phykai.github.io/${key}`, {
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        cache: 'no-store',
        signal: controller.signal
      });
      if (!response.ok) {
        // A rate-limited hit was rejected. Allow a new attempt on a later visit.
        if (first && response.status === 429) localStorage.removeItem(storageKey);
        return;
      }
      const { value } = await response.json();
      if (!valid(value)) return;
      label.querySelector('b').textContent = value.toLocaleString('en-US');
      label.hidden = false;
      lastRead = Date.now();
    } catch {
      // Keep the last confirmed total. A lost response must not trigger another hit.
    } finally {
      clearTimeout(timer);
      busy = false;
    }
  }

  // Update when returning to Home, and while the visitor is reading the footer.
  document.addEventListener('visibilitychange', refresh);
  document.addEventListener('prerenderingchange', refresh);
  window.addEventListener('online', refresh);
  window.addEventListener('pageshow', event => { if (event.persisted) refresh(); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      nearFooter = entry.isIntersecting;
      if (nearFooter && Date.now() - lastRead > 5000) refresh();
    }, { rootMargin: '160px' }).observe(label.closest('footer'));
  }
  setInterval(() => { if (nearFooter) refresh(); }, 30000);
  refresh();
})();
