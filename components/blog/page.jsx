import { asset } from "@/lib/assets";

const schema1 = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://makerspacemasters.com/blog#webpage",
      url: "https://makerspacemasters.com/blog",
      name: "STEM & Makerspace Education Blog | Makerspace Masters",
      description:
        "Explore articles on makerspaces, hands-on learning, future-ready classrooms, innovation in education, and building creativity through making.",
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
      mainEntity: {
        "@id": "https://makerspacemasters.com/blog#blog",
      },
    },
    {
      "@type": "Blog",
      "@id": "https://makerspacemasters.com/blog#blog",
      name: "Makerspace Masters Blog",
      url: "https://makerspacemasters.com/blog",
      description:
        "Insights and resources on makerspaces, STEM education, hands-on learning, creativity, and future-ready classrooms.",
      inLanguage: "en",
      publisher: {
        "@id": "https://makerspacemasters.com/#organization",
      },
      blogPost: [
        {
          "@type": "BlogPosting",
          "@id": "https://makerspacemasters.com/blog#how-makerspaces-spark-creativity",
          url: "https://makerspacemasters.com/blog#how-makerspaces-spark-creativity",
          name: "How makerspaces spark creativity",
          description: "Exploring why hands-on learning beats textbooks.",
        },
        {
          "@type": "BlogPosting",
          "@id": "https://makerspacemasters.com/blog#designing-future-ready-classrooms",
          url: "https://makerspacemasters.com/blog#designing-future-ready-classrooms",
          name: "Designing future-ready classrooms",
          description:
            "Simple shifts that make learning more engaging and help projects turn students into problem solvers.",
        },
        {
          "@type": "BlogPosting",
          "@id": "https://makerspacemasters.com/blog#building-confidence-by-making",
          url: "https://makerspacemasters.com/blog#building-confidence-by-making",
          name: "Building confidence by making",
          description: "How hands-on projects help students build confidence and become problem solvers.",
        },
        {
          "@type": "BlogPosting",
          "@id": "https://makerspacemasters.com/blog#enhancing-user-experience-through-design",
          url: "https://makerspacemasters.com/blog#enhancing-user-experience-through-design",
          name: "Enhancing user experience through design",
          description: "Lessons from schools adopting makerspaces globally.",
        },
        {
          "@type": "BlogPosting",
          "@id": "https://makerspacemasters.com/blog#scaling-innovation-in-education",
          url: "https://makerspacemasters.com/blog#scaling-innovation-in-education",
          name: "Scaling innovation in education",
          description: "Lessons from schools adopting makerspaces globally.",
        },
        {
          "@type": "BlogPosting",
          "@id": "https://makerspacemasters.com/blog#implementing-sustainable-practices-in-technology",
          url: "https://makerspacemasters.com/blog#implementing-sustainable-practices-in-technology",
          name: "Implementing sustainable practices in technology",
          description: "Lessons from schools adopting makerspaces globally.",
        },
        {
          "@type": "BlogPosting",
          "@id": "https://makerspacemasters.com/blog#fostering-collaboration-in-remote-teams",
          url: "https://makerspacemasters.com/blog#fostering-collaboration-in-remote-teams",
          name: "Fostering collaboration in remote teams",
          description: "Lessons from schools adopting makerspaces globally.",
        },
        {
          "@type": "BlogPosting",
          "@id": "https://makerspacemasters.com/blog#advancing-accessibility-in-digital-platforms",
          url: "https://makerspacemasters.com/blog#advancing-accessibility-in-digital-platforms",
          name: "Advancing accessibility in digital platforms",
          description: "Lessons from schools adopting makerspaces globally.",
        },
      ],
    },
    {
      "@type": "ItemList",
      "@id": "https://makerspacemasters.com/blog#blog-post-list",
      name: "Latest Blog Posts",
      url: "https://makerspacemasters.com/blog",
      numberOfItems: 8,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          url: "https://makerspacemasters.com/blog#how-makerspaces-spark-creativity",
          name: "How makerspaces spark creativity",
        },
        {
          "@type": "ListItem",
          position: 2,
          url: "https://makerspacemasters.com/blog#designing-future-ready-classrooms",
          name: "Designing future-ready classrooms",
        },
        {
          "@type": "ListItem",
          position: 3,
          url: "https://makerspacemasters.com/blog#building-confidence-by-making",
          name: "Building confidence by making",
        },
        {
          "@type": "ListItem",
          position: 4,
          url: "https://makerspacemasters.com/blog#enhancing-user-experience-through-design",
          name: "Enhancing user experience through design",
        },
        {
          "@type": "ListItem",
          position: 5,
          url: "https://makerspacemasters.com/blog#scaling-innovation-in-education",
          name: "Scaling innovation in education",
        },
        {
          "@type": "ListItem",
          position: 6,
          url: "https://makerspacemasters.com/blog#implementing-sustainable-practices-in-technology",
          name: "Implementing sustainable practices in technology",
        },
        {
          "@type": "ListItem",
          position: 7,
          url: "https://makerspacemasters.com/blog#fostering-collaboration-in-remote-teams",
          name: "Fostering collaboration in remote teams",
        },
        {
          "@type": "ListItem",
          position: 8,
          url: "https://makerspacemasters.com/blog#advancing-accessibility-in-digital-platforms",
          name: "Advancing accessibility in digital platforms",
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://makerspacemasters.com/blog#breadcrumb",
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
      ],
    },
  ],
};

/** Rendered in <head> before the shared stylesheets (robots, canonical, SEO tags, JSON-LD, early styles). */
export const headStart = (
  <>
    <link rel="stylesheet" href={asset("css/pages/blog-1.css")} />
    <link rel="canonical" href="https://makerspacemasters.com/blog" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema1) }} />
  </>
);

/** Rendered in <head> after the shared stylesheets (page stylesheets and styles). */
export const head = (
  <>
    <link rel="preload" as="style" href={asset("css/index.css")} />
    <link rel="stylesheet" href={asset("css/index.css")} />
  </>
);

/** Rendered at the end of <body>, after the footer. */
export const after = <></>;

/** Top-level <style> blocks inside <main>, by position. */
export const mainStyles = [];

/** Scripts carried over from the Laravel page, run in their original order by LegacyScripts. */
export const scripts = {
  head: [{ src: asset("legacy/blog/01-head.js") }],
  main: [],
  end: [{ src: asset("js/index.js"), type: "module" }],
};
