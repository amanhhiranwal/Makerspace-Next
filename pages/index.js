import Layout from "@/components/layout/Layout";
import PageTitle from "@/components/home/PageTitle";
import CarouselContainer from "@/components/home/CarouselContainer";
import StatsSection from "@/components/home/StatsSection";
import MastersSection from "@/components/home/MastersSection";
import InnovationModules from "@/components/sections/innovation-modules/InnovationModules";
import InnovationModulesMobile from "@/components/sections/innovation-modules/InnovationModulesMobile";
import MastersConnectSection from "@/components/home/MastersConnectSection";
import MasterConnectMobileSection from "@/components/home/MasterConnectMobileSection";
import SoftwareSection from "@/components/sections/SoftwareSection";
import NewsInsightsSection from "@/components/home/NewsInsightsSection";
import VideoTestimonials from "@/components/sections/testimonials/VideoTestimonials";
import Modal from "@/components/home/Modal";
import ClientsSection from "@/components/home/ClientsSection";
import FaqSection from "@/components/sections/FaqSection";
import { homeFaqs } from "@/data/faqs";
import { getClientLogos } from "@/lib/client-logos";
import { headStart, head, after, mainStyles, scripts } from "@/components/home/page";

export default function HomePage({ clientLogos }) {
  return (
    <Layout
      path="/"
      title="Makerspace Masters | Premium Innovation Labs & Learning Spaces"
      description="Complete lab setup for schools,Colleges & Institutions. STEM, Robotics, AI, Composite & Innovation Labs. NEP 2020 aligned. Free demo"
      headStart={headStart}
      head={head}
      after={after}
      scripts={scripts}
    >
      <PageTitle />
      {/* Add spacing if navbar is fixed */}
      <CarouselContainer />
      <StatsSection />
      <MastersSection />
      <InnovationModules />
      <InnovationModulesMobile />
      <MastersConnectSection />
      <MasterConnectMobileSection />
      <SoftwareSection inner />
      <NewsInsightsSection />
      <VideoTestimonials />
      {/* Video Modal */}
      <Modal />
      {mainStyles[0]}
      <ClientsSection clientLogos={clientLogos} />
      {/* FAQ Section */}
      <FaqSection tabs={homeFaqs} columnClassName="col-9" />
      {mainStyles[1]}
      {mainStyles[2]}
      {/* Initialize Swiper */}
    </Layout>
  );
}

export function getStaticProps() {
  return { props: { clientLogos: getClientLogos() } };
}
