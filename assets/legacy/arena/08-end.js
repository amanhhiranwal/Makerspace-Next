        document.addEventListener('DOMContentLoaded', () => {
            const scrollContainer = document.querySelector('.modules-list-container');
            const modulesTab = document.getElementById('modules-tab');
            const timerSegments = document.querySelectorAll('.side-timer-container .timer-segment');
            const scrollUpBtn = document.getElementById('scroll-up-btn');
            const scrollDownBtn = document.getElementById('scroll-down-btn');

            if (!modulesTab || !scrollContainer || !timerSegments || !scrollUpBtn || !scrollDownBtn) {
                console.error('Sidebar script failed: A required HTML element was not found.');
                return;
            }

            const tabTriggers = modulesTab.querySelectorAll('[data-bs-toggle="pill"], [data-bs-toggle="tab"]');
            if (!tabTriggers.length) return;

            const intervalTime = 5000; // autoplay interval
            const batchSize = 6; // group size
            const totalTabs = tabTriggers.length;
            const targetIndexes = Array.from({
                    length: Math.ceil(totalTabs / batchSize)
                },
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
