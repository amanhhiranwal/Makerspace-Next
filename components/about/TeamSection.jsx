export default function TeamSection() {
  return (
    <section className="team-section container-fluid p-0 d-flex justify-content-center">
      <div className="rounded-4 col-10 pt-3">
        <div className="misson-wrapper section-wrapper">
          <div className="section-headings text-center">
            <h2 className="montserrat">People Behind The Transformation</h2>
            <p className="montserrat">United by one vision</p>
          </div>
        </div>
        <div className="team-cards d-flex justify-content-center">
          <div className="row w-100 g-4">
            {/* Column 1: Payal Sethi */}
            <div className="col-lg-3 col-md-6 mb-4 team-col-1">
              <div className="card team-card card-payal">
                <img
                  src="/images/about/payal-sethi.png"
                  className="card-img-top"
                  alt="Payal Sethi - Director"
                />
                <div className="vision-card-body">
                  <h5 className="card-title">Payal Sethi</h5>
                  <p className="card-para m-0">Director</p>
                  <p className="card-bio">
                    Payal is an accomplished entrepreneur who drives growth and strategic direction at Qonevo.
                    With experience at Pinelabs, Tolexo, and Pearson Education, she leads innovation,
                    operations, and high-impact business strategies.
                  </p>
                </div>
              </div>
            </div>
            {/* Column 2: Sahil Rehmani (Top) & Gargi Sharma (Bottom) */}
            <div className="col-lg-3 col-md-6 mb-4 team-col-2">
              <div className="card team-card card-sahil mb-4" id="card-sahil">
                <img
                  src="/images/about/sahil-rehmani.png"
                  className="card-img-top"
                  alt="Sahil Rehmani - Group CEO"
                />
                <div className="vision-card-body">
                  <h5 className="card-title">Sahil Ramani</h5>
                  <p className="card-para m-0">Group CEO</p>
                  <p className="card-bio">
                    Sahil brings 18+ years of experience in sales leadership, business development, and
                    strategic growth across tech and edtech. As Group CEO at Qonevo Technologies, he has led
                    B2B sales, built high-performing teams, and driven scalable, long-term business growth.
                  </p>
                </div>
              </div>
              {/* <div class="card team-card card-gargi">
                            <img src="/images/about/gargi-sharma.png" class="card-img-top" alt="Gargi Sharma - Curriculum Head">
                            <div class="vision-card-body">
                                <h5 class="card-title">Gargi Sharma</h5>
                                <p class="card-para m-0">Curriculum Head</p>
                                <p class="card-bio">Gargi leads Curriculum Development, driving future-ready learning through design thinking, innovation, and hands-on education, with 10+ years across schools and universities.</p>
                            </div>
                        </div> */}
            </div>
            {/* Column 3: Kalam Khan (Top) & Deepali Kumar (Bottom) */}
            <div className="col-lg-3 col-md-6 mb-4 team-col-3">
              <div className="card team-card card-kalam mb-4">
                <img
                  src="/images/about/kalam-khan.jpg"
                  className="card-img-top"
                  alt="Kalam Khan - VP Business Operations"
                />
                <div className="vision-card-body">
                  <h5 className="card-title">Kalam Khan</h5>
                  <p className="card-para m-0">VP Business Operations</p>
                  <p className="card-bio">
                    Kalam brings 16+ years in operations, product, and customer experience across tech and
                    edtech. He's worked with Google, Amazon, Supreme Global, and Extramarks, driving growth
                    and putting users first.
                  </p>
                </div>
              </div>
              {/* <div class="card team-card card-deepali">
                            <img src="/images/about/deepali-kumar.jpg" class="card-img-top" alt="Deepali Kumar - UX-UI and Visual Designer">
                            <div class="vision-card-body">
                                <h5 class="card-title">Deepali Kumar</h5>
                                <p class="card-para m-0">UX-UI and Visual Designer</p>
                                <p class="card-bio">Deepali focuses on UX-UI and visual design, creating intuitive interfaces and seamless user experiences through clean visual systems, user-first thinking, and detail-driven design that improves clarity and usability across digital products.</p>
                            </div>
                        </div> */}
            </div>
            {/* Column 4: Yatharth Palria */}
            <div className="col-lg-3 col-md-6 mb-4 team-col-4">
              <div className="card team-card card-yatharth">
                <img
                  src="/images/about/yatharth-palria.png"
                  className="card-img-top"
                  alt={"Yatharth Palria - Product & Strategy"}
                />
                <div className="vision-card-body">
                  <h5 className="card-title">Yatharth Palria</h5>
                  <p className="card-para m-0">{"Product & Strategy"}</p>
                  <p className="card-bio">
                    Yatharth works at the intersection of product, strategy, and execution within Founder's
                    Office, driving business outcomes through structured execution, operational systems, and
                    product thinking while translating organizational vision into scalable growth.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
