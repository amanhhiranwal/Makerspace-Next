export default function ExperienceConnectSection() {
  return (
    <section className="experience-connect-section content-section mt-5">
      <div className="col-10 p-0">
        <div className="misson-wrapper section-wrapper">
          <div className="inner-section-headings text-center">
            <h2 className="montserrat">How It All Works</h2>
            <p className="montserrat">A structured path to scale</p>
          </div>
        </div>
        <div className="outer-tab-arena">
          <span className="tab-button-container-arena active">
            <button className="active">Deliverables</button>
          </span>{" "}
          <span className="tab-button-container-arena">
            <button>Operations Management</button>
          </span>{" "}
          <span className="tab-button-container-arena">
            <button>Masters Connect</button>
          </span>{" "}
          <span className="tab-button-container-arena">
            <button>Engagement Model</button>
          </span>
        </div>
        <div>
          <div className="align-items-center experience-connect-grid">
            <div className="col-md-6 experience-content-wrapper">
              <div className="bg-experience">
                <h3 className="experience-item-title mb-3">Everything You Need to Launch</h3>
                <p className="experience-item-desc mb-4">
                  Complete lab design and buildout, industry-grade equipment and kits, Masters Connect LMS
                  platform, AI-powered learning system, initial trainer certification, branding materials, and
                  pre-launch marketing support.
                </p>
              </div>
            </div>
            <div className="col-md-6 experience-image-wrapper text-center">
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
