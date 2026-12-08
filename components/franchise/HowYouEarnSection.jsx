export default function HowYouEarnSection() {
  return (
    <div className="how-you-earn-section container my-5">
      <div className="misson-wrapper section-wrapper">
        <div className="section-headings">
          <h2 className="montserrat text-center">How You Earn</h2>
          <p className="montserrat text-center">Multiple streams, one system</p>
        </div>
      </div>
      <div className="container py-5">
        <div className="row g-4">
          {/* LEFT LARGE CARD */}
          <div className="col-lg-8">
            <div className="card ma-card h-100">
              <img src="/images/franchise/whyearnlarge.webp" alt="Membership" className="ma-hero-img" />
              <div className="ma-card-body">
                <h5 className="ma-card-title">{"Memberships & Walk-ins"}</h5>
                <p className="ma-card-text ma-hover-text">
                  Daily visits, weekend clubs, and monthly memberships form your most consistent revenue
                  stream with steady recurring inflow.
                </p>
              </div>
            </div>
          </div>
          {/* RIGHT STACK */}
          <div className="col-lg-4">
            <div className="row g-4">
              {/* TOP RIGHT */}
              <div className="card ma-card">
                <img
                  src="/images/franchise/whyearnsmall1.png"
                  alt={"Kits & Components"}
                  className="ma-hero-img"
                />
                <div className="ma-card-body">
                  <h5 className="ma-card-title">{"Kits & Components"}</h5>
                  <p className="ma-card-text ma-hover-text">
                    STEM kits and robotics drive strong margins and repeat purchases.
                  </p>
                </div>
              </div>
              {/* BOTTOM RIGHT */}
              <div className="card ma-card">
                <img
                  src="/images/franchise/whyearnsmall2.webp"
                  alt="School Programs"
                  className="ma-hero-img"
                />
                <div className="ma-card-body">
                  <h5 className="ma-card-title">School Programs</h5>
                  <p className="ma-card-text ma-hover-text">
                    Host school visits or programs on campuses—both increase visibility and institutional
                    billing.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
