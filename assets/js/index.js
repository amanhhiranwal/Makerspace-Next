window.addEventListener("scroll", function () {
    const carousel = document.querySelector(".carousel-container");
    if (!carousel) return;

    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (scrolled >= 5) {
        carousel.classList.add("shrink");
    } else if (scrolled <= 3) {
        carousel.classList.remove("shrink");
    }
});

document.addEventListener("DOMContentLoaded", function () {
    const carousel = document.querySelector("#makerspaceCarousel");
    const timerBars = document.querySelectorAll(".timer-bar");

    // This functionality is only required on pages with the carousel.
    if (!carousel || !timerBars.length) return;

    function setActive(index) {
        timerBars.forEach((bar, i) => {
            bar.classList.remove("active");
            bar.style.setProperty("--progress", "0%");
            bar.offsetHeight;

            if (i === index) {
                bar.classList.add("active");
            }
        });
    }

    carousel.addEventListener("slide.bs.carousel", function (e) {
        setActive(e.to);
    });

    setActive(0);
});

document.addEventListener('DOMContentLoaded', () => {

    const video1 = document.getElementById('video1');
    if (video1) {
        const hlsUrl = '/videos/hls/mechatronics.m3u8';
        if (typeof Hls !== 'undefined' && Hls.isSupported()) {
            const hls = new Hls({
                maxBufferLength: 6,
                maxMaxBufferLength: 12
            });
            hls.loadSource(hlsUrl);
            hls.attachMedia(video1);
            hls.on(Hls.Events.MANIFEST_PARSED, function() {
                video1.play().catch(() => {});
            });
        } else if (video1.canPlayType('application/vnd.apple.mpegurl')) {
            video1.src = hlsUrl;
            video1.play().catch(() => {});
        }
    }

const carousel = document.getElementById('makerspaceCarousel');

// Initialize spotlight independently of the carousel.
// initSpotlightGrid();

if (!carousel) return;

const items = Array.from(carousel.querySelectorAll('.carousel-item'));
const videos = Array.from(carousel.querySelectorAll('video'));
const cardStack = document.querySelector('.card-stack');
const timerBars = Array.from(document.querySelectorAll('.carousel-timers .timer-bar'));

if (!cardStack || !items.length) return;



    let isAnimating = false;

    function performCycle(direction) {
        if (isAnimating) return;
        isAnimating = true;

        const allCards = Array.from(cardStack.children);
        const initialPositions = new Map();
        allCards.forEach(card => initialPositions.set(card, card.getBoundingClientRect()));

        if (direction === 'down') {
            cardStack.appendChild(cardStack.firstElementChild);
        } else { 
            cardStack.prepend(cardStack.lastElementChild);
        }

        allCards.forEach(card => {
            const newPos = card.getBoundingClientRect();
            const oldPos = initialPositions.get(card);
            const deltaY = oldPos.top - newPos.top;
            card.style.transform = `translateY(${deltaY}px)`;
            card.style.transition = 'transform 0s';
        });

        requestAnimationFrame(() => {
            allCards.forEach(card => {
                card.style.transform = '';
            });
        });

        updateActiveCard(cardStack.firstElementChild);

        setTimeout(() => {
            allCards.forEach(card => card.style.transition = '');
            isAnimating = false;
        }, 600); 
    }

    function updateActiveCard(activeCard) {
        if (!activeCard) return;
        const allCards = Array.from(cardStack.children);
        allCards.forEach(card => {
            card.classList.toggle('expanded', card === activeCard);
            card.classList.toggle('collapsed', card !== activeCard);
        });
        const targetIndex = parseInt(activeCard.dataset.card, 10) - 1;
        showSlide(targetIndex);
    }
    
    function showSlide(index) {
        if (isNaN(index)) return;
        index = ((index % items.length) + items.length) % items.length;

        timerBars.forEach((bar, i) => bar.classList.toggle('active', i === index));
        items.forEach((it, i) => it.classList.toggle('active', i === index));
        
        videos.forEach((v, i) => {
            if (i !== index) {
                v.pause();
                v.currentTime = 0;
                v.onended = null;
            }
        });
        
        const activeVideo = videos[index];
        if (activeVideo) {
            const source = activeVideo.querySelector('source');
            if (source && source.dataset.src) {
                source.src = source.dataset.src;
                source.removeAttribute('data-src');
                activeVideo.load();
            }
            if (activeVideo.paused) {
                activeVideo.play().catch(err => {});
            }
            activeVideo.onended = () => performCycle('down');
        }
    }

    cardStack.addEventListener('wheel', (e) => {
        e.preventDefault();
        if (e.deltaY > 0) {
            performCycle('down');
        } else {
            performCycle('up');
        }
    });
    
    timerBars.forEach((bar, index) => {
        bar.addEventListener('click', () => {
           
            if (isAnimating) return;

            const targetIndex = index;
            const currentIndex = parseInt(cardStack.firstElementChild.dataset.card, 10) - 1;

            if (targetIndex === currentIndex) return;

            const allCards = Array.from(cardStack.children);

            if (targetIndex > currentIndex) {
                for (let i = 0; i < targetIndex - currentIndex; i++) {
                    cardStack.appendChild(cardStack.firstElementChild);
                }
            } else {
                for (let i = 0; i < currentIndex - targetIndex; i++) {
                    cardStack.prepend(cardStack.lastElementChild);
                }
            }

            updateActiveCard(cardStack.firstElementChild);
        });
    });

    cardStack.addEventListener('click', (e) => {
        if (isAnimating) return;
        
        const clickedCard = e.target.closest('.card');
        if (!clickedCard) return; 

        if (cardStack.firstElementChild === clickedCard) {
            return;
        }

        const targetIndex = parseInt(clickedCard.dataset.card, 10) - 1;
        const currentIndex = parseInt(cardStack.firstElementChild.dataset.card, 10) - 1;

        if (targetIndex > currentIndex) {
            for (let i = 0; i < targetIndex - currentIndex; i++) {
                cardStack.appendChild(cardStack.firstElementChild);
            }
        } else {
            for (let i = 0; i < currentIndex - targetIndex; i++) {
                cardStack.prepend(cardStack.lastElementChild);
            }
        }

        updateActiveCard(cardStack.firstElementChild);
    });
    
    updateActiveCard(cardStack.firstElementChild);

    function initSpotlightGrid() {
        const statsSection = document.querySelector('.stats-section');
        if (!statsSection) return;

        const gridLines = statsSection.querySelector('.hover-grid-lines');
        const gridIconsContainer = statsSection.querySelector('.hover-grid-icons');
        if (!gridLines || !gridIconsContainer) return;

        const GRID_SIZE = 70;
        const assetBase = (statsSection.dataset.assetBase || '/').replace(/\/+$/, '');

        const ICONS_POOL = [
            { path: 'images/icons/1.svg', title: 'Robo Hand' },
            { path: 'images/icons/2.svg', title: 'Screw' },
            { path: 'images/icons/3.svg', title: 'Pottery' },
            { path: 'images/icons/4.svg', title: 'Robo Head' },
            { path: 'images/icons/5.svg', title: 'Saw' },
            { path: 'images/index/grid-icons/robo-hand.svg', title: 'Robo Hand' },
            { path: 'images/index/grid-icons/screw.svg', title: 'Screw' },
            { path: 'images/index/grid-icons/pottery.svg', title: 'Pottery' },
            { path: 'images/index/grid-icons/robo-head.svg', title: 'Robo Head' },
            { path: 'images/index/grid-icons/saw.svg', title: 'Saw' }
        ];

        function generateGridCells() {
            gridIconsContainer.innerHTML = '';

            const rect = statsSection.getBoundingClientRect();
            if (rect.width === 0 || rect.height === 0) return;

            const cols = Math.ceil(rect.width / GRID_SIZE);
            const rows = Math.ceil(rect.height / GRID_SIZE);

            const fragment = document.createDocumentFragment();
            const gapOptions = [2, 3, 3, 4, 5, 6, 8];
            let skipCount = Math.floor(Math.random() * 3) + 1;

            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                    if (skipCount > 0) {
                        skipCount--;
                        continue;
                    }

                    const icon = ICONS_POOL[Math.floor(Math.random() * ICONS_POOL.length)];
                    const cellEl = document.createElement('div');
                    cellEl.className = 'grid-spotlight-icon';

                    const cx = (c * GRID_SIZE + GRID_SIZE / 2).toFixed(1);
                    const cy = (r * GRID_SIZE + GRID_SIZE / 2).toFixed(1);
                    cellEl.dataset.cx = cx;
                    cellEl.dataset.cy = cy;
                    cellEl.style.left = `${cx}px`;
                    cellEl.style.top = `${cy}px`;

                    const animDuration = (3.2 + Math.random() * 2.4).toFixed(2);
                    const animDelay = (Math.random() * 3).toFixed(2);
                    cellEl.style.animationDuration = `${animDuration}s`;
                    cellEl.style.animationDelay = `${animDelay}s`;

                    const img = document.createElement('img');
                    img.src = `${assetBase}/${icon.path.replace(/^\/+/, '')}`;
                    img.alt = icon.title;
                    img.loading = 'lazy';
                    img.draggable = false;
                    img.onerror = () => { cellEl.remove(); };

                    cellEl.appendChild(img);
                    fragment.appendChild(cellEl);

                    skipCount = gapOptions[Math.floor(Math.random() * gapOptions.length)];
                }
            }

            gridIconsContainer.appendChild(fragment);
        }

        generateGridCells();

        let resizeTimer = null;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(generateGridCells, 150);
        });

        let rafId = null;

        function updateSpotlight(clientX, clientY) {
            const rect = statsSection.getBoundingClientRect();
            const x = clientX - rect.left;
            const y = clientY - rect.top;

            if (!statsSection.classList.contains('is-hovering')) {
                statsSection.classList.add('is-hovering');
            }

            const maskStyle = `radial-gradient(circle 250px at ${x}px ${y}px, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.45) 50%, rgba(0, 0, 0, 0) 80%)`;
            gridLines.style.setProperty('-webkit-mask-image', maskStyle);
            gridLines.style.setProperty('mask-image', maskStyle);
            gridIconsContainer.style.setProperty('-webkit-mask-image', maskStyle);
            gridIconsContainer.style.setProperty('mask-image', maskStyle);

            const icons = gridIconsContainer.querySelectorAll('.grid-spotlight-icon');
            icons.forEach(cell => {
                const cx = parseFloat(cell.dataset.cx);
                const cy = parseFloat(cell.dataset.cy);
                const dist = Math.hypot(x - cx, y - cy);
                if (dist < 115) {
                    cell.classList.add('near-cursor');
                } else {
                    cell.classList.remove('near-cursor');
                }
            });
        }

        statsSection.addEventListener('mouseenter', (e) => {
            if (rafId) cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(() => {
                updateSpotlight(e.clientX, e.clientY);
            });
        });

        statsSection.addEventListener('mousemove', (e) => {
            if (rafId) cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(() => {
                updateSpotlight(e.clientX, e.clientY);
            });
        });

        statsSection.addEventListener('mouseleave', () => {
            statsSection.classList.remove('is-hovering');
            const icons = gridIconsContainer.querySelectorAll('.grid-spotlight-icon.near-cursor');
            icons.forEach(cell => cell.classList.remove('near-cursor'));
        });

        statsSection.addEventListener('touchstart', (e) => {
            if (e.touches && e.touches.length > 0) {
                if (rafId) cancelAnimationFrame(rafId);
                rafId = requestAnimationFrame(() => {
                    updateSpotlight(e.touches[0].clientX, e.touches[0].clientY);
                });
            }
        }, { passive: true });

        statsSection.addEventListener('touchmove', (e) => {
            if (e.touches && e.touches.length > 0) {
                if (rafId) cancelAnimationFrame(rafId);
                rafId = requestAnimationFrame(() => {
                    updateSpotlight(e.touches[0].clientX, e.touches[0].clientY);
                });
            }
        }, { passive: true });

        statsSection.addEventListener('touchend', () => {
            statsSection.classList.remove('is-hovering');
            const icons = gridIconsContainer.querySelectorAll('.grid-spotlight-icon.near-cursor');
            icons.forEach(cell => cell.classList.remove('near-cursor'));
        }, { passive: true });
    }

    initSpotlightGrid();
});

