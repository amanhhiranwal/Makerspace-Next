import { enquirySteps } from "@/data/enquiry-form";
import { cx } from "@/lib/cx";
import CustomDropdown from "./CustomDropdown";
import FloatingField from "./FloatingField";

const note = { fontSize: "0.95rem", color: "#555" };

/**
 * The 3-step enquiry form with its stepper. Behaviour (step validation, dropdowns,
 * submit to /enquiries, redirect to /thankyou) is in assets/legacy/layout/03-footer.js,
 * which initialises every form inside #buildSpaceModal and #contact-form-section.
 *
 * - `idSuffix` keeps input ids unique when two forms are on one page (contact page).
 * - `closeButton` shows the modal's close button.
 */
export default function EnquiryForm({ className, idSuffix = "", closeButton = false }) {
  const last = enquirySteps.length - 1;
  return (
    <div className={cx("form-content-wrapper", className, "position-relative")}>
      {closeButton && (
        <button
          type="button"
          className="btn-close position-absolute end-0 top-0 mt-4 me-4"
          data-bs-dismiss="modal"
          aria-label="Close"
        />
      )}
      <div className="d-flex justify-content-center align-items-center mb-4" id="stepper">
        {enquirySteps.map((step, i) => (
          <StepperItem key={step.label} step={i + 1} label={step.label} line={i > 0} />
        ))}
      </div>
      <form id="stepperForm">
        {enquirySteps.map((step, i) => (
          <div
            key={step.label}
            className={cx("step-form", i === 0 && "active")}
            data-step={i + 1}
            style={i === 0 ? undefined : { display: "none" }}
          >
            {step.blocks.map((block, b) =>
              block.dropdown ? (
                <CustomDropdown key={b} {...block.dropdown} />
              ) : (
                <div className="row g-3" key={b}>
                  {block.fields.map((field) => (
                    <div className={field.half ? "col-md-6" : "col-md-12"} key={field.name}>
                      <FloatingField {...field} id={field.name + idSuffix} />
                    </div>
                  ))}
                </div>
              ),
            )}
            <div className="mt-2" style={note}>
              *All fields are required
            </div>
            <div className="d-flex justify-content-end gap-2 mt-3">
              {i > 0 && (
                <>
                  <button type="button" className="btn btn-outline-dark btn-lg back-btn">
                    Back
                  </button>{" "}
                </>
              )}
              {i < last ? (
                <button type="button" className="btn btn-dark btn-lg next-btn">
                  Next
                </button>
              ) : (
                <button type="submit" className="btn btn-dark btn-lg" id="submitBtn">
                  Get In Touch
                </button>
              )}
            </div>
          </div>
        ))}
      </form>
    </div>
  );
}

function StepperItem({ step, label, line }) {
  return (
    <>
      {line && <div className="step-line" />}
      <div className="stepper-item flex-fill text-center">
        <div className="step-circle" data-step={step} />
        <div className="step-label" data-step={step}>
          {label}
        </div>
      </div>
    </>
  );
}
