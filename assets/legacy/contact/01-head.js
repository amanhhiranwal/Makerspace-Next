    document.addEventListener("DOMContentLoaded", () => {
        const headerHeight = document.querySelector(".top-strip").offsetHeight +
            document.querySelector(".navbar").offsetHeight;
        document.querySelector(".Get-in-section").style.marginTop = headerHeight + "px";
    });
