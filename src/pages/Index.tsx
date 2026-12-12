import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { Perspective } from "@/components/Perspective";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { VisualIntelligence } from "@/components/VisualIntelligence";
import { Workflow } from "@/components/Workflow";
import { BusinessIntelligence } from "@/components/BusinessIntelligence";
import { Education } from "@/components/Education";
import { Interests } from "@/components/Interests";
import { GitHubActivity } from "@/components/GitHubActivity";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

const Index = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background">
      <Navigation />
      <main>
        <Hero />
        <Perspective />
        <Projects />
        <VisualIntelligence />
        <Skills />
        <Workflow />
        <BusinessIntelligence />
        <Education />
        <Interests />
        <GitHubActivity />
        <Contact />
      </main>
      <Footer />

      {showScrollTop && (
        <button
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-colors hover:border-primary hover:text-primary"
        >
          <ArrowUp className="w-5 h-5 text-white" />
        </button>
      )}
    </div>
  );
};

export default Index;
