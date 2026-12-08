import SectionHeading from "@/components/ui/SectionHeading";

const tabs = [
  { title: "Talk to Sales", text: "Learn about Makerspace Masters labs, pricing, and partnerships." },
  {
    title: "Support/Existing Partners",
    text: "Already have a lab with us? Get help with maintenance, updates, or educator training.",
  },
  { title: "Global Offices", text: "Connect with our regional teams for faster, localized assistance." },
];

/** Diagonal arrow in a circle (↗), used on the contact tabs. */
function CircleArrow() {
  return (
    <span className="tab-arrow">
      <div className="arrow-Circle">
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
      </div>
    </span>
  );
}

/** Contact page hero: title and the three contact-route cards. */
export default function GetInTouch() {
  return (
    <div className="Get-in-section mb-5">
      <div className="misson-wrapper section-wrapper">
        <div className="section-headings-contact text-center">
          <h1
            className="getintouch-heading"
            style={{ fontSize: "inherit", lineHeight: "inherit", margin: 0, fontWeight: "inherit" }}
          >
            Get In Touch With Our Team
          </h1>
          <p className="getintouch-paragraph">We’re here to help your makerspace thrive</p>
        </div>
      </div>
      <div className="container-fluid card-section">
        <div className="row getintouch-tabs justify-content-center">
          {tabs.map((tab, i) => (
            <div
              className={i < tabs.length - 1 ? "col-12 col-md-4 px-3 pb-4 pb-md-0" : "col-12 col-md-4 px-3"}
              key={tab.title}
            >
              <a
                href={`#content${i + 1}`}
                className="getintouch-tab"
                data-bs-toggle="tab"
                role="tab"
                aria-controls={`content${i + 1}`}
                aria-selected={i === 0 ? "true" : "false"}
              >
                <div>
                  <div className="getintouch-tab-title worksans">{tab.title}</div>
                  <div className="getintouch-tab-sub worksans">{tab.text}</div>
                </div>
                <CircleArrow />
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export { CircleArrow };
