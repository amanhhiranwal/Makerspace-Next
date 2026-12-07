  document.addEventListener("DOMContentLoaded", () => {
      const headerHeight = document.querySelector(".top-strip").offsetHeight +
          document.querySelector(".navbar").offsetHeight;
      document.querySelector(".vision-section").style.marginTop = headerHeight + "px";
  });

  // Team Section: Sahil, Gargi (col-2) & Yatharth (col-4)
  function updateTeamParallax() {
      const col2 = document.querySelector(".team-col-2");
      const col4 = document.querySelector(".team-col-4");
      if (!col2 && !col4) return;

      if (window.innerWidth < 992) {
          if (col2) col2.style.transform = "";
          if (col4) col4.style.transform = "";
          return;
      }

      const teamSection = document.querySelector(".team-section");
      if (!teamSection) return;

      const rect = teamSection.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Start rising once section is in view; finish over a short scroll
      // Figma: modest rise — ends only slightly above Payal/Kalam
      const startAt = windowHeight * 0.22;
      const distance = Math.min(320, windowHeight * 0.35);
      const raw = (startAt - rect.top) / distance;
      const progress = Math.min(Math.max(raw, 0), 1);

      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);

      // CSS margin-top: 100px (initial lower).
      // Travel 140px → end ~40px above Payal/Kalam (subtle, matches Figma)
      const shiftUp = eased * 140;

      if (col2) col2.style.transform = `translate3d(0, -${shiftUp}px, 0)`;
      if (col4) col4.style.transform = `translate3d(0, -${shiftUp}px, 0)`;
  }

  let teamParallaxTicking = false;
  function requestTeamParallax() {
      if (teamParallaxTicking) return;
      teamParallaxTicking = true;
      window.requestAnimationFrame(() => {
          updateTeamParallax();
          teamParallaxTicking = false;
      });
  }

  window.addEventListener("scroll", requestTeamParallax, { passive: true });
  window.addEventListener("resize", requestTeamParallax, { passive: true });
  document.addEventListener("DOMContentLoaded", updateTeamParallax);

  document.addEventListener("DOMContentLoaded", () => {
      const dots = document.querySelectorAll(".map-container .dot");
      const cards = document.querySelectorAll(".map-shell .country-info");
      const mapSvg = document.querySelector(".map-container svg.map-world");
      if (!dots.length) return;

      // Country paint regions in world-map.svg viewBox (840×471)
      const regions = {
          usa: [
              { x0: 100, x1: 251, y0: 165, y1: 246 },
              { x0: 2, x1: 145, y0: 40, y1: 145 },
          ],
          uae: [{ x0: 500, x1: 548, y0: 244, y1: 255 }],
        india: [
            { x0: 565, x1: 630, y0: 215, y1: 265 },
            { x0: 550, x1: 625, y0: 245, y1: 295 },
            { x0: 565, x1: 610, y0: 285, y1: 325 },
            { x0: 575, x1: 600, y0: 320, y1: 350 }
        ],
          singapore: [{ x0: 636, x1: 652, y0: 288, y1: 320 }],
      };

      const maxArea = {
          usa: 50000,
          uae: 600,
          india: 20000,
          singapore: 1000,
      };

      const pathIndex = [];
      if (mapSvg) {
          mapSvg.querySelectorAll("path").forEach((path) => {
              try {
                  const b = path.getBBox();
                  if (!b.width && !b.height) return;
                  pathIndex.push({
                      path,
                      x: b.x,
                      y: b.y,
                      w: b.width,
                      h: b.height,
                      cx: b.x + b.width / 2,
                      cy: b.y + b.height / 2,
                      area: b.width * b.height,
                  });
              } catch (e) {
                  /* ignore invalid bbox */
              }
          });
      }

      const overlapRatio = (item, box) => {
          const ix0 = Math.max(item.x, box.x0);
          const iy0 = Math.max(item.y, box.y0);
          const ix1 = Math.min(item.x + item.w, box.x1);
          const iy1 = Math.min(item.y + item.h, box.y1);
          if (ix1 <= ix0 || iy1 <= iy0) return 0;
          return ((ix1 - ix0) * (iy1 - iy0)) / (item.area || 1);
      };

      const matchesCountry = (item, boxes) =>
          boxes.some((box) => {
              const inside =
                  item.cx >= box.x0 &&
                  item.cx <= box.x1 &&
                  item.cy >= box.y0 &&
                  item.cy <= box.y1;
              if (!inside) return false;
              const minOverlap = item.area < 50 ? 0.35 : 0.5;
              return overlapRatio(item, box) >= minOverlap;
          });

      const tones = {
          usa: { fill: "#FC3E33", opacity: "0.5" },
          uae: { fill: "#5679FD", opacity: "0.5" },
          india: { fill: "#56C623", opacity: "0.45" },
          singapore: { fill: "#848484", opacity: "0.65" },
      };

      let pinnedCountry = null;

      const clearMapHover = () => {
          cards.forEach((card) => card.classList.remove("active"));
          dots.forEach((dot) => dot.classList.remove("is-active"));
          pathIndex.forEach(({ path }) => {
              path.classList.remove("is-lit");
              path.removeAttribute("data-tone");
              path.style.removeProperty("fill");
              path.style.removeProperty("fill-opacity");
              path.setAttribute("fill", "#131313");
              path.setAttribute("fill-opacity", "0.1");
          });
      };

      const lightCountry = (country) => {
          const boxes = regions[country];
          const tone = tones[country];
          if (!boxes || !tone) return;
          const areaCap = maxArea[country] ?? 50000;
          pathIndex.forEach((item) => {
              if (item.area > areaCap) return;
              if (!matchesCountry(item, boxes)) return;
              item.path.classList.add("is-lit");
              item.path.setAttribute("data-tone", country);
              item.path.setAttribute("fill", tone.fill);
              item.path.setAttribute("fill-opacity", tone.opacity);
              item.path.style.setProperty("fill", tone.fill, "important");
              item.path.style.setProperty("fill-opacity", tone.opacity, "important");
          });
      };

      const activateCountry = (country) => {
          clearMapHover();
          if (!country) return;
          const target = document.getElementById(country);
          if (target) target.classList.add("active");
          const activeDot = document.querySelector(
              `.map-container .dot[data-country="${country}"]`
          );
          if (activeDot) activeDot.classList.add("is-active");
          lightCountry(country);
      };

      dots.forEach((dot) => {
          const country = dot.getAttribute("data-country");

          dot.addEventListener("mouseenter", () => {
              activateCountry(country);
          });

          dot.addEventListener("mouseleave", () => {
              if (pinnedCountry) activateCountry(pinnedCountry);
              else clearMapHover();
          });

          dot.addEventListener("click", (e) => {
              e.stopPropagation();
              pinnedCountry = pinnedCountry === country ? null : country;
              if (pinnedCountry) activateCountry(pinnedCountry);
              else clearMapHover();
          });

          dot.addEventListener("keydown", (e) => {
              if (e.key !== "Enter" && e.key !== " ") return;
              e.preventDefault();
              pinnedCountry = pinnedCountry === country ? null : country;
              if (pinnedCountry) activateCountry(pinnedCountry);
              else clearMapHover();
          });
      });

      document.addEventListener("click", () => {
          if (!pinnedCountry) return;
          pinnedCountry = null;
          clearMapHover();
      });
  });




