// Admin pages are protected by Cloudflare Access on strokeworks.app. The project's
// *.pages.dev addresses are outside that protection, so admin paths there are sent
// to strokeworks.app, where Access asks for sign-in. _routes.json limits this function
// to the admin paths, so the rest of the site is served as plain static files.
const SITE = "https://strokeworks.app";

export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  if (url.hostname.endsWith(".pages.dev")) {
    return Response.redirect(SITE + url.pathname + url.search, 302);
  }
  return next();
}
