
document.addEventListener("DOMContentLoaded", () => {
    const topStrip = document.querySelector(".top-strip");
    const navbar = document.querySelector(".navbar");
    const hero = document.querySelector(".hero-section");

    if (topStrip && navbar && hero) {
        const updateHero = () => {
            hero.style.marginTop = `${topStrip.offsetHeight + navbar.offsetHeight}px`;
        };

        updateHero();
        window.addEventListener("resize", updateHero);
    }
});

window.addEventListener("scroll", function () {
    const carousel = document.querySelector(".hero-section");
    if (!carousel) return;

    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    if (docHeight <= 0) return;

    const scrolled = (scrollTop / docHeight) * 100;

    if (scrolled >= 5) {
        carousel.classList.add("shrink");
    } else if (scrolled <= 3) {
        carousel.classList.remove("shrink");
    }
});

const slides = document.querySelectorAll(".vision-slide:not(.outro-slide)");
const outroSlide = document.querySelector(".outro-slide");
const outroText = outroSlide ? outroSlide.querySelector("h3") : null;

const outroMessages = ["Curiosity", "Innovation", "Learning"];

let currentIndex = 0;

function showSlide(index) {
    if (!slides.length || !outroSlide || !slides[index]) return;

    slides.forEach(slide => slide.classList.remove("active"));
    outroSlide.classList.remove("active");
    slides[index].classList.add("active");
}

function showOutro(index) {
    if (!outroSlide || !outroText) return;

    slides.forEach(slide => slide.classList.remove("active"));
    outroText.textContent = outroMessages[index % outroMessages.length];
    outroSlide.classList.add("active");
}

function nextSlide() {
    if (!slides.length || !outroSlide) return;

    showOutro(currentIndex);

    setTimeout(() => {
        currentIndex = (currentIndex + 1) % slides.length;
        showSlide(currentIndex);
    }, 1000);
}

if (slides.length > 0 && outroSlide && outroText) {
    showSlide(currentIndex);
    setInterval(nextSlide, 4000);
}

document.addEventListener("DOMContentLoaded", () => {
    const slideData = window.makerspaceSlidesData || [];
    const thumbnailGallery = document.getElementById("thumbnail-gallery");

    if (!slideData.length || !thumbnailGallery) return;

    const mainImage = document.getElementById("main-image");
    const contentTitle = document.getElementById("content-title");
    const contentDescription = document.getElementById("content-description");
    const contentTextColumn = document.querySelector(".content-text-column");

    if (!mainImage || !contentTitle || !contentDescription || !contentTextColumn) return;

    let currentIndex = 0;
    let slideInterval;

    const updateContent = (index) => {
        if (index < 0 || index >= slideData.length) return;

        const slide = slideData[index];
        currentIndex = index;

        mainImage.classList.add("is-transparent");
        contentTextColumn.classList.add("is-transparent");

        setTimeout(() => {
            mainImage.src = slide.mainImage;
            mainImage.alt = `Main image for ${slide.title}`;
            contentTitle.textContent = slide.title;
            contentDescription.textContent = slide.description;

            mainImage.classList.remove("is-transparent");
            contentTextColumn.classList.remove("is-transparent");
        }, 400);

        thumbnailGallery.querySelectorAll(".thumbnail-container").forEach((thumb, i) => {
            thumb.classList.toggle("active-thumbnail", i === index);
        });
    };

    const startSlideshow = () => {
        clearInterval(slideInterval);

        slideInterval = setInterval(() => {
            const nextIndex = (currentIndex + 1) % slideData.length;
            updateContent(nextIndex);
        }, 3000);
    };

    const pauseSlideshow = () => clearInterval(slideInterval);

    slideData.forEach((slide, index) => {
        const thumbContainer = document.createElement("div");
        thumbContainer.className = "thumbnail-container";

        const thumbImage = document.createElement("img");
        thumbImage.src = slide.thumbnail;
        thumbImage.alt = `Thumbnail for ${slide.title}`;

        thumbContainer.appendChild(thumbImage);

        thumbContainer.addEventListener("click", () => {
            if (currentIndex !== index) {
                clearInterval(slideInterval);
                updateContent(index);
            }
        });

        thumbnailGallery.appendChild(thumbContainer);
    });

    thumbnailGallery.addEventListener("mouseenter", pauseSlideshow);
    thumbnailGallery.addEventListener("mouseleave", startSlideshow);

    updateContent(0);
    startSlideshow();
});

