import { cx } from "@/lib/cx";
import SectionHeading from "@/components/ui/SectionHeading";

// Masters spaces its cards out a little more than Masters X; both are kept as-is.
const SPACING = {
  roomy: {
    body: "px-2",
    includes: (plan) => !plan.featured && "mt-4",
    button: (i) => (i === 0 ? "mt-3" : "mt-5"),
  },
  compact: { body: "px-3", includes: () => null, button: () => null },
};

/**
 * "Which Module Set Is Right For You?" — three plan cards. The Contact Us buttons
 * open the enquiry modal (footer script listens for `[data-bs-target='#buildSpaceModal']`).
 */
export default function PricingPlans({
  plans,
  title = "Which Module Set Is Right For You?",
  subtitle = "Choose the set that best fits your educational goals",
  inner = false,
  spacing = "compact",
}) {
  const s = SPACING[spacing];
  return (
    <section className="pricing-section content-section ">
      <div className="p-0">
        <div className="misson-wrapper section-wrapper">
          <SectionHeading
            title={title}
            subtitle={subtitle}
            inner={inner}
            className="text-center"
            titleClassName="main-title"
            subtitleClassName="main-subtitle"
          />
        </div>
        <div className=" navbar-alignment">
          <div className="row justify-content-center gy-4">
            {plans.map((plan, i) => (
              <div key={plan.name} className="col-12 col-md-6 col-lg-4">
                <div className={cx("starter-set h-100", plan.featured && "core-set")}>
                  <h3>{plan.name}</h3>
                  <div className="row d-flex">
                    <div className={cx("col-12", s.body)}>
                      <h2>{plan.title}</h2>
                      <div className={cx("includes-section", s.includes(plan))}>
                        <p>Includes:</p>
                        <div className="include-tabs">
                          {plan.modules.map((m) => (
                            <div key={m.label} className="include-tab-box">
                              <span className="me-2">
                                <img src={m.icon} alt="" />
                              </span>{" "}
                              <span>{m.label}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <p className="mt-3">{plan.summary}</p>
                      <ul className="m-0">
                        {plan.points.map((point) =>
                          typeof point === "string" ? (
                            <li key={point}>{point}</li>
                          ) : (
                            <li key="target">
                              <b>Target:</b> {point.target}
                            </li>
                          ),
                        )}
                      </ul>
                      <div className={cx("starter-set-btn-container", s.button(i))}>
                        <button type="button" data-bs-target="#buildSpaceModal">
                          Contact Us
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