document.addEventListener('DOMContentLoaded', function () {
    
    const carouselEl = document.getElementById('makerspaceCarousel');
    const cardBox = document.querySelector('.card-box');
    const cards = document.querySelectorAll('.card-stack .card');
    const videos = document.querySelectorAll('.carousel-item video');
    const cardStack = document.querySelector('.card-stack');
    let isHoveringCardStack = false; 
    let flag = false;

    if (cardStack) {
        cardStack.addEventListener('mouseover', () => {
            isHoveringCardStack = true;
        });
        cardStack.addEventListener('mouseleave', () => {
            isHoveringCardStack = false;
        });
    }

    
  if (!carouselEl || !cardBox || !cardStack || !cards.length) {
    return;
}

if (typeof bootstrap === 'undefined' || !bootstrap.Carousel) {
    return;
}

    const carousel = new bootstrap.Carousel(carouselEl, {
        interval: false, 
        ride: false
    });

    function handleSlideChange(slideIndex) {
        videos.forEach((video, index) => {
            if (index !== slideIndex) {
                video.pause();
                video.currentTime = 0;
            }
        });

        cards.forEach((card, index) => {
            card.classList.toggle('expanded', index === slideIndex);
            card.classList.toggle('collapsed', index !== slideIndex);
        });
        
        const currentVideo = videos[slideIndex];
        if (currentVideo) {
            const source = currentVideo.querySelector('source');
            if (source && source.dataset.src) {
                source.src = source.dataset.src;
                source.removeAttribute('data-src');
                currentVideo.load();
            }
            if (currentVideo.paused) {
                currentVideo.play().catch(e => console.error("Video autoplay failed:", e));
            }
        }

        cardBox.classList.add('show');

         if (!isHoveringCardStack) {
           cardBox.classList.remove('animate__animated', 'animate__fadeInRight');      
        }

        void cardBox.offsetWidth; 

        setTimeout(()=>{
            // hideCardTimeout = true;
            cardBox.classList.add('animate__animated', 'animate__fadeInRight');
            flag = true;
        },5000);

         if(flag && !isHoveringCardStack){
            cardBox.classList.add('animate-fade-out-left');
            flag=false
        } 

        setTimeout(()=>{
            cardBox.classList.remove('animate-fade-out-left');
        },2000)

    }

    carouselEl.addEventListener('slide.bs.carousel', function (event) {
        handleSlideChange(event.to);
    });

    carouselEl.addEventListener('ended', function(event) {
        if(event.target.tagName === 'VIDEO') {
            carousel.next();
        }
    }, true);

    handleSlideChange(0);
});
 
 window.expandCard = function (clickedCard) {
     const stack = clickedCard.closest('.card-stack');
     if (!stack) return;

     stack.querySelectorAll('.card').forEach(card => {
         const isClicked = card === clickedCard;
         card.classList.toggle('expanded', isClicked);
         card.classList.toggle('collapsed', !isClicked);
     });

     const card_stack = document.querySelector(".card-stack");
     if (card_stack) {
         card_stack.scrollTop = 0;
     }
 };

