import SectionHeading from "@/components/ui/SectionHeading";
import { innovationModules } from "@/data/innovation-modules";
import { asset } from "@/lib/assets";
import { ModuleCardMobile } from "./ModuleCard";
import { ModuleModalMobile } from "./ModuleModal";

/**
 * Mobile Innovation Modules (shown instead of the desktop tabs on small screens by
 * the page script). Selecting a module is pure CSS: each label checks a hidden radio,
 * and `#<mobileId>:checked ~ … #<imagesId>` shows that module's cards.
 */
export default function InnovationModulesMobile({ modules = innovationModules }) {
  return (
    <section className="innovation-module-mobile d-none">
      <div className="misson-wrapper navbar-alignment">
        <SectionHeading
          title="Our Innovation Modules"
          subtitle="Build ideas into real-world skills"
          titleClassName="montserrat text-center"
          subtitleClassName="montserrat text-center"
        />
        <div>
          <div className="col-12 p-1 d-flex">
            {modules.map((module, i) => (
              <input
                key={module.mobileId}
                type="radio"
                name="module"
                id={module.mobileId}
                defaultChecked={i === 0}
              />
            ))}
            <div className="col-4">
              <h3 className="innovation-module-mobile-sub-head">Modules:</h3>
              <div className="innovation-module-wrapper-mobile">
                <ul>
                  {modules.map((module) => (
                    <li key={module.mobileId}>
                      <label htmlFor={module.mobileId}>{module.name}</label>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="innovation-fade-overlay-mobile" />
            <div className="col-8 innovation-modulue-image-section-mobile">
              <ModuleModalMobile />
              <link rel="stylesheet" href={asset("css/sections/innovation-modules-mobile.css")} />
              {modules.map((module) => (
                <div className="innovation-image-set" id={module.imagesId} key={module.imagesId}>
                  {module.cards.map((card) => (
                    <ModuleCardMobile card={card} key={card.title} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
