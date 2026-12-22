
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import "./CarouselContainer.css";

const SLIDES = [
  {
    id: 1,
    title: "Not a Lab. A Launchpad.",
    video: "/videos/Mechatronics.mp4?v=5",
    image: "/images/index/cards/mechatronics.png",
    cardTitle: "Mechatronics",
    alt: "Mechatronics lab for school",
    points: [
      "Build with your hands, not just your mind",
      "Hands-on exploration of technologies",
      "Designed for creators, innovators & leaders",
    ],
  },
  {
    id: 2,
    title: "Design. Build. Iterate.",
    video: "/videos/Robotics.mp4?v=2",
    image: "/images/index/cards/robotics.png",
    cardTitle: "Robotics",
    alt: "Robotics",
    points: [
      "Immersive learning with real-world projects",
      "Hands-on exploration of technologies",
      "Designed for creators, innovators & leaders",
    ],
  },
  {
    id: 3,
    title: "More Than Curriculum. It’s Craft.",
    video: "/videos/Woodworking.mp4?v=2",
    image: "/images/index/cards/woodworking.png",
    cardTitle: "Wood working",
    alt: "Wood working",
    points: [
      "Build practical skills through real woodworks",
      "Experience with tools, techniques, and materials",
      "Crafted for makers, hobbyists and artisans",
    ],
  },
  {
    id: 4,
    title: "Real Skills. Real Tools. Real Learning.",
    video: "/videos/Pottery.mp4?v=2",
    image: "/images/index/cards/pottery.png",
    cardTitle: "Pottery",
    alt: "Pottery labs in schools",
    points: [
      "Shape your creativity through real pottery",
      "Hands-on practice with clay, wheel, and glazing techniques",
      "Designed for artists and aspiring ceramicists",
    ],
  },
  {
    id: 5,
    title: "Make Something That Matters.",
    video: "/videos/3DPrinting.mp4?v=2",
    image: "/images/index/cards/3d_printing.png",
    cardTitle: "3D Printing",
    alt: "3D Printing",
    points: [
      "Bring ideas to life with real 3D printing projects",
      "Learning with printers, design software, and materials",
      "Perfect for innovators, makers, and future tech leaders",
    ],
  },
];