document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll(".section-head-wrapper");

    if (!sections.length) return;

    let index = 0;

    setInterval(() => {
        sections[index].classList.remove("active");
        index = (index + 1) % sections.length;
        sections[index].classList.add("active");
    }, 5000);
});

 document.addEventListener("DOMContentLoaded", function () {
     const tabs = document.querySelectorAll(".masters-tab");

     tabs.forEach((tab) => {
         tab.addEventListener("click", function (e) {
             e.preventDefault();

             const targetId = tab.getAttribute("href");
             const tabContents = document.querySelectorAll(".bottom-tab-content");

             tabs.forEach(t => t.classList.remove("active"));
             tabContents.forEach(tc => tc.classList.remove("active"));

             tab.classList.add("active");
            if (!targetId || !targetId.startsWith('#')) return;

const activeContent = document.querySelector(targetId);
if (!activeContent) return;

activeContent.classList.add("active");

             document.querySelectorAll(
                 ".animated-card.show, .animated-card.fade-right, .animated-card.fade-up"
             ).forEach(el => {
                 el.classList.remove("show", "fade-right", "fade-up");
             });

             activeContent.querySelectorAll(".animated-card").forEach(el => {
                 setTimeout(() => {
                     el.classList.add("show");
                     if (el.classList.contains("fade-right")) {
                         el.classList.add("fade-right");
                     }
                     if (el.classList.contains("fade-up")) {
                         el.classList.add("fade-up");
                     }
                 }, 50);
             });

             if (window.AOS) {
                 AOS.refreshHard();
             }
         });
     });
 });


