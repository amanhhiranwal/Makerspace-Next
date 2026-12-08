# Laravel → Next.js migration: epics and stories (10 days)

**8 epics · 37 stories · 94 story points**. Stories marked ✅ are already done in this repo (76 points); ⬜ stories are still open (18 points).

Import `jira-import.csv` into Jira (see *Importing into Jira* at the end). This file has the same content in readable form.

## Day-by-day plan

| Day | Focus | Points |
|---|---|---|
| 1 | Discovery & architecture | 9 |
| 2 | Content extraction & shared layout | 10 |
| 3 | Asset pipeline, Content extraction & shared layout | 9 |
| 4 | Page rendering & routes | 10 |
| 5 | Page rendering & routes | 11 |
| 6 | Enquiry form & backend | 12 |
| 7 | SEO, redirects & server rules | 7 |
| 8 | QA & parity verification | 9 |
| 9 | QA & parity verification | 7 |
| 10 | Deployment & cutover | 10 |

## Epic 1: Discovery & architecture

Inventory the Laravel site (makerspace-site) and choose a Next.js architecture that reproduces it exactly.  
*Planned: Day 1 · 4 stories · 9 points*

### 1.1 ✅ Inventory Laravel routes, views, partials and redirects
*Day 1 · 2 pts · labels: discovery*

List every route in routes/web.php, the Blade view it renders, the partials it includes (navbar, footer, mega menu, pop-ups) and all redirects.

**Acceptance criteria**
- Route-to-view table covers all 15 public pages plus /thankyou and POST /enquiries
- All redirects in routes/web.php and .htaccess are listed
- Dynamic Blade logic is listed (client logo glob on /, world map SVG on /about-us, CSRF, session-gated /thankyou)

### 1.2 ✅ Inventory front-end assets and third-party scripts
*Day 1 · 2 pts · labels: discovery*

List the Vite entries (resources/css, resources/js), the legacy public/css and public/js files, the CDN libraries (Bootstrap, Swiper, GSAP, AOS, Lenis, jQuery, axios) and the analytics tags (GTM, GA4, Clarity).

**Acceptance criteria**
- Every CSS/JS file is mapped to the pages that load it
- Every CDN library and tracking tag is listed with its version

### 1.3 ✅ Decide the conversion approach and record it
*Day 1 · 3 pts · labels: architecture*

Compare a JSX rewrite with serving the rendered Blade markup verbatim from Next.js. Pick the approach that guarantees an exact copy and record the decision (ADR).

**Acceptance criteria**
- Decision record explains why verbatim markup was chosen over a JSX rewrite
- Known limits are listed (Next always emits <!DOCTYPE html>, so pages that rendered in quirks mode will render in standards mode)

### 1.4 ✅ Set up the Next.js project and tooling
*Day 1 · 2 pts · labels: setup*

Next.js 16 Pages Router project, ESLint, npm scripts (assets, dev, build, start, verify), .gitignore, .env.example and README.

**Acceptance criteria**
- npm run dev and npm run build both work on a clean checkout
- Lint passes
- .env.example lists every variable the app reads

## Epic 2: Content extraction & shared layout

Move the HTML from the Laravel site into Next.js content files, split into shared partials and per-page sections.  
*Planned: Days 2-3 · 4 stories · 13 points*

### 2.1 ✅ Snapshot every Laravel page as rendered HTML
*Day 2 · 2 pts · labels: content*

Run the Laravel app locally (array session/cache drivers) and save the rendered HTML of every route, including /thankyou rendered via artisan tinker.

**Acceptance criteria**
- One HTML snapshot per route, 16 in total
- Snapshots are reproducible with a documented command

### 2.2 ✅ Build the extraction script (migrate-from-laravel.mjs)
*Day 2 · 5 pts · labels: content,tooling*

Script that splits each snapshot into layout partials and page sections (pre-doctype output, robots/canonical, SEO/schema, page CSS, main content, page JS), turns asset URLs into placeholders and strips CSRF tokens.

