export default function StatsSection() {
  return (
    <section
      className="stats-section container-fluid position-relative text-center text-dark py-3 py-md-5 grid-wrapper"
      data-asset-base="/"
    >
      {/* Interactive MastersConnect Grid Backdrop (Reveal on Hover) */}
      <div className="hover-grid-backdrop" aria-hidden="true">
        <div className="hover-grid-lines" />
        <div className="hover-grid-icons" />
      </div>
      <div className="content-wrapper navbar-alignment">
        <div className="counter-row d-flex justify-content-around text-center my-2 my-md-5 level ">
          <div className="counter-box level-item red-counter">
            <h2 className="counter js-count-up" data-value="200">
              0
            </h2>
            <p>Educators trained</p>
          </div>
          <div className="counter-box green-counter">
            <h2 className="counter js-count-up" data-value="50000">
              0
            </h2>
            <p>Students Impacted</p>
          </div>
          <div className="counter-box blue-counter">
            <h2 className="counter js-count-up" data-value="250">
              0
            </h2>
            <p>Institutions onboarded</p>
          </div>
        </div>
        <div className="navbar-alignment changing-sections text-center">
          <div className="section-head-wrapper active">
            <div className="section-head">
              <h2 className="montserrat">Design Creates Impact</h2>
              <p className="montserrat">Where Imagination Meets Real Impact</p>
            </div>
            <div className="section-para d-flex justify-content-center mt-2">
              <p>
                State-of-the-art makerspaces that turn curious minds into confident innovators, preparing
                students for careers that don't yet exist.
              </p>
            </div>
            <div className="learn-more d-flex justify-content-center">
              {/* <a class="btn btn-dark btn-sm black-btn learn-more-btn " href="#">Learn More</a> */}
            </div>
          </div>
          <div className="section-head-wrapper">
            <div className="section-head">
              <h2 className="montserrat">Innovation Gets Unleashed</h2>
              <p className="montserrat">Innovation Labs That Change Everything</p>
            </div>
            <div className="section-para d-flex justify-content-center mt-2">
              <p>
                Beyond STEM education - create environments where students collaborate globally, solve real
                problems, and discover their power to change the world.
              </p>
            </div>
            <div className="learn-more d-flex justify-content-center">
              {/* <a class="btn btn-dark btn-sm black-btn learn-more-btn " href="#">Learn More</a> */}
            </div>
          </div>
          <div className="section-head-wrapper">
            <div className="section-head">
              <h2 className="montserrat">Learning Through Making</h2>
              <p className="montserrat">Shaping Schools That Shape Tomorrow</p>
            </div>
            <div className="section-para d-flex justify-content-center mt-2">
              <p>
                Premium innovation ecosystems where students don't just learn—they create, collaborate, and
                launch ideas that transform their communities and beyond.
              </p>
            </div>
            <div className="learn-more d-flex justify-content-center">
              {/* <a class="btn btn-dark btn-sm black-btn learn-more-btn " href="#">Learn More</a> */}
            </div>
          </div>
          <div className="section-head-wrapper">
            <div className="section-head">
              <h2 className="montserrat">Learning Revolutionized Through Making</h2>
              <p className="montserrat">Where Potential Becomes Unstoppable Impact</p>
            </div>
            <div className="section-para d-flex justify-content-center mt-2">
              <p>
                Cutting-edge makerspaces that bridge education and entrepreneurship, developing resilient,
                creative thinkers ready for a VUCA world.
              </p>
            </div>
            <div className="learn-more d-flex justify-content-center">
              {/* <a class="btn btn-dark btn-sm black-btn learn-more-btn " href="#">Learn More</a> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
