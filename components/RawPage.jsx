import Head from "next/head";

/**
 * Renders the server-assembled page body as-is. All interactivity on the site is
 * plain DOM JS (jQuery, Bootstrap, Swiper, GSAP...) shipped inside the HTML, so
 * pages opt out of the React runtime in production (see `config` in each page).
 */
export default function RawPage({ body }) {
  return (
    <>
      <Head>
        {/* replaces Next's default viewport tag with the site's own value */}
        <meta name="viewport" content="width=device-width, initial-scale=1.0" key="viewport" />
      </Head>
      <div className="page-root" dangerouslySetInnerHTML={{ __html: body }} suppressHydrationWarning />
    </>
  );
}