// document.addEventListener("DOMContentLoaded", () => {
//     const advantageNav = document.querySelector(".advantage-nav");
//     if (!advantageNav) return;

//     const navItems = advantageNav.querySelectorAll(".advantage-nav-item");
//     const advantageImage = document.querySelector(".advantage-image");
//     const advantageData = window.advantageSectionData || [];

//     if (!navItems.length || !advantageData.length) return;

//     let currentIndex = 0;
//     let intervalId;

//     const setActiveItem = (index) => {
//         if (!advantageData[index]) return;

//         navItems.forEach((item, i) => {
//             item.classList.toggle("active", i === index);
//         });

//         if (advantageImage) {
//             advantageImage.style.opacity = "0";

//             setTimeout(() => {
//                 advantageImage.src = advantageData[index].image;
//                 advantageImage.style.opacity = "1";
//             }, 600);
//         }
//     };

//     const startAutoPlay = () => {
//         clearInterval(intervalId);

//         intervalId = setInterval(() => {
//             currentIndex = (currentIndex + 1) % navItems.length;
//             setActiveItem(currentIndex);
//         }, 5000);
//     };

//     navItems.forEach((item, index) => {
//         item.addEventListener("click", () => {
//             clearInterval(intervalId);
//             currentIndex = index;
//             setActiveItem(currentIndex);
//         });
//     });

//     setActiveItem(0);
//     startAutoPlay();
// });

// Experience connect section
document.addEventListener("DOMContentLoaded", () => {
    const imageElement = document.querySelector(".experience-image-wrapper img");
    const titleElement = document.querySelector(".experience-item-title");
    const descElement = document.querySelector(".experience-item-desc");
    const tabContainer = document.querySelector(".experience-tab-container");
    const buttons = document.querySelectorAll(".outer-tab button");
    const grid = document.querySelector(".experience-connect-grid");
    const section = document.querySelector(".experience-connect-section");

    const experienceData = window.experienceSectionData || [];

    if (!imageElement || !titleElement || !descElement || !tabContainer || !grid) return;

    function updateExperienceContent(key) {
        const data = experienceData.find(item => item.key === key);
        if (!data) return;

        imageElement.classList.add("fade-out");
        titleElement.classList.add("fade-out");
        descElement.classList.add("fade-out");

        grid.style.backgroundColor = data.bgColor;

        setTimeout(() => {
            imageElement.src = data.image;
            titleElement.textContent = data.title;
            descElement.textContent = data.description;

            tabContainer.innerHTML = "";

            (data.tabs || []).forEach(tab => {
                const div = document.createElement("div");
                div.className = "experience-tab-content";
                div.innerHTML = `<span><img src='images/makerspace/icons/icon.png' alt="icon"></span>
                    <span class="tab-point">${tab}</span>`;

                tabContainer.appendChild(div);
            });

            imageElement.classList.remove("fade-out");
            titleElement.classList.remove("fade-out");
            descElement.classList.remove("fade-out");

            imageElement.classList.add("fade-in");
            titleElement.classList.add("fade-in");
            descElement.classList.add("fade-in");

            setTimeout(() => {
                imageElement.classList.remove("fade-in");
                titleElement.classList.remove("fade-in");
                descElement.classList.remove("fade-in");
            }, 400);
        }, 200);
    }

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            const selectedKey = button.textContent.trim();
            const newData = experienceData.find(item => item.key === selectedKey);

            if (!newData) return;

            buttons.forEach(btn => {
                btn.classList.remove("active");
                btn.parentElement?.classList.remove("active");
            });

            button.classList.add("active");
            button.parentElement?.classList.add("active");

            if (section && newData.spanColor) {
                section.style.setProperty("--active-tab-bg-color", newData.spanColor);
            }

            updateExperienceContent(selectedKey);
        });
    });

    updateExperienceContent("Learn");
});

