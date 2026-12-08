/** Toast shown by the form script after a successful submission. */
export default function SuccessToast() {
  return (
    <div className="position-fixed top-0 end-0 p-3" style={{ zIndex: "1100" }}>
      <div
        id="successToast"
        className="toast align-items-center text-bg-success border-0"
        role="alert"
        aria-live="assertive"
        aria-atomic="true"
      >
        <div className="d-flex">
          <div className="toast-body">Form submitted successfully 🎉</div>
          <button
            type="button"
            className="btn-close btn-close-white me-2 m-auto"
            data-bs-dismiss="toast"
            aria-label="Close"
          />
        </div>
      </div>
    </div>
  );
}
