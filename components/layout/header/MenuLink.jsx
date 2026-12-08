/** Navbar text link with the hover roll effect (the CSS animates `data-hover`). */
export default function MenuLink({ href, label, className, children, ...props }) {
  return (
    <a href={href} className={["nav-link menu__link", className].filter(Boolean).join(" ")} {...props}>
      <span className="menu__word" data-hover={label}>
        {label}
      </span>
      {children}
    </a>
  );
}
