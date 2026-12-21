import Layout from "@/components/layout/Layout";
import Article from "@/components/blog-posts/startup-school-revolution/Article";
import BlogCardGrid from "@/components/blog/BlogCardGrid";
import {
  headStart,
  head,
  after,
  mainStyles,
  scripts,
} from "@/components/blog-posts/startup-school-revolution/page";

export default function StartupSchoolRevolutionPage() {
  return (
    <Layout
      path="/blogs/startup-school-revolution"
      title="The Startup School Revolution: Student-Led Career Disruption"
      description="Discover why 32.5% of Indian students now aspire to be job creators rather than job seekers. Explore how systematic innovation ecosystems like MastersX are transforming student ideas into market-ready ventures."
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
