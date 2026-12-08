import { asset } from "@/lib/assets";

const schema1 = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://makerspacemasters.com/makerspace-Kaushal#service",
      name: "Kaushal Bodh: CBSE-Aligned Vocational Skill Labs",
      serviceType: "CBSE Kaushal Bodh Lab Design, Setup, Curriculum Implementation, and Teacher Enablement",
      url: "https://makerspacemasters.com/makerspace-Kaushal",
      description:
        "Makerspace Masters provides an end-to-end delivery system for CBSE Kaushal Bodh in Classes 6-8, including lab design and setup, NCERT-aligned curriculum, teacher training and facilitation support, assessment systems, and Kaushal Mela execution.",
      provider: {
        "@id": "https://makerspacemasters.com/#organization",
      },
      areaServed: {
        "@type": "Country",
        name: "India",
      },
      audience: [
        {
          "@type": "EducationalAudience",
          audienceType: "CBSE schools implementing Kaushal Bodh for Classes 6-8",
        },
        {
          "@type": "EducationalAudience",
          audienceType: "School principals and academic directors",
        },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        "@id": "https://makerspacemasters.com/makerspace-Kaushal#delivery-system",
        name: "Kaushal Bodh End-to-End Delivery System",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Lab Design & Setup",
              description:
                "Design and buildout of maker infrastructure, including tools, materials, and space layout mapped to the three NCERT work domains.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "NCERT-Aligned Curriculum",
              description:
                "A structured learning framework combining hands-on making with future skills, designed for consistent engagement across learner segments.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Teacher Training & Facilitation Support",
              description:
                "Standard operating procedures, daily workflows, systems, training, and processes to help teachers move from instruction to project facilitation.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Assessment & Kaushal Mela",
              description:
                "Assessment support, ongoing mentorship, updates, and guidance for portfolio documentation, project evaluation, and year-end Kaushal Mela execution.",
            },
          },
        ],
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://makerspacemasters.com/makerspace-Kaushal#breadcrumb",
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
          name: "Kaushal Bodh",
          item: "https://makerspacemasters.com/makerspace-Kaushal",
        },
      ],
    },
    {
      "@type": "ItemList",
      "@id": "https://makerspacemasters.com/makerspace-Kaushal#kaushal-bodh-domains",
      name: "Kaushal Bodh Work Domains",
      description: "The three NCERT work domains covered through Kaushal Bodh projects in Classes 6-8.",
      url: "https://makerspacemasters.com/makerspace-Kaushal",
      numberOfItems: 3,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: {
            "@type": "Course",
            name: "Work with Life Forms",
            description: "Kaushal Bodh projects focused on working with life forms.",
          },
        },
        {
          "@type": "ListItem",
          position: 2,
          item: {
            "@type": "Course",
            name: "Work with Materials & Machines",
            description: "Kaushal Bodh projects focused on working with materials and machines.",
          },
        },
        {
          "@type": "ListItem",
          position: 3,
          item: {
            "@type": "Course",
            name: "Human Services",
            description: "Kaushal Bodh projects focused on human services.",
          },
        },
      ],
    },
  ],
};

/** Rendered in <head> before the shared stylesheets (robots, canonical, SEO tags, JSON-LD, early styles). */
export const headStart = (
  <>
    <link rel="stylesheet" href={asset("css/pages/kaushal-1.css")} />
    <link rel="canonical" href="https://makerspacemasters.com/makerspace-Kaushal" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema1) }} />
  </>
);

/** Rendered in <head> after the shared stylesheets (page stylesheets and styles). */
export const head = (
  <>
    <link rel="preload" as="style" href={asset("css/franchise.css")} />
    <link rel="stylesheet" href={asset("css/franchise.css")} />
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />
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
    { src: asset("legacy/franchise/02-head.js") },
    { src: asset("legacy/kaushal/01-head.js") },
    { src: asset("legacy/kaushal/02-head.js") },
    { src: asset("legacy/franchise/05-head.js") },
    { src: asset("legacy/franchise/06-head.js") },
    { src: asset("legacy/franchise/07-head.js") },
    { src: "https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js" },
    { src: asset("legacy/masters-x/01-head.js") },
  ],
  main: [],
  end: [
    { src: asset("js/index.js"), type: "module" },
    { src: asset("js/navroutes.js"), type: "module" },
  ],
};
