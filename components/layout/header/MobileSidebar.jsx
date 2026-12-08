import { Fragment } from "react";
import ArrowRightIcon from "@/components/ui/icons/ArrowRightIcon";
import ExternalAwareLink from "@/components/ui/ExternalAwareLink";
import { megaMenu } from "@/data/navigation";

/** Card inside a sidebar dropdown. */
function SidebarCard({ card }) {
  return (
    <ExternalAwareLink href={card.path} className="sidebar-menu-card">
      <div className="sidebar-card-image-wrap">
        <img src={card.image} alt={card.title} className="sidebar-card-img" loading="lazy" />
      </div>
      <div className="sidebar-card-footer">
        <span className="sidebar-card-title">{card.title}</span>{" "}
        <span className="sidebar-card-arrow" aria-hidden="true">
          <ArrowRightIcon size={15} />
        </span>
      </div>
    </ExternalAwareLink>
  );
}

/** A product link with a toggle that expands its cards. */
function SidebarLink({ link }) {
  const dropdownId = `dropdown-${link.slug}`;
  return (
    <li className="submenu-item-entry">
      <div className="submenu-item-header">
        <ExternalAwareLink href={link.path} className="submenu-item-link">
          <div className="item-text">
            <span className="item-title">{link.title}</span>{" "}
            <span className="item-subtitle">{link.subtitle}</span>
          </div>
        </ExternalAwareLink>{" "}
        <button
          type="button"
          className="submenu-arrow-btn collapsed"
          data-bs-toggle="collapse"
          data-bs-target={`#${dropdownId}`}
          aria-expanded="false"
          aria-controls={dropdownId}
          aria-label={`Toggle ${link.title} cards`}
        >
          <span className="arrow-circle">
            <ArrowRightIcon />
          </span>
        </button>
      </div>
      <div className="collapse submenu-cards-dropdown" id={dropdownId}>
        <div className="sidebar-platform-cards">
          {link.cards.map((card, i) => (
            <Fragment key={card.title}>
              {i > 0 && " "}
              <SidebarCard card={card} />
            </Fragment>
          ))}
        </div>
      </div>
    </li>
  );
}

/** Off-canvas menu for small screens (opened by the navbar burger; handled by the header script). */
export default function MobileSidebar() {
  return (
    <div className="sidebar" id="sidebarMenu">
      <div className="sidebar-header">
        <a href="/" aria-label="Makerspace Masters Home">
          <img
            src="/images/common/mainLogo.svg"
            alt="Makerspace Masters"
            height="30"
            className="ms-sidebar-logo"
          />
        </a>{" "}
        <button type="button" className="btn-close" id="closeSidebarBtn" aria-label="Close" />
      </div>
      <ul className="navbar-nav flex-column">
        <li className="nav-item">
          <button
            id="whatWeDoToggler"
            className="nav-link accordion-button-custom"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#whatWeDoSubmenu"
            aria-expanded="true"
          >
            What we do <i className="bi bi-chevron-down icon-arrow" />
          </button>
          <div className="collapse show" id="whatWeDoSubmenu">
            {megaMenu.map((section) => (
              <div className="submenu-section" key={section.id}>
                <div className="submenu-header">
                  <img src={section.icon} alt={section.iconAlt} /> {section.title}
                </div>
                <ul className="list-unstyled submenu-items-group" id={section.listId}>
                  {section.links.map((link) => (
                    <SidebarLink link={link} key={link.slug} />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="/about-us">
            Who We Are
          </a>
        </li>
        <li className="nav-item mt-3 pt-2">
          <a className="btn btn-dark w-100 black-btn demo-btn" href="#" id="sidebarBookDemoBtn">
            Book Your Demo
          </a>
        </li>
      </ul>
    </div>
  );
}
