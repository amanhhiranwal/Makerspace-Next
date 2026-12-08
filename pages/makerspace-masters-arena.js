import Layout from "@/components/layout/Layout";
import NavbarheightAdjustSection from "@/components/arena/NavbarheightAdjustSection";
import ArenaSection from "@/components/arena/ArenaSection";
import FeatureCards from "@/components/sections/FeatureCards";
import { arenaIdea } from "@/data/feature-cards";
import ImageHoverSection from "@/components/arena/ImageHoverSection";
import ExperienceCards from "@/components/sections/ExperienceCards";
import ExperienceConnectSection from "@/components/arena/ExperienceConnectSection";
import InnovationModules from "@/components/sections/innovation-modules/InnovationModules";
import InnovationModulesMobile from "@/components/sections/innovation-modules/InnovationModulesMobile";
import HoverImageOptions from "@/components/sections/HoverImageOptions";
import { arenaMembership } from "@/data/arena-franchise";
import SlideImageSection from "@/components/arena/SlideImageSection";
import RevenueHighlights from "@/components/sections/RevenueHighlights";
import TestimonialCard from "@/components/sections/testimonials/TestimonialCard";
import { headStart, head, after, mainStyles, scripts } from "@/components/arena/page";

export default function ArenaPage() {
  return (
    <Layout
      path="/makerspace-masters-arena"
      title="Makerspace Arena | Interactive Innovation Spaces & Prototyping Hubs"
      description="Explore Makerspace Arena: Experiential maker spaces, hackathons, robotics arenas, and creative fabrication hubs for learners of all ages."
      headStart={headStart}
      head={head}
      after={after}
      scripts={scripts}
    >
      <NavbarheightAdjustSection />
      <ArenaSection />
      <FeatureCards {...arenaIdea} titleAsH1 className="video-section" />
      <ImageHoverSection />
      <ExperienceCards title="From Walk-Ins To Deep Dives" subtitle="Choose How You Want to Make" />
      <ExperienceConnectSection />
      <InnovationModules variant="arena" />
      <InnovationModulesMobile />
      <HoverImageOptions {...arenaMembership} />
      <SlideImageSection />
      <RevenueHighlights title="Want To Build Your Own Arena?" />
      <TestimonialCard cardClassName="p-0" />
    </Layout>
  );
}
