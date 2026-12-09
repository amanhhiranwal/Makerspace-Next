import { company } from "@/data/company";

const [hq] = company.offices;
const mapSrc =
  "https://maps.google.com/maps?width=800&height=400&hl=en&q=B89%2C%20B%20Block%2C%20Sector%2065%2C%20Noida%2C%20Uttar%20Pradesh%2C%20201309&t=&z=14&ie=UTF8&iwloc=B&output=embed";
/** Office cards below the map, in display order. */
const regions = ["UAE - Dubai", "India", "USA - Wyoming"].map((region) =>
  company.offices.find((o) => o.region === region),
);

/** Map of the Noida HQ with its contact details, and the regional offices. */
export default function GlobalOffices() {
  return (
    <div className="connect-map-section">
      <div className="misson-wrapper section-wrapper">
        <div className="section-headings-contact text-center">
          <h2 className="getintouch-heading">Connect With Our Global Offices</h2>
          <p className="getintouch-paragraph">Find us across India, USA, Singapore, and UAE</p>
        </div>
      </div>
      <div className="map-section">
        <div className="row justify-content-center align-items-center p-0 mb-auto">
          <div className="col-md-8 map-col">
            <div className="embed-map-fixed">
              <div className="embed-map-container">
                <iframe
                  className="embed-map-frame"
                  title="Makerspace Masters HQ map"
                  loading="lazy"
                  src={mapSrc}
                />
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="contact-info text-md-start p-3">
              <h3 className="mb-3 text-align-center">Makerspace HQ</h3>
              <InfoLine icon="bi-geo-alt-fill" text={hq.address} />
              <InfoLine icon="bi-telephone-fill" text={company.phone.label} />
              <InfoLine icon="bi-envelope-fill" text={company.email} />
            </div>
          </div>
        </div>
      </div>
      <div className="location-section mt-5">
        <div className="col-md-12">
          <div className="row text-center gy-3">
            {regions.map((office) => (
              <div className="col-md-4" key={office.region}>
                <h3 className="getintouch-tab-title-location worksans">{office.region}</h3>
                <p className="getintouch-tab-sub-location worksans">{office.address}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoLine({ icon, text }) {
  return (
    <div className="d-flex align-items-baseline gap-2 mb-2">
      <i className={`bi ${icon}`} />
      <p className="mb-0">{text}</p>
    </div>
  );
}
