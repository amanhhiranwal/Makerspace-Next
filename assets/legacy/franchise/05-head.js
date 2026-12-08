    document.addEventListener("DOMContentLoaded", () => {
        const boxes = document.querySelectorAll(".option-box");
        const mainImage = document.getElementById("mainImage");

        if (!boxes.length || !mainImage) return;

        boxes.forEach(box => {
            box.addEventListener("mouseenter", function() {
                mainImage.src = this.dataset.img;
                boxes.forEach(b => b.classList.remove("active"));
                this.classList.add("active");
            });
        });
    });
