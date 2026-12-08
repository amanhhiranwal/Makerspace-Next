    document.addEventListener("DOMContentLoaded", function() {
        const words = ["Prototypes.", "Projects.", "Solutions."];
        let index = 0;
        const rotatingWord = document.getElementById("rotating-footer-word");

        setInterval(() => {
            // Animate old word going up
            rotatingWord.style.animation = "fadeOutUp 0.4s ease forwards";

            setTimeout(() => {
                // Change to new word
                index = (index + 1) % words.length;
                rotatingWord.textContent = words[index];

                // Animate new word coming from bottom
                rotatingWord.style.animation = "fadeInUp 0.4s ease forwards";
            }, 600);
        }, 2000);
    });
