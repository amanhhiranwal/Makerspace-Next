    document.addEventListener("DOMContentLoaded", function() {
        // FAQ Tab switching
        const tabButtons = document.querySelectorAll('.faq-tab-btn');
        const accordions = document.querySelectorAll('.faq-accordion');

        tabButtons.forEach(btn => {
            btn.addEventListener('click', function() {

                tabButtons.forEach(b => b.classList.remove('active'));

                btn.classList.add('active');


                accordions.forEach(tab => tab.classList.remove('active'));

                const target = btn.getAttribute('   data-faq-tab');
                document.getElementById(target).classList.add('active');
            });
        });

        // Accordion toggle
        //  document.querySelectorAll('.faq-question').forEach(q => {
        //      q.addEventListener('click', function () {
        //          const item = q.parentElement;
        //          // Close all other open items in the same accordion group
        //          item.parentElement.querySelectorAll('.faq-item.open').forEach(openItem => {
        //              if (openItem !== item) openItem.classList.remove('open');
        //          });
        //          // Toggle open state for this item
        //          item.classList.toggle('open');
        //      });
        //  });

        document.addEventListener('DOMContentLoaded', function() {
            document.querySelectorAll('.faq-question').forEach(q => {
                q.addEventListener('click', function() {
                    const item = q.closest(
                        '.faq-item'); // FIX: safer than parentElement
                    const container = item.parentElement;

                    // Close other open items
                    container.querySelectorAll('.faq-item.open').forEach(openItem => {
                        if (openItem !== item) {
                            openItem.classList.remove('open');
                        }
                    });

                    // Toggle this item
                    item.classList.toggle('open');
                });
            });
        });

    });
