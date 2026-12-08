export default function ImageHoverSection() {
  return (
    <section className="image-hover-section mt-5 mb-4">
      <div className="interactive-container col-10 p-0">
        <div className="misson-wrapper section-wrapper">
          <div className="inner-section-headings text-center">
            <h2 className="main-title" id="what-happens-inside">
              What Happens Inside
            </h2>
            <p className="main-subtitle">Step into the Arena and you’ll find sparks flying</p>
          </div>
        </div>
        <div className="arena-wrapper text-center">
          <div className="arena-box box1">
            <h5>Idea Pods</h5>
            <p>Spaces where thoughts take shape.</p>
          </div>
          <div className="arena-box box2">
            <h5>Maker Zones</h5>
            <p>Tools and tech for building the future.</p>
          </div>
          <div className="arena-box box3">
            <h5>Challenge Corners</h5>
            <p>Real-world problems, tackled hands-on.</p>
          </div>
          <div className="arena-box box4">
            <h5>Showcase Walls</h5>
            <p>Where every creation gets its spotlight.</p>
          </div>
        </div>
        <div className="arena-image mobile-section">
          <div className="arena-image-box-box1">
            <img src="/images/Arena/Frame 337.png" alt="Frame 337" className="w-100 rounded-top-20" />
          </div>
          <div className="arena-image-box-box1">
            <img src="/images/Arena/Frame 334.png" alt="Frame 334" className="w-100" />
          </div>
          <div className="arena-image-box-box1">
            <img src="/images/Arena/Frame 335.png" alt="Frame 335" className="w-100" />
          </div>
          <div className="arena-image-box-box1">
            <img src="/images/Arena/Frame 336.png" alt="Frame 336" className="w-100 rounded-bottom-20" />
          </div>
        </div>
      </div>
    </section>
  );
}
