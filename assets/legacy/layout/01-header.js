document.addEventListener('DOMContentLoaded', function() {
    // --- Data for the menu: rendered by components/layout/header/Navbar.jsx from data/navigation.js ---
    const megaMenuData = JSON.parse(document.getElementById("mega-menu-data").textContent).map((section) => ({
        ...section,
        iconPath: section.icon,
        subheading: section.title,
    }));

    // --- HELPER FUNCTION to generate your specific card HTML ---
    function generateCardsHTML(cards) {
        if (!cards || cards.length === 0) return '<p>No content available.</p>';
        return cards.map(card => `
            <div class="col-md-3 p-1 card-container">
                <div class="card blogs-cards menu-cards">
                    <div class="card-inner">
                        <div class="card-visual">
                            <img src="${card.image}" class="card-img-top mega-menu-image", alt="${card.title}">
                        </div>
                        <div class="card-body blog-text">
                            <h5 class="card-title menu-image-title fw-semibold">${card.title}</h5>
                            <p class="card-desc menu-image-desc">${card.description}</p>
                        </div>
                    </div>
                    <div class="text-end arrow-fixed">
                        <a href="${card.path}" class="stretched-link text-dark" ${card.path && card.path.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''}>
                            <span class="tab-arrow blog-tab-arrow menu-arrow">
                                <svg viewBox="0 0 24 24" class="arrow-ico">
                                    <path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                </svg>
                            </span>
                        </a>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    // --- FUNCTION to build panels dynamically ---
    function populatePanels(mainContent) {
        if (!mainContent) return;
        mainContent.innerHTML = '';
        megaMenuData.forEach((item, itemIndex) => {
            const panel = document.createElement('div');
            panel.id = `panel-${item.id}`;
            panel.className = 'mega-menu-panel';
            panel.dataset.itemIndex = itemIndex;
            if (itemIndex === 0) panel.classList.add('active');

            const initialCardsHTML = item.links.length > 0 ? generateCardsHTML(item.links[0].cards) : '';

            panel.innerHTML = `
                <div class="mega-menu-col-links">
                    <h4 class="mega-menu-subheading">${item.subheading}</h4>
                    <div class="main-links ">
                        ${item.links.map((link, linkIndex) => `
                            <a href="${link.path}" class=" ${linkIndex === 0 ? 'active' : ''}" data-link-index="${linkIndex}" ${link.path && link.path.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''}>
                                <p>${link.title}</p>
                                <p>${link.subtitle}</p>
                            </a>`).join('')}
                    </div>
                </div>
                <div class="mega-menu-col-cards mega-menu-card">
                    <div class="row g-4 card-grid mega-menu-card">
                        ${initialCardsHTML}
                    </div>
                </div>
            `;
            mainContent.appendChild(panel);
        });
    }

    // --- MODIFIED FUNCTION to use mouseover ---
    function addPanelLinkListeners() {
        const panels = document.querySelectorAll('.mega-menu-panel');
        panels.forEach(panel => {
            const links = panel.querySelectorAll('.main-links a');
            const cardContainer = panel.querySelector('.card-grid');
            const itemIndex = panel.dataset.itemIndex;
            
            links.forEach(link => {
                link.addEventListener('mouseover', function(event) { 
                    links.forEach(l => l.classList.remove('active'));
                    this.classList.add('active');

                    const linkIndex = this.dataset.linkIndex;
                    const newCards = megaMenuData[itemIndex].links[linkIndex].cards;
                    cardContainer.innerHTML = generateCardsHTML(newCards);
                });
            });
        });
    }

    async function populateSidebar(sidebarList) {
        if (!sidebarList) return;
        sidebarList.innerHTML = '';
        await Promise.all(megaMenuData.map(async (item, index) => {
            const li = document.createElement('li');
            const a = document.createElement('button');
            a.type = 'button';
            a.classList.add('taren');
            a.dataset.target = `panel-${item.id}`;
            a.setAttribute('aria-label', item.title);
            try {
                const response = await fetch(item.iconPath);
                if (!response.ok) throw new Error('Icon not found');
                const svgData = await response.text();
                a.innerHTML = `${svgData}<span>${item.title}</span>`;
            } catch (error) {
                console.error('Error fetching icon:', error);
                a.innerHTML = `<span>${item.title}</span>`;
            }
            li.appendChild(a);
            if (index === 0) li.classList.add('active');
            sidebarList.appendChild(li);
        }));
        addSidebarEventListeners();
    }

    function addSidebarEventListeners() {
        const megaMenu = document.getElementById('mega-menu');
        const sidebarLinks = megaMenu.querySelectorAll('.sidebar-menu .taren');
        const contentPanels = megaMenu.querySelectorAll('.mega-menu-panel');
        
        sidebarLinks.forEach(link => {
            link.addEventListener('mouseover', (event) => {
                // This check prevents the code from running if the item is already active
                if (event.isTrusted && link.parentElement.classList.contains('active')) {
                    return;
                }

                // Deactivate all other sidebar items and panels
                sidebarLinks.forEach(l => l.parentElement.classList.remove('active'));
                contentPanels.forEach(p => p.classList.remove('active'));
                
                // Activate the hovered sidebar item and its corresponding panel
                link.parentElement.classList.add('active');
                const targetPanelId = link.getAttribute('data-target');
                const targetPanel = document.getElementById(targetPanelId);
                targetPanel.classList.add('active');

                // --- THIS IS THE KEY LOGIC ---
                // It finds the content inside the new panel and resets it to default.
                const panelLinks = targetPanel.querySelectorAll('.main-links a');
                const cardGrid = targetPanel.querySelector('.card-grid');
                const itemIndex = targetPanel.dataset.itemIndex;

                // Set the first link as active and update its cards
                if (panelLinks.length > 0 && cardGrid) {
                    panelLinks.forEach(l => l.classList.remove('active'));
                    panelLinks[0].classList.add('active');
                    cardGrid.innerHTML = generateCardsHTML(megaMenuData[itemIndex].links[0].cards);
                }
                // --- END OF KEY LOGIC ---
            });
        });
    }

    function initMegaMenu() {
        const menuTrigger = document.getElementById('mega-menu-trigger');
        const megaMenu = document.getElementById('mega-menu');

        function resetMegaMenuState() {
            const sidebarItems = megaMenu.querySelectorAll('.sidebar-menu li');
            const contentPanels = megaMenu.querySelectorAll('.mega-menu-panel');

            // 1. Reset main sidebar and panels (same as before)
            sidebarItems.forEach(item => item.classList.remove('active'));
            contentPanels.forEach(panel => panel.classList.remove('active'));
            if (sidebarItems.length > 0) sidebarItems[0].classList.add('active');
            if (contentPanels.length > 0) contentPanels[0].classList.add('active');

            // 2. Reset the internal state of ALL panels
            contentPanels.forEach((panel) => {
                const panelLinks = panel.querySelectorAll('.main-links a');
                if (panelLinks.length > 0) {
                    // Remove active from all sub-links in this panel
                    panelLinks.forEach(l => l.classList.remove('active'));
                    // Add active back to the first sub-link
                    panelLinks[0].classList.add('active');
                }
            });

        }


        if (!menuTrigger || !megaMenu) {
            console.error("Mega menu trigger or container not found.");
            return;
        }

        const sidebarList = megaMenu.querySelector('.sidebar-menu');
        const mainContent = megaMenu.querySelector('.mega-menu-main-content');
        
        populatePanels(mainContent);
        populateSidebar(sidebarList);
        addPanelLinkListeners();

        let menuCloseTimer;
        let isClicked = false;

        function openMenu() {
            clearTimeout(menuCloseTimer);
            menuTrigger.classList.add('trigger-active'); // ADD THIS LINE
            megaMenu.classList.add('is-open');
        }

        function closeMenu() {
            if (isClicked) return; 
            menuCloseTimer = setTimeout(() => {
                resetMegaMenuState();
                menuTrigger.classList.remove("trigger-active");
                megaMenu.classList.remove("is-open");
            }, 300);
        }

        function toggleMenu() {
            isClicked = !isClicked; // toggle state

            if (isClicked) {
                openMenu();
            } else {
                resetMegaMenuState();
                menuTrigger.classList.remove("trigger-active");
                megaMenu.classList.remove("is-open");
            }
        }

        menuTrigger.addEventListener('mouseover', openMenu);
        menuTrigger.addEventListener('mouseleave', closeMenu);
        megaMenu.addEventListener('mouseover', openMenu);
        megaMenu.addEventListener('mouseleave', closeMenu);
        menuTrigger.addEventListener("click", toggleMenu);

    }

    initMegaMenu();
});
