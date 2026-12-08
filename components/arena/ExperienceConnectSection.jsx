export default function ExperienceConnectSection() {
  return (
    <section className="experience-connect-section content-section mt-5">
      <div className="col-10 p-0">
        <div className="misson-wrapper section-wrapper">
          <div className="inner-section-headings text-center">
            <h2 className="montserrat">One Space. Every Age. Infinite Possibilities.</h2>
            <p className="montserrat">Flexible Ways to Experience the Arena</p>
          </div>
        </div>
        <div className="outer-tab-arena">
          <span className="tab-button-container-arena active">
            <button className="active">Level 1: Ignite</button>
          </span>{" "}
          <span className="tab-button-container-arena">
            <button>Level 2: Construct</button>
          </span>{" "}
          <span className="tab-button-container-arena">
            <button>Level 3: Command</button>
          </span>
        </div>
        <div>
          <div className="align-items-center experience-connect-grid">
            <div className="col-6 experience-content-wrapper">
              <div className="bg-experience">
                <h3 className="experience-item-title mb-3">Mini Makers (Ages 5–12)</h3>
                <p className="experience-item-desc mb-4">
                  Watch Confidence Grow With Every Project Kids walk in unsure. They walk out holding
                  something they made. Real projects. Real confidence.
                </p>
                <div className="d-flex align-items-center experience-item-tags">
                  <h6>Explore</h6>
                  <h6>Create</h6>
                  <h6>Play</h6>
                  <h6>Build</h6>
                </div>
              </div>
              <div className="bg-experience mt-2">
                <div className="col-md-12">
                  <div className="row align-items-start">
                    <div className="col-md-3">
                      <h6>{"Tools & Software:"}</h6>
                    </div>
                    <div className="col-md-9 tools-icons-container d-flex flex-wrap gap-3 mt-2" />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-6 experience-image-wrapper text-center">
              <img
                src="/images/makerspace/experience-connect-image.png"
                alt="Experience Connect"
                className="img-fluid"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
