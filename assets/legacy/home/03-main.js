    document.addEventListener("DOMContentLoaded", () => {
        const moduleModalMobile = document.getElementById('moduleModalMobile');
        if (moduleModalMobile) {
            moduleModalMobile.addEventListener('show.bs.modal', event => {
                const card = event.relatedTarget;
                if (!card) return;
                document.getElementById('modalImageMobile').src = card.dataset.image || '';
                document.getElementById('modalTitleMobile').innerText = card.dataset.title || 'Details';
                const toolsList = document.getElementById('modalToolsMobile');
                toolsList.innerHTML = "";
                if (card.dataset.tools) {
                    card.dataset.tools.split(",").forEach(tool => {
                        toolsList.innerHTML += `<li>${tool.trim()}</li>`;
                    });
                }
                const outcomesList = document.getElementById('modalOutcomesMobile');
                outcomesList.innerHTML = "";
                if (card.dataset.outcomes) {
                    card.dataset.outcomes.split(",").forEach(outcome => {
                        outcomesList.innerHTML += `<li>${outcome.trim()}</li>`;
                    });
                }
            });
            const fadeOverlay = document.querySelector('.innovation-fade-overlay');
            const allSwipers = document.querySelectorAll('swiper-container');
            moduleModalMobile.addEventListener('show.bs.modal', () => {
                if (fadeOverlay) fadeOverlay.classList.add('active');
                allSwipers.forEach(swiperEl => {
                    swiperEl.classList.add('swiper-faded');
                    if (swiperEl.swiper && swiperEl.swiper.autoplay) {
                        swiperEl.swiper.autoplay.stop();
                    }
                });
            });
            moduleModalMobile.addEventListener('hidden.bs.modal', () => {
                if (fadeOverlay) fadeOverlay.classList.remove('active');
                allSwipers.forEach(swiperEl => {
                    swiperEl.classList.remove('swiper-faded');
                    if (swiperEl.swiper && swiperEl.swiper.autoplay) {
                        swiperEl.swiper.autoplay.start();
                    }
                });
            });
        }
    });
