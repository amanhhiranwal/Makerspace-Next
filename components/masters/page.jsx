import { asset } from "@/lib/assets";

const schema1 = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://makerspacemasters.com/makerspace-masters#service",
      name: "Makerspace Masters: Turnkey STEM & Robotics Labs for K-12 Schools",
      serviceType: "Turnkey Makerspace, STEM, and Robotics Lab Setup",
      url: "https://makerspacemasters.com/makerspace-masters",
      description:
        "Makerspace Masters creates complete makerspaces for K-12 schools through lab design and build, a curriculum-agnostic learning platform with 21+ hands-on courses, industry-grade tools and equipment, and teacher training and support.",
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
        audienceType: "K-12 schools and educational institutions",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        "@id": "https://makerspacemasters.com/makerspace-masters#module-packages",
        name: "Makerspace Module Packages",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Starter Set: Starter Creative Exploration",
              description:
                "An introductory makerspace package for younger students, including Puppetry, Building Blocks, 3D Printing, Stop Motion, Clay Art, and Vinyl Art modules.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Core Set: Building Skills With Focus",
              description:
                "A recommended makerspace package aligned with NEP 2020, including Wood Work, Metal Work, Aero Modelling, AR/VR, Mechatronics, and Fabrication modules.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Master Set: Full Makerspace Experience",
              description:
                "A comprehensive makerspace package with advanced modules across 21+ domains, including Wood Working, Resin Art, Paper Mache, Mechatronics, Vinyl Art, Clay Art, CNC, welding, fabrication, and creative engineering.",
            },
          },
        ],
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://makerspacemasters.com/makerspace-masters#breadcrumb",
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
          name: "Makerspace Masters",
          item: "https://makerspacemasters.com/makerspace-masters",
        },
      ],
    },
    {
      "@type": "ItemList",
      "@id": "https://makerspacemasters.com/makerspace-masters#interdisciplinary-modules",
      name: "20+ Interdisciplinary Modules",
      description:
        "Interdisciplinary makerspace modules offered through Makerspace Masters for K-12 schools.",
      url: "https://makerspacemasters.com/makerspace-masters",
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
    <link rel="canonical" href="https://makerspacemasters.com/makerspace-masters" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema1) }} />
  </>
);

/** Rendered in <head> after the shared stylesheets (page stylesheets and styles). */
export const head = (
  <>
    <link rel="preload" as="style" href={asset("css/makerspace-masters.css")} />
    <link rel="stylesheet" href={asset("css/makerspace-masters.css")} />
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
    { src: asset("legacy/masters/01-head.js") },
    { src: asset("legacy/masters/02-head.js") },
    { src: asset("legacy/masters/03-head.js") },
  ],
  main: [{ src: asset("legacy/home/02-main.js") }],
  end: [{ src: "/js/makerspace-masters.js" }, { src: "/js/navroutes.js" }],
};
