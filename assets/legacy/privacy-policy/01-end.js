    document.addEventListener("DOMContentLoaded", function () {
        const sections = Array.from(document.querySelectorAll(".policy-section"));
        const navLinks = Array.from(document.querySelectorAll(".toc-link"));
        if (!sections.length || !navLinks.length) return;

        function setActive(id) {
            navLinks.forEach(link => {
                const isActive = link.getAttribute("href") === "#" + id;
                link.classList.toggle("active", isActive);
            });
        }

        const HEADER_OFFSET = 160;

        function updateActiveToc() {
            // If scrolled to the bottom of the page, activate the last section
            const scrollBottom = window.innerHeight + window.scrollY;
            const docHeight = document.documentElement.scrollHeight;
            if (scrollBottom >= docHeight - 40) {
                setActive(sections[sections.length - 1].getAttribute("id"));
                return;
            }

            // Find section currently passing the header reading area
            let currentId = "";

            for (let i = 0; i < sections.length; i++) {
                const rect = sections[i].getBoundingClientRect();
                if (rect.top <= HEADER_OFFSET && rect.bottom > HEADER_OFFSET) {
                    currentId = sections[i].getAttribute("id");
                    break;
                }
            }

            // Fallback for top of page or fast scrolling
            if (!currentId) {
                if (sections[0].getBoundingClientRect().top > HEADER_OFFSET) {
                    currentId = sections[0].getAttribute("id");
                } else {
                    for (let i = sections.length - 1; i >= 0; i--) {
                        if (sections[i].getBoundingClientRect().top <= HEADER_OFFSET) {
                            currentId = sections[i].getAttribute("id");
                            break;
                        }
                    }
                }
            }

            if (currentId) {
                setActive(currentId);
            }
        }

        // Smooth scroll and immediate active update on TOC link click
        navLinks.forEach(link => {
            link.addEventListener("click", function (e) {
                const href = this.getAttribute("href");
                if (href && href.startsWith("#")) {
                    const targetEl = document.getElementById(href.substring(1));
                    if (targetEl) {
                        e.preventDefault();
                        const targetY = targetEl.getBoundingClientRect().top + window.pageYOffset - 140;
                        window.scrollTo({
                            top: targetY,
                            behavior: "smooth"
                        });
                        setActive(href.substring(1));
                    }
                }
            });
        });

        let ticking = false;
        window.addEventListener("scroll", function () {
            if (!ticking) {
                window.requestAnimationFrame(function () {
                    updateActiveToc();
                    ticking = false;
                });
                ticking = true;
            }
        }, { passive: true });

        updateActiveToc();
    });
