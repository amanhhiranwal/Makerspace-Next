export default function MastersConnectSection() {
  return (
    <section id="features" className="container-fluid px-0 masters-connect">
      <div className="misson-wrapper section-wrapper masters-connect-wrapper">
        <div className="section-headings">
          <h2 className="montserrat text-center connect-heading">Masters Connect</h2>
          <p className="montserrat text-center connect-para">
            Bring all your needs into one workspace. Check out the key features below
          </p>
        </div>
        <div className="masters-grid-pattern-top">
          <div className="icon-grid-container-top" />
        </div>
        <div className="masters-grid-pattern-bottom">
          <div className="icon-grid-container-bottom" />
        </div>
      </div>
      <div className="wrapper d-flex justify-content-center">
        <div className="col-10 d-flex pb-10">
          {/* Left text side */}
          <div className="text-side col-6 p-0">
            <div className="wrapper">
              <section className="slide justify-content-md-start">
                <div className="stats-text">
                  <h2>Makerspace Masters</h2>
                  <p>{"Learn & Track - Student Progress Made Simple"}</p>
                  <ul>
                    <li>Track assigned tasks and completion rates daily</li>
                    <li>Generate detailed progress reports for all students</li>
                    <li>Follow structured learning paths with clear milestones</li>
                  </ul>
                  {/* <a class="btn btn-dark btn-sm black-btn learn-more-btn mt-5 masters-learn-more-btn"
                                        href="#">Learn More</a> */}
                </div>
              </section>
              <section className="slide justify-content-md-center">
                <div className="stats-text">
                  <h2>Masters X</h2>
                  <p>{"Build & Fund - Startup Journey Management."}</p>
                  <ul>
                    <li>Track project building progress and resource allocation</li>
                    <li>Connect with mentors and access funding opportunities</li>
                    <li>Monitor startup milestones and investment readiness</li>
                  </ul>
                  {/* <a class="btn btn-dark btn-sm black-btn learn-more-btn mt-5 masters-learn-more-btn"
                                        href="#">Learn More</a> */}
                </div>
              </section>
              <section className="slide justify-content-md-center">
                <div className="stats-text">
                  <h2>Masters +</h2>
                  <p>{"Earn & Grow - Your Franchise Success Portal."}</p>
                  <ul>
                    <li>Calculate franchise earnings and profit potential daily</li>
                    <li>Access complete business setup and revenue tracking</li>
                    <li>Get mentorship support and funding guidance online</li>
                  </ul>
                  {/* <a class="btn btn-dark btn-sm black-btn learn-more-btn mt-5 masters-learn-more-btn"
                                        href="#">Learn More</a> */}
                </div>
              </section>
              {/* <section class="slide justify-content-md-end">
                        <div class="stats-text">
                            <h2>Community</h2>
                            <p>Connect & Learn - Global Maker Network Hub.</p>
                            <ul>
                                <li>Connect with expert mentors from around the globe</li>
                                <li>Take guided lessons from industry makers and experts</li>
                                <li>Access exclusive workshops and masterclasses from pros</li>
                            </ul>
                        </div>
                    </section> */}
            </div>
          </div>
          {/* Right sticky image side */}
          <div className="image-side col-7">
            <div className="image-wrapper">
              <img
                src="/images/makerspace/makerspace-master_.png"
                className="active"
                alt="makerspace-connect"
              />{" "}
              <img src="/images/makerspace/makerspace-masters-x_.png" alt="makerspace-x" />{" "}
              <img src="/images/index/makerspace-masters.png" alt="makerspace-masters" />
              {/* <img src="/images/index/makerspace-comm.png" alt="makerspace-commmunity"> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
