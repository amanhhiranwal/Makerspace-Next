export default function ArenaSection() {
  return (
    <section className="arena-section">
      <div className="arena-inner">
        <div className="arena-container">
          {/* SVG Mask */}
          <div className="arena-svg-container">
            <svg
              className="arena-svg"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 1920 1080"
              preserveAspectRatio="xMidYMid slice"
            >
              <defs>
                <mask id="arena-mask" x="0" y="0">
                  <rect x="0" y="0" width="1920" height="1080" fill="white" />
                </mask>
              </defs>
              <rect x="0" y="0" width="1920" height="1080" />
              <text x="960" y="540" fill="black">
                ARENA
              </text>
            </svg>
          </div>
          {/* Video */}
          <div className="arena-video-container">
            <img
              src="/images/Arena/AreenaImage.webp"
              alt="Arena"
              style={{ objectFit: "contain", width: "120%" }}
              fetchPriority="high"
              className="arena-video"
            />
          </div>
          <div className="arena-subheading-1">
            <p className="arena-p-h">Makers</p>
          </div>
          <div className="arena-subheading">
            <p className="arena-p">not a class room, not a lab, a play ground with imagination</p>
            <div className="button-portion">
              <button
                className="join-btn"
                onClick={(event) => {
                  document.getElementById("what-happens-inside").scrollIntoView({ behavior: "smooth" });
                }}
              >
                {" "}
                Join the Arena{" "}
              </button>{" "}
              <button
                className="own-btn"
                onClick={() => {
                  window.location.href = "/makerspace-masters-franchise";
                }}
              >
                Own an Arena
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
