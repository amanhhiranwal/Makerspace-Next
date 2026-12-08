export default function ThankYouWrapper() {
  return (
    <div className="thank-you-wrapper">
      <div className="thank-you-box">
        <h1 className="thank-you-title">Thank You for Your Enquiry!</h1>
        <p className="thank-you-text">
          We have successfully received your details. Our team from Makerspace Masters will get in touch with
          you shortly.
        </p>
        <a href="/assets/Makerspace-brochure.pdf" className="thank-you-btn" download="">
          {" "}
          Download Brochure{" "}
        </a>
      </div>
    </div>
  );
}
