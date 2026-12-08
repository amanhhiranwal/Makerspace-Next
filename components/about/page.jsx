const schema1 = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": "https://makerspacemasters.com/about-us#webpage",
      url: "https://makerspacemasters.com/about-us",
      name: "About Us | Makerspace Masters",
      description:
        "Learn about Makerspace Masters, its mission to transform education through makerspaces, its global expansion across India, the UAE, and the United States, and its work with schools and institutions.",
      inLanguage: "en",
      isPartOf: {
        "@id": "https://makerspacemasters.com/#website",
      },
      about: {
        "@id": "https://makerspacemasters.com/#organization",
      },
      mainEntity: {
        "@id": "https://makerspacemasters.com/#organization",
      },
      publisher: {
        "@id": "https://makerspacemasters.com/#organization",
      },
    },
    {
      "@type": "Organization",
      "@id": "https://makerspacemasters.com/#organization",
      name: "Makerspace Masters India Private Limited",
      alternateName: ["Makerspace Masters", "Makerspace Masters India Pvt Ltd"],
      url: "https://makerspacemasters.com/",
      email: "hello@makerspacemasters.com",
      telephone: "1800-547-7600",
      description:
        "Makerspace Masters is a global innovation ecosystem that designs, delivers, and manages premium makerspaces, STEM labs, robotics labs, and hands-on learning environments for schools, colleges, and educational institutions.",
      foundingDate: "2025",
      founder: {
        "@id": "https://makerspacemasters.com/about-us#darpan-sethi",
      },
      address: {
        "@id": "https://makerspacemasters.com/#noida-address",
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
      knowsAbout: [
        "Makerspaces",
        "STEM Education",
        "Robotics Education",
        "Innovation Labs",
        "Digital Fabrication",
        "Entrepreneurship Education",
        "Hands-on Learning",
      ],
      slogan: "Makerspaces are not labs, they are mindsets.",
    },
    {
      "@type": "Person",
      "@id": "https://makerspacemasters.com/about-us#darpan-sethi",
      name: "Darpan Sethi",
      jobTitle: "Founder",
      worksFor: {
        "@id": "https://makerspacemasters.com/#organization",
      },
      description:
        "Darpan Sethi is the Founder of Makerspace Masters, a global innovation ecosystem focused on transforming education through makerspaces, hands-on learning, and future-ready innovation labs.",
    },
    {
      "@type": "Organization",
      "@id": "https://makerspacemasters.com/about-us#india-expansion",
      name: "Makerspace Masters India Expansion",
      parentOrganization: {
        "@id": "https://makerspacemasters.com/#organization",
      },
      foundingDate: "2025-04",
      location: {
        "@id": "https://makerspacemasters.com/#noida-address",
      },
      areaServed: {
        "@type": "Country",
        name: "India",
      },
    },
    {
      "@type": "Organization",
      "@id": "https://makerspacemasters.com/about-us#uae-expansion",
      name: "Makerspace Masters UAE Expansion",
      parentOrganization: {
        "@id": "https://makerspacemasters.com/#organization",
      },
      foundingDate: "11-04-2025",
      location: {
        "@type": "Place",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Building A1, Dubai Digital Park, Dubai Silicon Oasis",
          addressLocality: "Dubai",
          addressCountry: "AE",
        },
      },
      areaServed: {
        "@type": "Country",
        name: "United Arab Emirates",
      },
    },
    {
      "@type": "Organization",
      "@id": "https://makerspacemasters.com/about-us#usa-expansion",
      name: "Makerspace Masters USA Expansion",
      parentOrganization: {
        "@id": "https://makerspacemasters.com/#organization",
      },
      foundingDate: "2025-12",
      location: {
        "@type": "Place",
        address: {
          "@type": "PostalAddress",
          streetAddress: "30 N Gould St Ste R",
          addressLocality: "Sheridan",
          addressRegion: "WY",
          postalCode: "82801",
          addressCountry: "US",
        },
      },
      areaServed: {
        "@type": "Country",
        name: "United States",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://makerspacemasters.com/about-us#breadcrumb",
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
          name: "About Us",
          item: "https://makerspacemasters.com/about-us",
        },
      ],
    },
  ],
};

/** Rendered in <head> before the shared stylesheets (robots, canonical, SEO tags, JSON-LD, early styles). */
export const headStart = (
  <>
    <link rel="canonical" href="https://makerspacemasters.com/about-us" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema1) }} />
  </>
);

/** Rendered in <head> after the shared stylesheets (page stylesheets and styles). */
export const head = (
  <>
    <link rel="stylesheet" href="/css/about.css?v=1796635921" />
  </>
);

/** Rendered at the end of <body>, after the footer. */
export const after = <></>;

/** Top-level <style> blocks inside <main>, by position. */
export const mainStyles = [];

/** Scripts carried over from the Laravel page, run in their original order by LegacyScripts. */
export const scripts = {
  head: [],
  main: [],
  end: [{ src: "/js/about.js?v=1796635921" }],
};
