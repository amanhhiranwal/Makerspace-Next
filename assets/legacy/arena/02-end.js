        document.addEventListener("DOMContentLoaded", function() {
            var swiper = new Swiper(".makerspaceSwiper", {
                slidesPerView: 1, // number of visible slides
                spaceBetween: 30,
                loop: true,
                speed: 2000, // big number -> slow continuous movement feel
                autoplay: {
                    delay: 4000,
                    disableOnInteraction: false,
                },
                navigation: {
                    nextEl: ".swiper-button-next",
                    prevEl: ".swiper-button-prev",
                }
            });
        });
