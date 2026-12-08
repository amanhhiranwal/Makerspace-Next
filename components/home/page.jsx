import { asset } from "@/lib/assets";

const schema1 = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://makerspacemasters.com/#organization",
      name: "Makerspace Masters India Private Limited",
      alternateName: ["Makerspace Masters", "Makerspace Masters India PVT LTD"],
      url: "https://makerspacemasters.com/",
      logo: {
        "@type": "ImageObject",
        "@id": "https://makerspacemasters.com/#logo",
        url: "https://makerspacemasters.com/images/common/mainLogo.svg",
        contentUrl: "https://makerspacemasters.com/images/common/mainLogo.svg",
        caption: "Makerspace Masters logo",
      },
      email: "hello@makerspacemasters.com",
      telephone: "1800-547-7600",
      address: {
        "@type": "PostalAddress",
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
      sameAs: [
        "https://www.linkedin.com/company/makerspace-masters",
        "https://www.instagram.com/makerspacemasters/",
        "https://www.facebook.com/people/Makerspace-Masters/61592327500814/#",
        "https://www.youtube.com/@MakerspaceMasters",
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
      "@type": "WebPage",
      "@id": "https://makerspacemasters.com/#webpage",
      url: "https://makerspacemasters.com/",
      name: "Makerspace Masters | Premium Innovation Labs & Learning Spaces",
      isPartOf: {
        "@id": "https://makerspacemasters.com/#website",
      },
      about: {
        "@id": "https://makerspacemasters.com/#organization",
      },
      mainEntity: {
        "@id": "https://makerspacemasters.com/#main-service",
      },
      inLanguage: "en",
    },
    {
      "@type": "Service",
      "@id": "https://makerspacemasters.com/#main-service",
      name: "Makerspace and Innovation Lab Setup for Schools and Colleges",
      serviceType: "Makerspace and Innovation Lab Setup",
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
          "@type": "EducationalAudience",
          audienceType: "Schools and K-12 institutions",
        },
        {
          "@type": "EducationalAudience",
          audienceType: "Colleges and higher-education institutions",
        },
      ],
      description:
        "Makerspace Masters provides makerspace and innovation lab setup solutions for schools and colleges, including lab planning, equipment, curriculum integration, teacher training, and learning environment development.",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        "@id": "https://makerspacemasters.com/#lab-setup-catalog",
        name: "Lab Setup Solutions",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Makerspace Lab Setup",
              description:
                "Design and setup of makerspaces for schools and colleges, including equipment, curriculum integration, and learning environment development.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "STEM Lab Setup",
              description:
                "STEM lab setup solutions for schools and colleges, with hands-on learning resources, curriculum support, and teacher enablement.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Robotics Lab Setup",
              description:
                "Robotics lab setup for educational institutions, including robotics equipment, learning modules, and practical STEM integration.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Innovation Lab Setup",
              description:
                "Innovation lab design and setup for schools, colleges, and institutions to support creativity, prototyping, and future-ready learning.",
            },
          },
        ],
      },
    },
  ],
};

