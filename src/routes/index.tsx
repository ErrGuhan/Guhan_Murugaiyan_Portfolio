import { createFileRoute } from "@tanstack/react-router";
import { BackgroundEffects } from "@/components/portfolio/BackgroundEffects";
import { CustomCursor } from "@/components/portfolio/CustomCursor";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Projects } from "@/components/portfolio/Projects";
import { Skills } from "@/components/portfolio/Skills";
import { AIArchitecture } from "@/components/portfolio/AIArchitecture";
import { Experience } from "@/components/portfolio/Experience";
import { Education } from "@/components/portfolio/Education";
import { Certifications } from "@/components/portfolio/Certifications";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { useLiquidCrystalTracking } from "@/hooks/useLiquidCrystalTracking";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { useMagnetic } from "@/hooks/useMagnetic";

const TITLE = "Guhan Murugaiyan — AI Java Developer & AI Agent Architect";
const DESC =
  "Portfolio of Guhan Murugaiyan, a CSE student building intelligent software with Java, Agentic AI and multi-agent systems.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  useLiquidCrystalTracking();
  useSmoothScroll();
  useMagnetic();

  return (
    <>
      <BackgroundEffects />
      <CustomCursor />
      <Navbar />
      <main className="relative">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <AIArchitecture />
        <Experience />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
