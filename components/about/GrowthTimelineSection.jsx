export default function GrowthTimelineSection() {
  return (
    <section className="growth-timeline container-fluid d-flex justify-content-center position-relative">
      <div className="col-10">
        <div className="misson-wrapper section-wrapper">
          <div className="section-headings text-center">
            <h2 className="montserrat fw-semibold">Our Growth Story</h2>
            <p className="montserrat">Tracing roots to future</p>
          </div>
        </div>
        {/* Vertical bar */}
        <div className="timeline-vertical-bar" />
        {/* Timeline Steps 2018-2025 */}
        {/* Template: Duplicate this block for each year */}
        {/* 2021 */}
        <div className="row timeline-step" id="year-2021">
          <div className="col-5 timeline-main">
            <div className="timeline-row d-flex align-items-start">
              <div className="timeline-year-side">
                <div className="timeline-year">2021</div>
              </div>
              <div className="timeline-bar-outer">
                <div className="timeline-dot" />
              </div>
              <div className="timeline-info">
                <h3 className="timeline-title">Foundation</h3>
                <p className="timeline-desc">
                  Founded Synergy Group, laying the foundation for a diversified and future-focused business.
                </p>
              </div>
            </div>
          </div>
          <div className="col-7 timeline-images">
            <div className="carousel">
              <img
                src="/images/about/foundation1.png"
                className="timeline-img-main active"
                alt="Foundation office setup"
                loading="lazy"
                decoding="async"
              />{" "}
              <img
                src="/images/about/foundation3.png"
                className="timeline-img-side"
                alt="Foundation construction framing"
                loading="lazy"
                decoding="async"
              />{" "}
              <img
                src="/images/about/foundation2.png"
                className="timeline-img-side"
                alt="Foundation space build-out"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
        {/* 2022 */}
        <div className="row timeline-step" id="year-2022">
          <div className="col-5 timeline-main">
            <div className="timeline-row d-flex align-items-start">
              <div className="timeline-year-side">
                <div className="timeline-year">2022</div>
              </div>
              <div className="timeline-bar-outer">
                <div className="timeline-dot" />
              </div>
              <div className="timeline-info">
                <h3 className="timeline-title">Strategic Collaboration</h3>
                <p className="timeline-desc">
                  Established presence as an IT partner, collaborating with leading technology companies
                  across India.
                </p>
              </div>
            </div>
          </div>
          <div className="col-7 timeline-images">
            <div className="carousel">
              <img
                src="/images/about/strategic1.png"
                className="timeline-img-main active"
                alt="Strategic collaboration"
                loading="lazy"
                decoding="async"
              />{" "}
              <img
                src="/images/about/strategic2.png"
                className="timeline-img-side"
                alt="Strategic partnerships handshake"
                loading="lazy"
                decoding="async"
              />{" "}
              <img
                src="/images/about/strategic3.png"
                className="timeline-img-side"
                alt="Strategic team meeting"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
        {/* 2023 */}
        <div className="row timeline-step" id="year-2023">
          <div className="col-5 timeline-main">
            <div className="timeline-row d-flex align-items-start">
              <div className="timeline-year-side">
                <div className="timeline-year">2023</div>
              </div>
              <div className="timeline-bar-outer">
                <div className="timeline-dot" />
              </div>
              <div className="timeline-info">
                <h3 className="timeline-title">Business Expansion</h3>
                <p className="timeline-desc">
                  Expanded into the display segment with the introduction of Qonevo, focusing on interactive
                  flat panel solutions.
                </p>
              </div>
            </div>
          </div>
          <div className="col-7 timeline-images">
            <div className="carousel">
              <img
                src="/images/about/business1.png"
                className="timeline-img-main active"
                alt="Business expansion display assembly"
                loading="lazy"
                decoding="async"
              />{" "}
              <img
                src="/images/about/business2.png"
                className="timeline-img-side"
                alt="Business expansion panel installation"
                loading="lazy"
                decoding="async"
              />{" "}
              <img
                src="/images/about/business3.png"
                className="timeline-img-side"
                alt="Business expansion manufacturing"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
        {/* 2024 */}
        <div className="row timeline-step" id="year-2024">
          <div className="col-5 timeline-main">
            <div className="timeline-row d-flex align-items-start">
              <div className="timeline-year-side">
                <div className="timeline-year">2024</div>
              </div>
              <div className="timeline-bar-outer">
                <div className="timeline-dot" />
              </div>
              <div className="timeline-info">
                <h3 className="timeline-title">Global Recognition</h3>
                <p className="timeline-desc">
                  Qonevo leveraged technology to scale educational solutions online, reaching a wider audience
                  globally.
                </p>
              </div>
            </div>
          </div>
          <div className="col-7 timeline-images">
            <div className="carousel">
              <img
                src="/images/about/globalrec1.jpg"
                className="timeline-img-main active"
                alt="Global recognition meeting"
                loading="lazy"
                decoding="async"
              />{" "}
              <img
                src="/images/about/globalrec2.png"
                className="timeline-img-side"
                alt="Global recognition globe"
                loading="lazy"
                decoding="async"
              />{" "}
              <img
                src="/images/about/globalrec3.png"
                className="timeline-img-side"
                alt="Global recognition workspace"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
        {/* 2025 */}
        <div className="row timeline-step" id="year-2025">
          <div className="col-5 timeline-main">
            <div className="timeline-row d-flex align-items-start">
              <div className="timeline-year-side">
                <div className="timeline-year">2025</div>
              </div>
              <div className="timeline-bar-outer">
                <div className="timeline-dot" />
              </div>
              <div className="timeline-info">
                <h3 className="timeline-title">Global Expansion</h3>
                <p className="timeline-desc">
                  Scaled global operations with the launch of Makerspace initiatives, becoming operational in
                  India in April, Dubai in August, and the USA in December.
                </p>
              </div>
            </div>
          </div>
          <div className="col-7 timeline-images">
            <div className="carousel">
              <img
                src="/images/about/globalex1.png"
                className="timeline-img-main active"
                alt="Global expansion makerspace learning"
                loading="lazy"
                decoding="async"
              />{" "}
              <img
                src="/images/about/globalex2.png"
                className="timeline-img-side"
                alt="Global expansion 3D creation"
                loading="lazy"
                decoding="async"
              />{" "}
              <img
                src="/images/about/globalex3.png"
                className="timeline-img-side"
                alt="Global expansion robotics workshop"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
        {/* 2026 */}
        <div className="row timeline-step" id="year-2026">
          <div className="col-5 timeline-main">
            <div className="timeline-row d-flex align-items-start">
              <div className="timeline-year-side">
                <div className="timeline-year">2026</div>
              </div>
              <div className="timeline-bar-outer">
                <div className="timeline-dot" />
              </div>
              <div className="timeline-info">
                <h3 className="timeline-title">Growth Milestone</h3>
                <p className="timeline-desc">
                  Surpassed a group turnover of ₹100 crore and expanded to a team strength of 100+
                  professionals across the USA, India, and Dubai.
                </p>
              </div>
            </div>
          </div>
          <div className="col-7 timeline-images">
            <div className="carousel">
              <img
                src="/images/about/milestone1.png"
                className="timeline-img-main active"
                alt="Growth milestone team celebration"
                loading="lazy"
                decoding="async"
              />{" "}
              <img
                src="/images/about/milestone2.png"
                className="timeline-img-side"
                alt="Growth milestone VR robotics learning"
                loading="lazy"
                decoding="async"
              />{" "}
              <img
                src="/images/about/milestone1.png"
                className="timeline-img-main active"
                alt="Growth milestone team celebration"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
        {/* 2024 */}
        {/* <div class="row timeline-step" id="year-2024">
            <div class="col-5 timeline-main">
                <div class="timeline-row d-flex align-items-start">
                    <div class="timeline-year-side">
                        <div class="timeline-year">2024</div>
                    </div>
                    <div class="timeline-bar-outer">
                        <div class="timeline-dot"></div>
                    </div>
                    <div class="timeline-info">
                        <h3 class="timeline-title">Global Recognition</h3>
                        <p class="timeline-desc">
                            Qonevo earns international awards for innovation in digital learning platforms and
                            methodologies.
                        </p>
                    </div>
                </div>
            </div>
            <div class="col-7 timeline-images">
                <div class="carousel">
                    <img src="/images/about/global1.png" class="timeline-img-main active" alt="Global recognition meeting" />
                    <img src="/images/about/global2.png" class="timeline-img-side" alt="Global recognition globe" />
                    <img src="/images/about/global3.png" class="timeline-img-side" alt="Global recognition workspace" />
                </div>
            </div>
        </div> */}
        {/* 2025 */}
        {/* <div class="row timeline-step" id="year-2025">
            <div class="col-5 timeline-main">
                <div class="timeline-row d-flex align-items-start">
                    <div class="timeline-year-side">
                        <div class="timeline-year">2025</div>
                    </div>
                    <div class="timeline-bar-outer">
                        <div class="timeline-dot"></div>
                    </div>
                    <div class="timeline-info">
                        <h3 class="timeline-title">Future Vision</h3>
                        <p class="timeline-desc">
                            Qonevo sets its sights on the future of education, integrating next-gen tech and global
                            partnerships for lifelong learning.
                        </p>
                    </div>
                </div>
            </div>
            <div class="col-7 timeline-images">
                <div class="carousel">
                    <img src="/images/about/spark1.jpg" class="timeline-img-main active" />
                    <img src="/images/about/spark1.jpg" class="timeline-img-side" />
                    <img src="/images/about/spark1.jpg" class="timeline-img-side" />
                </div>
            </div>
        </div> */}
      </div>
    </section>
  );
}
