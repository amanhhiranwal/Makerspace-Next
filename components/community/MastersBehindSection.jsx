export default function MastersBehindSection() {
  return (
    <section className="Masters-Behind">
      <div className="col-12 p-0">
        <div className="misson-wrapper section-wrapper">
          <div className="section-headings text-center">
            <h2 className="main-title">Masters Behind the Makers</h2>
            <p className="main-subtitle">Learn directly from the experts shaping tomorrow.</p>
          </div>
        </div>
        <div className="col-12 col-md-10 p-0 m-auto">
          <div className="d-flex justify-content-center mb-4 flex-wrap gap-2">
            <button className="faq-tab-btn-master active" data-faq-tab-master="tab1-master">
              Coding
            </button>{" "}
            <button className="faq-tab-btn-master" data-faq-tab-master="tab2-master">
              Design
            </button>{" "}
            <button className="faq-tab-btn-master" data-faq-tab-master="tab3-master">
              3D Printing
            </button>{" "}
            <button className="faq-tab-btn-master" data-faq-tab-master="tab4-master">
              AI Tools
            </button>{" "}
            <button className="faq-tab-btn-master" data-faq-tab-master="tab5-master">
              Fabrication
            </button>{" "}
            <button className="faq-tab-btn-master" data-faq-tab-master="tab6-master-master">
              Robotics
            </button>{" "}
            <button className="faq-tab-btn-master" data-faq-tab-master="tab7-master">
              Wood Working
            </button>
          </div>
          {/* <div class="faq-tab-content-master">
                    <div class="faq-accordion-master active" id="tab1-master">
                        <div class="people-grid staggered">
                            <div class="person-card live">
                                <img src="https://picsum.photos/400/500?1" alt="">
                                <span class="status">Live</span>
                                <div class="info">
                                    <h4>Vineet Joglekar</h4>
                                    <p>Engineering Manager</p>
                                </div>
                            </div>

                            <div class="person-card away">
                                <img src="https://picsum.photos/400/500?2" alt="">
                                <span class="status">Away</span>
                                <div class="info">
                                    <h4>Vineet Joglekar</h4>
                                    <p>Engineering Manager</p>
                                </div>
                            </div>

                            <div class="person-card live">
                                <img src="https://picsum.photos/400/500?3" alt="">
                                <span class="status">Live</span>
                                <div class="info">
                                    <h4>Vineet Joglekar</h4>
                                    <p>Engineering Manager</p>
                                </div>
                            </div>

                            <div class="person-card away">
                                <img src="https://picsum.photos/400/500?4" alt="">
                                <span class="status">Away</span>
                                <div class="info">
                                    <h4>Vineet Joglekar</h4>
                                    <p>Engineering Manager</p>
                                </div>
                            </div>
                            <div class="person-card live">
                                <img src="https://picsum.photos/400/500?1" alt="">
                                <span class="status">Live</span>
                                <div class="info">
                                    <h4>Vineet Joglekar</h4>
                                    <p>Engineering Manager</p>
                                </div>
                            </div>

                            <div class="person-card away">
                                <img src="https://picsum.photos/400/500?2" alt="">
                                <span class="status">Away</span>
                                <div class="info">
                                    <h4>Vineet Joglekar</h4>
                                    <p>Engineering Manager</p>
                                </div>
                            </div>

                            <div class="person-card live">
                                <img src="https://picsum.photos/400/500?3" alt="">
                                <span class="status">Live</span>
                                <div class="info">
                                    <h4>Vineet Joglekar</h4>
                                    <p>Engineering Manager</p>
                                </div>
                            </div>

                            <div class="person-card away">
                                <img src="https://picsum.photos/400/500?4" alt="">
                                <span class="status">Away</span>
                                <div class="info">
                                    <h4>Vineet Joglekar</h4>
                                    <p>Engineering Manager</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div> */}
          <div className="team-cards d-flex justify-content-center">
            <div className="row">
              {/* Card 1 */}
              <div className="col-lg-3 col-md-6 mb-4">
                <div className="team-card scroll-animate">
                  <img
                    src="/images/about/image.jpg"
                    className="card-img-top"
                    alt="How makerspaces spark creativity"
                  />
                  <div className="card-overlay">
                    <p>
                      Kalam brings 16+ years in operations, product, and customer experience across tech and
                      edtech. He’s worked with Google, Amazon, Supreme Global, and Extramarks, driving growth
                      and putting users first.
                    </p>
                  </div>
                  <div className="vision-card-body">
                    <h5 className="card-title">Kalam Khan</h5>
                    <p className="card-para m-0">Product Strategy Lead</p>
                  </div>
                </div>
              </div>
              {/* Card 2 */}
              <div className="col-lg-3 col-md-6 mb-4">
                <div className="team-card scroll-animate">
                  <img
                    src="/images/about/image2.jpg"
                    className="card-img-top"
                    alt="How makerspaces spark creativity"
                  />
                  <div className="vision-card-body">
                    <h5 className="card-title">Kalam Khan</h5>
                    <p className="card-para m-0">Product Strategy Lead</p>
                  </div>
                </div>
              </div>
              {/* Card 3 */}
              <div className="col-lg-3 col-md-6 mb-4">
                <div className="team-card scroll-animate">
                  <img
                    src="/images/about/image3.jpg"
                    className="card-img-top"
                    alt="How makerspaces spark creativity"
                  />
                  <div className="vision-card-body">
                    <h5 className="card-title">Kalam Khan</h5>
                    <p className="card-para m-0">Product Strategy Lead</p>
                  </div>
                </div>
              </div>
              {/* Card 4 */}
              <div className="col-lg-3 col-md-6 mb-4">
                <div className="team-card scroll-animate">
                  <img
                    src="/images/about/image4.jpg"
                    className="card-img-top"
                    alt="How makerspaces spark creativity"
                  />
                  <div className="vision-card-body">
                    <h5 className="card-title">Kalam Khan</h5>
                    <p className="card-para m-0">Product Strategy Lead</p>
                  </div>
                </div>
              </div>
              {/* Card 5 */}
              <div className="col-lg-3 col-md-6 mb-4">
                <div className="team-card scroll-animate">
                  <img
                    src="/images/about/image4.jpg"
                    className="card-img-top"
                    alt="How makerspaces spark creativity"
                  />
                  <div className="vision-card-body">
                    <h5 className="card-title">Kalam Khan</h5>
                    <p className="card-para m-0">Product Strategy Lead</p>
                  </div>
                </div>
              </div>
              {/* Card 6 */}
              <div className="col-lg-3 col-md-6 mb-4">
                <div className="team-card scroll-animate">
                  <img
                    src="/images/about/image3.jpg"
                    className="card-img-top"
                    alt="How makerspaces spark creativity"
                  />
                  <div className="vision-card-body">
                    <h5 className="card-title">Kalam Khan</h5>
                    <p className="card-para m-0">Product Strategy Lead</p>
                  </div>
                </div>
              </div>
              {/* Card 7 */}
              <div className="col-lg-3 col-md-6 mb-4">
                <div className="team-card scroll-animate">
                  <img
                    src="/images/about/image.jpg"
                    className="card-img-top"
                    alt="How makerspaces spark creativity"
                  />
                  <div className="vision-card-body">
                    <h5 className="card-title">Kalam Khan</h5>
                    <p className="card-para m-0">Product Strategy Lead</p>
                  </div>
                </div>
              </div>
              {/* Card 8 */}
              <div className="col-lg-3 col-md-6 mb-4">
                <div className="team-card scroll-animate">
                  <img
                    src="/images/about/image2.jpg"
                    className="card-img-top"
                    alt="How makerspaces spark creativity"
                  />
                  <div className="vision-card-body">
                    <h5 className="card-title">Kalam Khan</h5>
                    <p className="card-para m-0">Product Strategy Lead</p>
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
