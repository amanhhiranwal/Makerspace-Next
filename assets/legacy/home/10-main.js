    document.addEventListener("DOMContentLoaded", function() {
        const swiperElements = document.querySelectorAll(".right-innovation-modules .mySwiper");
        swiperElements.forEach(function(el) {
            new Swiper(el, {
                slidesPerView: 1,
                spaceBetween: 20,
                loop: true,
                speed: 600,
                grabCursor: true,
                autoplay: {
                    delay: 2500,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                },
                observer: true,
                observeParents: true,
                resizeObserver: true,
                breakpoints: {
                    768: {
                        slidesPerView: 2,
                        spaceBetween: 20
                    },
                    1200: {
                        slidesPerView: 3,
                        spaceBetween: 24
                    }
                }
            });
        });

        const tabLinks = document.querySelectorAll('#modules-tab [data-bs-toggle="pill"]');
        tabLinks.forEach(function(tabLink) {
            tabLink.addEventListener("shown.bs.tab", function(event) {
                const targetSelector = event.target.getAttribute("data-bs-target");
                if (targetSelector) {
                    const targetPane = document.querySelector(targetSelector);
                    if (targetPane) {
                        const swiperEl = targetPane.querySelector(".mySwiper");
                        if (swiperEl && swiperEl.swiper) {
                            swiperEl.swiper.update();
                            swiperEl.swiper.slideToLoop(0, 0);
                            if (swiperEl.swiper.autoplay && typeof swiperEl.swiper.autoplay.start === 'function') {
                                swiperEl.swiper.autoplay.start();
                            }
                        }
                    }
                }
            });
        });
    });

    document.addEventListener("DOMContentLoaded", function() {
        const containers = document.querySelectorAll('.innovation-image-container-mobile');

        containers.forEach(container => {
            const title = container.getAttribute('data-title');
            if (!title) return;

            // Check if already has title card
            let innerCard = container.querySelector('.module-inner-card-mobile');

            // If not, create one dynamically
            if (!innerCard) {
                innerCard = document.createElement('div');
                innerCard.classList.add('module-inner-card-mobile', 'p-3');
                innerCard.innerHTML = `<h5 class="mt-1 mb-2">${title}</h5>`;
                container.appendChild(innerCard);
            } else {
                innerCard.innerHTML = `<h5 class="mt-1 mb-2">${title}</h5>`;
            }
        });
    });
