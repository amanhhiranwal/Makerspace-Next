export default function ExploreCreatorInnovatorPortionSection() {
  return (
    <section className="explore-creator-innovator-portion px-5 mb-5">
      <section className="membership-section-bg text-center text-white p-3">
        <div className="container-fluid d-flex align-items-center">
          <div className="margin-fix">
            {/* CARD 1 */}
            <div className="membership-card-bg">
              <h2 className="">How You Earn</h2>
              <p>Multiple streams, one system</p>
              <div className="container-fluid p-0">
                {/* Hover Grid Options */}
                <div className="row g-2 d-flex justify-content-center">
                  <div className="col-md-6">
                    <div className="option-box-bg active" data-img="/images/franchise/hover5.png">
                      <h3>
                        <span className="mr-bg">
                          <i className="bi bi-calendar" />
                        </span>
                        {"Memberships & Walk-ins"}
                      </h3>
                      <p>
                        Daily visits, weekend clubs, monthly subscriptions form your most consistent revenue
                        stream with predictable recurring income and high customer lifetime value.
                      </p>
                    </div>
                    <div className="option-box-bg" data-img="/images/franchise/hover2.2.png">
                      <h3>
                        <span className="mr-bg">
                          <i className="bi bi-calendar" />
                        </span>
                        {"Kits & Components"}
                      </h3>
                      <p>
                        Professional-grade 3D printers, laser engravers, woodworking machines, robotics kits
                        drive strong margins through retail sales and equipment upgrade cycles.
                      </p>
                    </div>
                    <div className="option-box-bg" data-img="/images/franchise/hover3.png">
                      <h3>
                        <span className="mr-bg">
                          <i className="bi bi-calendar" />
                        </span>
                        School Programs
                      </h3>
                      <p>
                        Team-building workshops, innovation labs for companies, summer camps, parties create
                        seasonal revenue spikes and expand market reach beyond students.
                      </p>
                    </div>
                    <button className="membership-btn">Start Your Revenue Journey</button>
                  </div>
                  <div className="main-image-container-bg mb-4 col-md-6">
                    <img id="mainImage-bg" src="/images/franchise/hover1.png" alt="Hover 1" />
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
