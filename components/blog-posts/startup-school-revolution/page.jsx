import { asset } from "@/lib/assets";

const schema1 = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": "https://makerspacemasters.com/blogs/startup-school-revolution#blogposting",
      url: "https://makerspacemasters.com/blogs/startup-school-revolution",
      headline:
        "The Startup School Revolution: How Student Companies Are Disrupting Traditional Career Paths",
      image: "https://makerspacemasters.com/images/blog/inner-blog-3.png",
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
        "Discover why 32.5% of Indian students now aspire to be job creators rather than job seekers. Explore how systematic innovation ecosystems like MastersX are transforming student ideas into market-ready ventures.",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://makerspacemasters.com/blogs/startup-school-revolution#breadcrumb",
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
          name: "The Startup School Revolution",
          item: "https://makerspacemasters.com/blogs/startup-school-revolution",
        },
      ],
    },
  ],
};

/** Rendered in <head> before the shared stylesheets (robots, canonical, SEO tags, JSON-LD, early styles). */
export const headStart = (
  <>
    <link rel="canonical" href="https://makerspacemasters.com/blogs/startup-school-revolution" />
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