// AI advantage sections
// document.addEventListener("DOMContentLoaded", () => {
//     const initializeAdvantageSection = (containerSelector) => {
//         const container = document.querySelector(containerSelector);
//         if (!container) return;

//         const navItems = container.querySelectorAll(".advantage-nav-item");
//         const mediaItems = container.querySelectorAll(".advantage-media");
//         const imageTarget = container.querySelector(".advantage-image");
//         const sectionData = window.advantageSectionData || [];

//         if (!navItems.length) return;

//         let currentIndex = 0;
//         let timer;
//         const DURATION = 5000;

//         const setActiveItem = (index) => {
//             if (!navItems[index]) return;

//             currentIndex = index;

//             navItems.forEach((item, i) => {
//                 item.classList.toggle("active", i === index);
//             });

//             if (mediaItems.length > 0) {
//                 mediaItems.forEach(item => item.classList.remove("active"));

//                 const mediaId = navItems[index].getAttribute("data-video");
//                 if (mediaId) {
//                     const activeMedia = container.querySelector(`#${mediaId}`);
//                     activeMedia?.classList.add("active");
//                 }
//             }

//             if (imageTarget && sectionData[index]) {
//                 imageTarget.style.opacity = "0";

//                 setTimeout(() => {
//                     imageTarget.src = sectionData[index].image;
//                     imageTarget.style.opacity = "1";
//                 }, 300);
//             }
//         };

//         const startTimer = () => {
//             clearInterval(timer);

//             timer = setInterval(() => {
//                 const nextIndex = (currentIndex + 1) % navItems.length;
//                 setActiveItem(nextIndex);
//             }, DURATION);
//         };

//         navItems.forEach((item, index) => {
//             item.addEventListener("click", () => {
//                 setActiveItem(index);
//                 startTimer();
//             });
//         });

//         setActiveItem(0);
//         startTimer();
//     };

//     initializeAdvantageSection("#makerspaceAdvantage");
//     initializeAdvantageSection("#aiMagicAdvantage");
// });

// Interdisciplinary module tabs
document.addEventListener("DOMContentLoaded", () => {
    const tabContainer = document.getElementById("pills-tab");
    const scroller = document.querySelector(".module-tabs");

    if (!tabContainer || !scroller) return;

    const tabButtons = tabContainer.querySelectorAll(".nav-link");
    const totalTabs = tabButtons.length;

    if (!totalTabs || !window.bootstrap?.Tab) return;

    let currentIndex = 0;
    let tabInterval;

    function switchTab() {
        const nextIndex = (currentIndex + 1) % totalTabs;
        const nextButton = tabButtons[nextIndex];

        if (!nextButton) return;

        const nextTab = new bootstrap.Tab(nextButton);
        nextTab.show();

        if ((nextIndex + 1) % 6 === 0 || nextIndex === 0) {
            scroller.scrollTo({
                left: nextIndex === 0 ? 0 : nextButton.offsetLeft,
                behavior: "smooth"
            });
        }

        currentIndex = nextIndex;
    }

    function startAutoSwitch() {
        clearInterval(tabInterval);
        tabInterval = setInterval(switchTab, 3000);
    }

    function stopAutoSwitch() {
        clearInterval(tabInterval);
    }

    startAutoSwitch();

    tabButtons.forEach((button, index) => {
        button.addEventListener("click", stopAutoSwitch);

        button.addEventListener("shown.bs.tab", () => {
            currentIndex = index;
        });
    });
});
