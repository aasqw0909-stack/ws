export const config = { runtime: 'edge' };

const DEFAULT_HOSTS = ['pub-c6d3ea40ce2e4ba5a8c87149d5f5e284.r2.dev'];
const PASS_HEADERS = ['content-type', 'content-length', 'content-range', 'accept-ranges', 'etag', 'last-modified'];

function allowedHosts() {
  const extra = String(process.env.MEDIA_PROXY_HOSTS || '')
    .split(',')
    .map((host) => host.trim().toLowerCase())
    .filter(Boolean);
  return DEFAULT_HOSTS.concat(extra);
}

export default async function handler(request) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response('Method not allowed', { status: 405, headers: { Allow: 'GET, HEAD' } });
  }

  let target;
  try {
    target = new URL(new URL(request.url).searchParams.get('url'));
  } catch (error) {
    return new Response('Invalid url', { status: 400 });
  }

  if (target.protocol !== 'https:' || !allowedHosts().includes(target.hostname.toLowerCase())) {
    return new Response('Host not allowed', { status: 403 });
  }

  const upstreamHeaders = new Headers();
  const range = request.headers.get('range');
  if (range) upstreamHeaders.set('range', range);
  const ifRange = request.headers.get('if-range');
  if (ifRange) upstreamHeaders.set('if-range', ifRange);

  let upstream;
  try {
    upstream = await fetch(target.href, { method: request.method, headers: upstreamHeaders, redirect: 'manual' });
  } catch (error) {
    return new Response('Upstream unavailable', { status: 502 });
  }

  if (upstream.status >= 300 && upstream.status < 400) {
    return new Response('Unexpected redirect', { status: 502 });
  }

  const headers = new Headers();
  PASS_HEADERS.forEach((name) => {
    const value = upstream.headers.get(name);
    if (value) headers.set(name, value);
  });
  if (upstream.headers.get('content-encoding')) headers.delete('content-length');
  headers.set('cache-control', upstream.ok ? 'public, max-age=3600' : 'no-store');

  return new Response(upstream.body, { status: upstream.status, headers });
}
