import { asset } from "@/lib/assets";
const schema1 = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": "https://makerspacemasters.com/blogs/the-innovation-advantage#blogposting",
      url: "https://makerspacemasters.com/blogs/the-innovation-advantage",
      mainEntityOfPage: {
        "@id": "https://makerspacemasters.com/blogs/the-innovation-advantage#webpage",
      },
      headline:
        "The Innovation Advantage: How Early Makerspace Exposure Creates Tomorrow's Entrepreneurial Leaders",
      alternativeHeadline: "Early Makerspace Exposure: The Innovation Advantage",
      description:
        "Early makerspace exposure can help build entrepreneurial skills, creative confidence, technical ability, and innovation mindsets from age five through venture creation.",
      articleSection: "Education",
      inLanguage: "en",
      datePublished: "2025-09-17",
      dateModified: "2025-09-17",
      timeRequired: "PT15M",
      author: {
        "@type": "Person",
        "@id": "https://makerspacemasters.com/about-us#darpan-sethi",
        name: "Darpan Sethi",
        jobTitle: "Founder",
        worksFor: {
          "@type": "Organization",
          "@id": "https://makerspacemasters.com/#organization",
          name: "Makerspace Masters India Private Limited",
          url: "https://makerspacemasters.com/",
        },
      },
      publisher: {
        "@type": "Organization",
        "@id": "https://makerspacemasters.com/#organization",
        name: "Makerspace Masters India Private Limited",
        url: "https://makerspacemasters.com/",
      },
      image: {
        "@type": "ImageObject",
        "@id": "https://makerspacemasters.com/blogs/the-innovation-advantage#primaryimage",
        url: "https://makerspacemasters.com/images/blog/inner-blog-4.png",
        caption: "Children engaging in hands-on makerspace learning and innovation activities",
      },
      about: [
        {
          "@type": "Thing",
          name: "Makerspace Education",
        },
        {
          "@type": "Thing",
          name: "Entrepreneurship Education",
        },
        {
          "@type": "Thing",
          name: "STEM Education",
        },
        {
          "@type": "Thing",
          name: "Innovation in Schools",
        },
        {
          "@type": "Thing",
          name: "Hands-on Learning",
        },
      ],
      keywords: [
        "early makerspace exposure",
        "entrepreneurial leadership",
        "makerspace education",
        "STEM education India",
        "innovation education",
        "hands-on learning",
        "design thinking",
        "student entrepreneurship",
      ],
      isPartOf: {
        "@id": "https://makerspacemasters.com/blog#blog",
      },
    },
    {
      "@type": "WebPage",
      "@id": "https://makerspacemasters.com/blogs/the-innovation-advantage#webpage",
      url: "https://makerspacemasters.com/blogs/the-innovation-advantage",
      name: "Early Makerspace Exposure: The Innovation Advantage",
      description: "How early makerspace exposure creates tomorrow's entrepreneurial leaders.",
      inLanguage: "en",
      datePublished: "2025-09-17",
      dateModified: "2025-09-17",
      isPartOf: {
        "@id": "https://makerspacemasters.com/#website",
      },
      primaryImageOfPage: {
        "@id": "https://makerspacemasters.com/blogs/the-innovation-advantage#primaryimage",
      },
      mainEntity: {
        "@id": "https://makerspacemasters.com/blogs/the-innovation-advantage#blogposting",
      },
      publisher: {
        "@id": "https://makerspacemasters.com/#organization",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://makerspacemasters.com/blogs/the-innovation-advantage#breadcrumb",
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
          name: "The Innovation Advantage",
          item: "https://makerspacemasters.com/blogs/the-innovation-advantage",
        },
      ],
    },
  ],
};

/** Rendered in <head> before the shared stylesheets (robots, canonical, SEO tags, JSON-LD, early styles). */
export const headStart = (
  <>
    <link rel="canonical" href="https://makerspacemasters.com/blogs/the-innovation-advantage" />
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
  end: [{ src: "/js/blog.js" }],
};
