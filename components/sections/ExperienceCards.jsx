import { useState } from "react";
import CardArrow from "@/components/ui/CardArrow";
import SectionHeading from "@/components/ui/SectionHeading";
import { experiences } from "@/data/experiences";
import { asset } from "@/lib/assets";


const modalTrigger = { "data-bs-toggle": "modal", "data-bs-target": "#experienceModal" };

/**
 * Three experience cards; clicking one opens a modal with its image and description
 * (Bootstrap opens the modal, React fills it).
 */
export default function ExperienceCards({ title, subtitle, items = experiences }) {
  const [selected, setSelected] = useState(items[0]);
  return (
    <section className="news-insights-section container-fluid p-0 mb-5 mt-5">
      <div className="news-section-wrapper">
        <link rel="stylesheet" href={asset("css/sections/experience-cards.css")} />
        <div className="">
          <SectionHeading className="text-center mb-5" title={title} subtitle={subtitle} />
          <div className="news-section-wrapper blog-card-wrapper" >
            <ExperienceModal item={selected} />
            <link rel="stylesheet" href={asset("css/sections/experience-modal.css")} />
            <div className="row g-4 px-0 navbar-alignment">
              {items.map((item) => (
                <div className="col-md-4 p-1 pt-2" key={item.title}>
                  <div className="card blogs-cards">
                    <div
                      className="card-inner"
                      role="button"
                      {...modalTrigger}
                      onClick={() => setSelected(item)}
                    >
                      <div className="card-visual">
                        <img src={item.image} className="card-img-top" alt={item.title} />
                      </div>
                      <div className="card-body mt-3 blog-text">
                        <h4 className="card-title fs-5">{item.title}</h4>
                        <p className="card-desc text-truncate-3">{item.description}</p>
                      </div>
                    </div>
                    <div className="text-end arrow-fixed">
                      <CardArrow
                        role="button"
                        aria-label={item.title}
                        {...modalTrigger}
                        onClick={() => setSelected(item)}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperienceModal({ item }) {
  return (
    <div
      className="modal fade innovation-popup"
      id="experienceModal"
      tabIndex="-1"
      aria-hidden="true"
      data-bs-backdrop="false"
    >
      <div className="modal-dialog modal-xl mt-4 modal-dialog-centered">
        {/* <div className="modal-content border-0 rounded-5" style={{ background: "#f5f5f5" }}> */}
        <div className="modal-content border-0 rounded-5 tw:bg-primary-alpha-5">   
        
          <div className="modal-body p-4 position-relative">
            <button
              type="button"
              className="btn-close position-absolute top-0 end-0 m-3 top-20"
              data-bs-dismiss="modal"
              aria-label="Close"
            />
            <div className="row g-4 align-items-center">
              <div className="col-md-5">
                <img src={item.image} alt={item.title} className="img-fluid w-100 h-100" />
              </div>
              <div className="col-md-7 p-4">
                <h3 className="fw-bold mb-3">{item.title}</h3>
                <p className="text-muted">{item.description}</p>
                <div className="mt-3">
                  <h3 className="fw-bold mb-3">What You'll Experience:</h3>
                  <p className="text-muted">A fast,frictionless way to taste the Arena vibe</p>
                  <ul>
                    <li>Explore any zone the moment you enter</li>
                    <li>Quick builds designed for instant satisfaction</li>
                    <li>Mentors guide you without slowing your momentum</li>
                    <li>ideal for families, first-timers, and curious drop-ins</li>
                  </ul>
                  <p>Come curious,leave with something you made</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