**Acceptance criteria**
- Script warns if a shared partial differs between pages
- Vite asset URLs become {{vite:resources/...}} placeholders and absolute URLs become {{site}}
- CSRF token values are removed from the output

### 2.3 ✅ Extract shared partials (head, navbar, mega menu, footer, scripts)
*Day 2 · 3 pts · labels: content,layout*

Shared HTML lives in content/partials. The header becomes a template with title, description, og and twitter placeholders.

**Acceptance criteria**
- Navbar, footer and CDN script partials are byte-identical across all pages
- Per-page title, description, og:type and og:image are stored in content/pages.json

### 2.4 ✅ Extract per-page sections for all 16 pages
*Day 3 · 3 pts · labels: content*

Write content/pages/<slug>.html with <!--@@section@@--> markers for each page.

**Acceptance criteria**
- Every route has a content file
- The client-logo slides on / are replaced by a {{clientLogos}} placeholder

## Epic 3: Asset pipeline

Replace Laravel Vite with a build step that outputs fingerprinted CSS/JS, and copy all static files.  
*Planned: Day 3 · 3 stories · 6 points*

### 3.1 ✅ Build hashed CSS/JS from assets/ (replaces Vite)
*Day 3 · 3 pts · labels: assets,build*

scripts/build-assets.mjs minifies assets/css (lightningcss) and assets/js (terser), writes public/build/assets/<name>-<hash>.<ext> and a manifest. Runs before dev and build.

**Acceptance criteria**
- Page HTML links to the hashed files through the manifest
- Browser targets match Vite's defaults
- Build output is git-ignored

### 3.2 ✅ Copy static files from the Laravel public folder
*Day 3 · 1 pts · labels: assets*

Copy images, videos, files, assets (brochure), legacy css/js, favicon, robots.txt, sitemap.xml and llms.txt.

**Acceptance criteria**
- public/ matches the Laravel public folder except index.php, .htaccess and build

### 3.3 ✅ Set cache and security headers
*Day 3 · 2 pts · labels: assets,config*

Port the .htaccess cache rules: 1 year for images, videos, css and js, immutable for hashed build files. Add nosniff, referrer-policy and frame-options headers.

**Acceptance criteria**
- Response headers checked with curl for each asset type

## Epic 4: Page rendering & routes

Render every page in Next.js with the same head, body and scripts as Laravel.  
*Planned: Days 4-5 · 6 stories · 21 points*

### 4.1 ✅ Build the page assembler (lib/site.js)
*Day 4 · 3 pts · labels: rendering*

renderPage() puts the partials and page sections together in the order of master.blade.php and fills in placeholders (site URL, asset manifest, client logos).

**Acceptance criteria**
- Head and body order matches master.blade.php
- An unknown asset placeholder fails the build with a clear error

### 4.2 ✅ Emit head and body verbatim from _document
*Day 4 · 5 pts · labels: rendering*

In production, Document.getInitialProps returns the raw body so there is no #__next wrapper, and the head is raw HTML. This keeps React from reordering head tags and stops stray closing tags in the Blade markup from changing the DOM.

**Acceptance criteria**
- No __NEXT_DATA__ and no /_next/static scripts in production HTML
- Dev mode still works with hot reload

### 4.3 ✅ Route all static pages with SSG
*Day 4 · 2 pts · labels: routing*

pages/[[...slug]].js with getStaticPaths from the ROUTES table, fallback false, and unstable_runtimeJS false. Routes are case-sensitive, as in Laravel (/makerspace-Kaushal).

**Acceptance criteria**
- All 15 public pages are prerendered at build
- Unknown paths return 404

### 4.4 ✅ Home page parity, including dynamic client logos
*Day 5 · 3 pts · labels: pages*

Check the home page: hero carousel, stats, innovation modules, testimonials video, explore blogs, FAQ. Client logos are read from public/images/client at build, the same way as Laravel's glob.

**Acceptance criteria**
- Logos appear in the same order as on Laravel
- Logo filenames with spaces or @ load (URL-encoded)

