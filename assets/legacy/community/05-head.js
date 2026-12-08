    document.addEventListener("DOMContentLoaded", function() {
        // FAQ Tab switching
        const tabButtons = document.querySelectorAll('.faq-tab-btn-master');
        const accordions = document.querySelectorAll('.faq-accordion-master');

        tabButtons.forEach(btn => {
            btn.addEventListener('click', function() {

                tabButtons.forEach(b => b.classList.remove('active'));

                btn.classList.add('active');


                accordions.forEach(tab => tab.classList.remove('active'));

                const target = btn.getAttribute('data-faq-tab-master');
                document.getElementById(target).classList.add('active');
            });
        });
    });
