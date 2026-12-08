        document.addEventListener("DOMContentLoaded", () => {
            const headerHeight = document.querySelector(".top-strip").offsetHeight +
                document.querySelector(".navbar").offsetHeight;
            document.querySelector(".video-section").style.marginTop = headerHeight + "px";
        });
