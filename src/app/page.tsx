import { EducationSection } from "@/components/portfolio/education-section";
import { ExperienceSection } from "@/components/portfolio/experience-section";
import { IntroSection } from "@/components/portfolio/intro-section";
import { OpenSourceSection } from "@/components/portfolio/open-source-section";
import { ProjectsSection } from "@/components/portfolio/projects-section";
import { Sidebar } from "@/components/portfolio/sidebar";
import { WritingSection } from "@/components/portfolio/writing-section";
import { profile } from "@/content";
import { getContributions } from "@/lib/github";

export default async function Home() {
  const contributions = profile.github
    ? await getContributions(profile.github)
    : null;

  return (
    <div className="relative">
      <div aria-hidden className="edge-blur edge-blur-top hidden lg:block" />
      <div aria-hidden className="edge-blur edge-blur-bottom" />

      <div className="relative mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-0">
        <div className="lg:flex lg:justify-between lg:gap-4">
          <Sidebar contributions={contributions} />

          <main className="pt-24 text-dim lg:w-[52%] lg:py-24">
            <IntroSection />
            <ProjectsSection />
            <OpenSourceSection />
            <ExperienceSection />
            <WritingSection />
            <EducationSection />
          </main>
        </div>
      </div>
    </div>
  );
}
