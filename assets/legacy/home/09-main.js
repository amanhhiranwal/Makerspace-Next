    document.addEventListener("DOMContentLoaded", () => {
        const slides = document.querySelectorAll(".text-side .slide");
        const images = document.querySelectorAll(".image-wrapper img");
        let currentIndex = 0;

        window.addEventListener("scroll", () => {
            let index = 0;

            slides.forEach((slide, i) => {
                const rect = slide.getBoundingClientRect();
                if (rect.top <= window.innerHeight / 2) {
                    index = i;
                }
            });

            if (index !== currentIndex) {
                if (index > currentIndex) {
                    images[currentIndex].style.clipPath = "inset(0 0 100% 0)";
                } else {
                    images[currentIndex].style.clipPath = "inset(100% 0 0 0)";
                }
                // Reveal current image
                images[index].style.clipPath = "inset(0 0 0 0)";
                currentIndex = index;
            }
        });
    });
