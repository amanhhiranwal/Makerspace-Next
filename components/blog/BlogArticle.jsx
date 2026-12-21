/**
 * Blog post layout: title block, banner, sticky table of contents and the article body.
 * `toc` entries link to `<section id>`s in `children`; the blog script highlights the
 * active entry while scrolling.
 */
export default function BlogArticle({ title, subtitle, updated, readTime, excerpt, banner, toc, children }) {
  return (
    <section className="main-blog-container container-fluid navbar-alignment">
      <div className="blog-container col-9  pt-3">
        <header className="header">
          <h1>{title}</h1>
          <h2>{subtitle}</h2>
          <div className="sub-header">
            <div className="header-meta">
              <span>Last update: {updated}</span>{" "}
              <span className="read-time">
                <svg
                  width="8"
                  height="8"
                  viewBox="0 0 12 12"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  focusable="false"
                >
                  <circle cx="6" cy="6" r="5" fill="#28a745" />
                </svg>{" "}
                {readTime}
              </span>
            </div>
            <p>{excerpt}</p>
          </div>
          <div className="blog-banner">
            <img src={banner.src} alt={banner.alt} width="1200" height="630" fetchPriority="high" />
          </div>
        </header>
        <div className="main-content">
          <aside className="aside-container">
            <div className="blogs-sidebar">
              <nav id="toc" className="toc-nav">
                {toc.map((item, i) => (
                  <a key={item.id} href={`#${item.id}`} className={i === 0 ? "nav-link active" : "nav-link"}>
                    <span className="sub-link">{item.label}</span>
                  </a>
                ))}
              </nav>
            </div>
          </aside>
          <article className="article-container article-content">{children}</article>
        </div>
      </div>
    </section>
  );
}
