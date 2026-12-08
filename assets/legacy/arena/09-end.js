        document.addEventListener("DOMContentLoaded", function() {
            var swiper = new Swiper(".mySwiper", {
                slidesPerView: 3, // Show 3 slides at a time
                spaceBetween: 30,
                loop: true, // Continuous loop
                speed: 6000, // Slide speed (ms)
                autoplay: {
                    delay: 0, // No delay, continuous movement
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true, // Pause on hover
                },
                freeMode: true, // Smooth continuous scroll
                freeModeMomentum: false, // Prevent stopping momentum
                navigation: {
                    // nextEl: ".swiper-button-next",
                    // prevEl: ".swiper-button-prev",
                },
                breakpoints: {
                    1366: {
                        slidesPerView: 3,
                    },
                    992: {
                        slidesPerView: 2,
                    },
                    1280: {
                        slidesPerView: 2.5
                    }
                }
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
