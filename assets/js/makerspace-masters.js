  document.addEventListener("DOMContentLoaded", () => {
      const headerHeight = document.querySelector(".top-strip").offsetHeight +
          document.querySelector(".navbar").offsetHeight;
      document.querySelector(".hero-section").style.marginTop = headerHeight + "px";
  });

  const slides = document.querySelectorAll(".vision-slide:not(.outro-slide)"); // real slides
  const outroSlide = document.querySelector(".outro-slide"); // single outro container
  const outroText = outroSlide.querySelector("h3");

  // Outro messages for each slide
  const outroMessages = [
      "Curiosity",
      "Innovation",
      "Learning"
  ];

  let currentIndex = 0;

  function showSlide(index) {
      slides.forEach((slide, i) => slide.classList.remove("active"));
      outroSlide.classList.remove("active"); // hide outro
      slides[index].classList.add("active");
  }

  function showOutro(index) {
      slides.forEach(slide => slide.classList.remove("active")); // hide slide
      outroText.textContent = outroMessages[index];
      outroSlide.classList.add("active"); // show outro
  }

  function nextSlide() {
      showOutro(currentIndex); // show outro for current slide
      setTimeout(() => {
          currentIndex = (currentIndex + 1) % slides.length;
          showSlide(currentIndex);
      }, 1000); // outro duration = 1s
  }

  // Start with first slide
  showSlide(currentIndex);
  setInterval(nextSlide, 4000); // total interval = 3s slide + 1s outro



  document.addEventListener('DOMContentLoaded', () => {
      // Read the slide data from the global variable created in the Blade file
      const slides = window.makerspaceSlidesData || [];

      // If there are no slides or the gallery isn't on the page, exit
      const thumbnailGallery = document.getElementById('thumbnail-gallery');
      if (slides.length === 0 || !thumbnailGallery) {
          return;
      }

      // Get DOM elements
      const mainImage = document.getElementById('main-image');
      const contentTitle = document.getElementById('content-title');
      const contentDescription = document.getElementById('content-description');
      if (!mainImage || !contentTitle || !contentDescription || !contentTextColumn) {
    return;
}
      const contentTextColumn = document.querySelector('.content-text-column'); // Target the text container

      let currentIndex = 0;
      let slideInterval; // To hold the interval ID

      // Function to update the main content
      const updateContent = (index) => {
          // Check if index is valid
          if (index < 0 || index >= slides.length) {
              return;
          }

          const slide = slides[index];
          currentIndex = index; // Keep track of the current index

          // 1. Start the fade-out effect
          mainImage.classList.add('is-transparent');
          contentTextColumn.classList.add('is-transparent');

          // 2. Wait for the fade-out transition to finish before updating content
          setTimeout(() => {
              mainImage.src = slide.mainImage;
              mainImage.alt = `Main image for ${slide.title}`;
              contentTitle.textContent = slide.title;
              contentDescription.textContent = slide.description;

              // 3. Start the fade-in effect after content has been updated
              mainImage.classList.remove('is-transparent');
              contentTextColumn.classList.remove('is-transparent');
          }, 400); // This duration should match the CSS transition time

          // Update active state for thumbnails
          const thumbnails = thumbnailGallery.querySelectorAll('.thumbnail-container');
          thumbnails.forEach((thumb, i) => {
              thumb.classList.toggle('active-thumbnail', i === index);
          });
      };

      // Function to start the automatic slide show
      const startSlideshow = () => {
          // Clear any existing interval to prevent duplicates
          clearInterval(slideInterval);
          slideInterval = setInterval(() => {
              // Calculate the index of the next slide
              const nextIndex = (currentIndex + 1) % slides.length;
              updateContent(nextIndex);
          }, 3000); // Change slide every 3 seconds
      };

      const pauseSlideshow = () => {
          clearInterval(slideInterval);
      };

      // Generate thumbnails and add event listeners
      slides.forEach((slide, index) => {
          const thumbContainer = document.createElement('div');
          thumbContainer.className = 'thumbnail-container';

          const thumbImage = document.createElement('img');
          thumbImage.src = slide.thumbnail;
          thumbImage.alt = `Thumbnail for ${slide.title}`;

          thumbContainer.appendChild(thumbImage);

          thumbContainer.addEventListener('click', () => {
              if (currentIndex !== index) { // Only update if a different thumbnail is clicked
                  clearInterval(slideInterval); // Stop the auto-play on user click
                  updateContent(index);
              }
          });

          thumbnailGallery.appendChild(thumbContainer);
      });

      thumbnailGallery.addEventListener('mouseenter', pauseSlideshow);

      thumbnailGallery.addEventListener('mouseleave', startSlideshow);


      // Set the initial state on page load and start the slideshow
      updateContent(0);
      startSlideshow();
  });


