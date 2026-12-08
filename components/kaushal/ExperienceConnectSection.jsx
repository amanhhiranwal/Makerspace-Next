export default function ExperienceConnectSection() {
  return (
    <section className="experience-connect-section content-section mt-5">
      <div className="col-10 p-0">
        <div className="misson-wrapper section-wrapper">
          <div className="inner-section-headings text-center">
            <h2 className="montserrat">Three Domains. Three Years. One Coherent Skill Arc.</h2>
          </div>
        </div>
        <div className="outer-tab-arena">
          <span className="tab-button-container-arena active">
            <button className="active">Work with Life Forms</button>
          </span>{" "}
          <span className="tab-button-container-arena">
            <button>{"Work with Materials & Machines"}</button>
          </span>{" "}
          <span className="tab-button-container-arena">
            <button>Human Services</button>
          </span>
        </div>
        <div>
          <div className="align-items-center experience-connect-grid">
            <div className="col-12 experience-content-wrapper">
              <div className="bg-experience">
                <div className="row g-4 grade-cards-wrapper" />
              </div>
            </div>
          </div>
        </div>
        <div className="m-auto text-center">
          <p className="main-subtitle mt-5" style={{ fontSize: "15px" }}>
            Each project runs ~30 hours. Every project is assessed through process documentation, output
            quality, and reflection — not a final exam.
          </p>
          <a
            href="/files/Kaushal_Bodh.pdf"
            download=""
            className="btn btn-dark px-4 py-2 fw-semibold join-btn mt-5"
          >
            Download CBSE curriculum framework
          </a>
        </div>
      </div>
    </section>
  );
}
