import { cx } from "@/lib/cx";

/**
 * The title + subtitle block used at the top of most sections:
 *
 *   <div class="section-headings"><h2 class="montserrat">…</h2><p class="montserrat">…</p></div>
 *
 * - `inner` uses the `inner-section-headings` style (product pages) instead.
 * - `as` sets the heading level (h1 for the page hero, h2 otherwise).
 * - `children` are rendered after the subtitle (buttons, extra copy).
 */
export default function SectionHeading({
  id,
  title,
  subtitle,
  as: Heading = "h2",
  inner = false,
  className,
  titleClassName = "montserrat",
  subtitleClassName = "montserrat",
  children,
}) {
  return (
    <div id={id} className={cx(inner ? "inner-section-headings" : "section-headings", className)}>
      {title != null && <Heading className={titleClassName || undefined}>{title}</Heading>}
      {subtitle != null && <p className={subtitleClassName || undefined}>{subtitle}</p>}
      {children}
    </div>
  );
}
