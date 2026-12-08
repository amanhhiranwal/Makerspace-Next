// Content shared by the Arena and Franchise pages.

const IMG = "/images/Arena";

/** "Why Makers Choose Arena Membership": hover a benefit to swap the main image; each has a plan card. */
export const arenaMembership = {
  title: "Why Makers Choose Arena Membership",
  subtitle: "Three core benefits that every membership unlocks.",
  options: [
    {
      title: "Proven Skill-Building Pathways",
      text: "Hands-on sessions designed to develop real problem-solving and creative confidence.",
      image: `${IMG}/Property1.webp`,
      plan: {
        period: "Monthly",
        name: "Explorer",
        points: [
          "Perfect for curious beginners.",
          "Access to 4 maker sessions / month",
          "Basic mentorship + weekend projects",
        ],
      },
    },
    {
      title: "Mentorship From Experienced Makers",
      text: "Guidance that helps kids and young adults break through challenges and finish what they start.",
      image: `${IMG}/Property2.png`,
      plan: {
        period: "Quarterly",
        name: "Innovator",
        featured: true,
        points: ["Deeper engagement", "Unlimited weekend projects + events", "Access to all Maker Zones"],
      },
    },
    {
      title: "Access to Industry-Grade Tools & Spaces",
      text: "From robotics to woodworking, members get curated access to every Arena zone.",
      image: `${IMG}/Property3.webp`,
      plan: {
        period: "Annual",
        name: "Creator",
        points: [
          "Full membership experience",
          "Exclusive project slots & challenges",
          "Feature on Arena Showcase Wall",
        ],
      },
    },
  ],
};

/** Franchise "Why This Model Works": same hover layout, no plan cards. */
export const franchiseModel = {
  title: "Why This Model Works",
  subtitle: "Scalable impact with profitability",
  options: [
    {
      title: "Proven Revenue Engine",
      text: "Income from memberships, drop-ins, bootcamps, and workshops—diversified for cash flow.",
      image: `${IMG}/Property1.webp`,
    },
    {
      title: "Trusted Global Brand",
      text: "Leverage Makerspace Masters' reputation to attract partnerships and enhance market position.",
      image: `${IMG}/Property2.png`,
    },
    {
      title: "Ready-to-Run Setup",
      text: "Equipped makerspace with facilitators, systems, curriculum, technology, and support for revenue.",
      image: `${IMG}/Property3.webp`,
    },
  ],
};

/** Blue "numbers" band with three revenue highlights. */
export const revenueHighlights = [
  {
    image: "/images/makerspace/Frame 205.png",
    text: "Recurring Membership Growth predictable, compounding monthly revenue.",
  },
  {
    image: "/images/makerspace/Frame 363.png",
    text: "Workshops Conversations Rate Short Programs turn into member.",
  },
  {
    image: "/images/makerspace/Frame 206.png",
    text: "Event-Driven Upsell Potential Challenges drive repeat sign-ups",
  },
];
