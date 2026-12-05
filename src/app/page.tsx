import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { About } from "@/components/sections/About";
import { Achievements } from "@/components/sections/Achievements";
import { BeyondCoding } from "@/components/sections/BeyondCoding";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { ParticleBackground } from "@/components/ui/ParticleBackground";
import { MotionProvider } from "@/components/ui/MotionProvider";

/**
 * Page order:
 * 01 Hero · 02 About · 03 Tech Stack · 04 Featured Projects · 05 Experience
 * 06 Achievements · 07 Beyond Coding · 08 Contact
 */
export default function Home() {
  return (
    <MotionProvider>
      <ParticleBackground />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <BeyondCoding />
        <Contact />
      </main>
      <Footer />
    </MotionProvider>
  );
}
