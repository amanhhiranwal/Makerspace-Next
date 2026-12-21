import Layout from "@/components/layout/Layout";
import Article from "@/components/blog-posts/beyond-atal-tinkering/Article";
import BlogCardGrid from "@/components/blog/BlogCardGrid";
import {
  headStart,
  head,
  after,
  mainStyles,
  scripts,
} from "@/components/blog-posts/beyond-atal-tinkering/page";

export default function BeyondAtalTinkeringPage() {
  return (
    <Layout
      path="/blogs/beyond-atal-tinkering"
      title="Beyond ATLs: Why Schools Need Premium Makerspaces"
      description="While India has 10,000+ Atal Tinkering Labs, implementation quality varies. Discover how premium makerspaces and systematic ecosystems transform students into future leaders."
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
