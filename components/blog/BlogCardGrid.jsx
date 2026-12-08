import SectionHeading from "@/components/ui/SectionHeading";
import { blogPosts } from "@/data/blog-posts";
import BlogCard from "./BlogCard";

/** Heading and a 4-column grid of blog cards ("News & Insights", "Explore More Blogs"). */
export default function BlogCardGrid({
  title,
  subtitle = "Perspectives on education, design, and innovation",
  posts = blogPosts,
}) {
  return (
    <div className="container-fluid">
      <SectionHeading className="text-center mb-5" title={title} subtitle={subtitle} />
      <div className="news-section-wrapper blog-card-wrapper">
        <div className="row col-md-10 col-sm-12 g-4">
          {posts.map((post) => (
            <div className="col-6 col-md-3 p-1" key={post.slug}>
              <BlogCard post={post} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
