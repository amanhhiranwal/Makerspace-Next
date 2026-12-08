import { asset } from "@/lib/assets";
import ContactCta from "./footer/ContactCta";
import EnquiryModal from "./footer/EnquiryModal";
import Footer from "./footer/Footer";
import SuccessToast from "./footer/SuccessToast";

/** Everything below <main>: the contact CTA, the enquiry modal, the toast and the footer. */
export default function SiteFooter() {
  return (
    <>
      <ContactCta />
      <EnquiryModal />
      <SuccessToast />
      <link rel="stylesheet" href={asset("css/layout/enquiry-modal.css")} />
      <Footer />
      <link rel="stylesheet" href={asset("css/layout/rotating-word.css")} />
    </>
  );
}