### 4.5 ✅ Product page parity: Masters, Masters X, Arena, Franchise, Community, Kaushal
*Day 5 · 5 pts · labels: pages*

Check every product page, including the swipers, GSAP animations, innovation module pop-ups and deep-dive sections.

**Acceptance criteria**
- DOM parity check passes for all 6 pages
- No new console errors compared with Laravel

### 4.6 ✅ About, Contact, Privacy, Blog list and 4 blog posts
*Day 5 · 3 pts · labels: pages*

Check the remaining pages, including the inline world map on About and the contact form section on Contact.

**Acceptance criteria**
- DOM parity check passes for all pages in this group

## Epic 5: Enquiry form & backend

Port POST /enquiries and the /thankyou flow so leads are stored and emailed as before.  
*Planned: Day 6 · 5 stories · 12 points*

### 5.1 ✅ Port enquiry validation and responses
*Day 6 · 3 pts · labels: backend,forms*

pages/api/enquiries.js, with /enquiries rewritten to it. Same rules and messages as EnquiriesController: trim, empty becomes null, required, max length, email. Accepts multipart, urlencoded and JSON. The 422 error shape is unchanged.

**Acceptance criteria**
- Invalid input returns 422 with Laravel-style field errors
- The frontend popup and contact form keep working without any JS changes

### 5.2 ✅ Store enquiries in the existing MySQL enquiries table
*Day 6 · 3 pts · labels: backend,database*

Insert through mysql2 into the same table and columns (type is saved as organization_type, students as a number, plus timestamps).

**Acceptance criteria**
- Row written with the same columns and values as Laravel (check on staging DB)
- A DB failure returns a generic 500 message and is logged

### 5.3 ✅ Send the enquiry email over SMTP
*Day 6 · 2 pts · labels: backend,email*

nodemailer using the same MAIL_* settings. The subject is 'Makerspace enquiry by <first name>' and the HTML body has the same field list. A failed send does not block the submission.

**Acceptance criteria**
- Email received at CONTACT_EMAIL on staging
- A send failure is logged and the user still gets the success response

### 5.4 ✅ Replace CSRF protection and gate /thankyou
*Day 6 · 2 pts · labels: backend,security*

Reject cross-origin posts by checking the Origin header. A successful submit sets an HttpOnly contactSubmitted cookie for 120 minutes. /thankyou redirects to / (302) without it.

**Acceptance criteria**
- A cross-origin POST is rejected
- /thankyou without the cookie redirects to /; with the cookie it shows the page

### 5.5 ⬜ End-to-end test of both enquiry forms
*Day 6 · 2 pts · labels: qa,forms*

Submit the footer popup form and the contact page form on staging with the real DB and SMTP.

**Acceptance criteria**
- Both forms reach /thankyou
- DB row and email checked for each form

## Epic 6: SEO, redirects & server rules

Keep rankings and links working: same URLs, redirects, metadata and crawler files.  
*Planned: Day 7 · 4 stories · 7 points*

### 6.1 ✅ Port redirects from routes/web.php and .htaccess
*Day 7 · 2 pts · labels: seo,config*

301 redirects (/makerspace-kaushal, /privacy%20policy, /blogs/makerspace-masters, /blogs/beyond-atal-tinekering, /about, /blogs/about), www to apex, and http to https behind the proxy. Trailing slashes are removed.

**Acceptance criteria**
- Every redirect checked with curl: status code and target

### 6.2 ✅ Metadata and structured data parity
*Day 7 · 2 pts · labels: seo*

Title, description, canonical, og/twitter tags and the JSON-LD schema on every page match Laravel. og:url and og:image use SITE_URL.

**Acceptance criteria**
- DOM parity check covers the head of every page
- Rich Results test passes on 3 sample pages

### 6.3 ✅ Serve robots.txt, sitemap.xml and llms.txt, and handle 404s
*Day 7 · 1 pts · labels: seo*

Static files served with the right content types. Unknown routes return 404.

**Acceptance criteria**
- All three files return 200 with the right content type
- /does-not-exist returns 404

