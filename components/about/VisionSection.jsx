export default function VisionSection() {
  return (
    <section className="vision-section container-fluid p-0 d-flex justify-content-center">
      <div className="col-12 text-center">
        <div className="misson-wrapper section-wrapper mb-2">
          <div className="section-headings text-center">
            <h1
              className="montserrat"
              style={{ fontSize: "inherit", lineHeight: "inherit", margin: "0", fontWeight: "inherit" }}
            >
              Our Story, Our Purpose
            </h1>
            <p className="montserrat">Founder's Note</p>
          </div>
        </div>
        <div className="founder-quote-wrapper text-center my-3">
          <blockquote className="founder-quote m-0">
            <span className="quote-mark quote-open">“</span>
            The real shift in education begins when students stop consuming knowledge and start creating it.
            Makerspaces are not labs, they are mindsets. At Makerspace Masters, our focus is on building
            environments where curiosity turns into capability, and learning becomes something students
            experience, not memorize.
            <span className="quote-mark quote-close">”</span>
          </blockquote>
          <p className="founder-author mt-3 mb-0">
            <strong>- Darpan Sethi</strong>{" "}
            <span className="author-title">| Founder, Makerspace Masters</span>
          </p>
        </div>
        <div className="vision-video d-flex justify-content-center mt-3">
          <div className="founder-image-wrapper">
            <img
              src="/images/about/darpan-sethi.png"
              className="founder-image"
              alt="Darpan Sethi - Founder, Makerspace Masters"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
