export default function ExploreCreatorInnovatorPortionSection() {
  return (
    <section className="explore-creator-innovator-portion px-5 mb-5">
      <section className="membership-section-bg text-center text-white p-3">
        <div className="container-fluid d-flex align-items-center">
          <div className="ms-auto">
            {/* CARD 1 */}
            <div className="membership-card-bg">
              <h2 className="">Multiple Streams. One Engine.</h2>
              <p>A revenue model designed for recurring growth</p>
              <div className="container-fluid p-0">
                {/* Hover Grid Options */}
                <div className="row g-2 d-flex justify-content-center">
                  <div className="col-md-6">
                    <div className="options-list">
                      <div className="option-box-bg active" data-img="/images/franchise/hover1.png">
                        <h3>
                          <span className="mr-bg">
                            <i className="bi bi-calendar" />
                          </span>
                          {"Memberships & Walk-ins"}
                        </h3>
                        <p>Consistent daily learner inflow.</p>
                      </div>
                      <div className="option-box-bg" data-img="/images/franchise/hover2.2.png">
                        <h3>
                          <span className="mr-bg">
                            <i className="bi bi-calendar" />
                          </span>
                          {"Kits & Components"}
                        </h3>
                        <p>High-margin product sales</p>
                      </div>
                      <div className="option-box-bg" data-img="/images/franchise/hover3.png">
                        <h3>
                          <span className="mr-bg">
                            <i className="bi bi-calendar" />
                          </span>
                          School Programs
                        </h3>
                        <p>Workshops inside your space.</p>
                      </div>
                      <div className="option-box-bg" data-img="/images/franchise/hover4.png">
                        <h3>
                          <span className="mr-bg">
                            <i className="bi bi-calendar" />
                          </span>
                          Campus Workshops (Outbound)
                        </h3>
                        <p>Programs delivered at schools</p>
                      </div>
                      <div className="option-box-bg" data-img="/images/franchise/hover5.png">
                        <h3>
                          <span className="mr-bg">
                            <i className="bi bi-calendar" />
                          </span>
                          {"Consumables & Supplies"}
                        </h3>
                        <p>Recurring monthly purchases</p>
                      </div>
                    </div>
                    <button className="membership-btn">Start Your Revenue Journey</button>
                  </div>
                  <div className="main-image-container-bg mb-4 col-md-6">
                    <img id="mainImage-bg" src="/images/franchise/hover1.png" alt="" />
                  </div>
                </div>
              </div>
            </div>
            {/* Main Image */}
          </div>
        </div>
      </section>
    </section>
  );
}
