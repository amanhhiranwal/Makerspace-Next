import { asset } from "@/lib/assets";

const schema1 = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://makerspacemasters.com/privacy-policy#webpage",
      url: "https://makerspacemasters.com/privacy-policy",
      name: "Privacy Policy - Makerspace Masters",
      description:
        "Privacy Policy explaining how Makerspace Masters collects, uses, stores, protects, and shares personal information submitted through makerspacemasters.com.",
      inLanguage: "en",
      datePublished: "2026-09-10",
      dateModified: "2026-09-10",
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
        "@id": "https://makerspacemasters.com/privacy-policy#privacy-policy-document",
      },
    },
    {
      "@type": "CreativeWork",
      "@id": "https://makerspacemasters.com/privacy-policy#privacy-policy-document",
      name: "Makerspace Masters Privacy Policy",
      url: "https://makerspacemasters.com/privacy-policy",
      datePublished: "2026-09-10",
      dateModified: "2026-09-10",
      inLanguage: "en",
      creator: {
        "@id": "https://makerspacemasters.com/#organization",
      },
      publisher: {
        "@id": "https://makerspacemasters.com/#organization",
      },
      about: ["Privacy", "Data Protection", "Cookies", "Google Analytics", "Personal Data", "Data Security"],
      description:
        "This Privacy Policy explains how Makerspace Masters collects, uses, stores, protects, and shares personal information provided by visitors to makerspacemasters.com or users who submit an enquiry through the website.",
    },
    {
      "@type": "Organization",
      "@id": "https://makerspacemasters.com/#organization",
      name: "Makerspace Masters India Private Limited",
      alternateName: ["Makerspace Masters", "Makerspace Masters India Pvt Ltd"],
      url: "https://makerspacemasters.com/",
      email: "hello@makerspacemasters.com",
      telephone: "1800-547-7600",
      address: {
        "@id": "https://makerspacemasters.com/#noida-address",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://makerspacemasters.com/privacy-policy#breadcrumb",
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
          name: "Privacy Policy",
          item: "https://makerspacemasters.com/privacy-policy",
        },
      ],
    },
  ],
};

/** Rendered in <head> before the shared stylesheets (robots, canonical, SEO tags, JSON-LD, early styles). */
export const headStart = (
  <>
    <link rel="canonical" href="https://makerspacemasters.com/privacy-policy" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema1) }} />
  </>
);

/** Rendered in <head> after the shared stylesheets (page stylesheets and styles). */
export const head = (
  <>
    <link rel="stylesheet" href={asset("css/pages/privacy-policy-1.css")} />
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
  end: [{ src: asset("legacy/privacy-policy/01-end.js") }],
};
