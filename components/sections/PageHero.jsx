import { cx } from "@/lib/cx";

// Hero titles keep the section-title look even when they are the page's h1.
const H1_AS_H2 = { fontSize: "inherit", lineHeight: "inherit", margin: "0", fontWeight: "inherit" };

/**
 * Full-width product-page hero: background image, optional grey overlay, centred title.
 * Put subtitle copy and CTAs (e.g. <EnquiryButton>) in `children`.
 */
export default function PageHero({
  image,
  overlay = false,
  title,
  titleAs: Title = "h1",
  subtitle,
  headingClassName,
  titleClassName,
  children,
}) {
  return (
    <section className="hero-section position-relative text-center mb-5">
      <img src={image} fetchPriority="high" alt="" className="img-fluid w-100 hero-bg" />
      {overlay && (
        <img src="/images/makerspace/grey-bg.png" alt="" className="img-fluid w-100 hero-gray-overlay" />
      )}
      <div className="hero-content">
        <div className="misson-wrapper section-wrapper">
          <div className={cx("inner-section-headings text-center", headingClassName)}>
            <Title className={cx("main-title", titleClassName)} style={Title === "h1" ? H1_AS_H2 : undefined}>
              {title}
            </Title>
            {subtitle && <p className="main-subtitle">{subtitle}</p>}
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