document.addEventListener('DOMContentLoaded', () => {
    const scrollContainer = document.querySelector('.modules-list-container');
    const modulesTab = document.getElementById('modules-tab');
    const timerSegments = document.querySelectorAll('.side-timer-container .timer-segment');
    const scrollUpBtn = document.getElementById('scroll-up-btn');
    const scrollDownBtn = document.getElementById('scroll-down-btn');

   if (
    !modulesTab ||
    !scrollContainer ||
    !scrollUpBtn ||
    !scrollDownBtn ||
    !timerSegments.length
) {
    return;
}

    const tabTriggers = modulesTab.querySelectorAll('[data-bs-toggle="pill"], [data-bs-toggle="tab"]');
    if (!tabTriggers.length) return;

    const intervalTime = 5000; // autoplay interval
    const batchSize = 6; // group size
    const totalTabs = tabTriggers.length;
    const targetIndexes = Array.from(
        { length: Math.ceil(totalTabs / batchSize) },
        (_, i) => i * batchSize
    );

    let sequenceIndex = 0;
    let animationTimeout = null;

    // --- helpers ---
    const getTabIndex = el => Array.prototype.indexOf.call(tabTriggers, el);
    const getActiveTabIndex = () => {
        const active = modulesTab.querySelector('.nav-link.active');
        return active ? getTabIndex(active) : 0;
    };
    const getGroupIndexFromTabIndex = (tabIndex) =>
        Math.min(Math.floor(tabIndex / batchSize), targetIndexes.length - 1);

    function updateTimerSegmentsForGroup(groupIdx) {
        timerSegments.forEach((seg, i) => {
            seg.classList.remove('active', 'visited');
            if (i < groupIdx) seg.classList.add('visited');
            if (i === groupIdx) {
                void seg.offsetWidth; // restart CSS animation
                seg.classList.add('active');
            }
        });
    }

    function scrollToGroupStart(groupIdx) {
        const startIndex = targetIndexes[groupIdx];
        const el = tabTriggers[startIndex];
        if (!el) return;
        const newScrollPosition = el.offsetTop;
        const final = Math.max(newScrollPosition - 80, 0);
        const duration = newScrollPosition === 0 ? 1200 : 800;
        customSmoothScroll(scrollContainer, final, duration);
    }

    function customSmoothScroll(element, to, duration = 800) {
        const start = element.scrollTop;
        const change = to - start;
        let startTime = null;
        const easeInOutQuad = (t, b, c, d) => {
            t /= d / 2;
            if (t < 1) return (c / 2) * t * t + b;
            t--;
            return (-c / 2) * (t * (t - 2) - 1) + b;
        };
        const animate = (time) => {
            if (startTime === null) startTime = time;
            const elapsed = time - startTime;
            element.scrollTop = easeInOutQuad(Math.min(elapsed, duration), start, change, duration);
            if (elapsed < duration) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
    }

    function updateScrollButtons() {
        scrollUpBtn.disabled = sequenceIndex <= 0;
        scrollDownBtn.disabled = sequenceIndex >= targetIndexes.length - 1;
    }

    // --- main runner (NO tab switching) ---
    function runNextStep(autoPlay = true) {
        clearTimeout(animationTimeout);
        // only animate timers + scroll
        updateTimerSegmentsForGroup(sequenceIndex);
        scrollToGroupStart(sequenceIndex);
        updateScrollButtons();

        if (autoPlay) {
            animationTimeout = setTimeout(() => {
                sequenceIndex = (sequenceIndex + 1) % targetIndexes.length;
                runNextStep(true);
            }, intervalTime);
        }
    }

    // --- user clicks ---
    tabTriggers.forEach(btn => {
        btn.addEventListener('click', () => {
            const clickedIdx = getTabIndex(btn);
            const groupIdx = getGroupIndexFromTabIndex(clickedIdx);
            sequenceIndex = groupIdx;

            updateTimerSegmentsForGroup(groupIdx);
            updateScrollButtons();

            clearTimeout(animationTimeout);
            animationTimeout = setTimeout(() => {
                sequenceIndex = (sequenceIndex + 1) % targetIndexes.length;
                runNextStep(true);
            }, intervalTime);
        });
    });

    // --- manual up/down ---
    scrollUpBtn.addEventListener('click', () => {
        clearTimeout(animationTimeout);
        sequenceIndex = Math.max(sequenceIndex - 1, 0);
        runNextStep(true);
    });

    scrollDownBtn.addEventListener('click', () => {
        clearTimeout(animationTimeout);
        sequenceIndex = Math.min(sequenceIndex + 1, targetIndexes.length - 1);
        runNextStep(true);
    });

    // --- init ---
    const initialActiveIdx = getActiveTabIndex();
    sequenceIndex = getGroupIndexFromTabIndex(initialActiveIdx);
    updateTimerSegmentsForGroup(sequenceIndex);
    updateScrollButtons();
    runNextStep(true);
});


document.addEventListener("DOMContentLoaded", function () {
    const words = ["Leaders.", "Educators.", "Communities.", "Institutions."];
    let index = 0;
    const rotatingWord = document.getElementById("rotating-testimonial-word");

    // ✅ STOP if element does not exist on this page
    if (!rotatingWord) return;

    setInterval(() => {
        rotatingWord.style.animation = "fadeOutUp 0.4s ease forwards";

        setTimeout(() => {
            index = (index + 1) % words.length;
            rotatingWord.textContent = words[index];
            rotatingWord.style.animation = "fadeInUp 0.4s ease forwards";
        }, 600);
    }, 2000);
});

//  document.addEventListener("DOMContentLoaded", function () {
//      const words = ["Leaders.", "Educators.", "Communities.", "Institutions."];
//      let index = 0;
//      const rotatingWord = document.getElementById("rotating-testimonial-word");

//      setInterval(() => {
//          // Animate old word going up
//          rotatingWord.style.animation = "fadeOutUp 0.4s ease forwards";

//          setTimeout(() => {
//              // Change to new word
//              index = (index + 1) % words.length;
//              rotatingWord.textContent = words[index];

//              // Animate new word coming from bottom
//              rotatingWord.style.animation = "fadeInUp 0.4s ease forwards";
//          }, 600);
//      }, 2000);
//  });

 document.addEventListener("DOMContentLoaded", function () {
     // FAQ Tab switching
     const tabButtons = document.querySelectorAll('.faq-tab-btn');
     const accordions = document.querySelectorAll('.faq-accordion');

     tabButtons.forEach(btn => {
         btn.addEventListener('click', function () {
           
             tabButtons.forEach(b => b.classList.remove('active'));
             
             btn.classList.add('active');

           
             accordions.forEach(tab => tab.classList.remove('active'));
             
             const target = btn.getAttribute('data-faq-tab');
const targetElement = target ? document.getElementById(target) : null;

if (targetElement) {
    targetElement.classList.add('active');
}
         });
     });

     // Accordion toggle
     document.querySelectorAll('.faq-question').forEach(q => {
         q.addEventListener('click', function () {
const item = q.parentElement;
if (!item || !item.parentElement) return;             // Close all other open items in the same accordion group
             item.parentElement.querySelectorAll('.faq-item.open').forEach(openItem => {
                 if (openItem !== item) openItem.classList.remove('open');
             });
             // Toggle open state for this item
             item.classList.toggle('open');
         });
     });
 });

// js/slider.js
document.addEventListener("DOMContentLoaded", function () {
    const images = document.querySelectorAll(".connect-mobile-img-wrapper img");
    const contents = document.querySelectorAll(".slide-content-mobile");
    const nextBtn = document.getElementById("next-btn");
    const prevBtn = document.getElementById("prev-btn");
    if (!images.length || !contents.length || !nextBtn || !prevBtn) {
    return;
}

    let currentIndex = 0;

    /** 
     * Updates the active slide for both images and text
     */
    function updateSlide(index) {
        images.forEach((img, i) => {
            img.classList.toggle("active", i === index);
        });
        contents.forEach((content, i) => {
            content.classList.toggle("active", i === index);
        });
    }

    /** 
     * Go to next slide
     */
    function nextSlide() {
        currentIndex = (currentIndex + 1) % images.length;
        updateSlide(currentIndex);
    }

    /** 
     * Go to previous slide
     */
    function prevSlide() {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        updateSlide(currentIndex);
    }

    // Button Events
    nextBtn.addEventListener("click", nextSlide);
    prevBtn.addEventListener("click", prevSlide);

    // Initial slide
    updateSlide(currentIndex);
});


// mobile-only-card-behavior.js
(function () {
  if (!window.matchMedia) return;
  const isMobile = window.matchMedia("(max-width: 767px)").matches;
  if (!isMobile) return;

  document.addEventListener('DOMContentLoaded', () => {
    const cardStack = document.querySelector('.card-stack');
    const videos = document.querySelectorAll('.carousel-item video');
    if (!cardStack) return;

    // ✅ Prevent video from capturing taps on mobile
    videos.forEach(video => {
      video.setAttribute('playsinline', '');    // avoid fullscreen on iOS
      video.setAttribute('webkit-playsinline', '');
      video.style.pointerEvents = 'none';       // disable touch interaction
    });

    // ✅ collapse all cards initially
    const cards = Array.from(cardStack.querySelectorAll('.card'));
    cards.forEach(card => {
      card.classList.remove('expanded');
      card.classList.add('collapsed');
    });

    // ✅ Expand only when card is clicked, not video
    cardStack.addEventListener('click', (evt) => {
      const clicked = evt.target.closest('.card');
      if (!clicked) return;

      if (clicked.classList.contains('expanded')) return; // Already open

      cards.forEach(card => {
        if (card === clicked) {
          card.classList.remove('collapsed');
          card.classList.add('expanded');
        } else {
          card.classList.remove('expanded');
          card.classList.add('collapsed');
        }
      });
    }, { passive: true });
  });
})();
document.addEventListener("scroll", () => {
     if (window.innerWidth < 992) return; 
      const cards = document.querySelectorAll(".scroll-animate");

      window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          const move = Math.min(scrollY * 0.09, 350); // max ±50px

          cards.forEach((card, index) => {
              if ((index + 1) % 2 === 0) {
                  // even → start at 50px, go up to 0
                  card.style.transform = `translateY(${250 - move}px)`;
              } else {
                  // odd → start at 0, go down to 50px
                  card.style.transform = `translateY(${move}px)`;
              }
          });
      });
  });

