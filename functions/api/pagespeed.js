const JSON_HEADERS = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' };

function json(body, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: JSON_HEADERS });
}

function isPublicWebUrl(value) {
  let parsed;
  try { parsed = new URL(value); } catch { return false; }
  if (!['http:', 'https:'].includes(parsed.protocol) || parsed.username || parsed.password) return false;
  const host = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, '');
  if (host === 'localhost' || host.endsWith('.localhost') || host.endsWith('.local')) return false;
  if (/^(127\.|10\.|192\.168\.|169\.254\.|0\.)/.test(host)) return false;
  const match = host.match(/^172\.(\d+)\./);
  if (match && Number(match[1]) >= 16 && Number(match[1]) <= 31) return false;
  return host.includes('.') || host.includes(':');
}

export async function onRequestPost({ request, env }) {
  let body;
  try { body = await request.json(); } catch { return json({ code: 'INVALID_URL', message: 'Invalid request body' }, 400); }

  const url = typeof body.url === 'string' ? body.url.trim() : '';
  const strategy = body.strategy === 'desktop' ? 'desktop' : body.strategy === 'mobile' ? 'mobile' : null;
  if (!strategy || !isPublicWebUrl(url)) return json({ code: 'INVALID_URL', message: 'A valid public HTTP or HTTPS URL is required.' }, 400);
  const apiKey = env.PAGESPEED_API_KEY;
  if (!apiKey) {
    console.error('[PageSpeed] Missing PAGESPEED_API_KEY secret');
    return json({ code: 'API_KEY_MISSING', message: 'PageSpeed service is not configured.' }, 503);
  }

  const params = new URLSearchParams({ url, strategy, key: apiKey });
  for (const category of ['performance', 'accessibility', 'best-practices', 'seo']) params.append('category', category);

  let upstream;
  try {
    upstream = await fetch('https://www.googleapis.com/pagespeedonline/v5/runPagespeed?' + params.toString(), {
      signal: AbortSignal.timeout(85000)
    });
  } catch (error) {
    console.error('[PageSpeed] Google request failed', error?.name || 'network error');
    return json({ code: error?.name === 'TimeoutError' ? 'TIMEOUT' : 'GOOGLE_UNAVAILABLE', message: 'Google PageSpeed could not be reached.' }, 502);
  }

  const data = await upstream.json().catch(() => null);
  if (!upstream.ok) {
    const googleStatus = data?.error?.status || '';
    const googleMessage = data?.error?.message || '';
    console.error('[PageSpeed] Google API error', { httpStatus: upstream.status, status: googleStatus, message: googleMessage });
    if (upstream.status === 429 || /quota|rate.?limit/i.test(googleMessage)) {
      return json({ code: 'QUOTA_EXCEEDED', message: 'Google PageSpeed request quota exceeded.' }, 429);
    }
    if (upstream.status === 400 && /FAILED_DOCUMENT_REQUEST|NOT_HTML|PAGE_UNREACHABLE|DNS|failed to load|lighthouse/i.test(googleMessage + ' ' + googleStatus)) {
      return json({ code: 'WEBSITE_UNREACHABLE', message: 'Google Lighthouse could not load the target website.' }, 422);
    }
    if (upstream.status === 400 && /API_KEY_INVALID|keyInvalid/i.test(googleMessage + ' ' + googleStatus) || upstream.status === 403 && /API_KEY_INVALID|keyInvalid|API key not valid|requests from this referer|API_KEY_SERVICE_BLOCKED|API has not been used|accessNotConfigured/i.test(googleMessage + ' ' + googleStatus)) {
      return json({ code: 'API_KEY_INVALID', message: 'Google PageSpeed API key is invalid or not enabled.' }, 503);
    }
    if (upstream.status >= 500) return json({ code: 'GOOGLE_UNAVAILABLE', message: 'Google PageSpeed is temporarily unavailable.' }, 502);
    return json({ code: 'GOOGLE_API_ERROR', message: 'Google PageSpeed rejected the request.' }, 502);
  }

  if (!data?.lighthouseResult?.categories) {
    console.error('[PageSpeed] Unexpected Google response shape');
    return json({ code: 'INVALID_RESPONSE', message: 'Google returned an incomplete Lighthouse response.' }, 502);
  }
  return json(data);
}
