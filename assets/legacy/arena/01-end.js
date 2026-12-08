        // Elements
        var section = document.querySelector(".arena-section");
        var svgContainer = document.querySelector(".arena-svg-container");
        var videoContainer = document.querySelector(".arena-video-container");
        var subheadings = document.querySelectorAll(".arena-subheading, .arena-subheading-1");

        // START STATE
        TweenMax.set(svgContainer, {
            scale: 10,
            autoAlpha: 0,
            transformOrigin: "50% 50%",
        });

        TweenMax.set(videoContainer, {
            scale: 1,
            transformOrigin: "50% 50%",
        });

        TweenMax.set(subheadings, {
            autoAlpha: 0,
            y: 20,
        });

        var tl = new TimelineMax({
            paused: true
        });

        tl.to(
            videoContainer,
            1, {
                scale: 1.1,
                transformOrigin: "50% 50%",
                ease: Power2.easeInOut,
            },
            0
        );

        tl.to(
            svgContainer,
            1, {
                scale: 1,
                autoAlpha: 1,
                transformOrigin: "50% 50%",
                ease: Power2.easeInOut,
            },
            0
        );

        tl.to(
            subheadings,
            0.6, {
                autoAlpha: 1,
                y: 0,
                ease: Power2.easeOut,
            },
            0.7
        );

        function onScroll() {
            var scrollTop =
                window.pageYOffset || document.documentElement.scrollTop || 0;
            var sectionTop = section.offsetTop;
            var sectionHeight = section.offsetHeight;

            var start = sectionTop;
            var end = sectionTop + sectionHeight - window.innerHeight;

            if (scrollTop <= start) {
                tl.progress(0);
                return;
            }
            if (scrollTop >= end) {
                tl.progress(1);
                return;
            }

            var progress = (scrollTop - start) / (end - start);
            tl.progress(progress);
        }

        window.addEventListener("scroll", onScroll);
        onScroll();

        var vid = document.getElementById("arena-video");
        if (vid && vid.play) {
            vid.play().catch(function() {});
        }
