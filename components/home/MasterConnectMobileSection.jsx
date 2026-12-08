export default function MasterConnectMobileSection() {
  return (
    <section className="master-connect-mobile d-none">
      <div className="misson-wrapper masters-connect-wrapper">
        <div className="section-headings">
          <h2 className="montserrat text-center connect-heading">Masters Connect</h2>
          <p className="montserrat text-center connect-para">
            Bring all your needs into one workspace. Check out the key features below:
          </p>
        </div>
        <div className="col-11 col-md-10 col-lg-8 col-xl-7 mx-auto">
          {/* Image Slider */}
          <div className="connect-mobile-img-wrapper mb-5 shadow">
            <img className="active" src="/images/index/makerspace-connect.png" alt="makerspace-connect" />{" "}
            <img className="" src="/images/index/makerspace-plus.png" alt="makerspace-plus" />{" "}
            <img className="" src="/images/index/makerspace-masters.png" alt="makerspace-masters" />{" "}
            <img className="" src="/images/index/makerspace-comm.png" alt="makerspace-commmunity" />
          </div>
          {/* Content Area that changes */}
          <div className="connect-content-container-mobile">
            {/* Slide 1 Content */}
            <div className="swiper-slide slide-content-mobile active">
              <h2 className="connect-content-title-mobile mb-2">Makerspace Masters</h2>
              <p className="connect-content-description-mobile mb-4">
                {"Learn & Track - Student Progress Made Simple."}
              </p>
              <div className="connect-features-box-mobile mb-5">
                <ul>
                  <li>Track assigned tasks and completion rates daily</li>
                  <li>Generate detailed progress reports for all students</li>
                  <li>Follow structured learning paths with clear milestones</li>
                </ul>
              </div>
            </div>
            {/* Slide 2 Content */}
            <div className="swiper-slide slide-content-mobile">
              <h2 className="connect-content-title-mobile mb-2">Masters X</h2>
              <p className="connect-content-description-mobile mb-4">
                {"Build & Fund - Startup Journey Management."}
              </p>
              <div className="connect-features-box-mobile mb-5">
                <ul>
                  <li>Track project building progress and resource allocation</li>
                  <li>Connect with mentors and access funding opportunities</li>
                  <li>Monitor startup milestones and investment readiness tasks and monitor team progress</li>
                </ul>
              </div>
            </div>
            {/* Slide 3 Content */}
            <div className="swiper-slide slide-content-mobile">
              <h2 className="connect-content-title-mobile mb-2">Masters +</h2>
              <p className="connect-content-description-mobile mb-4">
                {"Earn & Grow - Your Franchise Success Portal."}
              </p>
              <div className="connect-features-box-mobile mb-5">
                <ul>
                  <li>Calculate franchise earnings and profit potential daily</li>
                  <li>Access complete business setup and revenue tracking</li>
                  <li>Get mentorship support and funding guidance online</li>
                </ul>
              </div>
            </div>
            {/* Slide 4 Content */}
            <div className="swiper-slide slide-content-mobile">
              <h2 className="connect-content-title-mobile mb-2">Community</h2>
              <p className="connect-content-description-mobile mb-4">
                {"Connect & Learn - Global Maker Network Hub."}
              </p>
              <div className="connect-features-box-mobile mb-5">
                <ul>
                  <li>Connect with expert mentors from around the globe</li>
                  <li>Take guided lessons from industry makers and experts</li>
                  <li>Access exclusive workshops and masterclasses from pros</li>
                </ul>
              </div>
            </div>
          </div>
          {/* Footer Controls */}
          <div className="d-flex justify-content-between align-items-center">
            <button className="connect-learn-more-btn-mobile">Learn More</button>
            <div className="d-flex gap-3">
              <button className="arrow-btn-connect-mobile" id="prev-btn">
                <img
                  className="prev-btn-connect-mobile"
                  src="/images/icons/play-arrow-filled.svg"
                  alt="Prev"
                />
              </button>{" "}
              <button className="arrow-btn-connect-mobile active" id="next-btn">
                <img
                  className="next-btn-connect-mobile"
                  src="/images/icons/play-arrow-filled.svg"
                  alt="Next"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
