// Only the public tracking endpoint and site number belong in the static site.
export function matomoConfig(endpoint = '', siteId = '', privacyUrl = '') {
  if (!endpoint && !siteId && !privacyUrl) return null;
  const invalid = () => new Error('Set a public HTTPS Matomo tracking URL, site ID and privacy URL together.');
  if (!/^[1-9]\d{0,8}$/.test(siteId)) throw invalid();
  function publicUrl(value) {
    let url;
    try { url = new URL(value); } catch { throw invalid(); }
    if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash) throw invalid();
    return url;
  }
  const tracker = publicUrl(endpoint);
  if (!tracker.pathname.endsWith('/matomo.php')) throw invalid();
  return { endpoint: tracker.href, siteId, privacyUrl: publicUrl(privacyUrl).href };
}

export function trackPageViews(win, config) {
  const { document, location } = win;
  const base = 'https://tongji.mmoke.com/';
  let configured = false;
  let frame;

  function track() {
    if (config?.endpoint && config.site) {
      void reportPageView(config.endpoint, config.site, location);
      return;
    }

    // Matomo consumes the queue when it loads and replaces it with its own dispatcher.
    const queue = win._paq = win._paq || [];
    if (!configured) {
      queue.push(['setTrackerUrl', base + 'matomo.php']);
      queue.push(['setSiteId', '13']);
      queue.push(['disableCookies']);
      queue.push(['setReferrerUrl', '']);
      queue.push(['setLinkTrackingTimer', 0]);
      queue.push(['enableLinkTracking']);
      configured = true;
    }
    queue.push(['setCustomUrl', location.origin + location.pathname]);
    queue.push(['trackPageView']);

    if (document.getElementById('matomo-tracker')) return;
    const script = document.createElement('script');
    script.id = 'matomo-tracker';
    script.async = true;
    script.fetchPriority = 'low';
    script.referrerPolicy = 'no-referrer';
    script.src = base + 'matomo.js';
    script.onerror = () => script.remove();
    document.head.appendChild(script);
  }

  // pageshow follows load on a new document and fires again on a back/forward
  // cache restore. Give the styled page a paint before contacting Matomo.
  win.addEventListener('pageshow', () => {
    frame = win.requestAnimationFrame(() => {
      frame = win.requestAnimationFrame(track);
    });
  });
  win.addEventListener('pagehide', () => win.cancelAnimationFrame(frame));
}

// Pass the canonical page only. The server sees the connection IP itself.
// No tracker JS, tracking cookies, visitor ID, query string, fragment or referrer.
async function reportPageView(endpoint, siteId, location) {
  const path = /^\/(?:zh\/)?(?:(?:projects|research)\/(?:[a-z][a-z0-9-]{0,62}\/)?)?$/.test(location.pathname)
    ? location.pathname : '/404.html';
  const body = new URLSearchParams({
    idsite: siteId, rec: '1', send_image: '0',
    url: location.origin + path, action_name: path,
  });
  try {
    await fetch(endpoint, {
      method: 'POST', body, credentials: 'omit', referrerPolicy: 'no-referrer',
      redirect: 'error', keepalive: true, cache: 'no-store', mode: 'cors',
      signal: AbortSignal.timeout?.(5000),
    });
  } catch { /* Analytics failures must not interrupt navigation. */ }
}
