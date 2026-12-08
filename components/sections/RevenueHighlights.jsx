import { revenueHighlights } from "@/data/arena-franchise";

/** Blue band with a title and three revenue highlight cards. `background` overrides the band image. */
export default function RevenueHighlights({
  title,
  subtitle = "A scalable franchise model engineered for steady, predictable revenue.",
  background,
  items = revenueHighlights,
}) {
  return (
    <section className="blue-overlay-section">
      <div className="bg-image-blue" style={background ? { "--bg-img": `url('${background}')` } : undefined}>
        <div className="build-blue-section">
          <div className="inner-section-blue text-center">
            <h2 className="montserrat build-text">{title}</h2>
            <p className="montserrat build-sub-text">{subtitle}</p>
          </div>
        </div>
        <div className="image-portion d-flex justify-content-center gap-3 align-items-center">
          {items.map((item) => (
            <div key={item.image} className="blue-card-arena">
              <div className="inner-zoom-wrapper">
                <div className="image-portion-card">
                  <img src={item.image} alt="" />
                </div>
                <p>{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
