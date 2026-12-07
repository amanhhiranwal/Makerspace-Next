import RawPage from "@/components/RawPage";
import { ROUTES, renderPage } from "@/lib/site";

// Pure static HTML: no Next.js/React client runtime is sent to the browser.
export const config = { unstable_runtimeJS: false };

export function getStaticPaths() {
  const paths = Object.keys(ROUTES)
    .filter((p) => p !== "/thankyou") // gated, see pages/thankyou.js
    .map((p) => ({ params: { slug: p === "/" ? [] : p.slice(1).split("/") } }));
  return { paths, fallback: false };
}

export function getStaticProps({ params }) {
  const urlPath = "/" + (params.slug || []).join("/");
  return { props: renderPage(urlPath) };
}

export default RawPage;
