document.addEventListener("DOMContentLoaded", () => {
    const topStrip = document.querySelector(".top-strip");
    const navbar = document.querySelector(".navbar");
    const mainBlogContainer = document.querySelector(".main-blog-container");
    if (mainBlogContainer && topStrip && navbar) {
        const headerHeight = topStrip.offsetHeight + navbar.offsetHeight;
        mainBlogContainer.style.marginTop = headerHeight + "px";
    }

    const sections = document.querySelectorAll('.article-content section[id]');
    const navLinks = document.querySelectorAll('.toc-nav a');
    const sidebar = document.querySelector('.blogs-sidebar'); 
    let scrollTimeout;
    let isClickScrolling = false;

    function scrollSidebarToActiveLink(activeLink) {
        if (!activeLink || !sidebar) return;

        const isVisible = (activeLink.offsetTop >= sidebar.scrollTop) &&
                          (activeLink.offsetTop + activeLink.offsetHeight <= sidebar.scrollTop + sidebar.clientHeight);

        if (!isVisible) {
            activeLink.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest'
            });
        }
    }

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            isClickScrolling = true;

            navLinks.forEach(navLink => navLink.classList.remove('active'));
            this.classList.add('active');

            scrollSidebarToActiveLink(this);

            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center'
                });
            }

            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                isClickScrolling = false;
            }, 1000);
        });
    });

    const observer = new IntersectionObserver((entries) => {
        if (isClickScrolling) return;

        const intersectingEntry = entries.filter(e => e.isIntersecting).pop();

        if (intersectingEntry) {
            const activeId = intersectingEntry.target.id;
            navLinks.forEach(link => {
                const isActive = link.getAttribute('href').substring(1) === activeId;
                link.classList.toggle('active', isActive);

                if (isActive) {
                    scrollSidebarToActiveLink(link);
                }
            });
        }
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50% 0px'
    });

    sections.forEach(section => {
        observer.observe(section);
    });
});




