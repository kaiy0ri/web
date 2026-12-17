// Old domain, and www of the new one -> new domain. Pure function so it can be unit-tested without a Worker runtime.
const OLD_HOSTS = new Set(["kamllistos.com", "www.kamllistos.com", "www.kaiyori.dev"]);

// Returns a redirect to the same path and query on `target`, or null when the host is not an old one.
// GET/HEAD get 301. Other methods get 308 so API clients keep the method and body.
export function redirectOldDomain(req: Request, target: string): Response | null {
  const url = new URL(req.url);
  if (!OLD_HOSTS.has(url.hostname.toLowerCase())) return null;
  const status = req.method === "GET" || req.method === "HEAD" ? 301 : 308;
  return Response.redirect(`${target}${url.pathname}${url.search}`, status);
}

// Plain-HTTP request -> same URL over HTTPS (Cloudflare "Always Use HTTPS" is not enabled on the zone). Null when already HTTPS.
export function redirectInsecure(req: Request): Response | null {
  const url = new URL(req.url);
  if (url.protocol !== "http:") return null;
  url.protocol = "https:";
  const status = req.method === "GET" || req.method === "HEAD" ? 301 : 308;
  return Response.redirect(url.toString(), status);
}
