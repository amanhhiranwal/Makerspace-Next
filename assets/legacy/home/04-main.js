    document.addEventListener("DOMContentLoaded", () => {
        const videoModal = document.getElementById('videoModal');
        const videoFrame = document.getElementById('videoFrame');

        if (!videoModal || !videoFrame) return;

        const getSwiper = () => window.testimonialSwiper || document.getElementById('testimonialSwiper')?.swiper || document.querySelector('.testimonialSwiper')?.swiper;

        // On modal open → load video + stop swiper autoplay
        videoModal.addEventListener('show.bs.modal', event => {
            const button = event.relatedTarget || (event.target ? event.target.closest('[data-video]') : null);
            const videoUrl = button ? button.getAttribute('data-video') : null;

            if (videoUrl) {
                try {
                    const url = new URL(videoUrl, window.location.origin);
                    url.searchParams.set('autoplay', '1');
                    videoFrame.src = url.toString();
                } catch (e) {
                    videoFrame.src = videoUrl;
                }
            }

            const swiper = getSwiper();
            if (swiper?.autoplay) swiper.autoplay.stop();
        });

        // On modal close → clear video + resume swiper autoplay
        videoModal.addEventListener('hidden.bs.modal', () => {
            videoFrame.src = "";
            const swiper = getSwiper();
            if (swiper?.autoplay) swiper.autoplay.start();
        });
    });
