# Makerspace Masters — Next.js

A Next.js 16 (Pages Router) port of the Laravel site (`makerspace-site`). Pages are React
components built from reusable sections and content in `data/`. Bootstrap and the original
CSS are still used for styling. Tailwind v4 runs alongside them with a `tw:` prefix for new work.

## Project layout

```
pages/                    routes (one file per URL) + pages/api/enquiries.js
components/
  layout/                 Layout (head, header, footer), LegacyScripts, header/, footer/
  sections/               reusable page sections (see below)
  ui/                     small building blocks: SectionHeading, EnquiryButton, Quote, CardArrow, icons
  forms/                  EnquiryForm, FloatingField, CustomDropdown
  blog/                   BlogArticle (post layout), BlogCard, BlogCardGrid
  blog-posts/<slug>/      Article.jsx (post body) + page.jsx (SEO tags, styles, scripts)
  <page>/                 sections used by one page only, and page.jsx with that page's
                          head tags, JSON-LD and legacy script list
data/                     site content: navigation, company, FAQs, testimonials, modules, plans, …
assets/                   CSS/JS run through `npm run assets` (hashed into public/build/assets)
  css/sections, css/layout, css/pages   styles split out of the old inline <style> blocks
  legacy/                 the original inline page scripts, run in order by LegacyScripts
public/                   images, videos, files and the original /css, /js (unchanged)
styles/globals.css        Tailwind (prefixed `tw:`, no preflight, so Bootstrap is untouched)
```

### Reusable sections (`components/sections`)

| Component | Used on | Content |
| --- | --- | --- |
| `PageHero` | Masters, Masters X, Franchise, Community, Kaushal | props + children |
| `FaqSection` | Home, Franchise, Kaushal | `data/faqs.jsx` |
| `testimonials/VideoTestimonials`, `testimonials/TestimonialCard` | Home; product pages | `data/testimonials.js` |
| `PricingPlans` | Masters, Masters X | `data/pricing-plans.js` |
| `AdvantageTabs` | Masters, Franchise, Kaushal | `data/advantages.js` |
| `ClassroomsSection` | Masters, Masters X, Community | `data/classrooms.js` |
| `FeatureCards` | Arena, Community, Masters X | `data/feature-cards.js` |
| `SoftwareSection` | Home, Masters, Masters X | `data/software.js` |
| `HoverImageOptions`, `RevenueHighlights` | Arena, Franchise | `data/arena-franchise.js` |
| `ExperienceCards` | Arena, Community | `data/experiences.js` |
| `innovation-modules/*` | Home, Arena, Masters, Masters X | `data/innovation-modules.js`, `data/masters-modules.js` |

Header, mega menu, mobile sidebar and footer are built from `data/navigation.js` and
`data/company.js`. The enquiry form steps come from `data/enquiry-form.js`.

### Interactivity

Sliders, tabs, accordions, counters and animations still run on the original jQuery,
Bootstrap, Swiper and GSAP scripts. `LegacyScripts` runs them after hydration in the same
order the browser did on the Laravel site: classic scripts, then module scripts, then the
queued `DOMContentLoaded`/`load` handlers. Components keep the class names and ids those
scripts look for (noted in each component's comment). Any CTA that should open the
enquiry modal uses `<EnquiryButton>` or `data-bs-target="#buildSpaceModal"`.

## Editing content

- Text, links, images: edit the matching file in `data/`. A new FAQ, plan or
  testimonial is a new array entry.
- One-off copy on a page: edit the page's component in `components/<page>/`.
- New blog post: add `components/blog-posts/<slug>/Article.jsx` (wrap the body in
  `<BlogArticle>`), a `page.jsx` for SEO tags, a route in `pages/blogs/`, and a card entry in
  `data/blog-posts.js`.
- Images are referenced by absolute path from `public/` (`/images/...`).

## Commands

```bash
npm install
npm run dev        # builds assets, then next dev
npm run build      # builds assets, then next build
npm start          # serve the production build (needs the env vars below)
npm run lint
npm run compare -- http://127.0.0.1:8765 http://localhost:3000   # layout vs the Laravel site (Playwright)
node scripts/snapshot-html.mjs save|check <dir>                   # rendered-HTML snapshots for refactors
```

Copy `.env.example` to `.env.local` and fill in the DB and mail settings (the same
values as the Laravel `.env`).

`scripts/migrate-from-laravel.mjs` and `scripts/convert-to-jsx.mjs` are the one-off tools
that captured the Laravel markup (`content/`) and turned it into the first JSX. They are
kept for reference only: the components are now hand-maintained, so do not re-run them.

## Differences from the Laravel site (intentional)

- 8 Blade pages output CSS/JS before `<!DOCTYPE html>`, so browsers rendered them in
  quirks mode. Next.js always emits the doctype first, so these pages render in
  standards mode. They differ by a few pixels at most.
- CSRF tokens are replaced by a same-origin check on `/enquiries`.
- On a database error, `/enquiries` returns a generic message instead of the raw exception text.
- Bugs fixed during the component refactor: dead `href="#"` CTAs now open the enquiry
  modal; mismatched or copy-pasted alt text; a hidden spam link; the Arena page's duplicate
  `#moduleModal`; the Masters "Maker Tools" heading repeated over the Multimedia tools; and
  a few copy typos.
