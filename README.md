# Dolf Technologies website

The redesigned homepage, built with Next.js 16 (App Router) and React 19.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
```

Production:

```bash
npm run build
npm start
```

Node.js 20.9 or newer is required (22 recommended, see `.nvmrc`).
Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to the live address.

## Pages

`/` home, `/capabilities`, `/solutions` (+ 6 case pages), `/products` (+ AI Expert, Naahel LMS, MateenX),
`/advisory`, `/blog` (+ 5 articles), `/about`, `/clients` (47 logos by sector), `/partners`, `/careers`,
`/contact`, `/privacy`, plus `sitemap.xml`, `robots.txt` and a 404 page.
Old addresses such as `/en/about` and `/case-studies` redirect permanently to the new ones.

## Structure

The site is built on a small design system; see **DESIGN-SYSTEM.md** for tokens, components, section patterns,
motion and logo rules.

| Path | What it holds |
|---|---|
| `styles/` | `tokens.css`, `base.css`, `ui.css`, `sections.css`, `home.css` |
| `components/ui/` | Text splitting, buttons, logos, prose |
| `components/sections/` | The section patterns every page is built from |
| `components/home/` | The homepage's own sections |
| `components/layout/` | Navigation and the motion loader |
| `lib/data/` | All copy, articles, clients and partners |
| `lib/motion/` | Motion engine, homepage moments, canvas and WebGL surfaces |
| `proxy.ts` | Content-Security-Policy with a new nonce on every request |
| `next.config.ts` | Security headers, caching and redirects from old addresses |

## Security

- **Strict Content-Security-Policy** with a per-request nonce (`proxy.ts`). Scripts, styles, fonts and images may only come from this site; no inline script runs without the nonce; the site cannot be framed (`frame-ancestors 'none'`).
- **No third-party requests**: fonts are bundled from `@fontsource` and served locally, GSAP and Lenis are bundled from npm. Nothing loads from Google Fonts or a CDN.
- **Headers** on every response: HSTS, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy` (camera, microphone, location and payment off), `Cross-Origin-Opener-Policy` and `Cross-Origin-Resource-Policy`.
- `X-Powered-By` is removed, browser source maps are off in production, and the page renders no user input.
- Dependency versions are pinned exactly in `package.json`.

## Performance

- Every section is server-rendered HTML, so text is visible and indexable before any JavaScript runs.
- The animation code is split into its own chunk and loaded after hydration, so it never blocks the first paint.
- WebGL and canvas pieces pause when they are off screen and render the shader at half resolution.
- Device pixel ratio is capped at 2 for canvases.
- Visitors with "reduce motion" turned on get the full page with no smooth scroll, pinning or moving backgrounds.
- If the animation code fails to start within 6 seconds, the page falls back to its plain, fully visible state.

## Note on the nonce

A nonce must be unique per request, so the page is rendered on each request rather than served as a static file.
This is the setup Next.js recommends for a strict CSP. If you would rather serve the page fully static from a CDN,
remove `proxy.ts` and the `headers()` call in `app/layout.tsx`, and set a CSP without nonces at your host instead.
