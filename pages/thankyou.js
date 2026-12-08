import Layout from "@/components/layout/Layout";
import ThankYouWrapper from "@/components/thank-you/ThankYouWrapper";
import { THANKYOU_COOKIE } from "@/lib/enquiries";
import { headStart, head, after, mainStyles, scripts } from "@/components/thank-you/page";

export default function ThankYouPage() {
  return (
    <Layout
      path="/thankyou"
      title="Thank You for Your Enquiry | Makerspace Masters"
      description="Makerspace Masters designs and delivers premium innovation labs for schools. Infrastructure, curriculum, tools, LMS, and faculty enablement."
      twitterDescription="Makerspace Masters designs and delivers premium innovation labs for schools."
      headStart={headStart}
      head={head}
      after={after}
      scripts={scripts}
    >
      {mainStyles[0]}
      <ThankYouWrapper />
    </Layout>
  );
}

// Laravel only showed this page when the session had `contactSubmitted`; otherwise redirect home.
export function getServerSideProps({ req, res }) {
  if (!req.cookies?.[THANKYOU_COOKIE]) {
    return { redirect: { destination: "/", statusCode: 302 } };
  }
  res.setHeader("Cache-Control", "private, no-store");
  return { props: {} };
}