### 6.4 ⬜ Branded 404 page
*Day 7 · 2 pts · labels: seo,pages*

Optional: a 404 page that uses the site navbar and footer instead of the default Next.js 404.

**Acceptance criteria**
- 404 page shows the site header and footer and a link home

## Epic 7: QA & parity verification

Prove the Next.js site matches Laravel and is ready for production.  
*Planned: Days 8-9 · 6 stories · 16 points*

### 7.1 ✅ Automated DOM parity check (verify-parity.mjs)
*Day 8 · 3 pts · labels: qa,tooling*

Parse the Laravel and Next HTML with the HTML5 algorithm and compare the trees. Next's own tags, asset hashes, CSRF values and intentional fixes are ignored.

**Acceptance criteria**
- npm run verify reports OK for all 15 pages

### 7.2 ✅ Layout comparison at desktop and mobile widths
*Day 8 · 3 pts · labels: qa*

Use Playwright to measure section positions and heights at 1440px and 390px on both sites and investigate every difference.

**Acceptance criteria**
- Section positions match within a few pixels on every page
- Every remaining difference is explained

### 7.3 ✅ Fix quirks-mode differences
*Day 8 · 3 pts · labels: qa,css*

8 Blade pages rendered in quirks mode because of output before the doctype. Find the CSS that only worked in quirks mode and make it explicit (Arena: top -80px, height 460px, full-screen slider).

**Acceptance criteria**
- Arena layout matches Laravel at both widths
- Each fix is commented in the code

### 7.4 ✅ Console error and network audit
*Day 9 · 2 pts · labels: qa*

Compare JS errors and failed requests on every page with Laravel. Nothing new is allowed.

**Acceptance criteria**
- No Next-only console errors or 4xx/5xx asset requests
- Errors that already happen on Laravel are listed (for example index.js on /blog)

### 7.5 ⬜ Cross-browser and real-device testing
*Day 9 · 3 pts · labels: qa*

Chrome, Safari, Firefox and Edge on desktop; iOS Safari and Android Chrome. Check menus, the mega menu, swipers, modals, videos and forms.

**Acceptance criteria**
- Test matrix completed with screenshots
- No blocking issues left open

### 7.6 ⬜ Performance and accessibility smoke test
*Day 9 · 2 pts · labels: qa,performance*

Lighthouse on Home, About, Arena and a blog post, compared with the Laravel site.

**Acceptance criteria**
- Lighthouse scores are equal to or better than Laravel's on every page tested

## Epic 8: Deployment & cutover

Deploy the Next.js site to production and switch traffic over with a way to roll back.  
*Planned: Day 10 · 5 stories · 10 points*

### 8.1 ⬜ Production environment and secrets
*Day 10 · 2 pts · labels: devops*

Set SITE_URL, DB_* and MAIL_* (same values as the Laravel .env) on the host. Node 20.9 or newer.

**Acceptance criteria**
- App starts with production env vars
- No secrets committed to the repo

### 8.2 ⬜ CI/CD pipeline (replaces the Jenkinsfile and PM2 config)
*Day 10 · 3 pts · labels: devops*

Pipeline: npm ci, lint, build, deploy, then run next start under PM2 or another process manager, behind the existing proxy with gzip.

**Acceptance criteria**
- A push to main deploys to staging automatically
- Production deploys are one manual step

### 8.3 ⬜ Staging deploy and sign-off
*Day 10 · 2 pts · labels: devops,qa*

Deploy to staging, run npm run compare against staging and get stakeholder sign-off.

**Acceptance criteria**
- Parity check passes on staging
- Sign-off recorded on the ticket

### 8.4 ⬜ Production cutover and rollback plan
*Day 10 · 2 pts · labels: devops*

Switch the proxy or DNS to the Next app and keep the Laravel app ready for rollback. After the switch, check redirects, forms, GTM/GA4/Clarity, the sitemap and Search Console.

**Acceptance criteria**
- Rollback steps written down and tested on staging
- Post-cutover checklist completed: analytics firing, a form submission received, 404/5xx monitored for 48 hours

