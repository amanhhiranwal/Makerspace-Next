export default function ExperienceConnectSection() {
  return (
    <section className="experience-connect-section content-section mt-5">
      <div className="col-10 p-0">
        <div className="misson-wrapper section-wrapper">
          <div className="inner-section-headings text-center">
            <h2 className="montserrat">How It All Works</h2>
            <p className="montserrat">A structured path to scale</p>
          </div>
        </div>
        <div className="outer-tab-arena">
          <span className="tab-button-container-arena active">
            <button className="active">Explore</button>
          </span>{" "}
          <span className="tab-button-container-arena">
            <button>Join a Track</button>
          </span>{" "}
          <span className="tab-button-container-arena">
            <button>{"Learn & Build"}</button>
          </span>{" "}
          <span className="tab-button-container-arena">
            <button>Showcase</button>
          </span>
        </div>
        <div>
          <div className="align-items-center experience-connect-grid">
            <div className="col-6 experience-content-wrapper">
              <div className="bg-experience">
                <h3 className="experience-item-title mb-3">Discover your space to build.</h3>
                <p className="experience-item-desc mb-4">
                  Browse clubs, challenges, and maker tracks designed for every skill level. Whether you’re
                  testing the waters or ready for a deep dive, you’ll find the right starting point.
                </p>
              </div>
            </div>
            <div className="col-6 experience-image-wrapper text-center">
              <img
                src="/images/makerspace/experience-connect-image.png"
                alt="Experience Connect"
                className="img-fluid"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
