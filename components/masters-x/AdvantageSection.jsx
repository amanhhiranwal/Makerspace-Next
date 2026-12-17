"use client";

import { useEffect, useState } from "react";

const ITEMS = [
  {
    title: "Structured Innovation Journeys",
    desc: "Guided programs from ideation to prototype to market validation.",
  },
  {
    title: "Mentorship That Matters",
    desc: "One-on-one guidance from real founders and industry mentors.",
  },
  {
    title: "Hands-on Learning Culture",
    desc: "Every module focuses on doing, not just knowing.",
  },
  {
    title: "Real-World Readiness",
    desc: "From funding exposure to pitch events, students experience the entrepreneurial lifecycle.",
  },
];

export default function AdvantageSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setActive((active + 1) % ITEMS.length), 5000);
    return () => clearTimeout(timer);
  }, [active]);

  return (
    <section id="makerspaceAdvantage" className="advantage-section content-section  mt-5">
      <div className=" position-relative navbar-alignment">
        <div className="misson-wrapper section-wrapper">
          <div id="why-masters-x" className="inner-section-headings text-center">
            <h2 className="main-title">Why Masters X?</h2>
            <p className="main-subtitle">Turn academic learning into entrepreneurial action</p>
          </div>
        </div>

        <div className="advantage-bg position-relative overflow-hidden rounded-4">
          <img
            src="/images/makerspace/structure.png"
            alt="Makerspace background"
            className="advantage-image"
          />
          <div className="advantage-overlay position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center">
            <div className="container py-5">
              <div className="row">
                <div className="col-md-6">
                  <div className="advantage-nav">
                    {ITEMS.map((item, i) => (
                      <div
                        key={item.title}
                        className={`advantage-nav-item ${i === active ? "active" : ""}`}
                        onClick={() => setActive(i)}
                      >
                        <h3 className="advantage-item-title">{item.title}</h3>
                        <p className="advantage-item-desc">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}