import Layout from "@/components/layout/Layout";
import PageHero from "@/components/sections/PageHero";
import EnquiryButton from "@/components/ui/EnquiryButton";
import AdvantageSection from "@/components/masters-x/AdvantageSection";
import FeatureCards from "@/components/sections/FeatureCards";
import { mastersXAdvantage } from "@/data/feature-cards";
import InterdisciplinaryModules from "@/components/sections/innovation-modules/InterdisciplinaryModules";
import SoftwareSection from "@/components/sections/SoftwareSection/SoftwareSection";
import ExperienceConnectSection from "@/components/shared/ExperienceConnectSection";
import PricingPlans from "@/components/sections/PricingPlans";
import { mastersXPlans } from "@/data/pricing-plans";
import ClassroomsSection from "@/components/sections/ClassroomsSection";
import { mastersXClassrooms } from "@/data/classrooms";
import TestimonialCard from "@/components/sections/testimonials/TestimonialCard";
import { headStart, head, after, mainStyles, scripts } from "@/components/masters-x/page";

export default function MastersXPage() {
  return (
    <Layout
      path="/makerspace-masters-x"
      title="Masters X | Advanced Innovation & Prototyping Labs for Colleges"
      description="Turn academic learning into entrepreneurial action. Masters X provides state-of-the-art innovation, mechatronics, AI, and prototyping labs for higher education institutions."
      headStart={headStart}
      head={head}
      after={after}
      scripts={scripts}
    >
      <PageHero
        image="/images/makerspace/heroImage-master-x.webp"
        overlay
        title="Why Masters X?"
        subtitle="Turn academic learning into entrepreneurial action"
      >
        <EnquiryButton>Join the Makerspace X Network</EnquiryButton>
      </PageHero>
      <AdvantageSection />
      <FeatureCards {...mastersXAdvantage} containerClassName="mb-5" />
      <InterdisciplinaryModules />
      <SoftwareSection inner />
      <ExperienceConnectSection />
      {/* <section id="aiMagicAdvantage" class="advantage-section">
        <div class="interactive-container col-10 p-0">
            <div class="misson-wrapper section-wrapper">
                <div class="inner-section-headings text-center">
                    <h2 class="main-title">Less Chaos, More AI Magic</h2>
                    <p class="main-subtitle">AI That Actually Gets Your Flow</p>
                </div>
            </div>


                <div class="container py-4">
                    <div class="row">
                <div class="advantage-nav col-12 col-md-3 ">
                    <div class="advantage-nav-item  active magic-nav-item " data-video="media1">
                        <h3 class="advantage-item-title magic-title">Hands-On Learning</h3>
                    </div>
                    <div class="advantage-nav-item magic-nav-item" data-video="media2">
                        <h3 class="advantage-item-title magic-title">Future-Proof Skill Development</h3>
                    </div>
                    <div class="advantage-nav-item magic-nav-item" data-video="media3">
                        <h3 class="advantage-item-title magic-title">Interlinked Innovation Spaces</h3>
                    </div>
                    <div class="advantage-nav-item magic-nav-item" data-video="media4">
                        <h3 class="advantage-item-title magic-title">Outcome-Driven Impact</h3>
                    </div>
                </div>

                <div class="col-12 col-md-9">
                    <div id="media1" class="advantage-media active">
                        <video class="advantage-video" autoplay muted loop playsinline>
                            <source src="/videos/hand-on-learning.mp4" type="video/mp4">
                        </video>

                        <div
                            class="small-info-card small-magic-support-card animated-card animate__fadeInRight animate__animated mb-2">
                            <div class="support-features">
                                <div class="small-card-feature d-flex align-items-center " style="max-width: 274px">
                                    <span class="star-icon">★</span>
                                    <span>Students engage directly with tools and materials through project-based
                                        experimentation.</span>
                                </div>
                            </div>
                        </div>

                        <div
                            class="main-support-card magic-support-card animated-card animate__animated animate__fadeInRight">
                            <div class="main-support-card-wrap">
                                <h6 class="fw-bold mb-3 worksans">Features</h6>
                                <div class="support-features">
                                    <div class="card-feature">Project Workshops</div>
                                    <div class="card-feature">Prototyping Challenges</div>
                                    <div class="card-feature">Iterative Experimentation</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div id="media2" class="advantage-media">
                        <video class="advantage-video" autoplay muted loop playsinline>
                            <source src="/videos/future.mp4" type="video/mp4">
                        </video>

                        <div
                            class="small-info-card small-magic-support-card animated-card animate__fadeInRight animate__animated">
                            <div class="support-features">
                                <div class="small-card-feature d-flex align-items-center" style="max-width: 274px">
                                    <span class="star-icon">★</span>
                                    <span>Cultivating critical thinking and technical skills essential for tomorrow’s
                                        careers.</span>
                                </div>
                            </div>
                        </div>

                        <div
                            class="main-support-card magic-support-card animated-card animate__animated animate__fadeInRight">
                            <div class="main-support-card-wrap">
                                <h6 class="fw-bold mb-3 worksans">Features</h6>
                                <div class="support-features">
                                    <div class="card-feature">Design Thinking</div>
                                    <div class="card-feature">Coding & Robotics</div>
                                    <div class="card-feature">Problem-Solving Exercises</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div id="media3" class="advantage-media">
                        <video class="advantage-video" autoplay muted loop playsinline>
                            <source src="/videos/interlink.mp4" type="video/mp4">
                        </video>

                        <div
                            class="small-info-card small-magic-support-card animated-card animate__fadeInRight animate__animated">
                            <div class="support-features">
                                <div class="small-card-feature d-flex align-items-center" style="max-width: 274px">
                                    <span class="star-icon">★</span>
                                    <span>Flexible zones that encourage collaboration, creativity, and cross-disciplinary
                                        exploration.</span>
                                </div>
                            </div>
                        </div>

                        <div
                            class="main-support-card magic-support-card animated-card animate__animated animate__fadeInRight">
                            <div class="main-support-card-wrap">
                                <h6 class="fw-bold mb-3 worksans">Features</h6>
                                <div class="support-features">
                                    <div class="card-feature">Modular Workstations</div>
                                    <div class="card-feature">Collaboration Hubs</div>
                                    <div class="card-feature">Showcase Galleries</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div id="media4" class="advantage-media">
                        <video class="advantage-video" autoplay muted loop playsinline>
                            <source src="/videos/outcomes.mp4" type="video/mp4">
                        </video>

                        <div
                            class="small-info-card small-magic-support-card animated-card animate__fadeInRight animate__animated">
                            <div class="support-features">
                                <div class="small-card-feature d-flex align-items-center" style="max-width: 274px">
                                    <span class="star-icon">★</span>
                                    <span>Measurable results through real-world projects, skill assessments, and student
                                        showcases.</span>
                                </div>
                            </div>
                        </div>

                        <div
                            class="main-support-card magic-support-card animated-card animate__animated animate__fadeInRight">
                            <div class="main-support-card-wrap">
                                <h6 class="fw-bold mb-3 worksans">Features</h6>
                                <div class="support-features">
                                    <div class="card-feature">Performance Metrics</div>
                                    <div class="card-feature">Portfolio Development</div>
                                    <div class="card-feature">Showcase Events</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </section> */}
      <PricingPlans plans={mastersXPlans} inner />
      <ClassroomsSection {...mastersXClassrooms} />
      <TestimonialCard />
    </Layout>
  );
}
