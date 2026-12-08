import Layout from "@/components/layout/Layout";
import PageHero from "@/components/sections/PageHero";
import EnquiryButton from "@/components/ui/EnquiryButton";
import AdvantageTabs from "@/components/sections/AdvantageTabs";
import { franchiseAdvantage } from "@/data/advantages";
import ExperienceConnectSection from "@/components/franchise/ExperienceConnectSection";
import HoverImageOptions from "@/components/sections/HoverImageOptions";
import { franchiseModel } from "@/data/arena-franchise";
import ExploreCreatorInnovatorPortionSection from "@/components/franchise/ExploreCreatorInnovatorPortionSection";
import RevenueHighlights from "@/components/sections/RevenueHighlights";
import HowYouEarnSection from "@/components/franchise/HowYouEarnSection";
import TestimonialCard from "@/components/sections/testimonials/TestimonialCard";
import FaqSection from "@/components/sections/FaqSection";
import { franchiseFaqs } from "@/data/faqs";
import { headStart, head, after, mainStyles, scripts } from "@/components/franchise/page";

export default function FranchisePage() {
  return (
    <Layout
      path="/makerspace-masters-franchise"
      title="Franchise & Partner Opportunities | Makerspace Masters"
      description="Partner with India's leading innovation and STEM lab setup brand. High-ROI educational franchise model with turnkey operational and curriculum support."
      headStart={headStart}
      head={head}
      after={after}
      scripts={scripts}
    >
      <PageHero
        image="/images/franchise/Franchise Image.webp"
        overlay
        title="Makerspace +"
        subtitle="Turn academic learning into entrepreneurial action"
      >
        <EnquiryButton>Join the Makerspace + Network</EnquiryButton>
      </PageHero>
      <AdvantageTabs {...franchiseAdvantage} navClassName="col-md-6" imageClassName="col-md-6" />
      <ExperienceConnectSection />
      <HoverImageOptions {...franchiseModel} />
      <ExploreCreatorInnovatorPortionSection />
      <RevenueHighlights
        title="Let’s Look At The Numbers"
        background="/images/franchise/bluefranchise-bg.jpg"
      />
      <HowYouEarnSection />
      <TestimonialCard />
      <FaqSection tabs={franchiseFaqs} className="pt-5" />
    </Layout>
  );
}
