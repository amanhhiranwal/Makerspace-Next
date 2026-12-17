import { cx } from "@/lib/cx";

// Arena renders its title as the page's h1 but styled like the other section titles.
const H1_AS_H2 = { fontSize: "inherit", lineHeight: "inherit", margin: "0", fontWeight: "inherit" };

/** Section heading + a row of icon cards (3 or 4 per row on desktop). */
export default function FeatureCards({
  title,
  subtitle,
  cards,
  icon = "/images/makerspace/icons/icon.png",
  titleAsH1 = false,
  className,
  innerClassName,
  containerClassName,
}) {
  const Title = titleAsH1 ? "h1" : "h2";
  return (
    <section className={cx("makerspace-x-Advantage advantage-section", className)}>
      <div className={cx("interactive-container navbar-alignment", innerClassName)}>
        <div className="misson-wrapper section-wrapper">
          <div className="inner-section-headings text-center">
            <Title className="main-title" style={titleAsH1 ? H1_AS_H2 : undefined}>
              {title}
            </Title>
            <p className="main-subtitle">{subtitle}</p>
          </div>
        </div>
        <div className={cx("container", containerClassName)}>
          <div className="row justify-content-center g-4">
            {cards.map((card) => (
              <div key={card.title} className={cx("col-12 col-md-6", `col-lg-${12 / cards.length}`)}>
                <div className="feature-card">
                  <img src={icon} alt="" className="feature-icon mb-3" />
                  <h5 className="fw-semibold mb-2">{card.title}</h5>
                  <p className="text-muted mb-0 fs-6">{card.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
