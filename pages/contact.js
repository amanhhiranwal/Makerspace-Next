import ContactFormSection from "@/components/contact/ContactFormSection";
import GetInTouch from "@/components/contact/GetInTouch";
import GlobalOffices from "@/components/contact/GlobalOffices";
import { after, head, headStart, scripts } from "@/components/contact/page";
import Layout from "@/components/layout/Layout";
import { asset } from "@/lib/assets";

export default function ContactPage() {
  return (
    <Layout
      path="/contact"
      title="Contact Makerspace Masters | STEM & Robotics Lab Setup"
      description="Looking for STEM, Robotics, AI, Mechatronics or Pottery Lab setup? Makerspace Masters is your one-stop solution. 3500+ schools trust us. Get free demo today!"
      headStart={headStart}
      head={head}
      after={after}
      scripts={scripts}
    >
      <div className="contact-section-new">
        <GetInTouch />
        <GlobalOffices />
        <ContactFormSection />
        <link rel="stylesheet" href={asset("css/sections/contact-page.css")} />
      </div>
    </Layout>
  );
}
