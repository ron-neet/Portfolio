import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Marquee } from "@/components/sections/marquee";
import { Overview } from "@/components/sections/overview";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { TechnologyEcosystem } from "@/components/sections/ecosystem";
import { Projects, AllProjects } from "@/components/sections/projects";
import { Experience } from "@/components/sections/experience";
import { Education, Certifications } from "@/components/sections/education";
import { Engineering } from "@/components/sections/engineering";
import { JenkinsPipeline } from "@/components/pipeline/jenkins-pipeline";
import { Contact } from "@/components/sections/contact";
import { BackToTop } from "@/components/ui/back-to-top";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="relative">
        <Hero />
        <Marquee />
        <Overview />
        <About />
        <Skills />
        <TechnologyEcosystem />
        <Projects />
        <AllProjects />
        <Experience />
        <Education />
        <Certifications />
        <Engineering />
        <JenkinsPipeline />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
