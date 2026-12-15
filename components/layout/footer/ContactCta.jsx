/** "Build Your Makerspace" call to action above the footer; the button opens the enquiry modal. */
export default function ContactCta() {
  return (
    <section className="contact-section container navbar-alignment py-5 p-0" id="contact-section">
      <div className="contact-wrapper section-headings col-12 mx-auto">
        <div className="text-center contact-text mb-4">
          <h2 className="montserrat">Build Your Makerspace</h2>
          <h3 className="worksans">
            Whether you’re ready to start your makerspace, have questions about our process, or just want to
            explore possibilities, we’d love to hear from you.
          </h3>
        </div>
        <div className="col-12 text-center pt-2 pt-md-4 d-flex justify-content-center">
          <a className="btn btn-dark btn-sm black-btn contact-btn" href="#" id="buildSpaceFooterBtn">
            Let's Build Your Space
          </a>
        </div>
      </div>
    </section>
  );
}
