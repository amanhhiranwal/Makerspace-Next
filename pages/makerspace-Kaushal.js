import Layout from "@/components/layout/Layout";
import PageHero from "@/components/sections/PageHero";
import EnquiryButton from "@/components/ui/EnquiryButton";
import MakerspaceXAdvantageSection from "@/components/kaushal/MakerspaceXAdvantageSection";
import ExperienceConnectSection from "@/components/kaushal/ExperienceConnectSection";
import AdvantageTabs from "@/components/sections/AdvantageTabs";
import { kaushalAdvantage } from "@/data/advantages";
import FaqSection from "@/components/sections/FaqSection";
import { franchiseFaqs } from "@/data/faqs";
import { headStart, head, after, mainStyles, scripts } from "@/components/kaushal/page";

export default function KaushalPage() {
  return (
    <Layout
      path="/makerspace-Kaushal"
      title="Kaushal Bodh: CBSE-Aligned Vocational Skill Labs | Makerspace Masters"
      description="Execute CBSE vocational skill subjects with Kaushal Bodh. Complete lab infrastructure, structured curriculum, and experiential learning for schools."
      headStart={headStart}
      head={head}
      after={after}
      scripts={scripts}
    >
      <PageHero
        image="/images/kaushal/kaushal.webp"
        overlay
        title="Kaushal Bodh"
        subtitle="What It Is, What It Demands, and How to Get It Right."
        headingClassName="mt-4"
        titleClassName="mt-3"
      >
        <p className="main-desc" style={{ fontSize: "15px" }}>
          A complete guide for school principals and academic directors navigating India's new mandatory skill
          subject — Classes 6 to 8, effective 2025–26.
        </p>
        <div className="d-flex justify-content-between align-items-center gap-5 mt-4 text-nowrap">
          {["Mandatory from 2025–26", "110 hours per year", "9 projects across 3 years"].map((fact) => (
            <span key={fact} className="btn btn-light px-4 py-2 fw-semibold join-btn">
              {fact}
            </span>
          ))}
        </div>
        <EnquiryButton className="mt-5">Know More</EnquiryButton>
      </PageHero>
      <MakerspaceXAdvantageSection />
      <ExperienceConnectSection />
      <AdvantageTabs {...kaushalAdvantage} navClassName="col-md-6" imageClassName="col-md-6" />
      <FaqSection tabs={franchiseFaqs} showTabs={false} className="pt-5" />
    </Layout>
  );
}
