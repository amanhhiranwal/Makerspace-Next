import Layout from "@/components/layout/Layout";
import PageHero from "@/components/sections/PageHero";
import EnquiryButton from "@/components/ui/EnquiryButton";
import MastersBehindSection from "@/components/community/MastersBehindSection";
import PowerMakersSection from "@/components/community/PowerMakersSection";
import MakerspaceInteractiveSection from "@/components/community/MakerspaceInteractiveSection";
import ExperienceCards from "@/components/sections/ExperienceCards";
import ExperienceConnectSection from "@/components/community/ExperienceConnectSection";
import ExploreCreatorInnovatorPortionSection from "@/components/community/ExploreCreatorInnovatorPortionSection";
import FeatureCards from "@/components/sections/FeatureCards";
import { communityCode } from "@/data/feature-cards";
import ClassroomsSection from "@/components/sections/ClassroomsSection";
import { communityClassrooms } from "@/data/classrooms";
import TestimonialCard from "@/components/sections/testimonials/TestimonialCard";
import { headStart, head, after, mainStyles, scripts } from "@/components/community/page";

export default function CommunityPage() {
  return (
    <Layout
      path="/makerspace-masters-community"
      title="Makerspace Masters | Home"
      description="Welcome to Makerspace Masters — your hub for creativity, innovation, and hands-on\n    learning."
      headStart={headStart}
      head={head}
      after={after}
      scripts={scripts}
    >
      <PageHero
        image="/images/community/community-bg.webp"
        overlay
        title="Masters Community"
        titleAs="h2"
        subtitle="First time ever makers around the globe"
      >
        <div className="d-flex justify-content-center align-items-center gap-3 responsive-flex">
          <EnquiryButton variant="light" className="responsive-btn">
            Join As Masters
          </EnquiryButton>{" "}
          <EnquiryButton className="responsive-btn">Join As Masters</EnquiryButton>
        </div>
      </PageHero>
      <MastersBehindSection />
      <PowerMakersSection />
      <MakerspaceInteractiveSection />
      <ExperienceCards
        title="Practical Value, Not Buzzwords"
        subtitle="Just curiosity, creation, and community"
      />
      <ExperienceConnectSection />
      <ExploreCreatorInnovatorPortionSection />
      <FeatureCards {...communityCode} innerClassName="m-auto" />
      <ClassroomsSection {...communityClassrooms} />
      <TestimonialCard cardClassName="p-0" />
    </Layout>
  );
}
