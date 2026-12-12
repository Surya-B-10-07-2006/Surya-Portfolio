import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const chartTabs = ["Trend line", "Bar comparison", "Correlation heatmap", "Feature importance", "Confusion matrix"] as const;
type ChartTab = (typeof chartTabs)[number];

const Plot = ({ type }: { type: ChartTab }) => {
  if (type === "Correlation heatmap") {
    return <div className="grid w-fit grid-cols-5 gap-2" role="img" aria-label="Illustrative correlation heatmap with sample cells">
      {Array.from({ length: 25 }, (_, i) => <span key={i} className="h-8 w-8 rounded-sm" style={{ backgroundColor: `hsl(190 75% ${90 - ((i * 17) % 70)}% / 0.9)` }} />)}
    </div>;
  }
  if (type === "Feature importance") {
    return <div className="w-full max-w-xl space-y-4" role="img" aria-label="Illustrative feature importance ranking using sample values">
      {["Feature A", "Feature B", "Feature C", "Feature D"].map((label, index) => <div key={label} className="grid grid-cols-[7rem_1fr] items-center gap-3 text-xs"><span className="text-muted-foreground">{label}</span><span className="h-3 rounded-sm bg-muted"><span className="block h-3 rounded-sm bg-violet-500/80" style={{ width: `${90 - index * 17}%` }} /></span></div>)}
    </div>;
  }
  if (type === "Confusion matrix") {
    return <div className="grid grid-cols-2 gap-2" role="img" aria-label="Illustrative confusion matrix with sample values">
      {[["Sample", "Sample"], ["Sample", "Sample"]].flat().map((cell, index) => <span key={index} className={`flex h-20 w-28 items-center justify-center rounded ${index === 0 || index === 3 ? "bg-primary/25" : "bg-muted"} font-mono text-xs text-muted-foreground`}>{cell}</span>)}
    </div>;
  }
  if (type === "Bar comparison") {
    return <div className="flex h-48 w-full max-w-xl items-end gap-5 border-b border-l border-border px-6 pb-0 pt-4" role="img" aria-label="Illustrative bar comparison using sample values">
      {[35, 62, 48, 82, 57].map((height, index) => <span key={index} className="relative flex-1 rounded-t-sm bg-emerald-500/75" style={{ height: `${height}%` }}><span className="absolute -bottom-6 left-1/2 -translate-x-1/2 font-mono text-[10px] text-muted-foreground">A{index + 1}</span></span>)}
    </div>;
  }
  return <svg className="h-48 w-full max-w-xl overflow-visible" viewBox="0 0 420 150" role="img" aria-label="Illustrative trend line using sample values">
    <path d="M12 125 H410 M12 80 H410 M12 35 H410" stroke="hsl(var(--border))" strokeDasharray="3 5" />
    <path d="M14 112 C55 106 54 68 98 77 S150 112 192 76 S250 66 284 48 S350 57 408 18" fill="none" stroke="hsl(var(--primary))" strokeWidth="3" />
    {[14, 98, 192, 284, 408].map((x, index) => <circle key={x} cx={x} cy={[112, 77, 76, 48, 18][index]} r="4" fill="hsl(var(--primary))" />)}
  </svg>;
};

export const VisualIntelligence = () => {
  const [activeTab, setActiveTab] = useState<ChartTab>("Trend line");
  return (
    <section id="analytics" className="scroll-mt-20 px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Visual Intelligence</p>
          <h2 className="mt-3 font-heading text-3xl font-semibold sm:text-4xl">Reading the shape of data</h2>
          <p className="mt-3 text-muted-foreground">A small gallery of visualization patterns—not project results.</p>
        </div>
        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as ChartTab)} className="mt-8">
          <TabsList className="flex h-auto flex-wrap justify-start gap-1 bg-transparent p-0">
            {chartTabs.map((tab) => <TabsTrigger key={tab} value={tab} className="rounded-full border border-border bg-card px-3 py-2 text-xs data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">{tab}</TabsTrigger>)}
          </TabsList>
          {chartTabs.map((tab) => <TabsContent key={tab} value={tab}>
            <div className="mt-4 rounded-xl border border-border bg-card p-5 sm:p-8">
              <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-heading text-lg font-semibold">{tab}</h3>
                <span className="rounded-full bg-primary/10 px-3 py-1 font-mono text-xs text-primary">Illustrative sample data</span>
              </div>
              <Plot type={activeTab} />
            </div>
          </TabsContent>)}
        </Tabs>
      </div>
    </section>
  );
};
