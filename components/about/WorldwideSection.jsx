import WorldMap from "@/components/shared/WorldMap";

export default function WorldwideSection() {
  return (
    <section className="worldwide-section">
      <div className="worldwide-content">
        <div className="section-headings text-center">
          <h2 className="montserrat fw-semibold">Trusted worldwide</h2>
          <p className="montserrat text-muted">Expanding with impact</p>
          <h3 className="montserrat text-muted">
            From classrooms in India to innovation hubs in the USA, UAE, and Singapore — our makerspaces adapt
            to different regions while carrying the same purpose: to spark creativity and hands-on learning
            everywhere.
          </h3>
        </div>
        <div className="map-shell">
          <div className="map-container">
            <WorldMap />
            <div className="dot usa" data-country="usa" role="button" tabIndex="0" aria-label="USA" />
            <div className="dot india" data-country="india" role="button" tabIndex="0" aria-label="India" />
            <div className="dot uae" data-country="uae" role="button" tabIndex="0" aria-label="UAE" />
            <div
              className="dot singapore"
              data-country="singapore"
              role="button"
              tabIndex="0"
              aria-label="Singapore"
            />
          </div>
          <div className="country-info montserrat" id="usa">
            <h3 className="fw-bold">USA</h3>
            <p className="text-muted">
              Expanding our reach through collaborations with universities and innovation centers.
            </p>
          </div>
          <div className="country-info montserrat" id="india">
            <h3 className="fw-bold">India</h3>
            <p className="text-muted">
              100+ schools and institutions transformed into makerspaces across the country.
            </p>
          </div>
          <div className="country-info montserrat" id="uae">
            <h3 className="fw-bold">UAE</h3>
            <p className="text-muted">
              Makerspaces in leading international schools, empowering diverse student communities.
            </p>
          </div>
          <div className="country-info montserrat" id="singapore">
            <h3 className="fw-bold">Singapore</h3>
            <p className="text-muted">
              Bringing design-led and technology-driven spaces into progressive institutions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
