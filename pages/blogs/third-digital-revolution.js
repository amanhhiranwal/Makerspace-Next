import Layout from "@/components/layout/Layout";
import Article from "@/components/blog-posts/third-digital-revolution/Article";
import BlogCardGrid from "@/components/blog/BlogCardGrid";
import {
  headStart,
  head,
  after,
  mainStyles,
  scripts,
} from "@/components/blog-posts/third-digital-revolution/page";

export default function ThirdDigitalRevolutionPage() {
  return (
    <Layout
      path="/blogs/third-digital-revolution"
      title="The Third Digital Revolution: Digital Fabrication in Indian Education "
      description="Explore how the third digital revolution in fabrication is transforming Indian education through 10,000+ innovation labs. Learn how Makerspace Masters is preparing India's next generation of makers for a world of personal manufacturing."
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
