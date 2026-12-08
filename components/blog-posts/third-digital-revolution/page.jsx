import { asset } from "@/lib/assets";

const schema1 = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": "https://makerspacemasters.com/blogs/third-digital-revolution#blogposting",
      url: "https://makerspacemasters.com/blogs/third-digital-revolution",
      headline:
        "The Third Digital Revolution: How Fabrication is Transforming Education and Creating India's Next Generation of Makers",
      image: "https://makerspacemasters.com/images/blog/inner-blog-2.png",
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
        "Explore how the third digital revolution in fabrication is transforming Indian education through 10,000+ innovation labs. Learn how Makerspace Masters is preparing India's next generation of makers for a world of personal manufacturing.",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://makerspacemasters.com/blogs/third-digital-revolution#breadcrumb",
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
          name: "The Third Digital Revolution",
          item: "https://makerspacemasters.com/blogs/third-digital-revolution",
        },
      ],
    },
  ],
};

/** Rendered in <head> before the shared stylesheets (robots, canonical, SEO tags, JSON-LD, early styles). */
export const headStart = (
  <>
    <link rel="canonical" href="https://makerspacemasters.com/blogs/third-digital-revolution" />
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
