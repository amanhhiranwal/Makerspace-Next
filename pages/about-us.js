import Layout from "@/components/layout/Layout";
import VisionSection from "@/components/about/VisionSection";
import TeamSection from "@/components/about/TeamSection";
import GrowthTimelineSection from "@/components/about/GrowthTimelineSection";
import WorldwideSection from "@/components/about/WorldwideSection";
import { headStart, head, after, mainStyles, scripts } from "@/components/about/page";

export default function AboutPage() {
  return (
    <Layout
      path="/about-us"
      title="About Us | Makerspace Masters"
      description="Learn about Makerspace Masters, our mission, leadership team, and founder Darpan Sethi. Building experiential STEM, robotics, and maker ecosystems for schools."
      headStart={headStart}
      head={head}
      after={after}
      scripts={scripts}
    >
      <VisionSection />
      <TeamSection />
      <GrowthTimelineSection />
      <WorldwideSection />
    </Layout>
  );
}
