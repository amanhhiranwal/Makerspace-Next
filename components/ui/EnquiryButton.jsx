import { cx } from "@/lib/cx";

/**
 * Call-to-action that opens the "Build your space" enquiry modal (or scrolls to the
 * form on /contact). The footer script binds every `[data-bs-target='#buildSpaceModal']`.
 */
export default function EnquiryButton({ variant = "dark", className, children }) {
  return (
    <a
      href="#"
      data-bs-target="#buildSpaceModal"
      className={cx(`btn btn-${variant} px-4 py-2 fw-semibold join-btn`, className)}
    >
      {children}
    </a>
  );
}
