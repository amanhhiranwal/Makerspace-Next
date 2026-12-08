export default function ExperienceConnectSection() {
  return (
    <section className="experience-connect-section content-section">
      <div className="col-10 p-0">
        {/* Section Header */}
        <div className="misson-wrapper section-wrapper">
          <div className="section-headings text-center">
            <h2 className="montserrat">Experience Master Connect</h2>
            <p className="montserrat">Stay connected. Stay inspired</p>
          </div>
        </div>
        <div>
          <div className="align-items-center experience-connect-grid">
            {/* Image Section (Left) */}
            <div className="col-7 experience-image-wrapper text-center">
              <img src="/images/makerspace/learn.png" alt="Experience Connect" className="img-fluid" />
            </div>
            {/* Content Section (Right) */}
            <div className="col-5 experience-content-wrapper">
              <h3 className="experience-item-title mb-3">Guided learning, anytime anywhere</h3>
              <p className="experience-item-desc mb-4">
                From structured modules to immersive resources, Master Connect offers schools a library of 21+
                interdisciplinary learning tracks aligned with NEP 2020 and global best practices.
              </p>
              <div>
                <div className="row experience-tab-container">
                  {/* Row 1 */}
                  <div className="col-12">
                    <div className="experience-tab-content d-flex align-items-center mb-3 me-3">
                      <span className="tab-point">Sustainable Tech Courses</span>
                    </div>
                    <div className="experience-tab-content d-flex align-items-center mb-3">
                      <span className="tab-point">Student Learning Resources</span>
                    </div>
                  </div>
                  <div className="col-12 d-flex justify-content-between mb-3 flex-wrap">
                    <div className="experience-tab-content d-flex align-items-center mb-3 me-3">
                      <span className="tab-point">Teacher toolkits and lesson plans</span>
                    </div>
                    <div className="experience-tab-content d-flex align-items-center mb-3">
                      <span className="tab-point">Tracking Dashboards</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="outer-tab">
          <span className="tab-button-container active">
            <button className="active">Learn</button>
          </span>{" "}
          <span className="tab-button-container">
            <button>Engage</button>
          </span>{" "}
          <span className="tab-button-container">
            <button>Grow</button>
          </span>
        </div>
      </div>
    </section>
  );
}