//   document.addEventListener('DOMContentLoaded', () => {
//       const advantageNav = document.querySelector('.advantage-nav');

//       // If the advantage section isn't on the page, don't run the script
//       if (!advantageNav) {
//           return;
//       }

//       const navItems = advantageNav.querySelectorAll('.advantage-nav-item');
//       const advantageImage = document.querySelector('.advantage-image');
//       let currentIndex = 0;
//       let intervalId;

//       // Data for the images is now read from the Blade template
//       const advantageData = window.advantageSectionData || [];

//       const setActiveItem = (index) => {
//           // Guard against missing data
//           if (!advantageData[index]) return;

//           navItems.forEach((item, i) => {
//               item.classList.remove('active');
//               if (i === index) {
//                   item.classList.add('active');
//               }
//           });

//           // Update the main image with a smoother fade transition
//           if (advantageImage) {
//               // 1. Start fading the image out
//               advantageImage.style.opacity = '0';

//               // 2. Wait for the fade-out to finish, then change the source
//               setTimeout(() => {
//                   advantageImage.src = advantageData[index].image;
//                   // 3. Fade the new image back in
//                   advantageImage.style.opacity = '1';
//               }, 600); // This duration should match the CSS transition time
//           }
//       };

//       const startAutoPlay = () => {
//           clearInterval(intervalId); // Clear previous interval
//           intervalId = setInterval(() => {
//               currentIndex = (currentIndex + 1) % navItems.length;
//               setActiveItem(currentIndex);
//           }, 5000); // 3 seconds
//       };

//       navItems.forEach((item, index) => {
//           item.addEventListener('click', () => {
//               clearInterval(intervalId); // Stop the autoplay on click
//               currentIndex = index;
//               setActiveItem(currentIndex);
//           });
//       });