const schema2 = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://makerspacemasters.com/#faq",
  url: "https://makerspacemasters.com/",
  name: "Makerspace Masters FAQs",
  description:
    "Frequently asked questions about Makerspace Masters makerspace, STEM, robotics, and innovation lab setup programs for schools, colleges, and franchise partners.",
  inLanguage: "en",
  isPartOf: {
    "@id": "https://makerspacemasters.com/#webpage",
  },
  about: {
    "@id": "https://makerspacemasters.com/#organization",
  },
  publisher: {
    "@id": "https://makerspacemasters.com/#organization",
  },
  mainEntity: [
    {
      "@type": "Question",
      name: "How long does makerspace setup take?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Our complete installation process typically requires 4-6 weeks from contract signing to full operation. This includes space planning and design (1-2 weeks), equipment installation and testing (2-3 weeks), plus comprehensive teacher training (1 week intensive program). We also provide ongoing support to ensure smooth operation from day one.",
      },
    },
    {
      "@type": "Question",
      name: "What age groups do you serve?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We design programs for learners aged 6-18+ with age-appropriate curricula:\nElementary students focus on creativity and basic collaboration skills\nMiddle schoolers engage in design thinking and STEM integration\nHigh school students tackle advanced projects and entrepreneurship\nCollege and adult programs available through specialized partnerships",
      },
    },
    {
      "@type": "Question",
      name: "Do you provide teacher training support?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Absolutely! Our support includes a 40-hour initial certification program covering all equipment and curriculum integration. Teachers receive monthly workshops, online resources, peer networking opportunities, and annual conferences. Plus, our 24/7 help desk provides technical and educational guidance whenever needed.",
      },
    },
    {
      "@type": "Question",
      name: "What space requirements are needed?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We recommend a minimum of 800 square feet for basic functionality, though 1,200-1,500 square feet allows for optimal program offerings. Our flexible design approach adapts to existing classroom layouts and constraints while ensuring all installations meet educational facility safety standards.",
      },
    },
    {
      "@type": "Question",
      name: "Are there ongoing maintenance costs involved?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Annual maintenance packages range from $2,500-$5,000 based on equipment level and usage. This covers:\nEquipment servicing and repairs\nSoftware updates and new features\nReplacement parts and consumables\nOptional extended warranties and priority support",
      },
    },
    {
      "@type": "Question",
      name: "How do makerspaces improve student outcomes?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Our programs deliver measurable results with 25% average improvement in STEM subject scores and 85% of students reporting increased motivation for learning. Students develop enhanced problem-solving, collaboration, and creative thinking abilities while gaining skills directly applicable to 21st-century careers.",
      },
    },
    {
      "@type": "Question",
      name: "What real-world projects do students create?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Projects span from community problem-solving initiatives addressing local challenges to technology development like apps and IoT devices. Students also launch entrepreneurial ventures with mentorship support and participate in global collaborations connecting classrooms worldwide for cross-cultural learning experiences.",
      },
    },
    {
      "@type": "Question",
      name: "How does this integrate with curriculum?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Our programs align seamlessly with educational standards including Common Core and NGSS. We integrate:\nMathematics, science, art, and social studies into making projects\nPortfolio-based evaluation complementing traditional testing\nReady-made lesson plans and rubrics for easy classroom adoption\nAssessment tools that demonstrate learning outcomes clearly",
      },
    },
    {
      "@type": "Question",
      name: "What skills do students actually develop?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Students gain both technical skills (3D design, coding, electronics, prototyping) and essential soft skills (communication, teamwork, leadership). We focus on developing growth mindset, resilience, and creative confidence while building industry-relevant capabilities valued by employers and universities.",
      },
    },
    {
      "@type": "Question",
      name: "Do you track learning progress effectively?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, through comprehensive digital portfolios where students document projects and reflections over time. Our system includes:\nClear competency mapping showing skill progression\nRegular analytics reports on engagement and outcomes\nTransparent parent communication and achievement celebration\nData-driven insights for continuous program improvement",
      },
    },
    {
      "@type": "Question",
      name: "What equipment is included initially?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Your makerspace includes digital fabrication tools (3D printers, laser cutters), electronics and robotics kits (Arduino, sensors, programmable platforms), traditional making supplies, and computing resources with design software licenses and cloud storage access.",
      },
    },
    {
      "@type": "Question",
      name: "How do you handle technology updates?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We maintain cutting-edge capabilities through annual equipment refreshes and automatic software updates. Our strategic technology roadmap ensures long-term relevance, with community feedback driving equipment selection and upgrade priorities to meet evolving educational needs.",
      },
    },
    {
      "@type": "Question",
      name: "Is technical support available continuously?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Our comprehensive support includes:\n24/7 help desk for urgent issues via phone, email, and chat\nRemote assistance with screen sharing for quick resolution\nScheduled maintenance and emergency on-site repair services\nOngoing user training to build independence and reduce support needs",
      },
    },
    {
      "@type": "Question",
      name: "What safety measures are implemented?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Safety is paramount with age-appropriate equipment access based on student maturity and training levels. We provide comprehensive safety protocols, protective equipment, and clear supervision standards with proper adult-to-student ratios for all activities.",
      },
    },
    {
      "@type": "Question",
      name: "Can we customize our equipment selection?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Absolutely! We conduct thorough needs assessments to understand your curriculum goals and student interests. Our scalable packages match available budgets while addressing regional industry needs, with clear expansion pathways for adding capabilities over time.",
      },
    },
    {
      "@type": "Question",
      name: "What does Masters+ franchise include?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Our comprehensive franchise package covers complete setup (space design, equipment installation), extensive training and certification programs, marketing support with branding materials, and ongoing partnership benefits including access to our global network and continuous improvement resources.",
      },
    },
    {
      "@type": "Question",
      name: "What are the franchise investment requirements? (Rough Numbers)",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Initial investment ranges from $75,000-$150,000 depending on size and location, including:\nEquipment package: $40,000-$80,000\nTraining and support: $15,000-$25,000\nRecommended working capital: $20,000-$45,000 for first-year operations\nAll costs transparently outlined with no hidden fees",
      },
    },
    {
      "@type": "Question",
      name: "Do you provide ongoing business support?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, our ongoing support includes operational guidance for scheduling and program delivery, marketing assets and campaign strategies, financial planning tools with revenue projections, plus regular franchisee meetings for peer networking and collaborative problem-solving.",
      },
    },
    {
      "@type": "Question",
      name: "How quickly can franchises become profitable?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most locations achieve break-even within 18-24 months with typical revenue patterns showing 30% growth in year two and 50% in year three. Success depends on location, community engagement, and program quality - our proven model and support maximize success probability.",
      },
    },
    {
      "@type": "Question",
      name: "What territories are currently available?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We're expanding globally with opportunities in major North American metropolitan areas, European markets, Asia-Pacific regions, and Latin America. We provide demographic and competitive analysis for territory selection, with franchisees receiving exclusive rights and protected geographic boundaries.",
      },
    },
    {
      "@type": "Question",
      name: "How does the global community work?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Our digital platform serves as a hub for resource sharing and peer connection, facilitating global projects that connect students across cultures. Members access best practice sharing through webinars and case studies, plus attend our annual global conference for networking and learning.",
      },
    },
    {
      "@type": "Question",
      name: "What ongoing support do schools receive?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Schools benefit from monthly check-ins with dedicated success managers, quarterly curriculum updates with new projects and lessons, professional development workshops, and regional peer networks for educator collaboration and shared problem-solving.",
      },
    },
    {
      "@type": "Question",
      name: "Can students collaborate with international peers?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes! Our global project platform creates structured initiatives connecting classrooms worldwide. Projects are designed to build cultural exchange and global awareness, with optional foreign language integration and international student showcase opportunities through exhibitions and competitions.",
      },
    },
    {
      "@type": "Question",
      name: "How do you measure program success?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We track multiple success indicators including:\nStudent engagement levels and skill development metrics\nTeacher satisfaction through regular surveys\nParent feedback on community perception and student enthusiasm\nLong-term alumni tracking for college success and career outcomes",
      },
    },
    {
      "@type": "Question",
      name: "What resources are available for educators?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Educators access our comprehensive digital library with thousands of project templates and lesson plans, video tutorials for equipment training, active peer forums for sharing innovations, and expert mentorship from experienced educators and industry professionals for ongoing guidance and support.",
      },
    },
  ],
};

