    document.addEventListener("DOMContentLoaded", function() {
        if (typeof Swiper !== 'undefined') {
            if (document.querySelector(".testimonialSwiper")) {
                window.testimonialSwiper = new Swiper(".testimonialSwiper", {
                    slidesPerView: 1,
                    spaceBetween: 30,
                    loop: true,
                    autoplay: {
                        delay: 4500,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    },
                    pagination: {
                        el: ".testimonialSwiper .swiper-pagination",
                        clickable: true,
                    },
                });
            }

            if (document.querySelector(".makerspaceSwiper")) {
                var clientSwiper = new Swiper(".makerspaceSwiper", {
                    slidesPerView: 'auto',
                    spaceBetween: 40,
                    loop: true,
                    speed: 1400,
                    autoplay: {
                        delay: 0,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    },
                    breakpoints: {
                        0: {
                            spaceBetween: 25
                        },
                        480: {
                            spaceBetween: 35
                        },
                        768: {
                            spaceBetween: 45
                        },
                        1024: {
                            spaceBetween: 55
                        },
                    }
                });
            }
        }
    });
