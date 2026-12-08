export default function AdvantageSection() {
  return (
    <section id="makerspaceAdvantage" className="advantage-section content-section mt-5">
      <div className="container position-relative">
        {/* Section Header */}
        <div className="misson-wrapper section-wrapper">
          <div id="why-masters-x" className="inner-section-headings text-center">
            <h2 className="main-title">Why Masters X?</h2>
            <p className="main-subtitle">Turn academic learning into entrepreneurial action</p>
          </div>
        </div>
        {/* Background Container */}
        <div className="advantage-bg position-relative overflow-hidden rounded-4">
          {/* Background Image */}
          <img
            src="/images/makerspace/structure.png"
            alt="Makerspace background"
            className="advantage-image"
          />
          {/* Overlay Content */}
          <div className="advantage-overlay position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center">
            <div className="container py-5">
              <div className="row">
                <div className="col-md-6">
                  <div className="advantage-nav">
                    <div className="advantage-nav-item active">
                      <h3 className="advantage-item-title">Structured Innovation Journeys</h3>
                      <p className="advantage-item-desc">
                        Guided programs from ideation to prototype to market validation.
                      </p>
                    </div>
                    <div className="advantage-nav-item">
                      <h3 className="advantage-item-title">Mentorship That Matters</h3>
                      <p className="advantage-item-desc">
                        One-on-one guidance from real founders and industry mentors.
                      </p>
                    </div>
                    <div className="advantage-nav-item">
                      <h3 className="advantage-item-title">Hands-on Learning Culture</h3>
                      <p className="advantage-item-desc">Every module focuses on doing, not just knowing.</p>
                    </div>
                    <div className="advantage-nav-item">
                      <h3 className="advantage-item-title">Real-World Readiness</h3>
                      <p className="advantage-item-desc">
                        From funding exposure to pitch events, students experience the entrepreneurial
                        lifecycle.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
