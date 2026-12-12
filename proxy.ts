// Temporary: serve a "coming soon" page on every URL while the site is down.
// To bring the site back, delete this file (or revert its commit) and push.

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Jonathan Munan | Coming soon</title>
<link rel="icon" href="/favicon.ico">
<style>
  html, body { height: 100%; margin: 0; }
  body {
    display: flex; align-items: center; justify-content: center;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
    background: #fafaf9; color: #1c1917; text-align: center; padding: 24px; box-sizing: border-box;
  }
  h1 { font-size: 2rem; font-weight: 600; margin: 0 0 8px; }
  p { margin: 4px 0; color: #57534e; line-height: 1.5; }
  .soon { margin: 20px 0 24px; font-size: 1.125rem; color: #1c1917; }
  a { color: #1c1917; }
</style>
</head>
<body>
  <main>
    <h1>Jonathan Munan</h1>
    <p>Real estate agent with CIR Realty in Calgary</p>
    <p class="soon">New website coming soon.</p>
    <p><a href="tel:+15873169086">(587) 316-9086</a></p>
    <p><a href="mailto:hello@jonathanmunan.com">hello@jonathanmunan.com</a></p>
  </main>
</body>
</html>`;

export function proxy() {
  return new Response(html, {
    status: 503,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "retry-after": "86400",
      "cache-control": "no-store",
    },
  });
}

export const config = {
  matcher: ["/((?!_next/|favicon.ico|google[a-z0-9]+\\.html).*)"],
};
