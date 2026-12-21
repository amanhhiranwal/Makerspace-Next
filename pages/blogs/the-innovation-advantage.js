import Layout from "@/components/layout/Layout";
import Article from "@/components/blog-posts/the-innovation-advantage/Article";
import BlogCardGrid from "@/components/blog/BlogCardGrid";
import {
  headStart,
  head,
  after,
  mainStyles,
  scripts,
} from "@/components/blog-posts/the-innovation-advantage/page";

export default function InnovationAdvantagePage() {
  return (
    <Layout
      path="/blogs/the-innovation-advantage"
      title="Early Makerspace Exposure: The Innovation Advantage"
      description="Early makerspace exposure boosts entrepreneurial skills by 34%. Discover how systematic innovation ecosystems transform curious 5-year-olds into confident entrepreneurial leaders."
      headStart={headStart}
      head={head}
      after={after}
      scripts={scripts}
    >
      <Article />
      {mainStyles[0]}
      <div className="navbar-alignment">
              <BlogCardGrid title="Explore More Blogs" />

      </div>
    </Layout>
  );
}
