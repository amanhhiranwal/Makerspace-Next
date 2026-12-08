                document.addEventListener("DOMContentLoaded", () => {
                    const boxes = document.querySelectorAll(".option-box-bg");
                    const mainImage = document.getElementById("mainImage-bg");

                    if (!boxes.length || !mainImage) return;

                    boxes.forEach(box => {
                        box.addEventListener("mouseenter", function() {
                            mainImage.src = this.dataset.img;
                            boxes.forEach(b => b.classList.remove("active"));
                            this.classList.add("active");
                        });
                    });
                });
