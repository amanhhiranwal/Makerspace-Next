import { asset } from "@/lib/assets";

const schema1 = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://makerspacemasters.com/makerspace-masters-arena#service",
      name: "Makerspace Arena: Interactive Innovation Spaces & Prototyping Hubs",
      serviceType: "Makerspace Membership, Hands-on Learning Sessions, Workshops, and Maker Events",
      url: "https://makerspacemasters.com/makerspace-masters-arena",
      description:
        "Makerspace Arena is an interactive innovation space and prototyping hub where children, young adults, families, and creators can explore maker zones, join walk-in or long-form sessions, participate in challenges and events, and build hands-on projects across robotics, design thinking, AR/VR, AI, and more.",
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
      audience: [
        {
          "@type": "PeopleAudience",
          audienceType: "Children aged 5-12 and young makers",
        },
        {
          "@type": "PeopleAudience",
          audienceType: "Families, first-time makers, students, and curious drop-ins",
        },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        "@id": "https://makerspacemasters.com/makerspace-masters-arena#membership-plans",
        name: "Arena Membership Plans",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Explorer Membership",
              description:
                "Monthly membership for curious beginners, including access to 4 maker sessions per month, basic mentorship, and weekend projects.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Innovator Membership",
              description:
                "Quarterly membership offering deeper engagement, unlimited weekend projects and events, and access to all Maker Zones.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Creator Membership",
              description:
                "Annual full-membership experience with exclusive project slots and challenges, access to industry-grade tools and spaces, and featuring on the Arena Showcase Wall.",
            },
          },
        ],
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://makerspacemasters.com/makerspace-masters-arena#breadcrumb",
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
          name: "Makerspace Arena",
          item: "https://makerspacemasters.com/makerspace-masters-arena",
        },
      ],
    },
    {
      "@type": "ItemList",
      "@id": "https://makerspacemasters.com/makerspace-masters-arena#innovation-modules",
      name: "Arena Innovation Modules",
      description: "Hands-on innovation modules available through Makerspace Arena.",
      url: "https://makerspacemasters.com/makerspace-masters-arena",
      numberOfItems: 18,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: {
            "@type": "Course",
            name: "Clay Art",
          },
        },
        {
          "@type": "ListItem",
          position: 2,
          item: {
            "@type": "Course",
            name: "Building Blocks",
          },
        },
        {
          "@type": "ListItem",
          position: 3,
          item: {
            "@type": "Course",
            name: "Stop Motion Animation",
          },
        },
        {
          "@type": "ListItem",
          position: 4,
          item: {
            "@type": "Course",
            name: "Papier Mache",
          },
        },
        {
          "@type": "ListItem",
          position: 5,
          item: {
            "@type": "Course",
            name: "Origami",
          },
        },
        {
          "@type": "ListItem",
          position: 6,
          item: {
            "@type": "Course",
            name: "Audio-Video-Radio",
          },
        },
        {
          "@type": "ListItem",
          position: 7,
          item: {
            "@type": "Course",
            name: "AR/VR",
          },
        },
        {
          "@type": "ListItem",
          position: 8,
          item: {
            "@type": "Course",
            name: "Print & Packaging",
          },
        },
        {
          "@type": "ListItem",
          position: 9,
          item: {
            "@type": "Course",
            name: "Digital Fabrication - Laser",
          },
        },
        {
          "@type": "ListItem",
          position: 10,
          item: {
            "@type": "Course",
            name: "3D Printing",
          },
        },
        {
          "@type": "ListItem",
          position: 11,
          item: {
            "@type": "Course",
            name: "Resin Art",
          },
        },
        {
          "@type": "ListItem",
          position: 12,
          item: {
            "@type": "Course",
            name: "Wood Work",
          },
        },
        {
          "@type": "ListItem",
          position: 13,
          item: {
            "@type": "Course",
            name: "Metal Work",
          },
        },
        {
          "@type": "ListItem",
          position: 14,
          item: {
            "@type": "Course",
            name: "Reverse Engineering",
          },
        },
        {
          "@type": "ListItem",
          position: 15,
          item: {
            "@type": "Course",
            name: "Aero Modelling",
          },
        },
        {
          "@type": "ListItem",
          position: 16,
          item: {
            "@type": "Course",
            name: "Mechatronics",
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
    <link rel="stylesheet" href={asset("css/pages/arena-1.css")} />
    <link rel="canonical" href="https://makerspacemasters.com/makerspace-masters-arena" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema1) }} />
  </>
);

/** Rendered in <head> after the shared stylesheets (page stylesheets and styles). */
export const head = (
  <>
    <link rel="preload" as="style" href={asset("css/makerspace-masters-x.css")} />
    <link rel="stylesheet" href={asset("css/makerspace-masters-x.css")} />
    <link rel="stylesheet" href="/css/arena.css" />
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css" />
  </>
);

/** Rendered at the end of <body>, after the footer. */
export const after = (
  <>
    <link rel="stylesheet" href={asset("css/pages/arena-2.css")} />
    {/* GSAP */}
    {/* Initialize Swiper */}
    {/* Swiper JS */}
    {/* <script>
        document.addEventListener("DOMContentLoaded", () => {
            const headerHeight = document.querySelector(".top-strip").offsetHeight +
                document.querySelector(".navbar").offsetHeight;
            document.querySelector(".navbarheight-adjust").style.marginTop = headerHeight + "px";
        });
    </script> */}
  </>
);

/** Top-level <style> blocks inside <main>, by position. */
export const mainStyles = [];

/** Scripts carried over from the Laravel page, run in their original order by LegacyScripts. */
export const scripts = {
  head: [],
  main: [{ src: asset("legacy/home/02-main.js") }, { src: asset("legacy/home/03-main.js") }],
  end: [
    { src: "/js/navroutes.js" },
    { src: "https://cdnjs.cloudflare.com/ajax/libs/gsap/1.20.2/TweenMax.min.js" },
    { src: asset("legacy/arena/01-end.js") },
    { src: asset("legacy/arena/02-end.js") },
    { src: asset("legacy/arena/03-end.js") },
    { src: asset("legacy/arena/04-end.js") },
    { src: asset("js/makerspace-masters-x.js"), type: "module" },
    { src: "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js" },
    { src: "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js" },
    { src: asset("legacy/arena/05-end.js") },
    { src: asset("legacy/arena/06-end.js") },
    { src: asset("legacy/arena/07-end.js") },
    { src: asset("legacy/arena/08-end.js") },
    { src: asset("legacy/arena/08-end.js") },
    { src: asset("legacy/arena/09-end.js") },
    { src: "https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js" },
    { src: asset("legacy/arena/10-end.js") },
  ],
};
