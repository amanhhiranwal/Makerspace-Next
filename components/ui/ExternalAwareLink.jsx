import { isExternal } from "@/data/navigation";

/** <a> that opens external (http…) links in a new tab. */
export default function ExternalAwareLink({ href, children, ...props }) {
  const external = isExternal(href);
  return (
    <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...props}>
      {children}
    </a>
  );
}
