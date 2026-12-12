import { ArrowDownRight, Eye, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

const nodes = [
  [6, 25], [13, 61], [24, 38], [31, 72], [44, 21], [52, 48], [62, 16], [68, 69], [79, 37], [89, 58], [96, 25],
];

export const Hero = () => (
  <section id="home" className="relative flex min-h-[92vh] scroll-mt-20 items-center overflow-hidden px-4 pb-20 pt-32 sm:px-6">
    <div aria-hidden="true" className="data-grid absolute inset-0 opacity-60" />
    <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full opacity-35" viewBox="0 0 100 100" preserveAspectRatio="none">
      <g stroke="currentColor" className="text-primary" strokeWidth="0.12">
        {nodes.slice(0, -1).map(([x, y], i) => <line key={`line-${i}`} x1={`${x}%`} y1={`${y}%`} x2={`${nodes[i + 1][0]}%`} y2={`${nodes[i + 1][1]}%`} />)}
      </g>
      {nodes.map(([x, y], i) => <circle key={`node-${i}`} cx={`${x}%`} cy={`${y}%`} r="0.45" fill="currentColor" className={i % 3 === 0 ? "text-emerald-500" : "text-primary"} />)}
    </svg>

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

      <aside className="rounded-xl border border-border bg-card/90 p-5 shadow-sm sm:p-7" aria-label="Current focus">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Current focus</p>
            <h2 className="mt-1 font-heading text-xl font-semibold">Building applied intelligence</h2>
          </div>
          <span className="font-mono text-xs text-muted-foreground">FOCUS_02</span>
        </div>
        <div className="divide-y divide-border">
          <a href="#projects" className="flex items-start justify-between gap-4 py-5 hover:text-primary">
            <span><span className="block font-semibold text-foreground">InsightX</span><span className="mt-1 block text-sm text-muted-foreground">Risk intelligence · ML + explainability</span></span>
            <span className="shrink-0 rounded-full bg-amber-500/10 px-2.5 py-1 font-mono text-xs text-amber-700 dark:text-amber-300">In development</span>
          </a>
          <a href="#projects" className="flex items-start justify-between gap-4 py-5 hover:text-primary">
            <span><span className="block font-semibold text-foreground">Powerleau</span><span className="mt-1 block text-sm text-muted-foreground">Multi-agent analytics · BI workflows</span></span>
            <span className="shrink-0 rounded-full bg-amber-500/10 px-2.5 py-1 font-mono text-xs text-amber-700 dark:text-amber-300">In development</span>
          </a>
        </div>
        <p className="font-mono text-xs text-muted-foreground">Data → Models → Decisions</p>
      </aside>
    </div>
  </section>
);
