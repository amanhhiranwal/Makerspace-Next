import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/blog/HeroSection";
import { headStart, head, after, mainStyles, scripts } from "@/components/blog/page";

export default function BlogPage() {
  return (
    <Layout
      path="/blog"
      title="STEM & Makerspace Education Blog | Makerspace Masters"
      description="Explore insights, guides, and research on STEM education, Robotics lab setup for schools, Atal Tinkering Labs, NEP 2020 curriculum, and innovation spaces."
      headStart={headStart}
      head={head}
      after={after}
      scripts={scripts}
    >
      <HeroSection />
    </Layout>
  );
}
