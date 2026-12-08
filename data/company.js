/** Company contact details, social profiles and offices (footer, contact page). The first office is HQ. */
export const company = {
  name: "Makerspace Masters",
  website: { href: "https://makerspacemasters.com", label: "makerspacemasters.com" },
  email: "hello@makerspacemasters.com",
  phone: { href: "tel:18005477600", label: "1800-547-7600" },
  socials: [
    { label: "Linkedin", icon: "bi-linkedin", href: "https://www.linkedin.com/company/makerspace-masters/" },
    { label: "Instagram", icon: "bi-instagram", href: "https://www.instagram.com/makerspacemasters/" },
    { label: "Facebook", icon: "bi-facebook", href: "https://www.facebook.com/makerspacemasters" },
  ],
  offices: [
    {
      name: "Makerspace Masters India Pvt Ltd",
      region: "India",
      address: "B66, Sector 65, Noida, Uttar Pradesh 201301 – INDIA",
    },
    {
      name: "Makerspace Masters LLC",
      region: "USA - Wyoming",
      address: "30 N Gould St Ste R Sheridan, WY 82801 – USA",
    },
    {
      name: "Makerspace Masters Innovations",
      region: "UAE - Dubai",
      address: "Building A1, Dubai Digital Park, Dubai Silicon Oasis, Dubai, United Arab Emirates",
    },
  ],
};

/** Footer "Quick Links", one list per column. */
export const footerLinks = [
  [
    { href: "/", label: "Home" },
    { href: "/about-us", label: "Who We Are" },
    { href: "/makerspace-masters", label: "School Labs" },
  ],
  [
    { href: "/makerspace-masters-x", label: "College Labs" },
    { href: "/makerspace-Kaushal", label: "Kaushal Bodh" },
    { href: "/blog", label: "Blog & Insights" },
  ],
  [
    { href: "/contact", label: "Contact" },
    { href: "/privacy-policy", label: "Privacy Policy" },
  ],
];
