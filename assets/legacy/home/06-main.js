window.addEventListener("load", function () {
    const video = document.getElementById("video1");

    if (video) {
        video.play().catch((error) => {
            console.warn("Video autoplay was prevented:", error);
        });
    }
});