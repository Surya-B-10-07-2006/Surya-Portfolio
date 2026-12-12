import { ArrowUpRight, BarChart3, Brain, LayoutDashboard, Sparkles } from "lucide-react";

const interests = [
  { title: "Data Analytics", description: "Explore, validate, and explain what the data is showing.", deliverables: "KPI dashboards and cohort analysis", icon: BarChart3, accent: "text-primary", color: "cyan" },
  { title: "Business Intelligence", description: "Connect performance measures to practical decisions.", deliverables: "Interactive reporting and decision dashboards", icon: LayoutDashboard, accent: "text-emerald-600 dark:text-emerald-400", color: "cyan" },
  { title: "Data Science", description: "Apply statistical thinking to prediction and discovery.", deliverables: "Predictive modeling and explainable AI", icon: Brain, accent: "text-violet-600 dark:text-violet-400", color: "emerald" },
  { title: "Generative AI", description: "Use language models to streamline data workflows.", deliverables: "Automated ETL and LLM-assisted agents", icon: Sparkles, accent: "text-primary", color: "amber" },
];

export const Interests = () => (
  <section className="px-4 py-24 sm:px-6">
    <div className="mx-auto max-w-7xl">
      <div className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Research &amp; Interests</p>
        <h2 className="mt-3 font-heading text-3xl font-semibold sm:text-4xl">Areas I’m curious about</h2>
      </div>
      <div className="card-grid mt-9 grid items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3">
        {interests.map((item, index) => {
          const Icon = item.icon;
          const wideCard = index === interests.length - 1;
          return <article data-card data-magnetic data-accent={item.color} data-visual={item.color === "emerald" ? "network" : item.color === "amber" ? "cube" : "bars"} key={item.title} className={`tilt-card flex min-h-72 flex-col justify-between rounded-xl border border-border bg-card p-6 ${wideCard ? "lg:col-span-3 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(12rem,0.55fr)] lg:items-center lg:gap-x-8" : ""}`}>
            <div className={`flex items-start justify-between ${wideCard ? "lg:col-start-1 lg:row-start-1" : ""}`}><span className={`font-mono text-xs ${item.accent}`}>0{index + 1} / FOCUS</span><ArrowUpRight aria-hidden="true" className="h-4 w-4 text-muted-foreground" /></div>
            <div className={`my-5 flex h-24 w-24 items-center justify-center rounded-xl border border-border bg-background ${wideCard ? "lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:my-0 lg:justify-self-center" : ""}`}>
              <Icon aria-hidden="true" className={`h-14 w-14 ${item.accent}`} strokeWidth={1.5} />
            </div>
            <div className={wideCard ? "lg:col-start-1 lg:row-start-2" : ""}><h3 className="font-heading text-xl font-semibold">{item.title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p></div>
            <div className={`mt-6 border-t border-border pt-4 ${wideCard ? "lg:col-start-1 lg:row-start-3 lg:mt-4" : ""}`}><p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Core deliverables</p><p className="mt-1 text-sm font-medium">{item.deliverables}</p></div>
          </article>;
        })}
      </div>
    </div>
  </section>
);
