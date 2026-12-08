import { asset } from "@/lib/assets";

const schema1 = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://makerspacemasters.com/makerspace-masters-community#webpage",
      url: "https://makerspacemasters.com/makerspace-masters-community",
      name: "Masters Community | Makerspace Masters",
      description:
        "Join the global Makerspace Masters community of educators, mentors, makers, and innovators collaborating to transform learning and foster creativity.",
      inLanguage: "en",
      isPartOf: {
        "@id": "https://makerspacemasters.com/#website",
      },
      about: {
        "@id": "https://makerspacemasters.com/#organization",
      },
      publisher: {
        "@id": "https://makerspacemasters.com/#organization",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://makerspacemasters.com/makerspace-masters-community#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://makerspacemasters.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Masters Community",
          item: "https://makerspacemasters.com/makerspace-masters-community",
        },
      ],
    },
    {
      "@type": "ItemList",
      "@id": "https://makerspacemasters.com/makerspace-masters-community#community-resources",
      name: "Community Resources & Events",
      description: "Events, bootcamps, and resources for the Makerspace Masters community.",
      url: "https://makerspacemasters.com/makerspace-masters-community",
      numberOfItems: 4,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Tech & Innovation Festivals",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Workshops & Bootcamps",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Inter-Campus Challenges",
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "Community Meetups",
        },
      ],
    },
  ],
};

/** Rendered in <head> before the shared stylesheets (robots, canonical, SEO tags, JSON-LD, early styles). */
export const headStart = (
  <>
    <link rel="stylesheet" href={asset("css/pages/community-1.css")} />
    <link rel="canonical" href="https://makerspacemasters.com/makerspace-masters-community" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema1) }} />
  </>
);

/** Rendered in <head> after the shared stylesheets (page stylesheets and styles). */
export const head = (
  <>
    <link rel="stylesheet" href="/css/community.css" />
  </>
);

/** Rendered at the end of <body>, after the footer. */
export const after = <></>;

/** Top-level <style> blocks inside <main>, by position. */
export const mainStyles = [];

/** Scripts carried over from the Laravel page, run in their original order by LegacyScripts. */
export const scripts = {
  head: [
    { src: asset("legacy/blog/01-head.js") },
    { src: asset("legacy/franchise/01-head.js") },
    { src: asset("legacy/community/01-head.js") },
    { src: asset("legacy/franchise/02-head.js") },
    { src: asset("legacy/community/02-head.js") },
    { src: asset("legacy/community/03-head.js") },
    { src: asset("legacy/community/04-head.js") },
    { src: asset("legacy/franchise/05-head.js") },
    { src: asset("legacy/franchise/06-head.js") },
    { src: asset("legacy/community/05-head.js") },
    { src: asset("legacy/community/06-head.js") },
    { src: "https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js" },
    { src: asset("legacy/masters-x/01-head.js") },
    { src: asset("legacy/community/07-head.js") },
  ],
  main: [],
  end: [{ src: "/js/index.js" }],
};
