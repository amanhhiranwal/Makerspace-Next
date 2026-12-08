export default function MakerspaceXAdvantageSection() {
  return (
    <section className="makerspace-x-Advantage advantage-section video-section">
      <div className="interactive-container col-10 p-0 m-auto">
        <div className="misson-wrapper section-wrapper m-auto" style={{ width: "70%" }}>
          <div className="inner-section-headings text-center">
            <h2 className="main-title">
              India's First Mandatory Skill Subject. Here's Exactly What It Means for Your School.
            </h2>
            <p className="main-subtitle" style={{ fontSize: "15px" }}>
              Students don't study skills. They build, execute, document, and present real projects. It is not
              extracurricular. It is assessed.
            </p>
          </div>
        </div>
        <div className="container mb-5">
          <div className="row justify-content-center g-4">
            <div className="col-12 col-md-6 col-lg-4">
              <div className="stat-card" style={{ background: "#fde8e8" }}>
                <h5 className="fw-bold mb-1">Mandatory from 2025–26</h5>
                <p className="text-muted mb-0">CBSE, Classes 6–8</p>
              </div>
            </div>
            <div className="col-12 col-md-6 col-lg-4">
              <div className="stat-card" style={{ background: "#e8f5e9" }}>
                <h5 className="fw-bold mb-1">110 hours per year</h5>
                <p className="text-muted mb-0">5 periods per week embedded in timetable</p>
              </div>
            </div>
            <div className="col-12 col-md-6 col-lg-4">
              <div className="stat-card" style={{ background: "#ede8f5" }}>
                <h5 className="fw-bold mb-1">9 projects across 3 years</h5>
                <p className="text-muted mb-0">3 per year, 1 per domain, minimum</p>
              </div>
            </div>
          </div>
        </div>
        <div className="container mt-5">
          <div className="row justify-content-center g-5">
            <div className="col-12 col-md-6 col-lg-4 text-center">
              <div className="icon-feature-card">
                <i className="fa-regular fa-building fa-2x mb-4" style={{ color: "#e57373" }} />
                <h5 className="fw-bold mb-3">Infrastructure</h5>
                <p className="text-muted mb-0" style={{ fontSize: "0.95rem", lineHeight: "1.7" }}>
                  Projects across all three domains require physical materials, fabrication tools, growing
                  setups, and digital equipment. A repurposed classroom doesn't qualify.
                </p>
              </div>
            </div>
            <div className="col-12 col-md-6 col-lg-4 text-center">
              <div className="icon-feature-card">
                <i className="fa-solid fa-person-chalkboard fa-2x mb-4" style={{ color: "#81c784" }} />
                <h5 className="fw-bold mb-3">Facilitation Capability</h5>
                <p className="text-muted mb-0" style={{ fontSize: "0.95rem", lineHeight: "1.7" }}>
                  Teachers must shift from instructor to project guide. CBSE mandates facilitator training.
                  Without it, the subject defaults to a supervised activity period.
                </p>
              </div>
            </div>
            <div className="col-12 col-md-6 col-lg-4 text-center">
              <div className="icon-feature-card">
                <i className="fa-solid fa-network-wired fa-2x mb-4" style={{ color: "#7986cb" }} />
                <h5 className="fw-bold mb-3">Execution Framework</h5>
                <p className="text-muted mb-0" style={{ fontSize: "0.95rem", lineHeight: "1.7" }}>
                  110 hours needs a session plan, portfolio documentation system, and a Kaushal Mela at
                  year-end. That's not something built mid-term from scratch.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
