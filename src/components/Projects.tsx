import { useMemo, useState } from "react";
import { ArrowUpRight, GitBranch, Layers3 } from "lucide-react";
import {
  Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { DomainVisual } from "@/components/DomainVisual";

type Project = {
  title: string;
  category: "Machine Learning & GenAI" | "BI & Forecasting" | "Data Engineering";
  status: "Deployed" | "In Development";
  description: string;
  metrics: string[];
  problem: string[];
  pipeline: string[];
  dataset: string;
  results: string;
  live?: string;
  architecture?: boolean;
};

const projects: Project[] = [
  {
    title: "DataPulse AI",
    category: "Data Engineering",
    status: "Deployed",
    description: "An intelligent data-cleaning and natural-language data-manipulation platform for CSV and Excel datasets.",
    metrics: ["10,000+ records profiled", "~80% less manual preparation", "Natural-language data layer"],
    problem: ["Manual data preparation can slow analysis.", "A plain-language workflow makes common data transformations more accessible."],
    pipeline: ["CSV and Excel upload with cleaning and validation.", "Pandas-powered transformations guided by natural-language requests and Groq."],
    dataset: "Dataset details not provided.",
    results: "Project evaluation results not provided.",
    live: "https://data-pulse-ai.streamlit.app/",
  },
  {
    title: "InsightX",
    category: "Machine Learning & GenAI",
    status: "In Development",
    description: "An ML + LLM engineering-risk intelligence platform that profiles project health and turns evidence into executive guidance.",
    metrics: ["Up to 80% accuracy on evaluated tasks", "6+ project-health dimensions", "SHAP + Groq"],
    problem: ["Project risks can be distributed across reports, repositories, and delivery signals.", "Decision-makers need interpretable risk drivers, not just model outputs."],
    pipeline: ["Ingest PHR reports and GitHub repositories; clean, engineer features, and profile project risk.", "XGBoost, Random Forest, clustering, forecasting, SHAP explainability, and a Groq-powered decision layer."],
    dataset: "Dataset details not provided.",
    results: "Evaluation details and source for reported accuracy need confirmation.",
    architecture: true,
  },
  {
    title: "Powerleau",
    category: "Machine Learning & GenAI",
    status: "In Development",
    description: "A multi-agent analytics platform for automated exploration, machine learning, and BI recommendations with traceable insights.",
    metrics: ["3 AI agents: Data Analyst, Data Science, BI", "4+ file formats", "SHAP"],
    problem: ["Exploration and reporting across datasets can require repetitive manual work.", "Generated recommendations need links to source data, computation, and evidence."],
    pipeline: ["Specialized analytics agents coordinate ingestion, cleaning, EDA, and automated ML workflows.", "Verified Intelligence combines Python computation, Groq reasoning, Tavily evidence retrieval, and SHAP explainability."],
    dataset: "Dataset details not provided.",
    results: "Evaluation results not provided.",
    architecture: true,
  },
  {
    title: "GoldPulse",
    category: "BI & Forecasting",
    status: "Deployed",
    description: "A Streamlit application for precious-metal price forecasting, interactive price analysis, and multi-currency views.",
    metrics: ["1-day and 7-day ARIMA forecasts", "Multi-currency"],
    problem: ["Precious-metal prices need clear, accessible trend exploration.", "Forecast views help compare short-term and weekly projections."],
    pipeline: ["ARIMA time-series forecasting for 1-day and 7-day horizons.", "Real-time price data presented through an interactive Streamlit dashboard."],
    dataset: "Dataset source not provided.",
    results: "Forecast evaluation results not provided.",
    live: "https://gold-pulse.streamlit.app/",
  },
];

const filters = ["All", "Machine Learning & GenAI", "BI & Forecasting", "Data Engineering"] as const;
const filterCounts: Record<(typeof filters)[number], number> = {
  All: projects.length,
  "Machine Learning & GenAI": projects.filter((project) => project.category === "Machine Learning & GenAI").length,
  "BI & Forecasting": projects.filter((project) => project.category === "BI & Forecasting").length,
  "Data Engineering": projects.filter((project) => project.category === "Data Engineering").length,
};
const architectureSteps = ["Ingestion", "Cleaning & Features", "ML / Agents", "SHAP & Verification", "Executive Report"];

export const Projects = () => {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const visibleProjects = useMemo(() => filter === "All" ? projects : projects.filter((project) => project.category === filter), [filter]);

  return (
    <section id="projects" className="scroll-mt-20 bg-section px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Selected work</p>
            <h2 className="mt-3 font-heading text-3xl font-semibold sm:text-4xl">Engineering Intelligence Through Projects</h2>
            <p className="mt-3 text-muted-foreground">Applied analytics, forecasting, machine learning, and GenAI systems.</p>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
            {filters.map((item) => (
              <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)} className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${filter === item ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground"}`}>
                {item} <span className="ml-1 font-mono opacity-75">{filterCounts[item]}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="card-grid mt-10 grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, index) => {
            const accent = project.category === "Machine Learning & GenAI" ? "violet" : project.category === "BI & Forecasting" ? "cyan" : "emerald";
            const visual = project.category === "Machine Learning & GenAI" ? "cube" : project.category === "BI & Forecasting" ? "bars" : "network";
            const wideCard = visibleProjects.length === 4 && index === visibleProjects.length - 1;
            return (
              <article data-card data-magnetic data-accent={accent} data-visual={visual} id={`project-${project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} key={project.title} className={`flex flex-col rounded-xl border border-border bg-card p-5 sm:p-7 ${wideCard ? "lg:col-span-3" : ""}`}>
                <div className={wideCard ? "lg:grid lg:grid-cols-[minmax(0,1.3fr)_minmax(16rem,0.7fr)] lg:items-center lg:gap-8" : ""}>
                  <div className="min-w-0">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs text-muted-foreground">{project.category}</p>
                    <h3 className="mt-2 font-heading text-2xl font-semibold">{project.title}</h3>
                  </div>
                  <span className={`rounded-full px-3 py-1 font-mono text-xs ${project.status === "Deployed" ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" : "bg-amber-500/10 text-amber-700 dark:text-amber-300"}`}>{project.status}</span>
                </div>
                <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground">{project.description}</p>

                <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${project.title} highlights`}>
                  {project.metrics.map((metric) => <li key={metric} className="rounded-md border border-border bg-background px-3 py-2 font-mono text-xs text-foreground">{metric}</li>)}
                </ul>

                <div className="mt-5 grid gap-3 border-y border-border py-3 text-sm sm:grid-cols-2">
                  <p><span className="font-mono text-xs uppercase text-muted-foreground">Dataset</span><span className="mt-1 block">{project.dataset}</span></p>
                  <p><span className="font-mono text-xs uppercase text-muted-foreground">Results</span><span className="mt-1 block">{project.results}</span></p>
                </div>

                <Tabs defaultValue="problem" className="mt-5">
                  <TabsList className="h-auto w-full justify-start gap-1 overflow-x-auto bg-muted/70 p-1">
                    <TabsTrigger value="problem" className="text-xs">Problem &amp; Impact</TabsTrigger>
                    <TabsTrigger value="pipeline" className="text-xs">ML &amp; Pipeline</TabsTrigger>
                  </TabsList>
                  <TabsContent value="problem" className="mt-4">
                    <ul className="list-inside list-disc space-y-2 text-sm leading-6 text-muted-foreground">{project.problem.map((item) => <li key={item}>{item}</li>)}</ul>
                  </TabsContent>
                  <TabsContent value="pipeline" className="mt-4">
                    <ul className="list-inside list-disc space-y-2 text-sm leading-6 text-muted-foreground">{project.pipeline.map((item) => <li key={item}>{item}</li>)}</ul>
                  </TabsContent>
                </Tabs>
                  </div>
                  {wideCard && (
                    <div className="mt-5 lg:mt-0">
                      <DomainVisual kind={project.category === "Machine Learning & GenAI" ? "machine-learning" : project.category === "BI & Forecasting" ? "business-intelligence" : "analytics"} />
                    </div>
                  )}
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-border pt-5">
                  {project.live ? <a href={project.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">Live App <ArrowUpRight aria-hidden="true" className="h-4 w-4" /></a> : project.architecture && (
                    <Dialog>
                      <DialogTrigger asChild><Button variant="outline" size="sm"><Layers3 aria-hidden="true" /> View Architecture</Button></DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>{project.title} · Architecture</DialogTitle>
                          <DialogDescription>High-level flow based on the project description.</DialogDescription>
                        </DialogHeader>
                        <ol className="space-y-3">
                          {architectureSteps.map((step, index) => <li key={step} className="flex items-center gap-3 rounded-md border border-border bg-muted/40 p-3 text-sm"><span className="font-mono text-xs text-primary">0{index + 1}</span>{step}</li>)}
                        </ol>
                      </DialogContent>
                    </Dialog>
                  )}
                  <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground"><GitBranch aria-hidden="true" className="h-3.5 w-3.5" /> GitHub link not provided</span>
                  {project.architecture && <span className="ml-auto font-mono text-xs text-muted-foreground">Architecture view</span>}
                </div>
              </article>
            );
          })}
        </div>
        <p className="mt-6 font-mono text-xs text-muted-foreground">AgroClaim is not included; no repository evidence was found.</p>
      </div>
    </section>
  );
};
