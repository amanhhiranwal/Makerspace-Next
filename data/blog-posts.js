/**
 * Blog posts, newest first as shown in the card grids (home "News & Insights",
 * "Explore More Blogs" under each post). Each post page is pages/blogs/<slug>.js.
 */
export const blogPosts = [
  {
    slug: "beyond-atal-tinkering",
    title: "Beyond Atal Tinkering Labs",
    excerpt: "Why Indian Schools Need Premium Makerspaces...",
    image: "/images/blog/blog-1.png",
  },
  {
    slug: "third-digital-revolution",
    title: "The Third Digital Revolution",
    excerpt: "How Fabrication is Transforming Education and...",
    image: "/images/blog/blog-2.png",
  },
  {
    slug: "startup-school-revolution",
    title: "The Startup School Revolution",
    excerpt: "How Student Companies Are Disrupting Traditional...",
    image: "/images/blog/blog-3.png",
  },
  {
    slug: "the-innovation-advantage",
    title: "The Innovation Advantage",
    excerpt: "How Early Makerspace Exposure Creates Tomorrow's...",
    image: "/images/blog/blog-4.png",
  },
];

export const postUrl = (post) => `/blogs/${post.slug}`;
