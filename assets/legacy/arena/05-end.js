        gsap.registerPlugin(ScrollTrigger);

        // Start large but hidden
        gsap.set(".text-animate", {
            scale: 10
        });

        // Fade in + scale animation once scroll begins
        gsap.to(".text-animate", {
            opacity: 1,
            scale: 1,
            ease: "none",
            scrollTrigger: {
                trigger: ".video-section",
                start: "top top",
                end: "bottom top",
                scrub: true
            }
        });
