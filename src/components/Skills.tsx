import { useMemo, useState } from "react";

const skillGroups: { id: string; aliases?: string[]; category: string; description: string; items: string[] }[] = [
  { id: "skill-programming", category: "Programming", description: "Core tools for querying, scripting, and developing data solutions.", items: ["Python", "SQL", "C", "JavaScript"] },
  { id: "skill-data-analytics", aliases: ["skill-data-science"], category: "Data Manipulation", description: "Prepare, transform, and reason about structured datasets.", items: ["Pandas", "NumPy", "SciPy"] },
  { id: "skill-visualization", category: "Data Visualization", description: "Explore patterns and communicate findings visually.", items: ["Matplotlib", "Seaborn", "Plotly", "Tableau"] },
  { id: "skill-business-intelligence", category: "Business Intelligence", description: "Build reporting workflows that support decisions.", items: ["Power BI", "DAX", "Power Query", "Excel", "KPI analysis"] },
  { id: "skill-machine-learning", category: "Machine Learning", description: "Develop, evaluate, and explain predictive approaches.", items: ["Scikit-learn", "XGBoost", "Random Forest", "SHAP", "Clustering", "Forecasting"] },
  { id: "skill-genai", category: "LLMs & GenAI", description: "Connect language models with data workflows and retrieval.", items: ["Groq", "LangChain-style orchestration", "RAG"] },
  { id: "skill-databases", category: "Databases", description: "Store and query data across relational and document databases.", items: ["MySQL", "MongoDB"] },
  { id: "skill-backend", category: "Backend & Tools", description: "Build, connect, and deploy data applications.", items: ["FastAPI", "REST APIs", "Streamlit", "Git", "GitHub", "AWS", "Google Colab"] },
];

const categories = ["All", ...skillGroups.map((group) => group.category)] as const;
const foundation = ["Java", "Spring Boot", "Hibernate", "JDBC"];

export const Skills = () => {
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const visibleGroups = useMemo(() => category === "All" ? skillGroups : skillGroups.filter((group) => group.category === category), [category]);

  return (
    <section id="expertise" className="scroll-mt-20 bg-section px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Expertise / Stack</p>
            <h2 className="mt-3 font-heading text-3xl font-semibold sm:text-4xl">Skills Ecosystem</h2>
            <p className="mt-3 text-muted-foreground">A working toolkit across analytics, machine learning, and application development.</p>
          </div>
          <label className="flex items-center gap-3 text-sm text-muted-foreground">
            <span>Filter</span>
            <select value={category} onChange={(event) => setCategory(event.target.value as (typeof categories)[number])} className="rounded-md border border-border bg-card px-3 py-2 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              {categories.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visibleGroups.map((group) => (
            <article id={group.id} key={group.category} className="group rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/50 focus-within:border-primary/50">
              {group.aliases?.map((alias) => <span key={alias} id={alias} className="scroll-mt-24" />)}
              <h3 className="font-heading text-lg font-semibold">{group.category}</h3>
              <p className="mt-1 min-h-10 text-sm text-muted-foreground">{group.description}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li key={skill} tabIndex={0} title={`${skill}: ${group.description}`} aria-label={`${skill}. ${group.description}`} className="rounded-md border border-border bg-background px-2.5 py-1.5 font-mono text-xs text-foreground transition-colors hover:border-primary/60 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="mt-8 border-t border-border pt-5">
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">Foundation</p>
          <div className="flex flex-wrap gap-2">{foundation.map((item) => <span key={item} className="rounded-full border border-border bg-card px-3 py-1 font-mono text-[11px] text-muted-foreground">{item}</span>)}</div>
        </div>
      </div>
    </section>
  );
};
