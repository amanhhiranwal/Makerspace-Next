import { crawlLinks, megaMenu } from "@/data/navigation";
import MenuLink from "./MenuLink";
import '@/assets/css/layout/mega-menu.css'

/** Mega menu data for assets/legacy/layout/01-header.js (it builds the menu panels). */
const megaMenuJson = JSON.stringify(megaMenu).replace(/</g, "\\u003c");

const escapeHtml = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;");

const preventDefault = (event) => event.preventDefault();

/**
 * Fixed glass navbar: "What We Do" (opens the mega menu on hover/click, handled by the
 * header script), "Who We Are", the centred logo and the "Book Your Demo" button
 * (opens the enquiry modal). On small screens the burger opens the MobileSidebar.
 */
export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg fixed-top navbar-glass justify-content-center">
      <div className="navbar-alignment d-flex align-items-center justify-content-between position-relative">
        <div className="navbar-left d-flex gap-4">
          <MenuLink
            id="mega-menu-trigger"
            href="#"
            onClick={preventDefault}
            role="button"
            aria-expanded="false"
            aria-haspopup="true"
            label="What We Do"
          >
            {" "}
            <span className="dropdown-arrow mega-menu-arrow">▾</span>
          </MenuLink>{" "}
          <MenuLink href="/about-us" label="Who We Are" />
        </div>
        <button
          className="navbar-toggler d-none burger-menu"
          type="button"
          aria-controls="sidebarMenu"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <img src="/images/icons/menu.png" alt="menu" width="24" height="24" />
        </button>
        <div className="navbar-logo position-absolute start-50 translate-middle-x text-center">
          <a href="/" aria-label="Makerspace Masters Home">
            <img
              src="/images/common/mainLogo.svg"
              alt="Makerspace Masters - Premium Innovation Labs & Learning Spaces"
              width="294"
              height="60"
              className="ms-logo"
            />
          </a>
        </div>
        <div className="navbar-right d-flex gap-4 align-items-center">
          <a className="btn btn-dark btn-sm black-btn demo-btn" href="#" id="bookDemoBtn">
            Book Your Demo
          </a>
        </div>
      </div>

      <div id="mega-menu">
        <div className="mega-menu-content">
          <div className="mega-menu-sidebar">
            <h3 className="mega-menu-heading">What We Do</h3>
            <ul className="sidebar-menu">
              <noscript
                dangerouslySetInnerHTML={{
                  __html: crawlLinks
                    .map((l) => `<li><a href="${l.path}">${escapeHtml(l.label)}</a></li>`)
                    .join(""),
                }}
              />
            </ul>
          </div>
          <div className="mega-menu-main-content" />
        </div>
        <script
          id="mega-menu-data"
          type="application/json"
          dangerouslySetInnerHTML={{ __html: megaMenuJson }}
        />
      </div>
    </nav>
  );
}
