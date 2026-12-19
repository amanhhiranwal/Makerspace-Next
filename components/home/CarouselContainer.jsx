export default function CarouselContainer() {
  return (
    <div className="carousel-container">
      {/* Carousel */}
      <div id="makerspaceCarousel" className="carousel" data-bs-ride="false" data-bs-timeline="5000">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <video id="video1" autoPlay muted playsInline preload="auto" fetchPriority="high">
              <source src="/videos/Mechatronics.mp4?v=5" type="video/mp4" />
            </video>
            <div className="carousel-caption custom-caption">
              <h2>Not a Lab. A Launchpad.</h2>
            </div>
          </div>
          <div className="carousel-item">
            {/* <video
              id="video2"
              muted
              playsInline
              preload="none"
              width="1280"
              height="720"
              style={{ width: "100%", height: "auto" }}
            >
              <source data-src="/videos/Robotics.mp4?v=2" type="video/mp4" />
            </video> */}
            <video id="video2" muted playsInline preload="none" width="1280" height="720">
  <source data-src="/videos/Robotics.mp4?v=2" type="video/mp4" />
</video>
            <div className="carousel-caption custom-caption">
              <h2>Design. Build. Iterate.</h2>
            </div>
          </div>
          <div className="carousel-item">
            <video id="video3" muted playsInline preload="none">
              <source data-src="/videos/Woodworking.mp4?v=2" type="video/mp4" />
            </video>
            <div className="carousel-caption custom-caption">
              <h2>More Than Curriculum. It’s Craft.</h2>
            </div>
          </div>
          <div className="carousel-item">
            <video id="video4" muted playsInline preload="none">
              <source data-src="/videos/Pottery.mp4?v=2" type="video/mp4" />
            </video>
            <div className="carousel-caption custom-caption">
              <h2>Real Skills. Real Tools. Real Learning.</h2>
            </div>
          </div>
          <div className="carousel-item">
            <video id="video5" muted playsInline preload="none">
              <source data-src="/videos/3DPrinting.mp4?v=2" type="video/mp4" />
            </video>
            <div className="carousel-caption custom-caption">
              <h2>Make Something That Matters.</h2>
            </div>
          </div>
          <div className="carousel-timers">
            <div className="timer-bar" data-bs-target="#makerspaceCarousel" />
            <div className="timer-bar" data-bs-target="#makerspaceCarousel" />
            <div className="timer-bar" data-bs-target="#makerspaceCarousel" />
            <div className="timer-bar" data-bs-target="#makerspaceCarousel" />
            <div className="timer-bar" data-bs-target="#makerspaceCarousel" />
          </div>
        </div>
        <div className="card-box global-cards animated-card">
          {/* animate__animated animate__fadeInRight */}
          <div className="card-stack">
            {/* Card 1 */}
            <div
              className="card expanded mb-2"
              data-card="1"
              onClick={(event) => window.expandCard(event.currentTarget)}
            >
              <div className="collapsed-view">
                <img src="/images/index/cards/mechatronics.png" alt="Mechatronics lab for school" />
                <h5 className="collapsed-title">Mechatronics</h5>
              </div>
              <div className="card-body">
                <img
                  src="/images/index/cards/mechatronics.png"
                  className="card-img-top"
                  alt="Mechatronics lab for school"
                />
                <h5 className="card-title">Mechatronics</h5>
                <div className="card-points">
                  <div className="point">Build with your hands, not just your mind</div>
                  <div className="point">Hands-on exploration of technologies</div>
                  <div className="point">{"Designed for creators, innovators & leaders"}</div>
                </div>
              </div>
            </div>
            {/* Card 2 */}
            <div
              className="card collapsed mb-2"
              data-card="2"
              onClick={(event) => window.expandCard(event.currentTarget)}
            >
              <div className="collapsed-view">
                <img src="/images/index/cards/robotics.png" alt="Robotics" />
                <h5 className="collapsed-title">Robotics</h5>
              </div>
              <div className="card-body">
                <img src="/images/index/cards/robotics.png" className="card-img-top" alt="Robotics" />
                <h5 className="card-title">Robotics</h5>
                <div className="card-points">
                  <div className="point">Immersive learning with real-world projects</div>
                  <div className="point">Hands-on exploration of technologies</div>
                  <div className="point">{"Designed for creators, innovators & leaders"}</div>
                </div>
              </div>
            </div>
            {/* Card 3 */}
            <div
              className="card collapsed mb-2"
              data-card="3"
              onClick={(event) => window.expandCard(event.currentTarget)}
            >
              <div className="collapsed-view">
                <img src="/images/index/cards/woodworking.png" alt="Wood working" />
                <h5 className="collapsed-title">Wood working</h5>
              </div>
              <div className="card-body">
                <img src="/images/index/cards/woodworking.png" className="card-img-top" alt="Wood working" />
                <h5 className="card-title">Wood working</h5>
                <div className="card-points">
                  <div className="point">Build practical skills through real woodworks</div>
                  <div className="point">Experience with tools, techniques, and materials</div>
                  <div className="point">Crafted for makers, hobbyists and artisans</div>
                </div>
              </div>
            </div>
            {/* Card 4 */}
            <div
              className="card collapsed mb-2"
              data-card="4"
              onClick={(event) => window.expandCard(event.currentTarget)}
            >
              <div className="collapsed-view">
                <img src="/images/index/cards/pottery.png" alt="Pottery labs in schools" />
                <h5 className="collapsed-title">Pottery</h5>
              </div>
              <div className="card-body">
                <img
                  src="/images/index/cards/pottery.png"
                  className="card-img-top"
                  alt="Pottery labs in schools"
                />
                <h5 className="card-title">Pottery</h5>
                <div className="card-points">
                  <div className="point">Shape your creativity through real pottery</div>
                  <div className="point">Hands-on practice with clay, wheel, and glazing techniques</div>
                  <div className="point">Designed for artists and aspiring ceramicists</div>
                </div>
              </div>
            </div>
            {/* Card 5 */}
            <div
              className="card collapsed mb-2"
              data-card="5"
              onClick={(event) => window.expandCard(event.currentTarget)}
            >
              <div className="collapsed-view">
                <img src="/images/index/cards/3d_printing.png" alt="3D Printing" />
                <h5 className="collapsed-title">3D Printing</h5>
              </div>
              <div className="card-body">
                <img src="/images/index/cards/3d_printing.png" className="card-img-top" alt="3D Printing" />
                <h5 className="card-title">3D Printing</h5>
                <div className="card-points">
                  <div className="point">Bring ideas to life with real 3D printing projects</div>
                  <div className="point">Learning with printers, design software, and materials</div>
                  <div className="point">Perfect for innovators, makers, and future tech leaders</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
