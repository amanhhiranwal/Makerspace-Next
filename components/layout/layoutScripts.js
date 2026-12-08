import { asset } from "@/lib/assets";

/** Scripts from the shared navbar partial (common/navbar.blade.php). */
export const headerScripts = [
  { src: asset("legacy/layout/01-header.js") },
  { src: asset("legacy/layout/02-header.js") },
];

/** Scripts from the shared footer partial (common/footer.blade.php). */
export const footerScripts = [
  { src: asset("legacy/layout/03-footer.js") },
  { src: asset("legacy/layout/04-footer.js") },
  { src: asset("legacy/layout/05-footer.js") },
  { src: asset("legacy/layout/06-footer.js") },
];

/** CDN libraries (common/scripts.blade.php). */
export const cdnScripts = [
  { src: "https://ajax.googleapis.com/ajax/libs/jquery/3.7.1/jquery.min.js" },
  { src: "https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js" },
  { src: "https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js" },
  { src: "https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js" },
  { src: "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js" },
  { src: "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js" },
  { src: "https://cdnjs.cloudflare.com/ajax/libs/waypoints/4.0.1/noframework.waypoints.min.js" },
  { src: "https://unpkg.com/@studio-freight/lenis" },
  { src: "https://unpkg.com/aos@2.3.1/dist/aos.js" },
];
