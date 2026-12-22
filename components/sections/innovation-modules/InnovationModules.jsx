import SectionHeading from "@/components/ui/SectionHeading";
import { innovationModules } from "@/data/innovation-modules";
import { asset } from "@/lib/assets";
import { cx } from "@/lib/cx";
import { ModuleCard } from "./ModuleCard";
import { ModuleModal } from "./ModuleModal";
import './InnovationModules.css'

/**
 * Desktop Innovation Modules: module tabs on the left (auto-advanced by the page
 * script, with the scroll buttons and timer), a Swiper of cards per module on the
 * right, and one shared modal that the page script fills from the clicked card.
 *
 * `variant="arena"` is the Arena page's look: no Bootstrap `card` styling, no
 * vertical margin and no gutter between rows.
 */
export default function InnovationModules({ modules = innovationModules, variant = "default" }) {
  const arena = variant === "arena";
  return (
    <section className={cx("", !arena && "my-5", "innovation-modules", arena && "py-1")}>
      <div className="row col-10">
        <div className="misson-wrapper section-wrapper">
          <SectionHeading
            title="Our Innovation Modules"
            subtitle="Build ideas into real-world skills"
            titleClassName="montserrat text-center"
            subtitleClassName="montserrat text-center"
          />
        </div>

        <div className="col-md-3 p-0 left-innovation-modules">
          <h3 className="my-3">Modules :</h3>
          <div className="modules-list-container">
            <ul
              className="nav flex-column nav-pills"
              id="modules-tab"
              role="tablist"
              aria-orientation="vertical"
            >
              {modules.map((module, i) => (
                <li className="nav-item" role="presentation" key={module.tabId}>
                  <button
                    className={cx("nav-link", i === 0 && "active")}
                    id={`${module.tabId}-tab`}
                    data-bs-toggle="pill"
                    data-bs-target={`#${module.tabId}`}
                    type="button"
                    role="tab"
                    aria-controls={module.tabId}
                    aria-selected={i === 0 ? "true" : "false"}
                  >
                    {module.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="scroll-controls">
            <button id="scroll-up-btn" className="scroll-btn" title="Scroll Up">
              <img src="/images/icons/play-arrow-filled.svg" alt="Scroll Up" />
            </button>{" "}
            <button id="scroll-down-btn" className="scroll-btn" title="Scroll Down">
              <img src="/images/icons/play-arrow-filled.svg" alt="Scroll Down" />
            </button>
          </div>
          <div className="side-timer-container">
            {[0, 1, 2].map((i) => (
              <div className="timer-segment" key={i}>
                <div className="timer-progress" />
              </div>
            ))}
          </div>
        </div>

        <div className="innovation-fade-overlay" />
        <div className="col-md-9 p-0 right-innovation-modules">
          <ModuleModal />
          <link rel="stylesheet" href={asset("css/sections/innovation-modules.css")} />
          <div className="tab-content" id="modules-tabContent">
            {modules.map((module, i) => (
              <div
                key={module.tabId}
                className={cx("tab-pane fade", i === 0 && "show active")}
                id={module.tabId}
                role="tabpanel"
                aria-labelledby={`${module.tabId}-tab`}
              >
                <div className={cx("row p-2", !arena && "g-3")}>
                  <div className="swiper mySwiper">
                    <div className="swiper-wrapper">
                      {module.cards.map((card) => (
                        <div className="swiper-slide" key={card.title}>
                          <div className="col-md-2 p-0 module-card">
                            <ModuleCard card={card} bootstrapCard={!arena} />
                          </div>
                        </div>
                      ))}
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
