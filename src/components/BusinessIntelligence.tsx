import { Activity, ArrowUpRight, BarChart3, CircleHelp } from "lucide-react";

const decisionAreas = ["KPI monitoring", "Trend identification", "Comparative analysis", "Dashboard development", "Data-driven recommendations"];

export const BusinessIntelligence = () => (
  <section className="section-alt px-4 py-24 sm:px-6">
    <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Business Intelligence</p>
        <h2 className="mt-3 font-heading text-3xl font-semibold sm:text-4xl">From Data to Business Decisions</h2>
        <p className="mt-4 leading-7 text-muted-foreground">Translate analysis into a clear view of performance and practical next steps.</p>
        <ul className="mt-6 space-y-3">
          {decisionAreas.map((item) => <li key={item} className="flex items-center gap-3 text-sm"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />{item}</li>)}
        </ul>
      </div>

      <div className="rounded-xl border border-border bg-card p-5 shadow-sm sm:p-7" aria-label="Demonstration BI dashboard">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-4">
          <div><p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Dashboard preview</p><h3 className="mt-1 font-heading text-lg font-semibold">Performance overview</h3></div>
          <span className="rounded-full bg-primary/10 px-3 py-1 font-mono text-xs text-primary">Demonstration data</span>
        </div>
        <div className="grid gap-3 py-5 sm:grid-cols-3">
          {[["KPI summary", Activity], ["Trend view", BarChart3], ["Decision notes", CircleHelp]].map(([label, Icon]) => {
            const ItemIcon = Icon as typeof Activity;
            return <div key={label as string} className="rounded-lg border border-border bg-background p-3"><ItemIcon aria-hidden="true" className="h-4 w-4 text-primary" /><p className="mt-3 font-mono text-[10px] uppercase text-muted-foreground">{label as string}</p><p className="mt-1 text-sm font-medium">Sample view</p></div>;
          })}
        </div>
        <div className="grid gap-5 sm:grid-cols-[1.4fr_0.6fr]">
          <div className="rounded-lg border border-border bg-background p-4">
            <div className="mb-5 flex items-center justify-between"><span className="text-sm font-medium">Trend comparison</span><span className="font-mono text-[10px] text-muted-foreground">DEMO</span></div>
            <div className="flex h-24 items-end gap-2 border-b border-border">
              {[30, 48, 41, 66, 56, 76, 62, 88, 72].map((height, index) => <span key={index} className={`flex-1 rounded-t-sm ${index % 3 === 0 ? "bg-emerald-500/60" : "bg-primary/70"}`} style={{ height: `${height}%` }} />)}
            </div>
            <div className="mt-2 flex justify-between font-mono text-[10px] text-muted-foreground"><span>Period A</span><span>Period B</span><span>Period C</span></div>
          </div>
          <div className="rounded-lg border border-border bg-background p-4">
            <p className="text-sm font-medium">Decision note</p>
            <p className="mt-3 text-xs leading-5 text-muted-foreground">Illustrative summary based on demonstration data. Replace with validated findings for a real dataset.</p>
            <span className="mt-4 inline-flex items-center gap-1 text-xs text-primary">Explore analysis <ArrowUpRight aria-hidden="true" className="h-3 w-3" /></span>
          </div>
        </div>
      </div>
    </div>
  </section>
);
