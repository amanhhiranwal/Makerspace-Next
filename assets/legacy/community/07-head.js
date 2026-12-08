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
