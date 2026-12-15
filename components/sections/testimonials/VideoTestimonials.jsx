import Quote from "@/components/ui/Quote";
import { videoTestimonials } from "@/data/testimonials";

/**
 * Home page "Trusted and valued by …" carousel. The Swiper (`#testimonialSwiper`),
 * the rotating word and the `#videoModal` player are wired by the home page scripts.
 */
export default function VideoTestimonials({ testimonials = videoTestimonials }) {
  return (
    <section className="testimonials-section container-fluid p-0 d-flex justify-content-center  navbar-alignment">
      <div className="rounded-4 col-12">
        <div className="misson-wrapper section-wrapper">
          <div className="section-headings mb-4">
            <h2 className="montserrat text-center">
              Trusted and valued by{" "}
              <span id="rotating-testimonial-word" className="rotating-word">
                learners
              </span>
            </h2>
            <p className="montserrat text-center">Look What Our Partners Say</p>
          </div>
        </div>
        <div className="testimonials mx-0 mt-4">
          <div className="swiper testimonialSwiper" id="testimonialSwiper">
            <div className="swiper-wrapper">
              {testimonials.map((t) => (
                <div key={t.videoId} className="swiper-slide d-flex align-items-center">
                  <div className="row align-items-center w-100 mx-0 py-2">
                    <div className="col-md-5 testimonials-left mb-4 mb-md-0">
                      <div className="rounded-4 position-relative video-thumb">
                        <img
                          src={`https://img.youtube.com/vi/${t.videoId}/mqdefault.jpg`}
                          className="img-fluid rounded-4 w-100 h-100 object-fit-cover"
                          alt={t.thumbnailAlt}
                        />
                        <button
                          type="button"
                          className="btn btn-light play-btn position-absolute top-50 start-50 translate-middle rounded-circle"
                          data-bs-toggle="modal"
                          data-bs-target="#videoModal"
                          data-video={`https://www.youtube.com/embed/${t.videoId}?autoplay=1&rel=0`}
                          aria-label="Play Video"
                        >
                          <i className="bi bi-play-fill text-dark" />
                        </button>
                      </div>
                    </div>
                    <div className="col-md-7 testimonials-right">
                      <img
                        src={t.logo}
                        alt={t.logoAlt}
                        className="mb-3"
                        style={{ maxHeight: "60px", width: "auto", objectFit: "contain" }}
                      />
                      <Quote as="h2" className="mb-3 montserrat">
                        {t.quote}
                      </Quote>
                      <p className="text-muted worksans mb-0">{`—${t.author}`}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="swiper-pagination" />
          </div>
        </div>
      </div>
    </section>
  );
}
