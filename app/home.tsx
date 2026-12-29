'use client';

import HeroSection from '@/components/HeroSection';
import TechMarquee from '@/components/TechMarquee';
import AboutSection from '@/components/AboutSection';
import ProjectsSection from '@/components/ProjectsSection';
import ToolkitsSection from '@/components/ToolkitsSection';
import FormationSection from '@/components/FormationSection';
import LatestBlogSection from '@/components/LatestBlogSection';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <>
      <main className="flex-1">
        <HeroSection />
        <TechMarquee />
        <AboutSection />
        <ProjectsSection />
        <ToolkitsSection />
        <FormationSection />
        <LatestBlogSection />
      </main>
      <Footer />
    </>
  );
}
