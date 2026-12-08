    document.addEventListener('DOMContentLoaded', () => {
        const advantageNav = document.querySelector('.advantage-nav');

        // If the advantage section isn't on the page, don't run the script
        if (!advantageNav) {
            return;
        }

        const navItems = advantageNav.querySelectorAll('.advantage-nav-item');
        const advantageImage = document.querySelector('.advantage-image');
        let currentIndex = 0;
        let intervalId;

        // Data for the images is now read from the Blade template
        const advantageData = window.advantageSectionData || [];

        const setActiveItem = (index) => {
            // Guard against missing data
            if (!advantageData[index]) return;

            navItems.forEach((item, i) => {
                item.classList.remove('active');
                if (i === index) {
                    item.classList.add('active');
                }
            });

            // Update the main image with a smoother fade transition
            if (advantageImage) {
                // 1. Start fading the image out
                advantageImage.style.opacity = '0';

                // 2. Wait for the fade-out to finish, then change the source
                setTimeout(() => {
                    advantageImage.src = advantageData[index].image;
                    // 3. Fade the new image back in
                    advantageImage.style.opacity = '1';
                }, 600); // This duration should match the CSS transition time
            }
        };

        const startAutoPlay = () => {
            clearInterval(intervalId); // Clear previous interval
            intervalId = setInterval(() => {
                currentIndex = (currentIndex + 1) % navItems.length;
                setActiveItem(currentIndex);
            }, 5000); // 3 seconds
        };

        navItems.forEach((item, index) => {
            item.addEventListener('click', () => {
                clearInterval(intervalId); // Stop the autoplay on click
                currentIndex = index;
                setActiveItem(currentIndex);
            });
        });

        // Initial setup
        if (navItems.length > 0) {
            setActiveItem(0);
            startAutoPlay();
        }
    });
