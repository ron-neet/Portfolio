import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Marquee } from "@/components/sections/marquee";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Skills } from "@/components/sections/skills";
import { Projects } from "@/components/sections/projects";
import { Education } from "@/components/sections/education";
import { Contact } from "@/components/sections/contact";
import { BackToTop } from "@/components/ui/back-to-top";
import { JenkinsPipeline } from "@/components/pipeline/jenkins-pipeline";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="relative">
        <Hero />
        <Marquee />
        <About />
        <Projects />
        <JenkinsPipeline />
        <Skills />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
