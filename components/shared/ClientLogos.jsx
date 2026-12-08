/** Client logo slides for the home page swiper (the list repeats 3 times, as in the Laravel view). */
export default function ClientLogos({ logos = [] }) {
  return [...logos, ...logos, ...logos].map((image, i) => (
    <div className="swiper-slide" key={i}>
      <div className="client-card">
        <img
          src={`/images/client/${encodeURIComponent(image)}`}
          alt="Client Logo"
          style={{ height: "70px", width: "auto", objectFit: "contain" }}
        />
      </div>
    </div>
  ));
}
