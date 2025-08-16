import { Navigation } from "@/components/navigation";
import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { SkillsSection } from "@/components/skills-section";
import { ProjectsSection } from "@/components/projects-section";
import { ExperienceSection } from "@/components/experience-section";
import { EducationSection } from "@/components/education-section";
import { ContactSection } from "@/components/contact-section";
import { ResumeSection } from "@/components/resume-section";
import { Footer } from "@/components/footer";
import { FloatingParticles } from "@/components/floating-particles";

export default function Home() {
  return (
    <div className="font-sans bg-white dark:bg-gray-900 text-gray-900 dark:text-white theme-transition overflow-x-hidden">
      <FloatingParticles />
      <Navigation />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <EducationSection />
      <ContactSection />
      <ResumeSection />
      <Footer />
    </div>
  );
}
