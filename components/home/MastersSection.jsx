export default function MastersSection() {
  return (
    <section className="masters-section one-mission-section bg-white">
      {/* <div className="misson-wrapper section-wrapper"> */}
      <div className="navbar-alignment misson-wrapper section-wrapper">
        <div className="section-headings">
          {/* <h2 class="montserrat text-center">One Mission. Four Ways to Build It.</h2> */}
          <h2 className="montserrat text-center">One Mission. Three Ways to Build It.</h2>
          <p className="montserrat text-center">
            Each division serves a different purpose, but they all lead to real-world innovation.
          </p>
        </div>
      </div>
      <div className="">
  <div className="row navbar-alignment masters-tabs g-4">
          <div className="col-10 col-md-4 px-2 px-md-3 pb-3 pb-md-0">
            <a
              href="#content1"
              className="masters-tab is-pink active"
              data-bs-toggle="tab"
              role="tab"
              aria-controls="content1"
              aria-selected="true"
            >
              <div>
                <div className="masters-tab-title montserrat">Makerspace Masters</div>
                <div className="masters-tab-sub worksans">For Schools</div>
              </div>
              <span className="tab-arrow">
                <svg viewBox="0 0 24 24" className="arrow-ico">
                  <path
                    d="M7 17L17 7M9 7h8v8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </a>
          </div>
          <div className="col-12 col-md-4 px-2 px-md-3 pb-3 pb-md-0">
            <a
              href="#content2"
              className="masters-tab is-green"
              data-bs-toggle="tab"
              role="tab"
              aria-controls="content2"
              aria-selected="false"
            >
              <div>
                <div className="masters-tab-title montserrat">Masters X</div>
                <div className="masters-tab-sub worksans">{"For Colleges & Institutions"}</div>
              </div>
              <span className="tab-arrow">
                <svg viewBox="0 0 24 24" className="arrow-ico">
                  <path
                    d="M7 17L17 7M9 7h8v8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </a>
          </div>
          <div className="col-12 col-md-4 px-2 px-md-3 pb-3 pb-md-0">
            <a
              href="#content3"
              className="masters-tab is-blue"
              data-bs-toggle="tab"
              role="tab"
              aria-controls="content3"
              aria-selected="false"
            >
              <div>
                <div className="masters-tab-title montserrat">Masters +</div>
                <div className="masters-tab-sub worksans">{"For Partners & Franchisees"}</div>
              </div>
              <span className="tab-arrow">
                <svg viewBox="0 0 24 24" className="arrow-ico">
                  <path
                    d="M7 17L17 7M9 7h8v8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </a>
          </div>
          {/* <div class="col-6 col-md-3 px-3">
                <a href="#content4" class="masters-tab is-grey" data-bs-toggle="tab" role="tab"
                    aria-controls="content4" aria-selected="false">
                    <div>
                        <div class="masters-tab-title montserrat">Masters Community</div>
                        <div class="masters-tab-sub worksans">For Educators & Learners</div>
                    </div>
                    <span class="tab-arrow">
                        <svg viewBox="0 0 24 24" class="arrow-ico">
                            <path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2"
                                stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </span>
                </a>
            </div> */}
        </div>
      </div>
      {/* Tab Contents */}
      <div className="tab-contents col-10 mx-auto my-5">
        {/* Content 1 */}
        <div id="content1" className="bottom-tab-content active container">
          <div className="row align-items-center missions-tab-content">
            <div className="col-md-5 position-relative schools-left d-flex justify-content-center">
              {/* <img title="Schools lab" alt="Schools lab" src="/images/index/schools-tab.png" class="img-fluid rounded s hadow"> */}
              {/* <div class="mini-card">How We Support You</div> */}
              <img
                title="Schools lab"
                src="/images/index/schools-tab.png"
                className="img-fluid rounded shadow"
                alt="Schools lab"
              />
              {/* Frosted glass main card (left) */}
              <div
                className="main-support-card animated-card animate__animated animate__fadeInLeft"
                data-aos="fade-right"
                data-aos-duration="1000"
                data-aos-once="true"
              >
                <div className="main-support-card-wrap">
                  <h5 className="fw-bold mb-3 worksans">How We Support You</h5>
                  <div className="support-features">
                    <div className="card-feature">Complete Setup Support</div>
                    <div className="card-feature">Curriculum Integration Help</div>
                    <div className="card-feature">Safety First Priority</div>
                  </div>
                </div>
              </div>
              {/* Frosted glass small card (bottom right) */}
              <div className="small-info-card animated-card animate__fadeInUp animate__animated">
                <div className="small-support-card-wrap">
                  <div className="support-features">
                    <div className="small-card-feature d-flex">
                      <span className="star-icon">★</span>{" "}
                      <span>
                        {" "}
                        K-12 School <br /> Innovation.
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-7 schools-right">
              <h3>Premium Innovation Labs For Future-Ready Schools and Colleges</h3>
              <p>
                State-of-the-art makerspaces that transform passive learners into confident creators and
                problem-solvers.
              </p>
              <div className="features mb-5">
                <div className="feature-item">
                  <img src="/images/icons/check-icon.svg" alt="" className="icon" />{" "}
                  <span> State-of-the-Art Learning Environments</span>
                </div>
                <div className="feature-item">
                  <img src="/images/icons/check-icon.svg" alt="" className="icon" />{" "}
                  <span>Interdisciplinary Collaboration Spaces</span>
                </div>
                <div className="feature-item">
                  <img src="/images/icons/check-icon.svg" alt="" className="icon" />{" "}
                  <span>Industry-Standard Technology Access</span>
                </div>
                <div className="feature-item">
                  <img src="/images/icons/check-icon.svg" alt="" className="icon" />{" "}
                  <span>Curriculum-Integrated Design Thinking</span>
                </div>
              </div>
              <a
                className="btn btn-dark btn-sm black-btn learn-more-btn"
                href="/makerspace-masters"
                aria-label="Explore Makerspace Masters for schools"
              >
                Explore More
              </a>
            </div>
          </div>
        </div>
        {/* Content 2 */}
        <div id="content2" className="bottom-tab-content container">
          <div className="row align-items-center missions-tab-content">
            <div className="col-md-5 position-relative schools-left d-flex justify-content-center">
              <img
                title={"Future-Ready Labs for Colleges & Institutions"}
                src="/images/index/mastersx.png"
                className="img-fluid rounded shadow"
                alt={"Future-Ready Labs for Colleges & Institutions"}
              />
              {/* <div class="mini-card">How We Support You</div> */}
              {/* Frosted glass main card (left) */}
              <div className="main-support-card animated-card animate__animated animate__fadeInLeft">
                <div className="main-support-card-wrap">
                  <h5 className="fw-bold mb-3 worksans">How We Support You</h5>
                  <div className="support-features">
                    <div className="card-feature">Industry Expert Mentors</div>
                    <div className="card-feature">Funding Connection Network</div>
                    <div className="card-feature">Innovation Lab Design</div>
                  </div>
                </div>
              </div>
              {/* Frosted glass small card (bottom right) */}
              <div className="small-info-card animated-card animate__fadeInUp animate__animated">
                <div className="small-support-card-wrap">
                  <div className="support-features">
                    <div className="small-card-feature d-flex">
                      <span className="star-icon">★</span>{" "}
                      <span>
                        For College <br /> Startup Spaces
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-7 schools-right">
              <h3>Transform Young Minds Into Tomorrow's Entrepreneurial Leaders</h3>
              <p>
                Incubation ecosystems where student ideas evolve into market-ready ventures with expert
                guidance.
              </p>
              <div className="features mb-5">
                <div className="feature-item">
                  <img src="/images/icons/check-icon.svg" alt="" className="icon" />{" "}
                  <span>Idea-to-Market Journey Support</span>
                </div>
                <div className="feature-item">
                  <img src="/images/icons/check-icon.svg" alt="" className="icon" />{" "}
                  <span>Industry Mentor Network Access</span>
                </div>
                <div className="feature-item">
                  <img src="/images/icons/check-icon.svg" alt="" className="icon" />{" "}
                  <span>Funding Pipeline Development</span>
                </div>
                <div className="feature-item">
                  <img src="/images/icons/check-icon.svg" alt="" className="icon" />{" "}
                  <span>Structured Innovation Methodology</span>
                </div>
              </div>
              <a
                className="btn btn-dark btn-sm black-btn learn-more-btn"
                href="/makerspace-masters-x"
                aria-label="Explore Makerspace Masters X for colleges and higher education"
              >
                Explore Masters X
              </a>
              {/* <a class="btn btn-dark btn-sm black-btn learn-more-btn " href="#">Learn More</a> */}
            </div>
          </div>
        </div>
        {/* Content 3 */}
        <div id="content3" className="bottom-tab-content container">
          <div className="row align-items-center missions-tab-content">
            <div className="col-md-5 position-relative schools-left d-flex justify-content-center">
              <img
                title={"Partner & Franchisee Opportunities with Lab Setup Company for Schools"}
                src="/images/index/masters-plus.png"
                className="img-fluid rounded shadow"
                alt={"Partner & Franchisee Opportunities with Lab Setup Company for Schools"}
              />
              {/* <div class="mini-card">How We Support You</div> */}
              {/* Frosted glass main card (left) */}
              <div className="main-support-card animated-card animate__animated animate__fadeInLeft">
                <div className="main-support-card-wrap">
                  <h5 className="fw-bold mb-3 worksans">How We Support You</h5>
                  <div className="support-features">
                    <div className="card-feature">Proven Business Model</div>
                    <div className="card-feature">Marketing Support Included</div>
                    <div className="card-feature">Revenue Growth Tracking</div>
                  </div>
                </div>
              </div>
              {/* Frosted glass small card (bottom right) */}
              <div className="small-info-card animated-card animate__fadeInUp animate__animated">
                <div className="small-support-card-wrap">
                  <div className="support-features">
                    <div className="small-card-feature d-flex">
                      <span className="star-icon">★</span>{" "}
                      <span>
                        For Franchise <br /> Innovation
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-7 schools-right">
              <h3>Scale Innovation Impact Through Proven Franchise Model</h3>
              <p>
                Partner with Masters to launch locally-rooted innovation hubs backed by global expertise and
                support.
              </p>
              <div className="features mb-5">
                <div className="feature-item">
                  <img src="/images/icons/check-icon.svg" alt="" className="icon" />{" "}
                  <span>Turnkey Launch System</span>
                </div>
                <div className="feature-item">
                  <img src="/images/icons/check-icon.svg" alt="" className="icon" />{" "}
                  <span>Comprehensive Franchise Support</span>
                </div>
                <div className="feature-item">
                  <img src="/images/icons/check-icon.svg" alt="" className="icon" />{" "}
                  <span>Established Brand Authority</span>
                </div>
                <div className="feature-item">
                  <img src="/images/icons/check-icon.svg" alt="" className="icon" />{" "}
                  <span>Revenue-Impact Balance</span>
                </div>
              </div>
              <a
                className="btn btn-dark btn-sm black-btn learn-more-btn"
                href="/makerspace-masters-arena"
                aria-label="Explore Masters + partner and franchise opportunities"
              >
                Explore Masters +
              </a>
            </div>
          </div>
        </div>
        {/* Content 4 */}
        <div id="content4" className="bottom-tab-content container">
          <div className="row align-items-center missions-tab-content">
            <div className="col-md-5 position-relative schools-left d-flex justify-content-center">
              <img
                title={"Lab setup For Educators & Learners"}
                src="/images/index/masters-comm.png"
                className="img-fluid rounded shadow"
                alt={"Lab setup For Educators & Learners"}
              />
              {/* <div class="mini-card">How We Support You</div> */}
              {/* Frosted glass main card (left) */}
              <div className="main-support-card animated-card animate__animated animate__fadeInLeft">
                <div className="main-support-card-wrap">
                  <h5 className="fw-bold mb-3 worksans">How We Support You</h5>
                  <div className="support-features">
                    <div className="card-feature">Worldwide Expert Access</div>
                    <div className="card-feature">Peer Learning Network</div>
                    <div className="card-feature">Global Project Sharing</div>
                  </div>
                </div>
              </div>
              {/* Frosted glass small card (bottom right) */}
              <div className="small-info-card animated-card animate__fadeInUp animate__animated">
                <div className="small-support-card-wrap">
                  <div className="support-features">
                    <div className="small-card-feature d-flex">
                      <span className="star-icon">★</span>{" "}
                      <span>
                        For Global <br /> Maker Networks.
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-7 schools-right">
              <h3>Be Part Of The Innovation Education Revolution</h3>
              <p>
                Global community where educators, students, and changemakers collaborate to transform learning
                through making.
              </p>
              <div className="features mb-5">
                <div className="feature-item">
                  <img src="/images/icons/check-icon.svg" alt="" className="icon" />{" "}
                  <span>Shared Resource Commons</span>
                </div>
                <div className="feature-item">
                  <img src="/images/icons/check-icon.svg" alt="" className="icon" />{" "}
                  <span>International Visibility Platform</span>
                </div>
                <div className="feature-item">
                  <img src="/images/icons/check-icon.svg" alt="" className="icon" />{" "}
                  <span>Collaborative Innovation Projects</span>
                </div>
                <div className="feature-item">
                  <img src="/images/icons/check-icon.svg" alt="" className="icon" />{" "}
                  <span>Movement Leadership Opportunities</span>
                </div>
              </div>
              {/* <a class="btn btn-dark btn-sm black-btn learn-more-btn " href="/makerspace-masters-community">Learn More</a> */}
              <a
                className="btn btn-dark btn-sm black-btn learn-more-btn"
                href="/makerspace-masters-community"
                aria-label="Explore the Makerspace Masters community and platform"
              >
                Explore Community
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
