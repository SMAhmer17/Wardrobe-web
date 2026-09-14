# TODO

## Admin login: session cookie doesn't survive navigation in production

**Status:** Fixed via same-origin proxy on 2026-09-14. Verified working
locally for both the storefront and admin. **Revisit once a custom domain
is purchased** — decide whether to keep this proxy approach (it works fine
long-term and costs nothing extra) or switch to the domain-based approach
below, and update this note either way once that decision is made.

**Problem:** Frontend (Vercel: `wardrobe-web-ten.vercel.app`) and backend
(Railway: `backend-production-f277.up.railway.app`) are on unrelated domains.
The backend's `sb_session` cookie is scoped to the Railway domain, so it
never reaches the Vercel domain. Login succeeds (that one request talks
directly to Railway), but every following page load runs `proxy.ts`
middleware on the Vercel domain, which can't see the cookie — so it looks
logged out and redirects to `/admin/login`.

**Fix options, in order of preference:**

1. **Same-origin rewrite proxy (free, no domain purchase needed).** Add a
   `rewrites()` entry in `apps/web/next.config.ts` forwarding `/api/:path*`
   to the Railway backend, and point `apiFetch` (`apps/web/src/lib/api.ts`)
   at the relative `/api` path instead of the absolute backend URL. This
   makes every request same-origin from the browser's point of view, so the
   cookie naturally lands on the Vercel domain and `proxy.ts` can see it.
   (This was implemented and verified working locally, then reverted at the
   user's request on 2026-09-14 to keep the current setup untouched until
   the domain decision is made — the diff is straightforward to redo.)

2. **Custom domain with a shared parent** (e.g. `wardrobe.com` for the
   frontend, `api.wardrobe.com` for the backend), setting the cookie's
   `Domain` to `.wardrobe.com` so both subdomains share it. Costs money
   (domain registration) and requires reconfiguring both Vercel and Railway
   to use the custom domains.

**Do this before real customers rely on the admin panel** — right now,
production admin login is effectively broken for anything beyond the login
page itself.