document.addEventListener("DOMContentLoaded", () => {
  const steps = document.querySelectorAll(".timeline-step");
  const bar = document.querySelector(".timeline-vertical-bar");
  const container = document.querySelector(".growth-timeline");
  const colors = ["#56C623", "#5679FD", "#FC3E33"];
  let activeStep = null;
  let carouselInterval = null;

  const activeDot = document.createElement("div");
  activeDot.classList.add("timeline-active-dot");
  if (bar) bar.appendChild(activeDot);

  function moveActiveDot(isScrolling = false) {
    if (!bar || !activeStep) return;
    const dot = activeStep.querySelector(".timeline-dot");
    if (!dot) return;

    const containerTop = container.getBoundingClientRect().top + window.scrollY;
    const barTop = parseFloat(bar.style.top) || 0;
    const barHeight = parseFloat(bar.style.height) || 0;

    let dotCenter =
      (dot.getBoundingClientRect().top + window.scrollY) -
      containerTop +
      dot.offsetHeight / 2 -
      barTop;

    // ✅ Clamp dotCenter within bar
    dotCenter = Math.max(0, Math.min(dotCenter, barHeight));

    activeDot.style.top = dotCenter + "px";
    const idx = [...steps].indexOf(activeStep);
    const color = colors[idx % colors.length];
    activeDot.style.background = color;
    activeDot.style.color = color;

    if (isScrolling) {
      activeDot.style.boxShadow = `0 0 0 4px ${color}55`;
    } else {
      activeDot.style.boxShadow = `0 0 0 5px ${color}40`;
    }
  }

  function startCarouselFor(step) {
    if (carouselInterval) clearInterval(carouselInterval);

    const carousel = step.querySelector(".carousel");
    if (!carousel) return;

    const items = carousel.querySelectorAll("img");
    let current = 0;

    function update(index) {
      items.forEach((item, i) => {
        const isActive = i === index;
        item.classList.toggle("timeline-img-main", isActive);
        item.classList.toggle("active", isActive);
        item.classList.toggle("timeline-img-side", !isActive);
        item.style.order = "";
      });
    }

    update(current);

    carouselInterval = setInterval(() => {
      current = (current + 1) % items.length;
      update(current);
    }, 2200);
  }

  function highlightStep(step, isScrolling = false) {
    if (step && step !== activeStep) {
      steps.forEach(s => s.classList.remove("active"));
      step.classList.add("active");
      activeStep = step;
      moveActiveDot(isScrolling);
      startCarouselFor(step);
    } else {
      moveActiveDot(isScrolling);
    }
  }

  function getClosestStep() {
    const viewportCenter = window.innerHeight / 2;
    let closest = null;
    let minDist = Infinity;

    steps.forEach(step => {
      const rect = step.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const dist = Math.abs(center - viewportCenter);

      if (dist < minDist) {
        minDist = dist;
        closest = step;
      }
    });

    return { closest, distance: minDist };
  }

  function setBarPosition() {
    if (!steps.length || !bar) return;

    const firstDot = steps[0].querySelector(".timeline-dot");
    const lastDot = steps[steps.length - 1].querySelector(".timeline-dot");

    if (firstDot && lastDot) {
      const containerRect = container.getBoundingClientRect();
      const containerTop = containerRect.top + window.scrollY;
      const firstRect = firstDot.getBoundingClientRect();
      const lastRect = lastDot.getBoundingClientRect();

      const barTop =
        firstRect.top + window.scrollY - containerTop + firstDot.offsetHeight / 2;
      const barBottom =
        lastRect.top + window.scrollY - containerTop + lastDot.offsetHeight / 2;

      // Align the vertical line to the actual year/dot column (Figma)
      const barLeft = firstRect.left + firstRect.width / 2 - containerRect.left;
      bar.style.left = barLeft + "px";
      bar.style.top = barTop + "px";
      bar.style.height = Math.max(0, barBottom - barTop) + "px";
    }
  }

  // ---------------- Init ----------------
  if (steps.length) {
    setBarPosition();
    highlightStep(steps[0]);

    let scrollTimeout;
    window.addEventListener("scroll", () => {
      const rect = container.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;

      const { closest } = getClosestStep();
      highlightStep(closest, true); // while scrolling -> no ring

      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        highlightStep(closest, false); // after scroll stops -> add ring
      }, 150);
    });

    window.addEventListener("resize", () => {
      setBarPosition();
      moveActiveDot();
    });
  }
});



