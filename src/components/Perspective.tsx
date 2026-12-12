import { ArrowUpRight, BarChart3, BrainCircuit, Database, LineChart } from "lucide-react";

const perspectives = [
  { title: "Data Analytics", description: "Descriptive and diagnostic analysis, data exploration and insight discovery.", icon: Database, skill: "data-analytics", project: "project-datapulse-ai" },
  { title: "Data Science", description: "Statistical thinking, predictive modeling and intelligent problem solving.", icon: LineChart, skill: "data-science", project: "project-insightx" },
  { title: "Machine Learning", description: "Model development, evaluation, prediction and explainability.", icon: BrainCircuit, skill: "machine-learning", project: "project-insightx" },
  { title: "Business Intelligence", description: "Dashboards, KPI analysis, reporting and decision support.", icon: BarChart3, skill: "business-intelligence", project: "project-goldpulse" },
];

export const Perspective = () => (
  <section id="about" className="scroll-mt-20 px-4 py-24 sm:px-6">
    <div className="mx-auto max-w-7xl">
      <div className="mb-10 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">About / Perspective</p>
        <h2 className="mt-3 font-heading text-3xl font-semibold sm:text-4xl">My Analytical Perspective</h2>
        <p className="mt-3 text-muted-foreground">Four complementary ways I turn a question into a useful answer.</p>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {perspectives.map(({ title, description, icon: Icon, skill, project }, index) => (
          <article key={title} className={`group flex min-h-44 items-start justify-between gap-5 rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/60 ${index === 0 || index === 3 ? "md:bg-section" : ""}`}>
            <div className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><Icon aria-hidden="true" className="h-5 w-5" /></span>
              <span>
                <span className="block font-heading text-lg font-semibold">{title}</span>
                <span className="mt-2 block max-w-md text-sm leading-6 text-muted-foreground">{description}</span>
                <span className="mt-4 flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs text-primary">
                  <a href={`#skill-${skill}`} className="inline-flex items-center gap-1 hover:underline">Skills group <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" /></a>
                  <a href={`#${project}`} className="inline-flex items-center gap-1 hover:underline">Featured project <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" /></a>
                </span>
              </span>
            </div>
            <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>
          </article>
        ))}
      </div>
    </div>
  </section>
);
