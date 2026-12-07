import RawPage from "@/components/RawPage";
import { renderPage } from "@/lib/site";
import { THANKYOU_COOKIE } from "@/lib/enquiries";

export const config = { unstable_runtimeJS: false };

// Laravel only showed this page when the session had `contactSubmitted`; otherwise redirect home.
export function getServerSideProps({ req, res }) {
  if (!req.cookies?.[THANKYOU_COOKIE]) {
    return { redirect: { destination: "/", statusCode: 302 } };
  }
  res.setHeader("Cache-Control", "private, no-store");
  return { props: renderPage("/thankyou") };
}

export default RawPage;
