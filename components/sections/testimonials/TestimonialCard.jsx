import { cx } from "@/lib/cx";
import Quote from "@/components/ui/Quote";
import { schoolTestimonials } from "@/data/testimonials";

/**
 * Image-topped card with a quote carousel, used on the product pages.
 * The `.makerspaceSwiper` is initialised by the page script.
 */
export default function TestimonialCard({
  testimonials = schoolTestimonials,
  image = "/images/makerspace/testimonials.webp",
  imageAlt = "Makerspace Masters Testimonials",
  cardClassName,
}) {
  return (
    <div className="testimonial-section container content-section mb-0">
      <div className={cx("card col-9 border-0 shadow-sm rounded-5 overflow-hidden", cardClassName)}>
        <div className="testimonial-image">
          <img src={image} className="w-100" style={{ objectFit: "cover", height: "300px" }} alt={imageAlt} />
        </div>
        <div className="testimonial-text p-4">
          <div className="swiper makerspaceSwiper">
            <div className="swiper-wrapper">
              {testimonials.map((t) => (
                <div key={t.author} className="swiper-slide">
                  <div className="slide-wrapper">
                    <blockquote className="mb-3">
                      <Quote className="fw-semibold">{t.quote}</Quote>
                    </blockquote>
                    <small className="swiper-slide-subhead">{`— ${t.author}`}</small>
                  </div>
                </div>
              ))}
            </div>
            <div className="d-flex justify-content-between align-items-center mt-3">
              <div className="swiper-button-prev custom-arrow">
                <i className="bi bi-arrow-left" style={{ fontSize: "1.5rem", color: "#ffffff" }} />
              </div>
              <div className="swiper-button-next custom-arrow">
                <i className="bi bi-arrow-right" style={{ fontSize: "1.5rem", color: "#ffffff" }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
