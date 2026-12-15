"use client";

import { Fragment, useEffect, useState } from "react";

const items = [
  {
    key: "Deliverables",
    image: "/images/franchise/9a74da01b068b49b7d2bd440c632c391087b3417.webp",
    title: "Everything You Need to Launch.",
    description: "Complete lab design and buildout, industry-grade equipment and kits, Masters Connect LMS platform, AI-powered learning system, initial trainer certification, branding materials, and pre-launch marketing support.",
    bgColor: "#FC3E331A",
    spanColor: "#f6e2e1",
  },
  {
    key: "Operations Management",
    image: "/images/franchise/8dcf691c333f1bbd52e31756575300d20bf1b05a.png",
    title: "We Handle Complexity, You Focus on Growth",
    description: "Expert trainers manage daily operations and curriculum delivery. Technical support, content updates, quality assurance, and real-time analytics tracking revenue, footfall, equipment utilization, and student progression continuously.",
    bgColor: "#e1f2da",
    spanColor: "#e1f2da",
  },
  {
    key: "Masters Connect",
    image: "/images/franchise/848c2d5f5c24c38e2fd574179bb8af8559994e25.png",
    title: "Your Command Center for Everything",
    description: "Unified dashboard for student profiles, skill assessments, personalized learning paths, gamified portfolios, real-time progress tracking, automated invoicing, revenue analytics, booking management, and marketing support tools.",
    bgColor: "#e6e9f6",
    spanColor: "#e6e9f6",
  },
  {
    key: "Engagement Model",
    image: "/images/franchise/Frame 152.png",
    title: "Multiple Touchpoints, One Thriving Community",
    description: "Drop-in sessions for quick exploration, structured master classes for deep learning, intensive bootcamps for project-based skill building, all formats generate recurring revenue and build loyal community engagement.",
    bgColor: "#e6e9f6",
    spanColor: "#e6e9f6",
  },
];

export default function ExperienceConnectSection() {
  const [activeKey, setActiveKey] = useState(items[0].key);
  const [shownKey, setShownKey] = useState(items[0].key);
  const [fadingIn, setFadingIn] = useState(false);
  const [clicked, setClicked] = useState(false);

  const active = items.find((item) => item.key === activeKey);
  const shown = items.find((item) => item.key === shownKey);
  const fade = activeKey !== shownKey ? "fade-out" : fadingIn ? "fade-in" : "";

  useEffect(() => {
    if (activeKey === shownKey) return;
    const timer = setTimeout(() => {
      setShownKey(activeKey);
      setFadingIn(true);
    }, 200);
    return () => clearTimeout(timer);
  }, [activeKey, shownKey]);

  useEffect(() => {
    if (!fadingIn) return;
    const timer = setTimeout(() => setFadingIn(false), 400);
    return () => clearTimeout(timer);
  }, [fadingIn, shownKey]);

  return (
    <section
      className="experience-connect-section content-section mt-5"
      style={clicked ? { "--active-tab-bg-color": active.spanColor } : undefined}
    >
      <div className="col-10 p-0">
        <div className="misson-wrapper section-wrapper">
          <div className="inner-section-headings text-center">
            <h2 className="montserrat">How It All Works</h2>
            <p className="montserrat">A structured path to scale</p>
          </div>
        </div>
        <div className="outer-tab-arena">
          {items.map(({ key }) => (
            <Fragment key={key}>
              <span className={`tab-button-container-arena ${key === activeKey ? "active" : ""}`}>
                <button
                  type="button"
                  className={key === activeKey ? "active" : ""}
                  onClick={() => {
                    setActiveKey(key);
                    setClicked(true);
                  }}
                >
                  {key}
                </button>
              </span>{" "}
            </Fragment>
          ))}
        </div>
        <div>
          <div
            className="align-items-center experience-connect-grid"
            style={{ backgroundColor: active.bgColor }}
          >
            <div className="col-md-6 experience-content-wrapper">
              <div className="bg-experience">
                <h3 className={`experience-item-title mb-3 ${fade}`}>{shown.title}</h3>
                <p className={`experience-item-desc mb-4 ${fade}`}>{shown.description}</p>
              </div>
            </div>
            <div className="col-md-6 experience-image-wrapper text-center">
              <img src={shown.image} alt="Experience Connect" className={`img-fluid ${fade}`} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}