import { cx } from "@/lib/cx";

/** Data attributes read by the module modal scripts (assets/legacy/*: modalImage, modalTools, …). */
export function modalData(card, target) {
  return {
    "data-bs-toggle": "modal",
    "data-bs-target": target,
    "data-title": card.title,
    "data-image": card.image,
    "data-tools": card.tools,
    "data-outcomes": card.outcomes,
    "data-alt": card.alt,
  };
}

/** Desktop module card: image, "+" badge and the hover panel with the key points. */
export function ModuleCard({ card, bootstrapCard = true }) {
  return (
    <div
      className={cx(bootstrapCard && "card", "p-2 module-detail-card position-relative")}
      {...modalData(card, "#moduleModal")}
    >
      <img title={card.title} src={card.image} className="card-img-top" alt={card.alt} />{" "}
      <span className="plus-icon">+</span>
      <div className="module-inner-card p-3">
        <h5 className="mt-1 mb-2">{card.heading}</h5>
        <ul>
          {card.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Mobile module card: image with the module name over it. */
export function ModuleCardMobile({ card }) {
  return (
    <div
      className="innovation-image-container-mobile"
      role="button"
      tabIndex="0"
      {...modalData(card, "#moduleModalMobile")}
    >
      <img title={card.title} src={card.image} className="card-img-top" alt={card.alt} />
      <div className="module-inner-card-mobile p-3">
        <h5 className="mt-1 mb-2">{card.heading}</h5>
      </div>
      <span className="plus-icon plus-icon-mobile">+</span>
    </div>
  );
}
