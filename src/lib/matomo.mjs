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

// Pass the canonical page only. The server sees the connection IP itself.
// No tracker JS, tracking cookies, visitor ID, query string, fragment or referrer.
export async function reportEntry(endpoint, siteId, location) {
  const path = /^\/(?:zh\/)?(?:(?:projects|research)\/(?:[a-z][a-z0-9-]{0,62}\/)?)?$/.test(location.pathname)
    ? location.pathname : '/404.html';
  const body = new URLSearchParams({
    idsite: siteId, rec: '1', new_visit: '1', send_image: '0',
    url: location.origin + path, action_name: path,
  });
  try {
    await fetch(endpoint, {
      method: 'POST', body, credentials: 'omit', referrerPolicy: 'no-referrer',
      redirect: 'error', keepalive: true, cache: 'no-store', mode: 'cors',
      signal: AbortSignal.timeout?.(5000),
    });
  } catch { /* The private log must never interrupt the public counter. */ }
}
