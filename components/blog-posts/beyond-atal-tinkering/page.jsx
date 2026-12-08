import { asset } from "@/lib/assets";

const schema1 = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": "https://makerspacemasters.com/blogs/beyond-atal-tinkering#blogposting",
      url: "https://makerspacemasters.com/blogs/beyond-atal-tinkering",
      headline: "Beyond Atal Tinkering Labs: Why Schools Need Premium Makerspaces to Bridge the Skills Gap",
      image: "https://makerspacemasters.com/images/blog/inner-blog-1.png",
      datePublished: "2025-09-17T09:00:00+05:30",
      dateModified: "2025-09-17T09:00:00+05:30",
      author: {
        "@type": "Organization",
        name: "Makerspace Masters",
        url: "https://makerspacemasters.com",
      },
      publisher: {
        "@type": "Organization",
        name: "Makerspace Masters",
        logo: {
          "@type": "ImageObject",
          url: "https://makerspacemasters.com/images/common/mainLogo.svg",
        },
      },
      description:
        "While India has 10,000+ Atal Tinkering Labs, implementation quality varies. Discover how premium makerspaces and systematic ecosystems transform students into future leaders.",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://makerspacemasters.com/blogs/beyond-atal-tinkering#breadcrumb",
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
          name: "Blog",
          item: "https://makerspacemasters.com/blog",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Beyond Atal Tinkering Labs",
          item: "https://makerspacemasters.com/blogs/beyond-atal-tinkering",
        },
      ],
    },
  ],
};

/** Rendered in <head> before the shared stylesheets (robots, canonical, SEO tags, JSON-LD, early styles). */
export const headStart = (
  <>
    <link rel="canonical" href="https://makerspacemasters.com/blogs/beyond-atal-tinkering" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema1) }} />
  </>
);

/** Rendered in <head> after the shared stylesheets (page stylesheets and styles). */
export const head = (
  <>
    <link rel="stylesheet" href="/css/blog.css" />
  </>
);

/** Rendered at the end of <body>, after the footer. */
export const after = <></>;

/** Top-level <style> blocks inside <main>, by position. */
export const mainStyles = [
  <link key="main-style-1" rel="stylesheet" href={asset("css/pages/blog-post.css")} />,
];

/** Scripts carried over from the Laravel page, run in their original order by LegacyScripts. */
export const scripts = {
  head: [],
  main: [],
  end: [{ src: asset("js/blog.js"), type: "module" }],
};