export default function CarouselContainer() {
  const [cardOrder, setCardOrder] = useState([1, 2, 3, 4, 5]);
  const [isShrunk, setIsShrunk] = useState(false);

  const videoRefs = useRef([]);
  const isAnimating = useRef(false);
  const animationTimeout = useRef(null);
  
  const cardStackRef = useRef(null);

  const activeIndex = cardOrder[0] - 1;

  // Keep the carousel and card order synchronized.
  const showSlide = useCallback((index) => {
    const normalizedIndex = (index + SLIDES.length) % SLIDES.length;
    const targetId = normalizedIndex + 1;

    setCardOrder((currentOrder) => {
      const targetPosition = currentOrder.indexOf(targetId);

      if (targetPosition === -1) return currentOrder;

      return [
        ...currentOrder.slice(targetPosition),
        ...currentOrder.slice(0, targetPosition),
      ];
    });
  }, []);

  // Move to the next or previous card.
  const performCycle = useCallback((direction) => {
    if (isAnimating.current) return;

    isAnimating.current = true;

    setCardOrder((currentOrder) => {
      if (direction === "down") {
        return [...currentOrder.slice(1), currentOrder[0]];
      }

      return [
        currentOrder[currentOrder.length - 1],
        ...currentOrder.slice(0, -1),
      ];
    });

    animationTimeout.current = setTimeout(() => {
      isAnimating.current = false;
    }, 600);
  }, []);


  // Handle mouse wheel scrolling over the card stack.
useEffect(() => {
  const cardStack = cardStackRef.current;

  if (!cardStack) return;

  const handleWheel = (event) => {
    event.preventDefault();

    if (event.deltaY === 0) return;

    performCycle(event.deltaY > 0 ? "down" : "up");
  };

  cardStack.addEventListener("wheel", handleWheel, {
    passive: false,
  });

  return () => {
    cardStack.removeEventListener("wheel", handleWheel);
  };
}, [performCycle]);

  // Scroll the carousel container into its smaller layout.
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop =
        window.scrollY || document.documentElement.scrollTop;

      const documentHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const scrolled =
        documentHeight > 0 ? (scrollTop / documentHeight) * 100 : 0;

      setIsShrunk((current) => {
        if (scrolled >= 5) return true;
        if (scrolled <= 3) return false;
        return current;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Play the active video and pause the other videos.
  // useEffect(() => {
  //   videoRefs.current.forEach((video, index) => {
  //     if (!video) return;

  //     if (index === activeIndex) {
  //       video.load();
  //       video.play().catch(() => {});
  //     } else {
  //       video.pause();
  //       video.currentTime = 0;
  //     }
  //   });
  // }, [activeIndex]);



useEffect(() => {
  videoRefs.current.forEach((video, index) => {
    if (!video) return;

    if (index === activeIndex) {
      // Play the active video without forcing a reload.
      const playPromise = video.play();

      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          // Ignore interruptions caused by video source changes.
          if (error.name !== "AbortError") {
            console.error("Video autoplay failed:", error);
          }
        });
      }
    } else {
      video.pause();
      video.currentTime = 0;
    }
  });
}, [activeIndex]);




  // Clean up the animation timeout.
  useEffect(() => {
    return () => {
      if (animationTimeout.current) {
        clearTimeout(animationTimeout.current);
      }

      videoRefs.current.forEach((video) => {
        if (video) video.pause();
      });
    };
  }, []);

  // Select a card or timer indicator.
  const handleSelectSlide = (index) => {
    if (isAnimating.current) return;
    showSlide(index);
  };

  return (
    <div className={`carousel-container ${isShrunk ? "shrink" : ""}`}>
      <div
        id="makerspaceCarousel"
        className="carousel"
        data-bs-ride="false"
      >
        <div className="carousel-inner">
          {SLIDES.map((slide, index) => (
            <div
              key={slide.id}
              className={`carousel-item ${
                index === activeIndex ? "active" : ""
              }`}
            >
              <video
                ref={(element) => {
                  videoRefs.current[index] = element;
                }}
                muted
                playsInline
                autoPlay={index === 0}
                preload={index === 0 ? "auto" : "none"}
                width="1280"
                height="720"
                onEnded={() => performCycle("down")}
              >
                <source
                  src={index === activeIndex ? slide.video : undefined}
                  data-src={index === activeIndex ? undefined : slide.video}
                  type="video/mp4"
                />
              </video>

              <div className="carousel-caption custom-caption">
                <h2>{slide.title}</h2>
              </div>
            </div>
          ))}

          <div className="carousel-timers">
            {SLIDES.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                className={`timer-bar ${
                  index === activeIndex ? "active" : ""
                }`}
                aria-label={`Show ${slide.cardTitle} slide`}
                aria-current={index === activeIndex ? "true" : undefined}
                onClick={() => handleSelectSlide(index)}
              />
            ))}
          </div>
        </div>

        <div className="card-box global-cards animated-card">
         <div
  ref={cardStackRef}
  className="card-stack"
>
            {cardOrder.map((cardId) => {
              const slide = SLIDES[cardId - 1];
              const isActive = cardId === cardOrder[0];

              return (
                <div
                  key={slide.id}
                  className={`card ${
                    isActive ? "expanded" : "collapsed"
                  } mb-2`}
                  data-card={slide.id}
                  onClick={() => handleSelectSlide(cardId - 1)}
                >
                  <div className="collapsed-view">
                    <img src={slide.image} alt={slide.alt} />
                    <h5 className="collapsed-title">
                      {slide.cardTitle}
                    </h5>
                  </div>

                  <div className="card-body">
                    <img
                      src={slide.image}
                      className="card-img-top"
                      alt={slide.alt}
                    />

                    <h5 className="card-title">{slide.cardTitle}</h5>

                    <div className="card-points">
                      {slide.points.map((point, pointIndex) => (
                        <div className="point" key={pointIndex}>
                          {point}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
