import BlogCardGrid from "@/components/blog/BlogCardGrid";
import { asset } from "@/lib/assets";

/** Home page "News & Insights": the latest blog posts. */
export default function NewsInsightsSection() {
  return (
    <section className="news-insights-section  p-0">
      <div className="news-section-wrapper navbar-alignment">
        <link rel="stylesheet" href={asset("css/sections/blog-cards-home.css")} />
        <BlogCardGrid title="News & Insights" />
      </div>
    </section>
  );
}
