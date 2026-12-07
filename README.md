# Makerspace Masters — Next.js

A Next.js 16 (Pages Router) port of the Laravel site (`makerspace-site`). Every page
produces the **same DOM** as the Laravel version (`npm run verify` checks it).

## How it works

The Laravel site was effectively static: Blade templates and Bootstrap, with jQuery,
Swiper, GSAP and AOS from CDNs, plus inline scripts. Rewriting it as React would lose
behaviour, so the rendered Blade markup is served as-is:

| Laravel | Next.js |
| --- | --- |
| `resources/views/master.blade.php` layout | `lib/site.js` `renderPage()` assembles head + body in the same order |
| `common/header`, `navbar`, `footer`, `scripts` | `content/partials/*.html` |
| `pages/*.blade.php` sections | `content/pages/<slug>.html` (`<!--@@pre/head/seo/css/main/js@@-->` markers) |
| `@section('title')`, `meta_description`, … | `content/pages.json` |
| `routes/web.php` | `ROUTES` in `lib/site.js`, `pages/[[...slug]].js`, redirects in `next.config.mjs` |
| `@vite(...)` (`resources/css`, `resources/js`) | `assets/` → `npm run assets` → hashed files in `public/build/assets` |
| `public/` (images, videos, css, js, files, …) | `public/` (unchanged copy) |
| `glob(public/images/client/*)` on `/` | `clientLogos()` in `lib/site.js` (read at build time) |
| `POST /enquiries` (`EnquiriesController`) | `pages/api/enquiries.js` + `lib/enquiries.js` (same validation, MySQL `enquiries` table, SMTP email) |
| `/thankyou` gated by the session | `pages/thankyou.js` gated by the `contactSubmitted` cookie set on submit |
| `.htaccess` (www → apex, https, cache headers) | `redirects()` / `headers()` in `next.config.mjs` |

In production, pages set `unstable_runtimeJS: false`, so no React or Next.js JavaScript
is sent to the browser. Each page is plain prerendered HTML, exactly as the Laravel
site served it.

## Editing content

Edit the HTML in `content/pages/<slug>.html` or `content/partials/*.html` directly.
Use `{{site}}` for the site root and `{{vite:resources/css/x.css}}` for built assets.
Change titles and descriptions in `content/pages.json`.
To add a page, add it to `ROUTES` in `lib/site.js`, `content/pages.json` and `content/pages/`.

## Commands

```bash
npm install
npm run dev        # builds assets, then next dev
npm run build      # builds assets, then next build
npm start          # serve the production build (needs the env vars below)
npm run verify -- http://127.0.0.1:8765 http://localhost:3000   # DOM parity vs the Laravel site
```

Copy `.env.example` to `.env.local` and fill in the DB and mail settings (the same
values as the Laravel `.env`).

## Differences from the Laravel site (intentional)

- 8 Blade pages output CSS/JS before `<!DOCTYPE html>`, so browsers rendered them in
  quirks mode. Next.js always emits the doctype first, so these pages render in
  standards mode. Two unitless CSS lengths on the Arena page and the full-screen Arena
  slider were adjusted so the layout matches. The rest differ by a few pixels at most
  (line-height quirk in the footer).
- CSRF tokens are replaced by a same-origin check on `/enquiries`.
- On a database error, `/enquiries` returns a generic message instead of the raw exception text.

`scripts/migrate-from-laravel.mjs` is the one-off tool that produced `content/` from
the rendered Laravel site. It is kept for reference.
