import Head from "next/head";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import LegacyScripts from "./LegacyScripts";
import { headerScripts, footerScripts, cdnScripts } from "./layoutScripts";
import { asset } from "@/lib/assets";
import { SITE_URL } from "@/lib/site-config";

const DEFAULT_TITLE = "Makerspace Masters | Premium Innovation Labs & Learning Spaces";
const DEFAULT_DESCRIPTION =
  "Makerspace Masters designs and delivers premium innovation labs for schools. Infrastructure, curriculum, tools, LMS, and faculty enablement.";

/**
 * Shared page shell, the equivalent of resources/views/master.blade.php and
 * common/header.blade.php. Site-wide head tags that never change (analytics,
 * fonts, CDN stylesheets) are in pages/_document.js.
 */
export default function Layout({
  path,
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  twitterDescription = description,
  ogType = "website",
  ogImage = "/images/common/mainLogo.svg",
  headStart = null,
  head = null,
  after = null,
  scripts = {},
  children,
}) {
  const url = SITE_URL + (path === "/" ? "" : path);
  const image = ogImage.startsWith("http") ? ogImage : SITE_URL + ogImage;
  const allScripts = [
    ...(scripts.head || []),
    ...headerScripts,
    ...(scripts.main || []),
    ...footerScripts,
    ...cdnScripts,
    ...(scripts.end || []),
  ];

  return (
    <>
      <Head>
        {headStart}
        <meta name="viewport" content="width=device-width, initial-scale=1.0" key="viewport" />
        <title>{title}</title>
        <meta name="keywords" content="Makerspace Masters,Makerspace" />
        <meta name="description" content={description} />
        <meta property="og:type" content={ogType} />
        <meta property="og:url" content={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={image} />
        <meta property="og:site_name" content="Makerspace Masters" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={url} />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={twitterDescription} />
        <meta name="twitter:image" content={image} />
        {/* Google Fonts: Montserrat & Work Sans */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- site-wide font, every page uses Layout */}
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&family=Work+Sans:ital,wght@0,100..900;1,100..900&display=swap"
          rel="stylesheet"
        />
        {/* CSS libraries */}
        <link
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css"
          rel="stylesheet"
        />
        <link
          href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css" />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css"
        />
        <link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet" />

        <link rel="preload" as="style" href={asset("css/common/common.css")} />
        <link rel="stylesheet" href={asset("css/common/common.css")} />
        {/* <link rel="preload" as="style" href={asset("css/common/header.css")} /> */}
        {/* <link rel="stylesheet" href={asset("css/common/header.css")} /> */}
        {/* <link rel="preload" as="style" href={asset("css/common/footer.css")} />
        <link rel="stylesheet" href={asset("css/common/footer.css")} /> */}
        {head}
        {/* Header styles (were inline in the navbar; the header is the first thing in <body>, so the cascade is unchanged) */}
        {/* <link rel="stylesheet" href={asset("css/layout/mega-menu.css")} /> */}
        {/* <link rel="stylesheet" href={asset("css/layout/top-strip.css")} /> */}
      </Head>
      <noscript
        dangerouslySetInnerHTML={{
          __html:
            '<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-M7TDMFNV" height="0" width="0" style="display:none;visibility:hidden"></iframe>',
        }}
      />
      <SiteHeader />
      {/* <main className="py-4 montserrat">{children}</main> */}
      <main className="py-4">{children}</main>
      <SiteFooter />
      {after}
      <LegacyScripts scripts={allScripts} />
    </>
  );
}