### 8.5 ✅ Handover documentation
*Day 10 · 1 pts · labels: docs*

README covering the architecture, how to edit content, commands, env vars and the intentional differences from Laravel.

**Acceptance criteria**
- A new developer can edit a page and deploy using only the README

## Epic 9: JSX components & Tailwind

Replace the captured Laravel HTML with maintainable React components: reusable sections fed by data files, Bootstrap kept for parity, Tailwind v4 added (prefixed tw:) for new styling.  
*7 stories · 25 points*

### 9.1 ✅ Convert every page to JSX components
*3 pts · labels: frontend*

Turn each page's captured markup into JSX section components and page modules (head tags, JSON-LD, legacy script list). Keep Bootstrap and the original CSS; add Tailwind v4 with the tw: prefix and no preflight.

**Acceptance criteria**
- All 16 pages render from components, with no raw HTML injection
- Layout comparison against Laravel passes at 1440px and 390px

### 9.2 ✅ Reusable section components and data layer
*5 pts · labels: frontend*

Shared sections in components/sections (PageHero, FaqSection, PricingPlans, AdvantageTabs, ClassroomsSection, FeatureCards, SoftwareSection, testimonials, innovation modules, BlogArticle …) and content in data/. Header, mega menu and footer driven by data/navigation.js and data/company.js.

**Acceptance criteria**
- No section is duplicated across pages
- Content changes need only a data/ edit

### 9.3 ✅ Markup and content corrections
*2 pts · labels: frontend,a11y*

Fix dead href="#" CTAs, duplicate ids, wrong or copy-pasted alt text, relative image paths, hidden spam link, fake class names, copy typos.

**Acceptance criteria**
- Every CTA opens the enquiry modal or navigates
- eslint passes with 0 errors

### 9.4 ✅ Move inline page CSS into asset files
*1 pts · labels: frontend,performance*

Inline <style> blocks moved to assets/css/{sections,layout,pages}, linked at the same position so the cascade is unchanged; the identical blog-post CSS is shared.

**Acceptance criteria**
- No inline <style> blocks left in page modules

### 9.5 ⬜ Page-by-page Tailwind migration (phase 2)
*8 pts · labels: frontend*

Replace page-specific CSS with tw: utilities one page at a time, then drop the emptied CSS files.

**Acceptance criteria**
- Each migrated page passes npm run compare
- Page CSS file removed once empty

### 9.6 ⬜ Replace legacy jQuery behaviour with React
*5 pts · labels: frontend*

Move FAQ tabs/accordion, advantage tabs, hover image swap and the enquiry stepper from assets/legacy scripts into React state, removing the matching legacy scripts.

**Acceptance criteria**
- Behaviour unchanged in functional tests
- Matching legacy scripts deleted

### 9.7 ⬜ Content review with the marketing team
*1 pts · labels: content*

Resolve the content issues found during the refactor: placeholder people in Community 'Power Makers', 'India, USA, Singapore, and UAE' with three offices listed, identical 'What You'll Experience' text on all experience cards, Kaushal FAQ copied from Franchise with tabs hidden, current post listed in 'Explore More Blogs', hot-linked school logo.

**Acceptance criteria**
- Each item fixed or accepted as-is on the ticket

## Importing into Jira

1. In Jira, go to **Settings (gear) → System → External system import → CSV**. In a team-managed project, use **⋯ → Import work items** on the project instead.
2. Upload `jira-import.csv` (UTF-8, comma separated) and pick the target project.
3. Map the columns:
   - **Issue Id** → Issue Id, and **Parent Id** → Parent Id. This creates each story under its epic.
   - **Issue Type**, **Summary**, **Description**, **Labels** and **Priority** → the fields with the same names.
   - **Story Points** → *Story point estimate* (team-managed) or *Story Points* (company-managed).
4. Labels are space-separated. Every issue gets `makerspace-next-migration` and a `day-NN` label, which you can use to build sprints or a board filter.
5. Descriptions use Jira wiki markup (`h3.`, `*`), which Jira renders on import.

