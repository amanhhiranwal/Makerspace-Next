
document.addEventListener("DOMContentLoaded", () => {
  const topStrip = document.querySelector(".top-strip");
  const navbar = document.querySelector(".navbar");

  if (!topStrip || !navbar) return;

  const headerHeight =
    topStrip.offsetHeight + navbar.offsetHeight;

  // Push hero section (your existing logic)
  const hero = document.querySelector(".hero-section");
  if (hero) {
    hero.style.marginTop = headerHeight + "px";
  }
  const hashTagScroller = function () {
  if (window.location.hash) {
    const target = document.querySelector(window.location.hash);
    if (target) {
      setTimeout(() => {
        const y =
          target.getBoundingClientRect().top +
          window.pageYOffset -
          headerHeight -
          10; // small gap

        window.scrollTo({ top: y, behavior: "smooth" });
      }, 300);
    }
  }
};

  // FIX anchor scroll AFTER layout settles
  hashTagScroller();
  window.addEventListener('hashchange', function () {
    hashTagScroller();
  });
  
});

