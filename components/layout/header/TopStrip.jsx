/** Strip above the navbar; the page script rotates the highlighted word. */

import '@/assets/css/layout/top-strip.css'

export default function TopStrip() {
  return (
    <div className="top-strip container-fluid text-white d-flex justify-content-center align-items-center py-1 small worksans">
      A creative ecosystem for&nbsp;{" "}
      <span className="rotating-wrapper">
        <span id="rotating-word" className="top-rotating-word">
          learners
        </span>
      </span>
    </div>
  );
}
