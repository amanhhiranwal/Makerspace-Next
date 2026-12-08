    document.addEventListener("DOMContentLoaded", () => {
    
        const moduleModal = document.getElementById('moduleModal');

        moduleModal.addEventListener('show.bs.modal', event => {
            const card = event.relatedTarget; // The card that triggered the modal

            // Inject data
            document.getElementById('modalImage').src = card.dataset.image;
            document.getElementById('modalTitle').innerText = card.dataset.title;

            // Tools list
            const toolsList = document.getElementById('modalTools');
            toolsList.innerHTML = "";
            card.dataset.tools.split(",").forEach(tool => {
                toolsList.innerHTML += `<li>${tool.trim()}</li>`;
            });

            // Outcomes list
            const outcomesList = document.getElementById('modalOutcomes');
            outcomesList.innerHTML = "";
            card.dataset.outcomes.split(",").forEach(outcome => {
                outcomesList.innerHTML += `<li>${outcome.trim()}</li>`;
            });
        });

        
    });

document.addEventListener("DOMContentLoaded", () => {
    const moduleModal = document.getElementById('moduleModal');
    const fadeOverlay = document.querySelector('.innovation-fade-overlay');
    const allSwipers = document.querySelectorAll('.mySwiper, swiper-container');

    moduleModal.addEventListener('show.bs.modal', () => {
        fadeOverlay.classList.add('active');
        allSwipers.forEach(swiperEl => {
            swiperEl.classList.add('swiper-faded');

            // Stop autoplay
            if (swiperEl.swiper && swiperEl.swiper.autoplay && typeof swiperEl.swiper.autoplay.stop === 'function') {
                swiperEl.swiper.autoplay.stop();
            }
        });
    });

    moduleModal.addEventListener('hidden.bs.modal', () => {
        fadeOverlay.classList.remove('active');
        allSwipers.forEach(swiperEl => {
            swiperEl.classList.remove('swiper-faded');

            // Resume autoplay
            if (swiperEl.swiper && swiperEl.swiper.autoplay && typeof swiperEl.swiper.autoplay.start === 'function') {
                swiperEl.swiper.autoplay.start();
            }
        });
    });
});
