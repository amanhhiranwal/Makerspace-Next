    document.addEventListener("DOMContentLoaded", () => {
        const headerHeight = document.querySelector(".top-strip").offsetHeight +
            document.querySelector(".navbar").offsetHeight;
        document.querySelector(".hero-section").style.marginTop = headerHeight + "px";
    });
