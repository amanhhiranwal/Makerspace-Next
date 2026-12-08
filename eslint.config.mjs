import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = defineConfig([
  ...nextVitals,
  {
    // Phase 1 of the migration keeps the Laravel markup and scripts exactly; these
    // rules conflict with that on purpose. Revisit them during the Tailwind phase.
    rules: {
      // Markup is copied as-is; next/image would change sizes and wrappers.
      "@next/next/no-img-element": "off",
      // Copy text is verbatim; apostrophes and quotes render identically.
      "react/no-unescaped-entities": "off",
      // The carried-over jQuery/GSAP/Swiper scripts initialise once per document
      // load, so internal links must stay full page loads (no next/link).
      "@next/next/no-html-link-for-pages": "off",
      "@next/next/no-location-assign-relative-destination": "off",
      // Page CSS is the hashed output of scripts/build-assets.mjs, linked per page.
      "@next/next/no-css-tags": "off",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Static files, build output and the carried-over Laravel scripts/CSS.
    "public/**",
    "assets/**",
    "content/**",
    ".playwright-mcp/**",
    ".handport-backup/**",
  ]),
]);

export default eslintConfig;
