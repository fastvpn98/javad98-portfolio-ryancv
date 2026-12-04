/**
 * Static site Worker: serves the site's source folder through the ASSETS
 * binding, adds security headers, and redirects www.* to the apex host.
 */
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Canonical host: www -> apex
    if (url.hostname.startsWith('www.')) {
      url.hostname = url.hostname.slice(4);
      return Response.redirect(url.toString(), 301);
    }

    const res = await env.ASSETS.fetch(request);
    const headers = new Headers(res.headers);
    headers.set('x-content-type-options', 'nosniff');
    headers.set('referrer-policy', 'strict-origin-when-cross-origin');
    headers.set('x-frame-options', 'SAMEORIGIN');
    headers.set('permissions-policy', 'geolocation=(), microphone=(), camera=()');

    if (url.pathname.startsWith('/assets/')) {
      headers.set('cache-control', 'public, max-age=86400, must-revalidate');
    } else {
      headers.set('cache-control', 'public, max-age=0, must-revalidate');
    }

    return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
  }
};
