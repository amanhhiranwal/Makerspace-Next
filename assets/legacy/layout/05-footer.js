    document.addEventListener("DOMContentLoaded", function() {
        const triggers = document.querySelectorAll("#bookDemoBtn, #buildSpaceFooterBtn, .demo-btn, .contact-btn, [data-bs-target='#buildSpaceModal']");

        triggers.forEach(btn => {
            btn.addEventListener("click", function(e) {
                e.preventDefault();
                e.stopPropagation();

                const contactSection = document.getElementById("contact-form-section");

                // ✅ CONTACT PAGE → SCROLL ONLY
                if (contactSection) {
                    const y = contactSection.getBoundingClientRect().top + window.pageYOffset - 120;
                    window.scrollTo({
                        top: y,
                        behavior: "smooth"
                    });
                    return;
                }

                // ✅ OTHER PAGES → MODAL
                const modalEl = document.getElementById("buildSpaceModal");
                if (!modalEl) return;

                bootstrap.Modal.getOrCreateInstance(modalEl).show();
            });
        });
    });
