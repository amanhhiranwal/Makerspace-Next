import { asset } from "@/lib/assets";

const schema1 = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://makerspacemasters.com/makerspace-masters-x#service",
      name: "Masters X: Advanced Innovation & Prototyping Labs for Colleges",
      serviceType: "College Innovation Lab, Prototyping Lab, and Entrepreneurship Ecosystem Setup",
      url: "https://makerspacemasters.com/makerspace-masters-x",
      description:
        "Masters X helps colleges and higher-education institutions turn academic learning into entrepreneurial action through structured innovation journeys, mentorship, hands-on learning, industry collaboration, custom ecosystem design, and startup-ready prototyping labs.",
      provider: {
        "@id": "https://makerspacemasters.com/#organization",
      },
      areaServed: [
        {
          "@type": "Country",
          name: "India",
        },
        {
          "@type": "Country",
          name: "United Arab Emirates",
        },
        {
          "@type": "Country",
          name: "United States",
        },
      ],
      audience: {
        "@type": "EducationalAudience",
        audienceType: "Colleges, universities, and higher-education institutions",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        "@id": "https://makerspacemasters.com/makerspace-masters-x#module-packages",
        name: "Masters X Module Sets",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Starter Set: Startup Tech Stack",
              description:
                "An entry-level innovation lab package with 7-9 modules for emerging technologies and rapid prototyping. Includes Puppetry, Building Blocks, 3D Printing, Stop Motion, Clay Art, and Aero Modelling. Designed for students building first hardware prototypes and technology ventures.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Core Set: Advanced Maker Ecosystem",
              description:
                "A recommended 12-15 module package for technical innovation across disciplines. Includes Wood Work, Metal Work, Aero Modelling, AR/VR, Mechatronics, and Fabrication. Designed for engineering students building advanced functional prototypes.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Master Set: Full Innovation Enterprise",
              description:
                "A complete innovation-center and incubator package covering all 21 modules for end-to-end product development. Includes Wood Working, Resin Art, Paper Mache, Mechatronics, Vinyl Art, Clay Art, and additional specialized labs.",
            },
          },
        ],
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://makerspacemasters.com/makerspace-masters-x#breadcrumb",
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
          name: "Masters X",
          item: "https://makerspacemasters.com/makerspace-masters-x",
        },
      ],
    },
    {
      "@type": "ItemList",
      "@id": "https://makerspacemasters.com/makerspace-masters-x#interdisciplinary-modules",
      name: "20+ Interdisciplinary Modules",
      description:
        "Interdisciplinary learning modules offered through Masters X for colleges and higher-education institutions.",
      url: "https://makerspacemasters.com/makerspace-masters-x",
      numberOfItems: 18,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: {
            "@type": "Course",
            name: "Wood Work",
          },
        },
        {
          "@type": "ListItem",
          position: 2,
          item: {
            "@type": "Course",
            name: "Metal Work",
          },
        },
        {
          "@type": "ListItem",
          position: 3,
          item: {
            "@type": "Course",
            name: "Reverse Engineering",
          },
        },
        {
          "@type": "ListItem",
          position: 4,
          item: {
            "@type": "Course",
            name: "Mechatronics",
          },
        },
        {
          "@type": "ListItem",
          position: 5,
          item: {
            "@type": "Course",
            name: "Clay Art",
          },
        },
        {
          "@type": "ListItem",
          position: 6,
          item: {
            "@type": "Course",
            name: "Building Blocks",
          },
        },
        {
          "@type": "ListItem",
          position: 7,
          item: {
            "@type": "Course",
            name: "Stop Motion Animation",
          },
        },
        {
          "@type": "ListItem",
          position: 8,
          item: {
            "@type": "Course",
            name: "Papier Mache",
          },
        },
        {
          "@type": "ListItem",
          position: 9,
          item: {
            "@type": "Course",
            name: "Audio-Video-Radio",
          },
        },
        {
          "@type": "ListItem",
          position: 10,
          item: {
            "@type": "Course",
            name: "Print & Packaging",
          },
        },
        {
          "@type": "ListItem",
          position: 11,
          item: {
            "@type": "Course",
            name: "Aero Modelling",
          },
        },
        {
          "@type": "ListItem",
          position: 12,
          item: {
            "@type": "Course",
            name: "Resin Art",
          },
        },
        {
          "@type": "ListItem",
          position: 13,
          item: {
            "@type": "Course",
            name: "Origami",
          },
        },
        {
          "@type": "ListItem",
          position: 14,
          item: {
            "@type": "Course",
            name: "AR/VR",
          },
        },
        {
          "@type": "ListItem",
          position: 15,
          item: {
            "@type": "Course",
            name: "Digital Fabrication",
          },
        },
        {
          "@type": "ListItem",
          position: 16,
          item: {
            "@type": "Course",
            name: "3D Printing",
          },
        },
        {
          "@type": "ListItem",
          position: 17,
          item: {
            "@type": "Course",
            name: "Sublimation Printing",
          },
        },
        {
          "@type": "ListItem",
          position: 18,
          item: {
            "@type": "Course",
            name: "Vinyl Art",
          },
        },
      ],
    },
  ],
};

/** Rendered in <head> before the shared stylesheets (robots, canonical, SEO tags, JSON-LD, early styles). */
export const headStart = (
  <>
    <link rel="canonical" href="https://makerspacemasters.com/makerspace-masters-x" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema1) }} />
  </>
);

/** Rendered in <head> after the shared stylesheets (page stylesheets and styles). */
export const head = (
  <>
    <link rel="preload" as="style" href={asset("css/makerspace-masters-x.css")} />
    <link rel="stylesheet" href={asset("css/makerspace-masters-x.css")} />
  </>
);

/** Rendered at the end of <body>, after the footer. */
export const after = <></>;

/** Top-level <style> blocks inside <main>, by position. */
export const mainStyles = [];

/** Scripts carried over from the Laravel page, run in their original order by LegacyScripts. */
export const scripts = {
  head: [
    { src: "https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js" },
    { src: asset("legacy/masters-x/01-head.js") },
    { src: asset("legacy/masters-x/02-head.js") },
    { src: asset("legacy/masters-x/03-head.js") },
  ],
  main: [{ src: asset("legacy/home/02-main.js") }],
  end: [
    { src: asset("js/makerspace-masters-x.js"), type: "module" },
    { src: asset("js/navroutes.js"), type: "module" },
  ],
};
