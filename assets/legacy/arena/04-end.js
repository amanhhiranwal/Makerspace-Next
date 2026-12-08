        const boxes = document.querySelectorAll(".option-box");
        const mainImage = document.getElementById("mainImage");

        boxes.forEach(box => {
            box.addEventListener("mouseover", function() {

                // change image
                mainImage.src = this.dataset.img;

                // remove active from all
                boxes.forEach(b => b.classList.remove("active"));

                // add active to this
                this.classList.add("active");
            });
        });
