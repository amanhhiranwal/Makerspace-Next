/*
 * The module detail modals. They are rendered empty; the page scripts fill them from the
 * data-* attributes of the clicked card (see ModuleCard.jsx).
 */

/** Empty modal; the page script fills the title, image, tools and outcomes on open. */
export function ModuleModal() {
  return (
    <div
      className="modal fade innovation-popup"
      id="moduleModal"
      tabIndex="-1"
      aria-hidden="true"
      data-bs-backdrop="false"
    >
      <div className="modal-dialog modal-dialog-centered modal-xl mt-4">
        {/* <div className="modal-content border-0 rounded-5" style={{ background: "#F5F5F5" }}> */}

<div className="modal-content border-0 rounded-5 tw:bg-primary-alpha-5">
  
         <div className="modal-body p-4 position-relative">
            <button
              type="button"
              className="btn-close position-absolute top-0 end-0 m-3"
              data-bs-dismiss="modal"
              aria-label="Close"
            />
            <div className="row g-4 align-items-center">
              <div className="col-md-5 innovation-popup-text">
                <img id="modalImage" className="img-fluid rounded-4" alt="" />
              </div>
              <div className="col-md-7 innovation-popup-text">
                <h3 id="modalTitle" className="mb-3" />
                <h5 >Tools &amp; Equipment:</h5>
                <ul id="modalTools" className="tools-list" />
                <h5 className="mt-3  ">Learning Outcomes:</h5>
                <ul id="modalOutcomes" className="outcomes-list d-inline-block" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Empty modal; the page script fills the title, tools, outcomes and image on open. */
export function ModuleModalMobile() {
  return (
    <div
      className="modal fade innovation-popup-mobile"
      id="moduleModalMobile"
      tabIndex="-1"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered d-flex justify-content-center align-items-center">
        <div className="modal-content">
          <div className="mobile-popup-content">
            <div className="mobile-popup-header">
              <h2 id="modalTitleMobile" className="modal-title" />
              <button
                type="button"
                className="custom-close-button"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                ×
              </button>
            </div>
            <div className="tools-section">
              <h5 className="section-title">Tools used:</h5>
              <ul id="modalToolsMobile" className="tools-list-mobile" />
            </div>
            <div className="outcomes-section">
              <h5 className="section-title">Module Outcomes:</h5>
              <ul id="modalOutcomesMobile" className="outcomes-list-mobile" />
            </div>
          </div>
          <div className="mobile-popup-image">
            <img id="modalImageMobile" className="img-fluid" alt="" />
          </div>
        </div>
      </div>
    </div>
  );
}
