export default function SlideImageSection() {
  return (
    <section className="slide-image-section py-1">
      <div className="misson-wrapper section-wrapper mb-0">
        <div className="inner-section-headings text-center">
          <h2 className="montserrat">The Arena Experience</h2>
          <p className="montserrat">Create it.Build it. Own it</p>
        </div>
      </div>
      <div className="container-fluid p-0">
        <div className="swiper arena-swiper">
          <div className="swiper-wrapper">
            {/* SLIDE 1 */}
            <div className="swiper-slide">
              <img src="/images/makerspace/Frame 366.png" alt="Mechatronics lab for school" />
            </div>
            {/* SLIDE 2 */}
            <div className="swiper-slide">
              <img src="/images/makerspace/Frame 368.png" alt="Carpentry Lab" />
            </div>
            {/* SLIDE 3 */}
            <div className="swiper-slide">
              <img src="/images/makerspace/image 7.png" alt="AI Solutions for Schools" />
            </div>
            {/* SLIDE 1 */}
            <div className="swiper-slide">
              <img src="/images/makerspace/Frame 366.png" alt="Mechatronics lab for school" />
            </div>
            {/* SLIDE 2 */}
            <div className="swiper-slide">
              <img src="/images/makerspace/Frame 368.png" alt="Carpentry Lab" />
            </div>
            {/* SLIDE 3 */}
            <div className="swiper-slide">
              <img src="/images/makerspace/image 7.png" alt="AI Solutions for Schools" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