//       // Initial setup
//       if (navItems.length > 0) {
//           setActiveItem(0);
//           startAutoPlay();
//       }
//   });



  // experience connect section

  document.addEventListener("DOMContentLoaded", function () {

      const imageElement = document.querySelector(".experience-image-wrapper img");
      const titleElement = document.querySelector(".experience-item-title");
      const descElement = document.querySelector(".experience-item-desc");
      const tabContainer = document.querySelector(".experience-tab-container");
      const buttons = document.querySelectorAll(".outer-tab button");


      function updateExperienceContent(key) {
          const data = (window.experienceSectionData || []).find(item => item.key === key);

if (
    !data ||
    !imageElement ||
    !titleElement ||
    !descElement ||
    !tabContainer
) return;
          imageElement.classList.add("fade-out");
          titleElement.classList.add("fade-out");
          descElement.classList.add("fade-out");
          document.querySelector(".experience-connect-grid").style.backgroundColor = data.bgColor;

          setTimeout(() => {
              imageElement.src = data.image;
              titleElement.textContent = data.title;
              descElement.textContent = data.description;

              tabContainer.innerHTML = "";
              data.tabs.forEach(tab => {
                  const div = document.createElement("div");
                  div.className = "experience-tab-content";
                  div.innerHTML = `<span><img src='images/makerspace/icons/icon.png' alt="icon"></span>
         <span class="tab-point">${tab}</span>`;

                  tabContainer.appendChild(div);
              });

              imageElement.classList.remove("fade-out");
              titleElement.classList.remove("fade-out");
              descElement.classList.remove("fade-out");

              imageElement.classList.add("fade-in");
              titleElement.classList.add("fade-in");
              descElement.classList.add("fade-in");

              setTimeout(() => {
                  imageElement.classList.remove("fade-in");
                  titleElement.classList.remove("fade-in");
                  descElement.classList.remove("fade-in");
              }, 400);
          }, 200);
      }

      buttons.forEach(button => {
          button.addEventListener("click", () => {
              const selectedKey = button.textContent.trim();
              const newdata = window.experienceSectionData.find(item => item.key === selectedKey);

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


      updateExperienceContent("Learn");
  });


  // ai section

//   document.addEventListener('DOMContentLoaded', () => {

//       const initializeAdvantageSection = (containerSelector) => {
//           const container = document.querySelector(containerSelector);
//           if (!container) {
//               return;
//           }

//           const navItems = container.querySelectorAll('.advantage-nav-item');
//           const mediaItems = container.querySelectorAll('.advantage-media');
//           const imageTarget = container.querySelector('.advantage-image');


//           const sectionData = window.advantageSectionData || [];

//           if (navItems.length === 0) {
//               return;
//           }

//           let currentIndex = 0;
//           let timer;
//           const DURATION = 5000;

//           const setActiveItem = (index) => {
//               currentIndex = index;

//               navItems.forEach((item, i) => {
//                   item.classList.toggle('active', i === index);
//               });

//               if (mediaItems.length > 0) {
//                   mediaItems.forEach(item => item.classList.remove('active'));
//                   const mediaId = navItems[index].getAttribute('data-video');
//                   const activeMedia = container.querySelector(`#${mediaId}`);
//                   if (activeMedia) {
//                       activeMedia.classList.add('active');
//                   }
//               }

//               if (imageTarget && sectionData[index]) {
//                   imageTarget.style.opacity = '0';
//                   setTimeout(() => {
//                       imageTarget.src = sectionData[index].image;
//                       imageTarget.style.opacity = '1';
//                   }, 300);
//               }
//           };

//           const startTimer = () => {
//               clearInterval(timer);
//               timer = setInterval(() => {
//                   const nextIndex = (currentIndex + 1) % navItems.length;
//                   setActiveItem(nextIndex);
//               }, DURATION);
//           };

//           navItems.forEach((item, index) => {
//               item.addEventListener('click', () => {
//                   setActiveItem(index);
//                   startTimer();
//               });
//           });


//           setActiveItem(0);
//           startTimer();
//       };


//       initializeAdvantageSection('#makerspaceAdvantage');
//       initializeAdvantageSection('#aiMagicAdvantage');
//   });


  // interdisciplinary module for all tabs
  document.addEventListener('DOMContentLoaded', function () {
      const tabContainer = document.getElementById('pills-tab');
      const scroller = document.querySelector('.module-tabs');
      if (!tabContainer || !scroller) return;

      const tabButtons = tabContainer.querySelectorAll('.nav-link');
      const totalTabs = tabButtons.length;
      let currentIndex = 0;
      let tabInterval;

      if (totalTabs === 0) {
          return;
      }

      function switchTab() {

          const nextIndex = (currentIndex + 1) % totalTabs;
          const nextButton = tabButtons[nextIndex];

          const nextTab = new bootstrap.Tab(nextButton);
          nextTab.show();


          if ((nextIndex + 1) % 6 === 0 || nextIndex === 0) {
              if (nextIndex === 0) {
                  scroller.scrollTo({
                      left: 0,
                      behavior: 'smooth'
                  });
              } else {
                  // const scrollLeft = nextButton.offsetLeft - (scroller.offsetWidth / 2) + (nextButton.offsetWidth / 2);
                  const scrollLeft = nextButton.offsetLeft;
                  scroller.scrollTo({
                      left: scrollLeft,
                      behavior: 'smooth'
                  });
              }
          }
          currentIndex = nextIndex;
      }

      function startAutoSwitch() {
          clearInterval(tabInterval);
          tabInterval = setInterval(switchTab, 3000);
      }

      function stopAutoSwitch() {
          clearInterval(tabInterval);
      }

      startAutoSwitch();

      tabButtons.forEach((button, index) => {

          button.addEventListener('click', () => {
              stopAutoSwitch();
          });

          button.addEventListener('shown.bs.tab', () => {
              currentIndex = index;
          });
      });
  });






  // const tabContainer = document.getElementById('pills-tab');
  // const leftBtn = document.querySelector('.left-btn');
  // const rightBtn = document.querySelector('.right-btn');

  // leftBtn.addEventListener('click', () => {
  //     tabContainer.scrollBy({ left: -150, behavior: 'smooth' });
  // });

  // rightBtn.addEventListener('click', () => {
  //     tabContainer.scrollBy({ left: 150, behavior: 'smooth' });
  // });
