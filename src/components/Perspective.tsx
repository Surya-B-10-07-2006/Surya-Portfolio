import { ArrowUpRight, BarChart3, BrainCircuit, Database, LineChart } from "lucide-react";
import { DomainVisual, type DomainVisualKind } from "@/components/DomainVisual";

const perspectives: {
  title: string;
  description: string;
  icon: typeof Database | typeof LineChart | typeof BrainCircuit | typeof BarChart3;
  visual: DomainVisualKind;
  skill: string;
  project: string;
  accent: "cyan" | "emerald" | "violet";
}[] = [
  { title: "Data Analytics", description: "Descriptive and diagnostic analysis, data exploration and insight discovery.", icon: Database, visual: "analytics", skill: "data-analytics", project: "project-datapulse-ai", accent: "cyan" },
  { title: "Data Science", description: "Statistical thinking, predictive modeling and intelligent problem solving.", icon: LineChart, visual: "science", skill: "data-science", project: "project-insightx", accent: "emerald" },
  { title: "Machine Learning", description: "Model development, evaluation, prediction and explainability.", icon: BrainCircuit, visual: "machine-learning", skill: "machine-learning", project: "project-insightx", accent: "violet" },
  { title: "Business Intelligence", description: "Dashboards, KPI analysis, reporting and decision support.", icon: BarChart3, visual: "business-intelligence", skill: "business-intelligence", project: "project-goldpulse", accent: "cyan" },
];

export const Perspective = () => (
  <section className="scroll-mt-20 px-4 py-24 sm:px-6">
    <div className="mx-auto max-w-7xl">
      <div className="mb-10 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">About / Perspective</p>
        <h2 className="mt-3 font-heading text-3xl font-semibold sm:text-4xl">My Analytical Perspective</h2>
        <p className="mt-3 text-muted-foreground">Four complementary ways I turn a question into a useful answer.</p>
      </div>
      <div className="card-grid grid items-stretch gap-3 md:grid-cols-2 lg:grid-cols-3">
        {perspectives.map(({ title, description, icon: Icon, visual, skill, project, accent }, index) => (
          <article data-card data-magnetic data-accent={accent} data-visual={visual === "machine-learning" ? "cube" : visual === "science" ? "network" : "bars"} key={title} className={`perspective-card group grid min-h-56 items-center gap-3 rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/60 sm:p-6 ${index === perspectives.length - 1 ? "grid-cols-1 lg:col-span-3 lg:grid-cols-[minmax(0,1fr)_minmax(12rem,0.6fr)]" : "grid-cols-[minmax(0,1fr)_112px] sm:grid-cols-[minmax(0,1fr)_112px] xl:grid-cols-[minmax(0,1fr)_160px]"} ${index === 0 || index === 3 ? "md:bg-section" : ""}`}>
            <div className="flex min-w-0 gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><Icon aria-hidden="true" className="h-5 w-5" /></span>
              <span className="min-w-0">
                <span className="block font-heading text-lg font-semibold">{title}</span>
                <span className="mt-2 block max-w-md text-sm leading-6 text-muted-foreground">{description}</span>
                <span className="mt-4 flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs text-primary">
                  <a href={`#skill-${skill}`} onClick={(event) => {
                    event.preventDefault();
                    window.dispatchEvent(new CustomEvent("portfolio:show-skill-group", { detail: `skill-${skill}` }));
                  }} className="inline-flex items-center gap-1 hover:underline">Skills group <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" /></a>
                  <a href={`#${project}`} className="inline-flex items-center gap-1 hover:underline">Featured project <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" /></a>
                </span>
              </span>
            </div>
            <div className="relative">
              <span className="absolute right-0 top-0 z-10 font-mono text-xs text-muted-foreground">0{index + 1}</span>
              <DomainVisual kind={visual} />
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
