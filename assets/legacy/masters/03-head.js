    document.addEventListener('DOMContentLoaded', () => {
     const cards = document.querySelectorAll('.col-md-3');
const modal = document.querySelector('#cardModal');

// This script only runs on pages containing the card modal.
if (!modal) return;

const modalTitle = modal.querySelector('#modal-title');
const modalDescription = modal.querySelector('#modal-description');
const closeBtn = modal.querySelector('.modal-close');
// const modalCards = modal.querySelector('.modal-cards');

if (!modalTitle || !modalDescription || !closeBtn || !modalCards) return;
        const cardData = {
            "Hands-On Learning": {
                title: "Hands-On Learning",
                description: "Students engage directly with tools and materials through project-based experimentation.",
                features: [{
                        heading: "Project Workshops",
                        sub: "Build real projects"
                    },
                    {
                        heading: "Prototyping Challenges",
                        sub: "Test bold ideas"
                    },
                    {
                        heading: "Iterative Experimentation",
                        sub: "Learn by refining"
                    }
                ]
            },
            "Skills for Tomorrow": {
                title: "Skills for Tomorrow",
                description: "Cultivating critical thinking and technical skills essential for tomorrow’s careers.",
                features: [{
                        heading: "Design Thinking",
                        sub: "Creative problem-solving"
                    },
                    {
                        heading: "Coding & Robotics",
                        sub: "Tech fluency"
                    },
                    {
                        heading: "Problem-Solving Exercises",
                        sub: "Sharpen logic"
                    }
                ]
            },
            "Interlinked Spaces": {
                title: "Interlinked Spaces",
                description: "Flexible zones that encourage collaboration, creativity, and cross-disciplinary exploration.",
                features: [{
                        heading: "Open Studios",
                        sub: "Collaborative environments"
                    },
                    {
                        heading: "Resource Zones",
                        sub: "Access tools & materials"
                    },
                    {
                        heading: "Multi-Disciplinary Labs",
                        sub: "Blend ideas across fields"
                    }
                ]
            },
            "Outcome-Driven Impact": {
                title: "Outcome-Driven Impact",
                description: "Measurable results through real-world projects, skill assessments, and student showcases.",
                features: [{
                        heading: "Skill Assessments",
                        sub: "Track progress"
                    },
                    {
                        heading: "Project Showcases",
                        sub: "Share solutions"
                    },
                    {
                        heading: "Portfolio Building",
                        sub: "Demonstrate abilities"
                    }
                ]
            }
        };


        cards.forEach(card => {
            card.addEventListener('click', (e) => {
                const titleElem = card.querySelector('.card-title');
                if (!titleElem) return;
                const title = titleElem.innerText;
                const data = cardData[title];
                if (!data) return;

                modalTitle.innerText = data.title;
                modalDescription.innerText = data.description;

                // Build features HTML
                const modalCards = modal.querySelector('.modal-cards');
                modalCards.innerHTML = data.features.map(feature => `
            <div class="modal-card">
                <h5>${feature.heading}</h5>
                <p>${feature.sub}</p>
            </div>
        `).join('');

                modal.style.display = 'flex';
            });
        });


        closeBtn.addEventListener('click', () => modal.style.display = 'none');

        window.addEventListener('click', (e) => {
            if (modal.style.display === 'flex' && !modal.contains(e.target) && !e.target.closest(
                    '.col-md-3')) {
                modal.style.display = 'none';
            }
        });
    });
