import CardArrow from "@/components/ui/CardArrow";
import { postUrl } from "@/data/blog-posts";

/** Card linking to a blog post (the whole card is clickable through the stretched link). */
export default function BlogCard({ post }) {
  return (
    <div className="card blogs-cards">
      <div className="card-inner">
        <div className="card-visual">
          <img src={post.image} className="card-img-top" alt={post.title} />
        </div>
        <div className="card-body blog-text">
          <h5 className="card-title">{post.title}</h5>
          <p className="card-desc">{post.excerpt}</p>
        </div>
      </div>
      <div className="text-end arrow-fixed">
        <a href={postUrl(post)} className="stretched-link text-dark" aria-label={post.title}>
          <CardArrow />
        </a>
      </div>
    </div>
  );
}