/** Rendered in <head> before the shared stylesheets (robots, canonical, SEO tags, JSON-LD, early styles). */
export const headStart = (
  <>
    <link rel="canonical" href="https://makerspacemasters.com/" />
    <link
      rel="preload"
      as="video"
      href="/videos/Mechatronics.mp4?v=5"
      type="video/mp4"
      fetchPriority="high"
    />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema1) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema2) }} />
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
export const mainStyles = [
  <link key="main-style-1" rel="stylesheet" href={asset("css/pages/home-1.css")} />,
  <link key="main-style-2" rel="stylesheet" href={asset("css/pages/home-2.css")} />,
  <link key="main-style-3" rel="stylesheet" href={asset("css/pages/home-3.css")} />,
];

/** Scripts carried over from the Laravel page, run in their original order by LegacyScripts. */
export const scripts = {
  head: [],
  main: [
    { src: asset("legacy/home/01-main.js") },
    { src: asset("legacy/home/02-main.js") },
    { src: asset("legacy/home/03-main.js") },
    { src: asset("legacy/home/04-main.js") },
    { src: asset("legacy/home/05-main.js") },
    { src: asset("legacy/home/06-main.js") },
    { src: asset("legacy/home/07-main.js") },
    { src: asset("legacy/home/08-main.js"), type: "module" },
    { src: asset("legacy/home/09-main.js") },
    { src: asset("legacy/home/10-main.js") },
    { src: "https://cdnjs.cloudflare.com/ajax/libs/waypoints/4.0.1/noframework.waypoints.min.js" },
    { src: "https://ajax.googleapis.com/ajax/libs/jquery/1.9.1/jquery.min.js" },
  ],
  end: [{ src: "https://cdn.jsdelivr.net/npm/hls.js@latest" }, { src: asset("js/index.js"), type: "module" }],
};
