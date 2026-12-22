/** Strip above the navbar; the page script rotates the highlighted word. */

import '@/assets/css/layout/top-strip.css'

export default function TopStrip() {
  return (
    <div className="top-strip text-white d-flex align-items-center py-1 small worksans">
      <div className="navbar-alignment text-center">
        A creative ecosystem for{" "}
        <span className="rotating-wrapper">
          <span id="rotating-word" className="top-rotating-word">
            learners
          </span>
        </span>
      </div>
    </div>
  );
}