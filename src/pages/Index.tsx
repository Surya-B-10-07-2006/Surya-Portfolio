import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Perspective } from "@/components/Perspective";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { NetworkCanvas } from "@/components/NetworkCanvas";
import { Education } from "@/components/Education";
import { Interests } from "@/components/Interests";
import { CodingProfiles } from "@/components/CodingProfiles";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { useMagnetic } from "@/hooks/use-magnetic";
import { useCardEntrance } from "@/hooks/use-card-entrance";

const Index = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  useMagnetic();
  useCardEntrance();

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({
    top: 0,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
  });

  return (
    <>
      <NetworkCanvas />
      <div className="relative min-h-screen overflow-x-hidden bg-transparent">
        <Navigation />
        <main>
          <Hero />
          <About />
          <Perspective />
          <Projects />
          <Skills />
          <Education />
          <Interests />
          <CodingProfiles />
          <Contact />
        </main>
        <Footer />

        {showScrollTop && (
          <button
            data-magnetic
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-colors hover:border-primary hover:text-primary"
          >
            <ArrowUp className="w-5 h-5 text-foreground" />
          </button>
        )}
      </div>
    </>
  );
};

export default Index;
