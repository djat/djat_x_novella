/** Cloudflare Pages gate: password landing before static portal (see wrangler.toml SITE_PASSWORD). */

const AUTH_COOKIE = "novella_portal_auth";
const AUTH_VALUE = "granted";
const MAX_AGE = 60 * 60 * 24 * 14; // 14 days

interface PagesContext {
  request: Request;
  next: () => Promise<Response>;
  env: { SITE_PASSWORD?: string };
}

function expectedPassword(env: PagesContext["env"]): string {
  return env.SITE_PASSWORD?.trim() || "ownyourownstory";
}

function hasAuthCookie(request: Request): boolean {
  const cookie = request.headers.get("Cookie") ?? "";
  return cookie.split(";").some((part) => {
    const [name, value] = part.trim().split("=");
    return name === AUTH_COOKIE && value === AUTH_VALUE;
  });
}

function authCookieHeader(): string {
  return `${AUTH_COOKIE}=${AUTH_VALUE}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${MAX_AGE}`;
}

function clearAuthCookieHeader(): string {
  return `${AUTH_COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`;
}

function loginPage(error?: string): Response {
  const errBlock = error
    ? `<p class="error" role="alert">${escapeHtml(error)}</p>`
    : "";
  const html = `<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="robots" content="noindex, nofollow" />
  <title>Sign in · Novella Developer Ecosystem</title>
  <link rel="icon" type="image/png" href="/favicon.png" />
  <style>
    @import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&display=swap");
    :root {
      color-scheme: light;
      --bg: #fafafa;
      --surface: #ffffff;
      --text: #0a0a0a;
      --muted: #737373;
      --border: #e5e5e5;
      --accent: #0077cc;
      --input-bg: #ffffff;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0; min-height: 100vh; display: grid; place-items: center;
      font-family: "DM Sans", system-ui, sans-serif; background: var(--bg); color: var(--text);
      background-image: radial-gradient(ellipse 80% 50% at 50% -20%, rgba(0,153,255,.08), transparent 70%);
    }
    .card {
      width: min(420px, calc(100vw - 2rem)); padding: 2rem 1.75rem 1.75rem;
      background: var(--surface); border: 1px solid var(--border); border-radius: 12px;
      box-shadow: 0 1px 3px rgba(0,0,0,.06);
    }
    .badge { display: inline-block; font-size: .75rem; letter-spacing: .06em; text-transform: uppercase; color: var(--muted); margin-bottom: .75rem; }
    h1 { margin: 0 0 .5rem; font-size: 1.35rem; font-weight: 700; }
    p.lead { margin: 0 0 1.5rem; color: var(--muted); font-size: .95rem; line-height: 1.5; }
    label { display: block; font-size: .85rem; margin-bottom: .35rem; color: var(--muted); }
    input[type=password] {
      width: 100%; padding: .65rem .75rem; border-radius: 8px; border: 1px solid var(--border);
      background: var(--input-bg); color: var(--text); font-size: 1rem;
    }
    input:focus { outline: 2px solid var(--accent); outline-offset: 1px; border-color: var(--accent); }
    button {
      margin-top: 1rem; width: 100%; padding: .7rem 1rem; border: none; border-radius: 8px;
      background: var(--accent); color: #fff; font-weight: 600; font-size: 1rem; cursor: pointer;
    }
    button:hover { filter: brightness(1.06); }
    .error { color: #c62828; font-size: .9rem; margin: 0 0 1rem; }
    .foot { margin-top: 1.25rem; font-size: .75rem; color: var(--muted); text-align: center; }
  </style>
</head>
<body>
  <main class="card">
    <p class="badge">Open Media Developer Ecosystem</p>
    <h1>Long story short</h1>
    <p class="lead">This preview portal is password-protected. Enter the shared passphrase to open the bundle-backed site.</p>
    ${errBlock}
    <form method="post" action="/">
      <label for="password">Password</label>
      <input id="password" name="password" type="password" autocomplete="current-password" required autofocus />
      <button type="submit">Continue</button>
    </form>
    <p class="foot">Novella · djat-novella-ecosystem-20260803</p>
  </main>
</body>
</html>`;
  return new Response(html, {
    status: error ? 401 : 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export const onRequest = async (context: PagesContext): Promise<Response> => {
  const url = new URL(context.request.url);

  if (url.pathname === "/logout") {
    return new Response(null, {
      status: 302,
      headers: {
        Location: "/",
        "Set-Cookie": clearAuthCookieHeader(),
      },
    });
  }

  if (context.request.method === "POST") {
    const form = await context.request.formData();
    const submitted = String(form.get("password") ?? "");
    if (submitted === expectedPassword(context.env)) {
      return new Response(null, {
        status: 302,
        headers: {
          Location: "/",
          "Set-Cookie": authCookieHeader(),
        },
      });
    }
    return loginPage("Incorrect password. Try again.");
  }

  if (hasAuthCookie(context.request)) {
    return context.next();
  }

  return loginPage();
};
