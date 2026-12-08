import { asset } from "@/lib/assets";

const schema1 = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://makerspacemasters.com/makerspace-masters-franchise#service",
      name: "Makerspace+ Franchise & Partner Opportunities",
      serviceType: "Makerspace Franchise Setup, Operations Support, and Business Enablement",
      url: "https://makerspacemasters.com/makerspace-masters-franchise",
      description:
        "Makerspace+ provides a turnkey franchise model for launching and operating makerspaces, including lab design and buildout, equipment and kits, curriculum, Masters Connect platform access, trainer certification, branding, marketing support, operational systems, and ongoing business support.",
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
        "@type": "BusinessAudience",
        audienceType:
          "Entrepreneurs, investors, and partners interested in operating a Makerspace Masters franchise",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        "@id": "https://makerspacemasters.com/makerspace-masters-franchise#franchise-deliverables",
        name: "Franchise Launch Deliverables",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Turnkey Buildout",
              description:
                "Complete lab design and buildout, industry-grade equipment and kits, and a curriculum-ready makerspace operational from day one.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Proven Curriculum",
              description:
                "A structured learning framework that blends hands-on making with future skills for consistent engagement across learner segments.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Operational Backbone",
              description:
                "Standard operating procedures, daily workflows, systems, training, and processes for running the makerspace.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Continuous Support",
              description:
                "Ongoing mentorship, updates, and guidance to strengthen franchise performance and support sustainable growth.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Masters Connect Platform",
              description:
                "Learning-management and business-management platform with student profiles, bookings, revenue analytics, staff scheduling, automated invoicing, and student progression tracking.",
            },
          },
        ],
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://makerspacemasters.com/makerspace-masters-franchise#breadcrumb",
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
          name: "Franchise & Partner Opportunities",
          item: "https://makerspacemasters.com/makerspace-masters-franchise",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://makerspacemasters.com/makerspace-masters-franchise#faq",
      url: "https://makerspacemasters.com/makerspace-masters-franchise",
      name: "Makerspace+ Franchise FAQs",
      inLanguage: "en",
      isPartOf: {
        "@id": "https://makerspacemasters.com/makerspace-masters-franchise#webpage",
      },
      about: {
        "@id": "https://makerspacemasters.com/makerspace-masters-franchise#service",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "What's the total investment required?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Investment covers lab design and buildout, equipment, Masters Connect platform licensing, trainer certification, initial marketing, and 12 months of support. Specific costs vary by location and space size.",
          },
        },
        {
          "@type": "Question",
          name: "What's the break-even timeline?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Most franchises achieve break-even within 6-12 months based on footfall, membership adoption, and program uptake. Your operations dashboard tracks real-time revenue metrics.",
          },
        },
        {
          "@type": "Question",
          name: "Are there ongoing royalties or fees?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, a percentage-based monthly service fee covers platform maintenance, trainer support, curriculum updates, content creation, and technical assistance for seamless operations.",
          },
        },
        {
          "@type": "Question",
          name: "Can I operate multiple locations?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Absolutely. Successful franchisees scale to 2-3 locations within 18-24 months. We provide multi-location operational support and consolidated analytics.",
          },
        },
        {
          "@type": "Question",
          name: "What happens if revenue projections aren't met?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We conduct monthly business reviews, identify growth opportunities, optimize pricing and programming, and adjust marketing strategies to drive footfall and retention.",
          },
        },
        {
          "@type": "Question",
          name: "Who manages day-to-day operations?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You manage the space, community relationships, and bookings. We provide trained facilitators, curriculum delivery, technical support, and operational systems via Masters Connect.",
          },
        },
        {
          "@type": "Question",
          name: "How much staff do I need to hire?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It depends on your space size and session volume. We provide trainer recruitment guidance, certification programs, and ongoing upskilling to build your team efficiently.",
          },
        },
        {
          "@type": "Question",
          name: "What training do I receive before launch?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Comprehensive onboarding includes site setup, system training, curriculum overview, marketing strategy, pricing optimization, and a dedicated launch week with our team on-site.",
          },
        },
        {
          "@type": "Question",
          name: "How often are new modules and content added?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We release updated modules quarterly with the latest industry tools such as Fusion 360, Arduino IDE, and Unreal Engine. All updates are automatically available to your students.",
          },
        },
        {
          "@type": "Question",
          name: "What if equipment breaks down?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The technical support team handles troubleshooting remotely. We coordinate repairs, provide backup equipment during downtime, and cover maintenance costs under the service agreement.",
          },
        },
        {
          "@type": "Question",
          name: "How do I generate revenue from different age groups?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Drop-in sessions serve casual learners, memberships lock in recurring revenue, bootcamps offer premium pricing, school programs add bulk revenue, and corporate workshops create seasonal spikes.",
          },
        },
        {
          "@type": "Question",
          name: "Can I sell equipment and kits to students?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Branded kits, take-home projects, and advanced equipment purchases create additional margin. We provide inventory management and supplier relationships to optimize margins.",
          },
        },
        {
          "@type": "Question",
          name: "How do I attract walk-in customers?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The Masters Connect platform includes marketing templates, social media content, local SEO optimization, and referral program management. We support community events and grand openings.",
          },
        },
        {
          "@type": "Question",
          name: "What's typical monthly revenue potential?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Revenue varies by location, footfall, and program mix. Strong franchises generate revenue through recurring memberships, per-visit sessions, bootcamps, and corporate programs.",
          },
        },
        {
          "@type": "Question",
          name: "How do I scale revenue without hiring more staff?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Automation through Masters Connect reduces administrative overhead. Tiered pricing, group programs, and online extended content keep revenue growing without proportional staff increases.",
          },
        },
        {
          "@type": "Question",
          name: "How does Masters Connect help manage my business?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The complete dashboard tracks student profiles, revenue per session, footfall analytics, staff scheduling, booking management, automated invoicing, and student progression data in real time.",
          },
        },
        {
          "@type": "Question",
          name: "What is PAL and how does it work?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "PAL (Personalized AI Learning) assesses student skill levels, recommends personalized learning paths across 21+ modules, and tracks progress with adaptive difficulty adjustments.",
          },
        },
        {
          "@type": "Question",
          name: "Do parents see their child's progress?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Parents access portfolios, skill badges, project showcases, and progress reports through Masters Connect, giving them visibility into real skill-building outcomes.",
          },
        },
        {
          "@type": "Question",
          name: "Is the platform user-friendly for non-tech franchisees?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. The intuitive design requires minimal training. The dashboard is visual with key metrics highlighted, and the support team is available 24/7 for troubleshooting or questions.",
          },
        },
        {
          "@type": "Question",
          name: "Can I integrate my existing booking or payment system?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Masters Connect integrates with popular tools and can work alongside existing systems. The technical team assists with smooth integration and data migration.",
          },
        },
        {
          "@type": "Question",
          name: "What age groups can use the makerspace?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "All ages. Modules and experiences are tailored for K-12 students aged 5-18, with separate offerings for adults and lifelong learners. The same space serves everyone through different experiences.",
          },
        },
        {
          "@type": "Question",
          name: "What skills do students actually develop?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Students develop design thinking, collaboration, problem-solving, hands-on technical skills in robotics, fabrication, and coding, creativity, iterative prototyping, and confidence through tangible project outcomes.",
          },
        },
        {
          "@type": "Question",
          name: "How is safety managed with power tools and equipment?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "All equipment is designed for student use with comprehensive safety protocols. Trainers provide certification, supervision ratios are maintained, and safety audits happen regularly.",
          },
        },
        {
          "@type": "Question",
          name: "Can I customize programs for my local market?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. While the core curriculum is standardized, franchisees can add local workshops, partner with schools on custom modules, and tailor programs to community interests.",
          },
        },
        {
          "@type": "Question",
          name: "How do you build community and loyalty?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Gamified portfolios, peer projects, showcase events, graduation ceremonies for bootcamps, member recognition, and exclusive community events foster belonging and long-term retention.",
          },
        },
      ],
    },
  ],
};

/** Rendered in <head> before the shared stylesheets (robots, canonical, SEO tags, JSON-LD, early styles). */
export const headStart = (
  <>
    <link rel="stylesheet" href={asset("css/pages/franchise-1.css")} />
    <link rel="canonical" href="https://makerspacemasters.com/makerspace-masters-franchise" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema1) }} />
  </>
);

/** Rendered in <head> after the shared stylesheets (page stylesheets and styles). */
export const head = (
  <>
    <link rel="preload" as="style" href={asset("css/franchise.css")} />
    <link rel="stylesheet" href={asset("css/franchise.css")} />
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
    { src: asset("legacy/franchise/03-head.js") },
    { src: asset("legacy/franchise/04-head.js") },
    { src: asset("legacy/franchise/05-head.js") },
    { src: asset("legacy/franchise/06-head.js") },
    { src: asset("legacy/franchise/07-head.js") },
    { src: "https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js" },
    { src: asset("legacy/masters-x/01-head.js") },
  ],
  main: [],
  end: [{ src: "/js/index.js" }, { src: "/js/navroutes.js" }],
};
