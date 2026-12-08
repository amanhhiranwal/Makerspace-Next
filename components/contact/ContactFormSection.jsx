import EnquiryForm from "@/components/forms/EnquiryForm";

const points = [
  {
    icon: "bi-chat-left-text",
    tone: "",
    title: "Detailed guidance on labs & solutions",
    text: "Clarify the benefits for students, educators, and your long-term vision.",
  },
  {
    icon: "bi-check2",
    tone: "text-success",
    title: "Tailored setup for your institution",
    text: "We create labs tailored to your unique goals, infrastructure, and budget.",
  },
  {
    icon: "bi-plus-circle",
    tone: "text-secondary",
    title: "Transparent pricing & ongoing support",
    text: "Understand costs upfront and have ongoing support after setup.",
  },
];

/** "Let’s start the conversation": the enquiry form inline on the contact page. */
export default function ContactFormSection() {
  return (
    <section className="contact-form-section py-5 mt-5" id="contact-form-section">
      <div className="row g-0 justify-content-center align-items-center">
        <div className="col-md-6 d-flex flex-column contact-model-left p-5">
          <h2 className="fw-bold mb-3">Let’s start the conversation</h2>
          <p className="text-muted">
            Choosing the right innovation space is vital for any institution. Our team will help you identify
            your needs and recommend the best makerspace solutions.
          </p>
          <div className="mt-4">
            {points.map((point, i) => (
              <div
                className={`d-flex align-items-start ${i < points.length - 1 ? "mb-3" : "mb-4"}`}
                key={point.icon}
              >
                <span className={["me-3 fs-5", point.tone].filter(Boolean).join(" ")}>
                  <i className={`bi ${point.icon}`} />
                </span>
                <div>
                  <h6 className="fw-semibold mb-1">{point.title}</h6>
                  <p className="text-muted mb-0">{point.text}</p>
                </div>
              </div>
            ))}
            <p className="small text-muted">
              Fill out the form and our team will get back to you within 2 business days.
            </p>
          </div>
        </div>
        <div className="col-md-6 position-relative contact-modal-right">
          <EnquiryForm className="p-4" idSuffix="_sec" />
        </div>
      </div>
    </section>
  );
}
