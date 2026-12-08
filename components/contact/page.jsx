import { asset } from "@/lib/assets";

const schema1 = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://makerspacemasters.com/#organization",
      name: "Makerspace Masters India Private Limited",
      alternateName: ["Makerspace Masters", "Makerspace Masters India Pvt Ltd"],
      url: "https://makerspacemasters.com/",
      email: "hello@makerspacemasters.com",
      telephone: "1800-547-7600",
      contactPoint: [
        {
          "@type": "ContactPoint",
          "@id": "https://makerspacemasters.com/#sales-contact",
          contactType: "sales",
          email: "hello@makerspacemasters.com",
          telephone: "1800-547-7600",
          availableLanguage: "English",
          areaServed: ["IN", "AE", "US"],
        },
        {
          "@type": "ContactPoint",
          "@id": "https://makerspacemasters.com/#support-contact",
          contactType: "customer support",
          email: "hello@makerspacemasters.com",
          telephone: "1800-547-7600",
          availableLanguage: "English",
          areaServed: ["IN", "AE", "US"],
        },
        {
          "@type": "ContactPoint",
          "@id": "https://makerspacemasters.com/#general-contact",
          contactType: "customer service",
          email: "hello@makerspacemasters.com",
          telephone: "1800-547-7600",
          availableLanguage: "English",
          areaServed: ["IN", "AE", "US"],
        },
      ],
      address: {
        "@type": "PostalAddress",
        "@id": "https://makerspacemasters.com/#noida-address",
        streetAddress: "B66, Sector 65",
        addressLocality: "Noida",
        addressRegion: "Uttar Pradesh",
        postalCode: "201301",
        addressCountry: "IN",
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
    },
    {
      "@type": "WebSite",
      "@id": "https://makerspacemasters.com/#website",
      url: "https://makerspacemasters.com/",
      name: "Makerspace Masters",
      publisher: {
        "@id": "https://makerspacemasters.com/#organization",
      },
      inLanguage: "en",
    },
    {
      "@type": "ContactPage",
      "@id": "https://makerspacemasters.com/contact#webpage",
      url: "https://makerspacemasters.com/contact",
      name: "Contact Makerspace Masters | STEM & Robotics Lab Setup",
      isPartOf: {
        "@id": "https://makerspacemasters.com/#website",
      },
      about: {
        "@id": "https://makerspacemasters.com/#organization",
      },
      mainEntity: {
        "@id": "https://makerspacemasters.com/#organization",
      },
      inLanguage: "en",
      description:
        "Contact Makerspace Masters for makerspace, STEM, robotics, and innovation lab setup inquiries, partner support, and general information.",
    },
    {
      "@type": "LocalBusiness",
      "@id": "https://makerspacemasters.com/contact#noida-office",
      name: "Makerspace Masters India Private Limited",
      parentOrganization: {
        "@id": "https://makerspacemasters.com/#organization",
      },
      url: "https://makerspacemasters.com/contact",
      email: "hello@makerspacemasters.com",
      telephone: "1800-547-7600",
      address: {
        "@id": "https://makerspacemasters.com/#noida-address",
      },
      areaServed: {
        "@type": "Country",
        name: "India",
      },
    },
    {
      "@type": "LocalBusiness",
      "@id": "https://makerspacemasters.com/contact#dubai-office",
      name: "Makerspace Masters Innovations",
      parentOrganization: {
        "@id": "https://makerspacemasters.com/#organization",
      },
      url: "https://makerspacemasters.com/contact",
      email: "hello@makerspacemasters.com",
      telephone: "1800-547-7600",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Building A1, Dubai Digital Park, Dubai Silicon Oasis",
        addressLocality: "Dubai",
        addressCountry: "AE",
      },
      areaServed: {
        "@type": "Country",
        name: "United Arab Emirates",
      },
    },
    {
      "@type": "LocalBusiness",
      "@id": "https://makerspacemasters.com/contact#usa-office",
      name: "Makerspace Masters LLC",
      parentOrganization: {
        "@id": "https://makerspacemasters.com/#organization",
      },
      url: "https://makerspacemasters.com/contact",
      email: "hello@makerspacemasters.com",
      telephone: "1800-547-7600",
      address: {
        "@type": "PostalAddress",
        streetAddress: "30 N Gould St Ste R",
        addressLocality: "Sheridan",
        addressRegion: "WY",
        postalCode: "82801",
        addressCountry: "US",
      },
      areaServed: {
        "@type": "Country",
        name: "United States",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://makerspacemasters.com/contact#breadcrumb",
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
          name: "Contact",
          item: "https://makerspacemasters.com/contact",
        },
      ],
    },
  ],
};

/** Rendered in <head> before the shared stylesheets (robots, canonical, SEO tags, JSON-LD, early styles). */
export const headStart = (
  <>
    <link rel="stylesheet" href={asset("css/pages/contact-1.css")} />
    <link rel="canonical" href="https://makerspacemasters.com/contact" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema1) }} />
  </>
);

/** Rendered in <head> after the shared stylesheets (page stylesheets and styles). */
export const head = (
  <>
    <link rel="stylesheet" href="/css/index.css" />
  </>
);

/** Rendered at the end of <body>, after the footer. */
export const after = <></>;

/** Top-level <style> blocks inside <main>, by position. */
export const mainStyles = [];

/** Scripts carried over from the Laravel page, run in their original order by LegacyScripts. */
export const scripts = {
  head: [{ src: asset("legacy/contact/01-head.js") }],
  main: [],
  end: [{ src: asset("js/index.js"), type: "module" }],
};
