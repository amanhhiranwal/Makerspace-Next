import { cx } from "@/lib/cx";
import SectionHeading from "@/components/ui/SectionHeading";
import EnquiryButton from "@/components/ui/EnquiryButton";

/**
 * Tab list on the left, image on the right. The page script auto-cycles the
 * `.advantage-nav-item`s inside `#makerspaceAdvantage`.
 *
 * `cta` renders a button under the tabs that opens the enquiry modal.
 */
export default function AdvantageTabs({
  title,
  subtitle,
  headingId,
  items,
  image,
  imageAlt,
  cta,
  navClassName = "col-12 col-md-4",
  imageClassName = "col-12 col-md-8",
}) {
  return (
    <section id="makerspaceAdvantage" className="advantage-section content-section ">
      <div className="interactive-container col-10 p-0 navbar-alignment">
        <div className="misson-wrapper section-wrapper ">
          <SectionHeading
            id={headingId}
            title={title}
            subtitle={subtitle}
            className="text-center"
            titleClassName="main-title"
            subtitleClassName="main-subtitle"
          />
        </div>
        <div className="advantage-grid">
          <div className={cx("advantage-nav", navClassName)}>
            {items.map((item, i) => (
              <div key={item.title} className={cx("advantage-nav-item", i === 0 && "active")}>
                <h3 className="advantage-item-title">{item.title}</h3>
                <p className="advantage-item-desc">{item.text}</p>
              </div>
            ))}
            {cta && <EnquiryButton className="w-50 join-master">{cta}</EnquiryButton>}
          </div>
          <div className={cx("advantage-image-wrapper", imageClassName)}>
            <img src={image} alt={imageAlt} className="advantage-image" />
          </div>
        </div>
      </div>
    </section>
  );
}
