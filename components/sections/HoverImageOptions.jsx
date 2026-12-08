import { cx } from "@/lib/cx";
import SectionHeading from "@/components/ui/SectionHeading";

/**
 * Large image with three option boxes underneath; hovering an option swaps the image
 * (page script reads `#mainImage` and each `.option-box[data-img]`). Options may carry
 * a membership `plan` card, whose button opens the enquiry modal.
 */
export default function HoverImageOptions({ title, subtitle, options }) {
  return (
    <div className="container my-5">
      <div className="misson-wrapper section-wrapper">
        <SectionHeading
          title={title}
          subtitle={subtitle}
          titleClassName="montserrat text-center"
          subtitleClassName="montserrat text-center"
        />
      </div>
      <div className="container py-5">
        <div className="main-image-container mb-4">
          <img id="mainImage" src={options[0].image} alt={options[0].title} />
        </div>
        <div className="row g-3">
          {options.map((option, i) => (
            <div key={option.title} className="col-md-4">
              <div className={cx("option-box", i === 0 && "active")} data-img={option.image}>
                {option.title}
                <p>{option.text}</p>
              </div>
              {option.plan && <PlanCard plan={option.plan} />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PlanCard({ plan }) {
  return (
    <div className="portion mt-5">
      <div className={cx("starter-set-arena", plan.featured && "core-set-arena")}>
        <h3>{plan.period}</h3>
        <div className="row">
          <div className="col-12 px-3">
            <h2>{plan.name}</h2>
            <ul className="m-0">
              {plan.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <div className="starter-set-btn-container-arena">
              <button type="button" data-bs-target="#buildSpaceModal">
                Get Membership Details
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
