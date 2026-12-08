import EnquiryForm from "@/components/forms/EnquiryForm";

const reasons = [
  { icon: "bi-chat-left-text", text: "Get detailed guidance on labs & solutions" },
  { icon: "bi-check2", text: "Find the right setup for your institution" },
  { icon: "bi-plus-circle", text: "Start a conversation about pricing & support" },
];

/**
 * "Looking for support?" modal with the enquiry form, opened by the
 * "Book Your Demo" / "Let's Build Your Space" buttons on every page.
 */
export default function EnquiryModal() {
  return (
    <div
      className="modal fade"
      id="buildSpaceModal"
      tabIndex="-1"
      aria-labelledby="buildSpaceModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-lg modal-dialog-centered" style={{ maxWidth: "1260px" }}>
        <div className="modal-content p-0 justify-content-center" style={{ borderRadius: "40px" }}>
          <div className="row g-0">
            <div className="col-md-5 d-flex flex-column contact-model-left p-5">
              <h2 className="montserrat mb-4" id="buildSpaceModalLabel" style={{ fontSize: "2.5rem" }}>
                Looking for
                <br />
                support?
              </h2>
              <ul className="list-unstyled" style={{ fontSize: "1.1rem" }}>
                {reasons.map((reason, i) => (
                  <li className={i < reasons.length - 1 ? "mb-2" : undefined} key={reason.icon}>
                    <i className={`bi ${reason.icon} me-2`} /> {reason.text}
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-md-7 p-3 position-relative contact-modal-right">
              <EnquiryForm closeButton />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
