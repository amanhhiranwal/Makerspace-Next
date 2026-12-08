    document.addEventListener("DOMContentLoaded", function() {

        const tabs = document.querySelectorAll(".getintouch-tab");

        tabs.forEach(tab => {
            tab.addEventListener("click", function() {

                const contactSection =
                    document.getElementById("contact-form-section");

                if (!contactSection) return;

                // ⏳ wait for Bootstrap tab animation/layout
                setTimeout(() => {
                    const y =
                        contactSection.getBoundingClientRect().top +
                        window.pageYOffset -
                        120; // adjust for fixed header

                    window.scrollTo({
                        top: y,
                        behavior: "smooth"
                    });
                }, 150);
            });
        });

    });
