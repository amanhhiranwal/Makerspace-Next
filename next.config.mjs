/** @type {import('next').NextConfig} */
const SITE_HOST = "makerspacemasters.com";
const YEAR = "public, max-age=31536000";

const nextConfig = {
  reactStrictMode: false,
  poweredByHeader: false,
  compress: true,
  experimental: {
    // Laravel routes are case-sensitive (/makerspace-kaushal redirects to /makerspace-Kaushal)
    caseSensitiveRoutes: true,
  },

  async redirects() {
    return [
      // .htaccess: www -> non-www, force https (only when behind a proxy that reports http)
      {
        source: "/:path*",
        has: [{ type: "host", value: `www.${SITE_HOST}` }],
        destination: `https://${SITE_HOST}/:path*`,
        statusCode: 301,
      },
      {
        source: "/:path*",
        has: [
          { type: "host", value: SITE_HOST },
          { type: "header", key: "x-forwarded-proto", value: "http" },
        ],
        destination: `https://${SITE_HOST}/:path*`,
        statusCode: 301,
      },
      // routes/web.php redirects
      // kept from the earlier Next setup
      { source: "/about", destination: "/about-us", statusCode: 301 },
      { source: "/blogs/about", destination: "/", statusCode: 301 },
      { source: "/blogs/makerspace-masters", destination: "/makerspace-masters", statusCode: 301 },
      { source: "/makerspace-kaushal", destination: "/makerspace-Kaushal", statusCode: 301 },
      { source: "/privacy policy", destination: "/privacy-policy", statusCode: 301 },
      { source: "/privacy%20policy", destination: "/privacy-policy", statusCode: 301 },
      { source: "/blogs/beyond-atal-tinekering", destination: "/blogs/beyond-atal-tinkering", statusCode: 301 },
    ];
  },

  async rewrites() {
    return [{ source: "/enquiries", destination: "/api/enquiries" }];
  },

  async headers() {
    const cache = (source) => ({ source, headers: [{ key: "Cache-Control", value: YEAR }] });
    return [
      // hashed build output never changes
      { source: "/build/:path*", headers: [{ key: "Cache-Control", value: `${YEAR}, immutable` }] },
      // .htaccess: 1 year for js/css/images/fonts
      cache("/images/:path*"),
      cache("/css/:path*"),
      cache("/js/:path*"),
      cache("/videos/:path*"),
      cache("/favicon.ico"),
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default nextConfig;
