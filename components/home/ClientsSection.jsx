import ClientLogos from "@/components/shared/ClientLogos";

export default function ClientsSection({ clientLogos }) {
  return (
    <section className="clients-section container-fluid py-3 py-md-5">
      <div className="section-headings mb-4 mb-md-5">
        <h2 className="montserrat text-center">Clients That Believe in Us</h2>
        <p className="montserrat text-center">
          We're proud to have worked with companies that share our passion for great products.
        </p>
      </div>
      <div className="swiper makerspaceSwiper">
        <div className="swiper-wrapper">
          <ClientLogos logos={clientLogos} />
        </div>
      </div>
    </section>
  );
}
