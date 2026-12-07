import Document, { Html, Head, Main, NextScript } from "next/document";
import parse from "html-react-parser";

const PROD = process.env.NODE_ENV === "production";

// Dev only: Next wraps the page in #__next; keep the wrappers out of layout.
const WRAPPER_CSS = "<style>#__next,.page-root{display:contents}</style>";

/**
 * <head> and <body> markup is assembled in lib/site.js, in the same order as the
 * Laravel layout (resources/views/master.blade.php).
 *
 * Production pages ship no Next.js runtime (`unstable_runtimeJS: false`), so both
 * are emitted verbatim:
 *  - the body replaces Next's `<div id="__next">` wrapper. The Laravel markup has a
 *    few unbalanced closing tags that would otherwise close the wrapper and change
 *    the DOM tree;
 *  - the head bypasses React's <head> handling, which would reorder tags
 *    (charset, viewport, async scripts) and add Next's defaults.
 * In development Next's normal structure is kept so hot reload works.
 */
export default class SiteDocument extends Document {
  static async getInitialProps(ctx) {
    let pageProps = {};
    const initial = await ctx.renderPage({
      enhanceApp: (App) =>
        function CaptureProps(props) {
          pageProps = props.pageProps || {};
          return <App {...props} />;
        },
    });
    const { head = null, body = null } = pageProps;
    return {
      ...initial,
      html: PROD && body !== null ? body : initial.html,
      rawHead: head,
    };
  }

  render() {
    const { rawHead } = this.props;
    return (
      <Html lang="en">
        {PROD && rawHead ? (
          // eslint-disable-next-line @next/next/no-head-element -- verbatim head, see above
          <head dangerouslySetInnerHTML={{ __html: rawHead }} />
        ) : (
          <Head>
            {rawHead ? parse(rawHead) : null}
            {parse(WRAPPER_CSS)}
          </Head>
        )}
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
