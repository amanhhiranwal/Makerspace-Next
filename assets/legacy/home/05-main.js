    document.addEventListener("DOMContentLoaded", function() {
        const tabs = document.querySelectorAll('.masters-tab');
        const allRows = document.querySelectorAll('.missions-tab-content');

        let activeTab = document.querySelector('.masters-tab.active');
        let activeRow = activeTab ?
            document.querySelector(activeTab.getAttribute('href') + ' .missions-tab-content') :
            null;

        // 1️⃣ Hide all sections except the active one on load
        allRows.forEach(row => row.style.display = 'none');
        if (activeRow) activeRow.style.display = 'flex';

        // 2️⃣ Handle tab clicks
        tabs.forEach(tab => {
            tab.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                const targetRow = document.querySelector(targetId + ' .missions-tab-content');

                // If clicking same tab → toggle hide/show
                if (this === activeTab) {
                    if (targetRow.style.display === 'none') {
                        targetRow.style.display = 'flex';
                    } else {
                        targetRow.style.display = 'none';
                    }
                    return;
                }

                // Hide all rows
                allRows.forEach(row => row.style.display = 'none');

                // Show clicked tab row
                targetRow.style.display = 'flex';

                activeTab = this;
                activeRow = targetRow;
            });
        });
    });
