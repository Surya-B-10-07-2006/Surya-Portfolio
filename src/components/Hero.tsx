import { lazy, Suspense } from "react";
import { ArrowDownRight, Eye, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { heroProfileImage } from "@/config/images";

const HeroAnalyticsVisual = lazy(() => import("@/components/HeroAnalyticsVisual").then(({ HeroAnalyticsVisual: Component }) => ({ default: Component })));

export const Hero = () => {
  return (
  <section id="home" className="relative flex min-h-[92vh] scroll-mt-20 items-center overflow-hidden px-4 pb-20 pt-32 sm:px-6">
    <div aria-hidden="true" className="data-grid absolute inset-0 opacity-35" />
    <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="max-w-3xl">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-sm font-medium text-emerald-700 dark:text-emerald-300">
          <span className="glow-dot" /> Available for opportunities
        </p>
        <p className="mb-4 font-mono text-sm uppercase tracking-[0.18em] text-primary">Data Intelligence &amp; Applied AI</p>
        <h1 className="font-heading text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-7xl">
          Transforming Data Into Insights. <span className="text-primary">Building Intelligence Into Decisions.</span>
        </h1>
        <p className="mt-7 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
          Exploring the intersection of Data Science, Machine Learning, Data Analytics and Business Intelligence to solve real-world problems through intelligent, data-driven solutions.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <a href="#projects">Explore My Work <ArrowDownRight aria-hidden="true" /></a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href="/Surya_Resume.pdf" target="_blank" rel="noopener noreferrer">
              <Eye aria-hidden="true" /> View CV
            </a>
          </Button>
          <a aria-label="GitHub profile" href="https://github.com/Surya-B-10-07-2006" target="_blank" rel="noopener noreferrer" className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-card text-muted-foreground hover:text-foreground">
            <Github aria-hidden="true" className="h-5 w-5" />
          </a>
          <a aria-label="LinkedIn profile" href="https://www.linkedin.com/in/surya-b-499669328/" target="_blank" rel="noopener noreferrer" className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-card text-muted-foreground hover:text-foreground">
            <Linkedin aria-hidden="true" className="h-5 w-5" />
          </a>
        </div>
      </div>

      <div className="hero-visual-column">
        <div className="hero-portrait">
          <img src={heroProfileImage} alt="Portrait of Surya B" />
        </div>
        <Suspense fallback={<div className="hero-analytics-scene" aria-label="Loading analytics illustration" />}>
          <HeroAnalyticsVisual />
        </Suspense>
      </div>
    </div>
  </section>
  );
};
