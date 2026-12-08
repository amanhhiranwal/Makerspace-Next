import { cx } from "@/lib/cx";

/** The circled ↗ arrow in the corner of blog and menu cards. */
export default function CardArrow({ className, ...props }) {
  return (
    <span className={cx("tab-arrow blog-tab-arrow", className)} {...props}>
      <svg viewBox="0 0 24 24" className="arrow-ico">
        <path
          d="M7 17L17 7M9 7h8v8"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
