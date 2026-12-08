    document.addEventListener("DOMContentLoaded", function() {

        const imageElement = document.querySelector(".experience-image-wrapper img");
        const titleElement = document.querySelector(".experience-item-title");
        const descElement = document.querySelector(".experience-item-desc");
        const tagsElement = document.querySelector(".experience-item-tags")
        const tabContainer = document.querySelector(".experience-tab-container");
        const buttons = document.querySelectorAll(".outer-tab-arena button");
        const toolsIconsContainer = document.querySelector(".tools-icons-container");


        // function updateExperienceContent(key) {
        //     const data = window.experienceSectionData.find(item => item.key === key);
        //     if (!data) return;
        //     imageElement.classList.add("fade-out");
        //     titleElement.classList.add("fade-out");
        //     descElement.classList.add("fade-out");
        //     document.querySelector(".experience-connect-grid").style.backgroundColor = data.bgColor;

        //     setTimeout(() => {
        //         imageElement.src = data.image;
        //         titleElement.textContent = data.title;
        //         descElement.textContent = data.description;
        //         tagsElement.innerHTML = data.tags.map(tag => `<h6>${tag}</h6>`).join("");


        //         toolsIconsContainer.innerHTML = "";

        //         data.icons.forEach(iconUrl => {
        //             const img = document.createElement("img");
        //             img.src = iconUrl;
        //             img.className = "tool-icon";
        //             toolsIconsContainer.appendChild(img);
        //         });

        //         //   tabContainer.innerHTML = "";
        //         //   data.tabs.forEach(tab => {
        //         //     const div = document.createElement("div");
        //         //     div.className = "experience-tab-content";
        //         //     div.innerHTML = `<span><img src='images/makerspace/icons/icon.png' alt="icon"></span>
        //         //      <span class="tab-point">${tab}</span>`;

        //         //     tabContainer.appendChild(div);
        //         //   });

        //         imageElement.classList.remove("fade-out");
        //         titleElement.classList.remove("fade-out");
        //         descElement.classList.remove("fade-out");

        //         imageElement.classList.add("fade-in");
        //         titleElement.classList.add("fade-in");
        //         descElement.classList.add("fade-in");

        //         setTimeout(() => {
        //             imageElement.classList.remove("fade-in");
        //             titleElement.classList.remove("fade-in");
        //             descElement.classList.remove("fade-in");
        //         }, 400);
        //     }, 200);
        // }

        function updateExperienceContent(key) {
            const data = window.experienceSectionData.find(item => item.key === key);
            if (!data) return;

            const grid = document.querySelector(".experience-connect-grid");
            const cardsWrapper = document.querySelector(".grade-cards-wrapper");

            grid.style.backgroundColor = data.bgColor;

            cardsWrapper.innerHTML = data.grades.map(g => `
        <div class="col-12 col-md-4">
            <div class="grade-card">
                <h5 class="fw-bold mb-1">${g.grade}</h5>
                <p class="text-muted mb-3" style="font-size:0.9rem;">${g.subtitle}</p>
                <ul class="grade-point-list">
                    ${g.points.map(p => `<li>${p}</li>`).join("")}
                </ul>
            </div>
        </div>
    `).join("");
        }

        buttons.forEach(button => {
            button.addEventListener("click", () => {
                const selectedKey = button.textContent.trim();
                const newdata = window.experienceSectionData.find(item => item.key ===
                    selectedKey);

                buttons.forEach(btn => {
                    btn.classList.remove("active");
                    btn.parentElement.classList.remove("active");
                    // btn.parentElement.style.backgroundColor = "transparent";

                });

                button.classList.add("active");

                const parentSpan = button.parentElement;
                parentSpan.classList.add("active");

                // parentSpan.style.backgroundColor = newdata.spanColor;

                const section = document.querySelector(".experience-connect-section");
                section.style.setProperty('--active-tab-bg-color', newdata.spanColor);


                updateExperienceContent(selectedKey);
            });
        });


        updateExperienceContent("Work with Life Forms");
    });
