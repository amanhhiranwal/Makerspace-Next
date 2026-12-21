import { company, footerLinks } from "@/data/company";

const columnClass = "mb-4 border-start quick-links border-top-mobile";
const linkClass = "text-decoration-none text-dark";
import '@/assets/css/common/footer.css'

/** Site footer: logo and tagline, quick links, socials, contact details and offices. */
export default function Footer() {
  return (
    <footer className="d-flex justify-content-center container p-0 navbar-alignment">
      <div className="col-12">
        <div className="row col-12 align-items-center top-footer">
          <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
            <img
              title={company.name}
              src="/images/common/mainLogo.svg"
              alt="Makerspace Masters Logo"
              width="314"
              height="64"
              className="footer-logo"
            />
          </div>
          <div className="col-md-6 text-center text-md-start footer-heading d-flex justify-content-end">
            <h2 className="mb-0">
              Creating Spaces Where Ideas Become{" "}
              <span id="rotating-footer-word" className="rotating-word font-700">
                learners
              </span>
            </h2>
          </div>
        </div>

        <div className="row col-12 text-center text-md-start middle-footer">
          <div className="col-6 col-md-3 mb-4 quick-links">
            <h6 className="fw-semibold mb-3 quick-links">Quick Links</h6>
            <div className="wrapper-footer">
              {footerLinks.map((column, i) => (
                <ul
                  className={i < footerLinks.length - 1 ? "list-unstyled me-4 mb-0" : "list-unstyled mb-0"}
                  key={i}
                >
                  {column.map((link) => (
                    <li key={link.href}>
                      <a className={linkClass} href={link.href}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>

          <div className={`col-md-2 col-10 ${columnClass}`}>
            <h6 className="fw-semibold mb-3">Socials</h6>
            <ul className="list-unstyled social-ul">
              {company.socials.map((social) => (
                <li key={social.href}>
                  <a href={social.href} className={linkClass} target="_blank" rel="noopener noreferrer">
                    <i className={`bi ${social.icon} me-2`} /> {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className={`col-12 col-md-3 ${columnClass}`}>
            <h6 className="fw-semibold mb-3">Contact Us</h6>
            <ul className="list-unstyled">
              <ContactItem href={company.website.href} icon="bi-globe" label={company.website.label} />
              <ContactItem href={`mailto:${company.email}`} icon="bi-envelope" label={company.email} />
              <ContactItem href={company.phone.href} icon="bi-phone" label={company.phone.label} />
            </ul>
          </div>

          <div className={`col-12 col-md-3 ${columnClass}`}>
            <h6 className="fw-semibold mb-3">Location</h6>
            {company.offices.map((office, i) => (
              <p className={i === 0 ? "mb-3" : undefined} key={office.name}>
                <b>{office.name}</b>
                <br /> {office.address}
              </p>
            ))}
          </div>
        </div>

        <div className="row col-12 border-top pt-2 bottom-footer">
          <div className="col text-center">
            <p className="mb-2">
              © 2025 {company.name} &nbsp;|&nbsp;{" "}
              <a href="/privacy-policy" className={linkClass}>
                Privacy Policy
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function ContactItem({ href, icon, label }) {
  return (
    <li>
      <a href={href} className={`${linkClass} d-flex align-items-center`}>
        <i className={`bi ${icon} me-2`} /> <span>{label}</span>
      </a>
    </li>
  );
}
