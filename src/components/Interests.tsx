import { ArrowUpRight } from "lucide-react";

const interests = [
  { title: "Data Analytics", description: "Explore, validate, and explain what the data is showing.", deliverables: "KPI dashboards and cohort analysis", accent: "text-primary" },
  { title: "Business Intelligence", description: "Connect performance measures to practical decisions.", deliverables: "Interactive reporting and decision dashboards", accent: "text-emerald-600 dark:text-emerald-400" },
  { title: "Data Science", description: "Apply statistical thinking to prediction and discovery.", deliverables: "Predictive modeling and explainable AI", accent: "text-violet-600 dark:text-violet-400" },
  { title: "Generative AI", description: "Use language models to streamline data workflows.", deliverables: "Automated ETL and LLM-assisted agents", accent: "text-primary" },
];

export const Interests = () => (
  <section className="px-4 py-24 sm:px-6">
    <div className="mx-auto max-w-7xl">
      <div className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Research &amp; Interests</p>
        <h2 className="mt-3 font-heading text-3xl font-semibold sm:text-4xl">Areas I’m curious about</h2>
      </div>
      <div className="mt-9 grid gap-4 sm:grid-cols-2">
        {interests.map((item, index) => <article key={item.title} className="flex min-h-56 flex-col justify-between rounded-xl border border-border bg-card p-6">
          <div className="flex items-start justify-between"><span className={`font-mono text-xs ${item.accent}`}>0{index + 1} / FOCUS</span><ArrowUpRight aria-hidden="true" className="h-4 w-4 text-muted-foreground" /></div>
          <div className="mt-7"><h3 className="font-heading text-xl font-semibold">{item.title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p></div>
          <div className="mt-6 border-t border-border pt-4"><p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Core deliverables</p><p className="mt-1 text-sm font-medium">{item.deliverables}</p></div>
        </article>)}
      </div>
    </div>
  </section>
);
