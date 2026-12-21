import Layout from "@/components/layout/Layout";
import PageHero from "@/components/sections/PageHero";
import EnquiryButton from "@/components/ui/EnquiryButton";
import VisionSlide from "@/components/masters/VisionSlide";
import VisionSlide2 from "@/components/masters/VisionSlide2";
import MakerspaceInteractiveSection from "@/components/masters/MakerspaceInteractiveSection";
import AdvantageTabs from "@/components/sections/AdvantageTabs";
import { mastersAdvantage } from "@/data/advantages";
import InterdisciplinaryModules from "@/components/sections/innovation-modules/InterdisciplinaryModules";
import SoftwareSection from "@/components/sections/SoftwareSection/SoftwareSection";
import ExperienceConnectSection from "@/components/shared/ExperienceConnectSection";
import PricingPlans from "@/components/sections/PricingPlans";
import { mastersPlans } from "@/data/pricing-plans";
import ClassroomsSection from "@/components/sections/ClassroomsSection";
import { mastersClassrooms } from "@/data/classrooms";
import TestimonialCard from "@/components/sections/testimonials/TestimonialCard";
import { headStart, head, after, mainStyles, scripts } from "@/components/masters/page";

export default function MastersPage() {
  return (
    <Layout
      path="/makerspace-masters"
      title="Makerspace Masters | Turnkey STEM & Robotics Labs for K-12 Schools"
      description="Makerspace Masters delivers end-to-end lab solutions for K12 schools: STEM, Robotics, AI, Composite, Mechatronics & Innovation Labs. NEP 2020 aligned. Free demo!"
      headStart={headStart}
      head={head}
      after={after}
      scripts={scripts}
    >
      <PageHero
        image="/images/makerspace/master.webp"
        title="Makerspace Masters"
        subtitle="Future-ready & Innovation-driven learning."
      >
        <EnquiryButton>Join the Makerspace Masters Network</EnquiryButton>
      </PageHero>
      {/* Vision Video */}
      {/* Slide 1 */}
      {/* Slide 2 */}
      {/* Slide 3 */}
      <VisionSlide />
      {/* Outro Container */}
      <VisionSlide2 />
      <MakerspaceInteractiveSection />
      <AdvantageTabs {...mastersAdvantage} />
      <InterdisciplinaryModules />
      <SoftwareSection />
      <ExperienceConnectSection />
      <PricingPlans plans={mastersPlans} spacing="roomy" />
      <ClassroomsSection {...mastersClassrooms} />
      <TestimonialCard />
    </Layout>
  );
}
