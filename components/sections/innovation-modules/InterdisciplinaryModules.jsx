import SectionHeading from "@/components/ui/SectionHeading";
import { innovationModules } from "@/data/innovation-modules";
import { mastersModules } from "@/data/masters-modules";
import { asset } from "@/lib/assets";
import { cx } from "@/lib/cx";
import { modalData } from "./ModuleCard";
import { ModuleModal } from "./ModuleModal";

/** Resolves a card against the Innovation Modules catalogue (see data/masters-modules.js). */
function resolveCard(moduleName, card) {
  const catalogueModule = innovationModules.find((m) => m.name === moduleName);
  const base = catalogueModule?.cards.find((c) => c.heading === card.heading);
  return { ...base, ...card };
}

/** Splits items into rows of `size`. */
function rows(items, size) {
  return Array.from({ length: Math.ceil(items.length / size) }, (_, i) =>
    items.slice(i * size, i * size + size),
  );
}

/**
 * "20+ Interdisciplinary Module" (Makerspace Masters and Masters X): a horizontal tab
 * bar, and per module an intro image on the left with a 3-column grid of cards that
 * open the shared module modal, ending with a "Did You Know?" card.
 */
export default function InterdisciplinaryModules({ tabs = mastersModules }) {
  return (
    <section className="interdisciplinary-module navbar-alignment content-section ">
      <div className="col-10 p-0">
        <div className="misson-wrapper section-wrapper mt-4">
          <SectionHeading
            inner
            className="text-center"
            title="20+ Interdisciplinary Module"
            subtitle="Future-ready curriculum, aligned with NEP 2020"
          />
        </div>
        <div className="module-tabs position-relative d-flex align-items-center">
          <div className="overflow-hidden flex-grow-1">
            <ul className="nav flex-nowrap d-flex" id="pills-tab" role="tablist" style={{ gap: "0.5rem" }}>
              {tabs.map((tab, i) => (
                <li className="nav-item" role="presentation" key={tab.id}>
                  <button
                    className={cx("nav-link", i === 0 && "active")}
                    id={`pills-${tab.id}-tab`}
                    data-bs-toggle="pill"
                    data-bs-target={`#pills-${tab.id}`}
                    type="button"
                    role="tab"
                    aria-controls={`pills-${tab.id}`}
                    aria-selected={i === 0 ? "true" : "false"}
                  >
                    {tab.tab}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="tab-content module-content" id="pills-tabContent">
          <ModuleModal />
          <link rel="stylesheet" href={asset("css/sections/innovation-modules.css")} />
          {tabs.map((tab, i) => (
            <div
              key={tab.id}
              className={cx("tab-pane fade", i === 0 && "show active")}
              id={`pills-${tab.id}`}
              role="tabpanel"
              aria-labelledby={`pills-${tab.id}-tab`}
            >
              <div className="row">
                <div className="col-md-3 mb-4">
                  <div className="card-img-left">
                    <img src={tab.image} alt={tab.title} className="img-fluid" />
                    <div className="mt-4 image-content">
                      <h5 className="main-card-title">{tab.title}</h5>
                      <p className="main-card-text">{tab.text}</p>
                    </div>
                  </div>
                </div>
                <div className="innovation-fade-overlay" />
                <div className="col-md-9 right-interdisciplinary-modules">
                  {rows([...tab.cards.map((card) => resolveCard(tab.module, card)), null], 3).map(
                    (row, r) => (
                      <div className={cx("row", r === 0 && "pt-5")} key={r}>
                        {row.map((card) =>
                          card ? (
                            <div
                              className="col-12 col-md-4 mb-4 position-relative"
                              key={card.heading}
                              {...modalData(card, "#moduleModal")}
                            >
                              <div className="card interdisciplinary-card">
                                <div className="card-body-wrapper">
                                  <div>
                                    <h5>{card.heading}</h5>
                                    <p>{card.text}</p>
                                  </div>
                                  <div className="add-icon">+</div>
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div className="col-12 col-md-4 mb-4" key="did-you-know">
                              <div className="card interdisciplinary-card">
                                <h5>Did You Know?</h5>
                                <p>{tab.didYouKnow}</p>
                              </div>
                            </div>
                          ),
                        )}
                      </div>
                    ),
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
