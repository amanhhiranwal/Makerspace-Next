import MobileSidebar from "./header/MobileSidebar";
import Navbar from "./header/Navbar";
import TopStrip from "./header/TopStrip";
import '@/assets/css/common/header.css'

/** Site header (common/navbar.blade.php). Its CSS is linked from Layout's <head>. */
export default function SiteHeader() {
  return (
    <>
      <TopStrip />
      <Navbar />
      <MobileSidebar />
    </>
  );
}
