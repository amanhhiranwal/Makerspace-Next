    document.addEventListener("DOMContentLoaded", function() {
        const words = ["learners", "builders", "innovators"];
        let index = 0;
        const rotatingWord = document.getElementById("rotating-word");

        setInterval(() => {
            rotatingWord.style.animation = "fadeOutUp 0.4s ease forwards";

            setTimeout(() => {
                index = (index + 1) % words.length;
                rotatingWord.textContent = words[index];
                rotatingWord.style.animation = "fadeInUp 0.4s ease forwards";
            }, 600);
        }, 2000);
    });

    // Fireworks across Top Strip & Navbar (Styled after CodePen: Happy Diwali with Firecrackers)
    document.addEventListener("DOMContentLoaded", function() {
        const canvas = document.getElementById("headerFireworks");
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }

        let width = 0;
        let height = 0;
        let dpr = window.devicePixelRatio || 1;

        function resize() {
            const topStrip = document.querySelector(".top-strip");
            const navbar = document.querySelector(".navbar");
            const totalHeight = (topStrip ? topStrip.offsetHeight : 43) + (navbar ? navbar.offsetHeight : 84);
            
            canvas.style.height = totalHeight + "px";
            width = window.innerWidth;
            height = totalHeight;

            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);

            if (ctx.resetTransform) {
                ctx.resetTransform();
            } else {
                ctx.setTransform(1, 0, 0, 1, 0, 0);
            }
            ctx.scale(dpr, dpr);
        }

        window.addEventListener("resize", resize, { passive: true });
        resize();

        // Authentic Diwali celebration palette: Golden Anar / Phuljhadi & Festive Jewel Tones
        const diwaliGoldPalette = [
            "#FFD700", // Brilliant Gold
            "#FFC107", // Amber Gold
            "#FFE082", // Shimmering Pale Gold
            "#FFA000", // Deep Marigold
            "#FF8F00", // Rich Saffron
            "#FFFDE7", // Sparkler White
            "#FFB300"  // Warm Goldenrod
        ];

        const diwaliFestivePalette = [
            "#FF1744", // Festive Kumkum Red
            "#FF5252", // Coral Flame
            "#00E676", // Peacock Emerald Green
            "#69F0AE", // Emerald Spark
            "#E040FB", // Royal Gulal Violet
            "#AB47BC", // Festive Magenta
            "#FFD700", // Radiant Gold
            "#00E5FF", // Peacock Blue
            "#FFFFFF"  // Sparkler White
        ];

        class Rocket {
            constructor() {
                this.x = 40 + Math.random() * Math.max(10, width - 80);
                this.y = height + 4;
                // Detonate across both the top strip (y: 12-38px) and the navbar (y: 45-90px)
                if (Math.random() < 0.45) {
                    this.targetY = 12 + Math.random() * 26; // in top strip
                } else {
                    this.targetY = 46 + Math.random() * Math.max(15, height - 56); // in navbar
                }
                this.vx = (Math.random() - 0.5) * 0.6;
                // Slower, graceful ascent
                this.vy = -(1.5 + Math.random() * 1.0);
                this.history = [];
                this.maxTrail = 14 + Math.floor(Math.random() * 8);
                this.color = "#FFD54F"; // Saffron-gold rocket trail
            }

            update() {
                this.history.unshift({ x: this.x, y: this.y });
                if (this.history.length > this.maxTrail) {
                    this.history.pop();
                }
                // Gentle deceleration near apex
                if (this.y - this.targetY < 24) {
                    this.vy *= 0.985;
                }
                this.x += this.vx;
                this.y += this.vy;
                return this.y > this.targetY;
            }

            draw(context) {
                if (this.history.length > 1) {
                    context.save();
                    context.strokeStyle = this.color;
                    context.lineWidth = 1.2;
                    context.beginPath();
                    context.moveTo(this.x, this.y);
                    for (let i = 0; i < this.history.length; i++) {
                        context.lineTo(this.history[i].x, this.history[i].y);
                    }
                    context.stroke();

                    // Bright golden head spark
                    context.fillStyle = "#FFF9C4";
                    context.shadowColor = "#FFB300";
                    context.shadowBlur = 6;
                    context.beginPath();
                    context.arc(this.x, this.y, 1.4, 0, Math.PI * 2);
                    context.fill();
                    context.restore();
                }
            }
        }

        class Particle {
            constructor(x, y, color, isGoldAnar = false) {
                this.x = x;
                this.y = y;
                this.color = color;
                this.isGoldAnar = isGoldAnar;
                const angle = Math.random() * Math.PI * 2;
                // Slower, graceful burst velocity
                const speed = 0.5 + Math.random() * 1.6;
                this.vx = Math.cos(angle) * speed;
                this.vy = Math.sin(angle) * speed;
                this.history = [];
                this.maxTrail = isGoldAnar ? 8 + Math.floor(Math.random() * 6) : 6 + Math.floor(Math.random() * 4);
                this.alpha = 1;
                // Slower decay for long lingering embers
                this.decay = 0.007 + Math.random() * 0.009;
                this.size = 1.1 + Math.random() * 1.1;
                this.friction = 0.965;
                this.gravity = 0.034; // gentle downward drift
                this.twinkle = true;
            }

            update() {
                this.history.unshift({ x: this.x, y: this.y });
                if (this.history.length > this.maxTrail) {
                    this.history.pop();
                }
                this.vx *= this.friction;
                this.vy = (this.vy * this.friction) + this.gravity;
                this.x += this.vx;
                this.y += this.vy;
                this.alpha -= this.decay;
                this.size = Math.max(0.3, this.size * 0.99);
                return this.alpha > 0;
            }

            draw(context) {
                if (this.alpha <= 0) return;
                context.save();
                
                // Diwali sparkler crackle flicker
                let a = this.alpha;
                if (this.twinkle && Math.random() < 0.3) {
                    a *= 0.4 + Math.random() * 0.6;
                }
                context.globalAlpha = Math.max(0, a);

                // Trailing glowing ember path
                if (this.history.length > 1) {
                    context.strokeStyle = this.color;
                    context.lineWidth = this.size;
                    context.beginPath();
                    context.moveTo(this.x, this.y);
                    for (let i = 0; i < this.history.length; i++) {
                        context.lineTo(this.history[i].x, this.history[i].y);
                    }
                    context.stroke();
                }

                // Glowing spark head
                context.fillStyle = this.color;
                if (this.isGoldAnar) {
                    context.shadowColor = "#FFA000";
                    context.shadowBlur = 4;
                }
                context.beginPath();
                context.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                context.fill();
                context.restore();
            }
        }

        let rockets = [];
        let particles = [];
        let isRunning = true;
        let lastLaunchTime = 0;
        let nextLaunchInterval = 400 + Math.random() * 400;

        function burst(x, y, count = 42) {
            // 55% chance of traditional Golden Anar / Sparkler explosion
            // 45% chance of vibrant festive jewel celebration
            const isGoldAnar = Math.random() < 0.55;
            const palette = isGoldAnar ? diwaliGoldPalette : diwaliFestivePalette;
            
            const isMultiColor = Math.random() < 0.5;
            const mainColor = palette[Math.floor(Math.random() * (palette.length - 2))];

            for (let i = 0; i < count; i++) {
                const color = isMultiColor 
                    ? palette[Math.floor(Math.random() * palette.length)] 
                    : (Math.random() < 0.75 ? mainColor : palette[palette.length - 1]);
                particles.push(new Particle(x, y, color, isGoldAnar));
            }
        }

        function launchAmbient(timestamp) {
            if (timestamp - lastLaunchTime > nextLaunchInterval) {
                lastLaunchTime = timestamp;
                nextLaunchInterval = 380 + Math.random() * 460; // Relaxed, elegant pacing (380ms - 840ms)

                rockets.push(new Rocket());
                if (Math.random() < 0.25) {
                    rockets.push(new Rocket());
                }
            }
        }

        function loop(timestamp) {
            if (!isRunning) return;

            ctx.clearRect(0, 0, width, height);
            launchAmbient(timestamp);

            for (let i = rockets.length - 1; i >= 0; i--) {
                const rocket = rockets[i];
                if (rocket.update()) {
                    rocket.draw(ctx);
                } else {
                    burst(rocket.x, rocket.y, 36 + Math.floor(Math.random() * 18));
                    rockets.splice(i, 1);
                }
            }

            for (let i = particles.length - 1; i >= 0; i--) {
                const p = particles[i];
                if (p.update()) {
                    p.draw(ctx);
                } else {
                    particles.splice(i, 1);
                }
            }

            if (particles.length > 450) {
                particles.splice(0, particles.length - 450);
            }

            requestAnimationFrame(loop);
        }

        requestAnimationFrame(loop);

        document.addEventListener("visibilitychange", function() {
            if (document.hidden) {
                isRunning = false;
            } else {
                if (!isRunning) {
                    isRunning = true;
                    resize();
                    requestAnimationFrame(loop);
                }
            }
        });
    });




    document.addEventListener("DOMContentLoaded", function() {
        const sidebar = document.getElementById("sidebarMenu");
        const openBtn = document.querySelector(".burger-menu");
        const closeBtn = document.getElementById("closeSidebarBtn");

        const unlockScroll = () => {
            document.body.style.overflow = "auto";
        };

        openBtn.addEventListener("click", () => {
            const whatWeDo = document.getElementById("whatWeDoSubmenu");
            const toggler = document.getElementById("whatWeDoToggler");
            if (whatWeDo && !whatWeDo.classList.contains("show")) {
                whatWeDo.classList.add("show");
                if (toggler) toggler.setAttribute("aria-expanded", "true");
            }
            sidebar.classList.add("show");
            document.body.style.overflow = "hidden"; // lock scroll
        });

        const closeSidebar = () => {
            if (!sidebar.classList.contains("show")) return;
            sidebar.classList.remove("show");
            setTimeout(unlockScroll, 400);
        };

        closeBtn.addEventListener("click", closeSidebar);

        const sidebarDemoBtn = document.getElementById("sidebarBookDemoBtn");
        if (sidebarDemoBtn) {
            sidebarDemoBtn.addEventListener("click", closeSidebar);
        }

        // Auto-close sibling card dropdowns when one expands
        const cardDropdowns = document.querySelectorAll('.submenu-cards-dropdown');
        cardDropdowns.forEach(dropdown => {
            dropdown.addEventListener('show.bs.collapse', () => {
                cardDropdowns.forEach(other => {
                    if (other !== dropdown && other.classList.contains('show')) {
                        const bsCollapse = bootstrap.Collapse.getInstance(other);
                        if (bsCollapse) {
                            bsCollapse.hide();
                        } else {
                            other.classList.remove('show');
                        }
                    }
                });
            });
        });

        // Close sidebar when navigating through menu links
        sidebar.querySelectorAll('.submenu-item-link, .sidebar-menu-card').forEach(link => {
            link.addEventListener('click', () => {
                closeSidebar();
            });
        });

        document.addEventListener("click", (e) => {
            const isClickInsideSidebar = sidebar.contains(e.target);
            const isClickOnOpenBtn = openBtn.contains(e.target);

            if (sidebar.classList.contains("show") && !isClickInsideSidebar && !isClickOnOpenBtn) {
                closeSidebar();
            }
        });

        sidebar.addEventListener("transitionend", (e) => {
            if (!sidebar.classList.contains("show")) unlockScroll();
        });
    });
