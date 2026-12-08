import { asset } from "@/lib/assets";

/** Rendered in <head> before the shared stylesheets (robots, canonical, SEO tags, JSON-LD, early styles). */
export const headStart = (
  <>
    <meta name="robots" content="noindex, nofollow" />
  </>
);

/** Rendered in <head> after the shared stylesheets (page stylesheets and styles). */
export const head = (
  <>
    <link rel="preload" as="style" href={asset("css/makerspace-masters-x.css")} />
    <link rel="stylesheet" href={asset("css/makerspace-masters-x.css")} />
    <link rel="preload" as="style" href={asset("css/arena.css")} />
    <link rel="stylesheet" href={asset("css/arena.css")} />
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css" />
  </>
);

/** Rendered at the end of <body>, after the footer. */
export const after = <></>;

/** Top-level <style> blocks inside <main>, by position. */
export const mainStyles = [<link key="main-style-1" rel="stylesheet" href={asset("css/pages/thank-you-1.css")} />];

/** Scripts carried over from the Laravel page, run in their original order by LegacyScripts. */
export const scripts = {
  head: [],
  main: [],
  end: [],
};
