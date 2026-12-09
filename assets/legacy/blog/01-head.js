document.addEventListener("DOMContentLoaded", () => {
    const topStrip = document.querySelector(".top-strip");
    const navbar = document.querySelector(".navbar");
    const heroSection = document.querySelector(".hero-section");

    if (!topStrip || !navbar || !heroSection) {
        return;
    }

    const headerHeight = topStrip.offsetHeight + navbar.offsetHeight;
    heroSection.style.marginTop = headerHeight + "px";
});