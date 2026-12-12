// Temporary: serve a "coming soon" page on every URL while the site is down.
// To bring the site back, delete this file (or revert its commit) and push.

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Coming soon</title>
<link rel="icon" href="/favicon.ico">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@1,400&family=Inter:wght@400&display=swap" rel="stylesheet">
<style>
  html, body { height: 100%; margin: 0; }
  body {
    display: flex; align-items: center; justify-content: center;
    background: #fafaf9; color: #1c1917; text-align: center; padding: 24px; box-sizing: border-box;
    font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
  }
  h1 {
    font-family: "Cormorant Garamond", Georgia, serif; font-style: italic; font-weight: 400;
    font-size: clamp(3rem, 10vw, 5.5rem); margin: 0 0 28px; letter-spacing: 0.01em;
  }
  p { margin: 6px 0; font-size: 0.95rem; letter-spacing: 0.04em; }
  a { color: #57534e; text-decoration: none; }
  a:hover { color: #1c1917; }
</style>
</head>
<body>
  <main>
    <h1>Coming soon</h1>
    <p><a href="tel:+14038210289">(403) 821-0289</a></p>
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
