import { cx } from "@/lib/cx";
import SectionHeading from "@/components/ui/SectionHeading";

/**
 * Three headline stats followed by four coloured image cards.
 * `inner` switches to the product-page heading and card styles.
 */
export default function ClassroomsSection({ headingId, title, subtitle, inner = false, stats, cards }) {
  return (
    <section className="classrooms-section content-section">
      <div className="col-10 p-0">
        <div className="misson-wrapper section-wrapper">
          <SectionHeading
            id={headingId}
            title={title}
            subtitle={subtitle}
            inner={inner}
            className="text-center"
          />
        </div>
        <div className="row justify-content-center mb-5 text-center">
          {stats.map((stat) => (
            <div key={stat.value} className="col-md-4 mb-2 classroom-stats">
              <h2 className={stat.nowrap ? "text-nowrap" : undefined}>{stat.value}</h2>
              <p className="text-muted mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
        <div className="row">
          {cards.map((card) => (
            <div key={card.title} className="col-md-3 mb-4">
              <div className={cx("card classroom-cards", `${card.color}-classroom-card`)}>
                <div className={inner ? "inner-classroom-card" : "classroom-card"}>
                  <img src={card.image} className="card-img-top" alt={card.title} />
                  <div className="classroom-card-body">
                    <h5 className="card-title">{card.title}</h5>
                    <p className="card-text">{card.text}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
