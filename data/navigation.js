/**
 * Site navigation. `megaMenu` drives both the desktop "What We Do" mega menu (built in
 * the browser by assets/legacy/layout/01-header.js, which reads it from the
 * #mega-menu-data JSON) and the mobile sidebar (components/layout/header/MobileSidebar.jsx).
 *
 * Section: id (panel-<id>), title, icon, iconAlt, listId (sidebar list id), links.
 * Link: slug (sidebar dropdown-<slug>), title, subtitle, path, cards.
 * Card: image, path, title (also the image alt), description.
 * External paths (http…) open in a new tab.
 */
export const megaMenu = [
  {
    id: "business-model",
    title: "Business Model",
    icon: "/images/index/mega-menu/icons/bussiness-model.svg",
    iconAlt: "business",
    listId: "businessModelItems",
    links: [
      {
        slug: "makerspace-masters",
        title: "Makerspace Masters",
        subtitle: "For Schools",
        path: "/makerspace-masters",
        cards: [
          {
            image: "/images/blog/MakerspaceMasters1.png",
            path: "/makerspace-masters#why-makerspace",
            title: "Why Makerspace Masters?",
            description: "Applied learning, real impact",
          },
          {
            image: "/images/blog/MakerspaceMasters2.png",
            path: "/makerspace-masters#beyond-the-classroom",
            title: "Beyond the Classroom",
            description: "Real tools, real skills, real impact",
          },
        ],
      },
      {
        slug: "masters-x",
        title: "Masters X",
        subtitle: "For Colleges & Institutions",
        path: "/makerspace-masters-x",
        cards: [
          {
            image: "/images/blog/mastersx.png",
            path: "/makerspace-masters-x#why-masters-x",
            title: "Future-Ready Labs for Colleges & Institutions",
            description: "Turn academic learning into entrepreneurial action",
          },
          {
            image: "/images/blog/mastersx2.png",
            path: "/makerspace-masters-x#learning-that",
            title: "Learning Beyond Labs",
            description: "Turning academic insights into entrepreneurial impact",
          },
        ],
      },
      {
        slug: "masters-plus",
        title: "Masters +",
        subtitle: "For Partners & Franchisees",
        path: "/makerspace-masters-arena",
        cards: [
          {
            image: "/images/blog/connect1.png",
            path: "/makerspace-masters-arena#what-happens-inside",
            title: "What Happens Inside",
            description: "Step into the Arena and you’ll find sparks flying",
          },
          {
            image: "/images/blog/connect2.png",
            path: "/makerspace-masters-franchise#we-manage",
            title: "We Manage. You Earn.",
            description: "The foundation for scalable impact",
          },
        ],
      },
      {
        slug: "kaushal-bodh",
        title: "Kaushal Bodh",
        subtitle: "CBSE-Aligned Skill Learning",
        path: "/makerspace-Kaushal",
        cards: [
          {
            image: "/images/kaushal/KaushalBodh01.png",
            path: "/makerspace-Kaushal",
            title: "Built for CBSE Mandate",
            description: "End-to-End CBSE Skill Subject Execution.",
          },
          {
            image: "/images/kaushal/KaushalBodh02.png",
            path: "/makerspace-Kaushal",
            title: "From Classroom to Capability",
            description: "Build. Document. Present. Real Projects.",
          },
        ],
      },
    ],
  },
  {
    id: "platform",
    title: "Platform",
    icon: "/images/index/mega-menu/icons/platform.svg",
    iconAlt: "platform",
    listId: "platformItems",
    links: [
      {
        slug: "master-connect",
        title: "Master Connect",
        subtitle: "Knowledge Hub",
        path: "https://mastersconnect.ai",
        cards: [
          {
            image: "/images/index/mega-menu/img-school-kid.png",
            path: "https://mastersconnect.ai",
            title: "Centralized Knowledge Base",
            description: "Access curriculum, projects, and resources instantly.",
          },
          {
            image: "/images/index/woodworks.jpg",
            path: "https://mastersconnect.ai",
            title: "Peer-to-Peer Collaboration",
            description: "Share your best ideas and learn from the community.",
          },
        ],
      },
    ],
  },
];

/** Crawlable fallback links rendered in <noscript> inside the mega menu. */
export const crawlLinks = [
  { path: "/makerspace-masters", label: "Makerspace Masters (For Schools)" },
  { path: "/makerspace-masters-x", label: "Masters X (For Colleges & Institutions)" },
  { path: "/makerspace-masters-arena", label: "Masters + / Arena" },
  { path: "/makerspace-Kaushal", label: "Kaushal Bodh (CBSE Skills)" },
  { path: "/makerspace-masters-franchise", label: "Franchise & Partnerships" },
  { path: "/blog", label: "Blogs & Insights" },
];

export const isExternal = (path) => /^https?:\/\//.test(path);
