import { useEffect, useMemo, useState } from "react";

const skillIconUrls: Record<string, string> = {
  Python: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  SQL: "https://unpkg.com/lucide-static/icons/database.svg",
  C: "https://ih1.redbubble.net/image.5613576729.6689/st,small,507x507-pad,600x600,f8f8f8.jpg",
  JavaScript: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  Pandas: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg",
  NumPy: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg",
  SciPy: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8P7fv1TPe-xfjGKfzIFa4HnXsDbMWTrVzxl72WP9ypFEM-e2gSE3gxAw&s=10",
  Matplotlib: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/matplotlib/matplotlib-original.svg",
  Seaborn: "https://seaborn.pydata.org/_images/logo-mark-lightbg.svg",
  Plotly: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/plotly/plotly-original.svg",
  Tableau: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3w0W9cjVP6puOj2NeibZoZChkVBxT9dAZspEzpOdnRA&s=10",
  "Power BI": "https://miro.medium.com/v2/resize:fit:1400/1*Oxo-u9GMK3zbEM5h-FiVnQ.png",
  DAX: "https://miro.medium.com/v2/resize:fit:1400/1*Oxo-u9GMK3zbEM5h-FiVnQ.png",
  "Power Query": "https://miro.medium.com/v2/resize:fit:1400/1*Oxo-u9GMK3zbEM5h-FiVnQ.png",
  Excel: "https://i.pinimg.com/474x/4d/9e/99/4d9e991156401ce1badd4b115071feac.jpg",
  "KPI analysis": "https://unpkg.com/lucide-static/icons/line-chart.svg",
  "Scikit-learn": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg",
  XGBoost: "https://miro.medium.com/1*yhE3CBwTrlXcAIvNJNTQiA.png",
  "Random Forest": "https://static.thenounproject.com/png/961660-200.png",
  SHAP: "https://miro.medium.com/1*d3R7xA7KH9mi-nrmp0t2UA.png",
  Clustering: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWF15Pn3xXsKSg11pv1WES19b7A8COlGajekhBvoqT_lv3umZrtbxAl5o&s=10",
  Forecasting: "https://unpkg.com/lucide-static/icons/line-chart.svg",
  Groq: "https://unpkg.com/lucide-static/icons/cpu.svg",
  "LangChain-style orchestration": "https://unpkg.com/lucide-static/icons/workflow.svg",
  RAG: "https://unpkg.com/lucide-static/icons/network.svg",
  MySQL: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  MongoDB: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  FastAPI: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
  "REST APIs": "https://unpkg.com/lucide-static/icons/network.svg",
  Streamlit: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/streamlit/streamlit-original.svg",
  Git: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  GitHub: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  AWS: "https://1000logos.net/wp-content/uploads/2025/03/Amazon-Web-Services-Emblem.png",
  "Google Colab": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecolab/googlecolab-original.svg",
};

const skillDescriptions: Record<string, string> = {
  Python: "Write scripts for analysis and data workflows.",
  SQL: "Query, join, and shape relational data.",
  C: "Practice systems programming and core language concepts.",
  JavaScript: "Build interactive web experiences and application logic.",
  Pandas: "Clean, transform, and analyze tabular data.",
  NumPy: "Work with numerical arrays and vectorized computation.",
  SciPy: "Apply scientific and statistical computing tools.",
  Matplotlib: "Create customizable visualizations for exploratory analysis.",
  Seaborn: "Build clear statistical charts from structured data.",
  Plotly: "Create interactive data visualizations.",
  Tableau: "Design dashboards that communicate analytical findings.",
  "Power BI": "Build interactive dashboards for business reporting.",
  DAX: "Define measures and calculations for analytical models.",
  "Power Query": "Prepare and reshape data for reporting.",
  Excel: "Organize, analyze, and present spreadsheet data.",
  "KPI analysis": "Track performance indicators and surface meaningful changes.",
  "Scikit-learn": "Train and evaluate practical machine learning models.",
  XGBoost: "Build boosted tree models for predictive analysis.",
  "Random Forest": "Use an ensemble of decision trees for classification and regression.",
  SHAP: "Explain model predictions through feature contributions.",
  Clustering: "Discover structure in unlabeled data.",
  Forecasting: "Estimate future trends from historical observations.",
  Groq: "Connect fast language model inference to data workflows.",
  "LangChain-style orchestration": "Compose language model tools and retrieval steps.",
  RAG: "Ground generated answers in retrieved source material.",
  MySQL: "Store and query structured relational data.",
  MongoDB: "Work with document-oriented data storage.",
  FastAPI: "Build typed APIs for analytical applications.",
  "REST APIs": "Connect services through consistent HTTP interfaces.",
  Streamlit: "Turn data workflows into interactive applications.",
  Git: "Track changes and collaborate on code.",
  GitHub: "Host repositories and coordinate software development.",
  AWS: "Deploy and manage cloud-based workloads.",
  "Google Colab": "Run shareable notebooks for coding and analysis.",
};

const skillGroups: { id: string; aliases?: string[]; category: string; description: string; accent: string; items: string[] }[] = [
  { id: "skill-programming", category: "Programming", description: "Core tools for querying, scripting, and developing data solutions.", accent: "cyan", items: ["Python", "SQL", "C", "JavaScript"] },
  { id: "skill-business-intelligence", aliases: ["skill-data-analytics"], category: "Data Analytics & BI", description: "Explore data and communicate performance through clear reporting.", accent: "cyan", items: ["Matplotlib", "Seaborn", "Plotly", "Tableau", "Power BI", "DAX", "Power Query", "Excel", "KPI analysis"] },
  { id: "skill-data-science", category: "Data Science", description: "Prepare data and apply statistical thinking to discovery and prediction.", accent: "emerald", items: ["Pandas", "NumPy", "SciPy"] },
  { id: "skill-machine-learning", category: "Machine Learning", description: "Develop, evaluate, and explain predictive approaches.", accent: "violet", items: ["Scikit-learn", "XGBoost", "Random Forest", "SHAP", "Clustering", "Forecasting"] },
  { id: "skill-genai", category: "LLMs & GenAI", description: "Connect language models with data workflows and retrieval.", accent: "amber", items: ["Groq", "LangChain-style orchestration", "RAG"] },
  { id: "skill-databases", category: "Databases", description: "Store and query data across relational and document databases.", accent: "emerald", items: ["MySQL", "MongoDB"] },
  { id: "skill-backend", category: "Backend & Tools", description: "Build, connect, and deploy data applications.", accent: "cyan", items: ["FastAPI", "REST APIs", "Streamlit", "Git", "GitHub", "AWS", "Google Colab"] },
];

const categories = ["All", ...skillGroups.map((group) => group.category)];

const SkillIconCard = ({ name, accent }: { name: string; accent: string }) => {
  const [failed, setFailed] = useState(false);

  return (
    <li data-card data-magnetic data-accent={accent} data-visual="bars" title={skillDescriptions[name]} className="skill-tilt-card flex min-h-32 flex-col items-center justify-center gap-3 rounded-lg border border-border bg-background p-3 text-center">
      <span className="flex h-12 w-full items-center justify-center">
        {failed ? (
          <span className="rounded border border-border bg-muted px-2 py-1 font-mono text-[10px] text-muted-foreground">{name}</span>
        ) : (
          <img
            src={skillIconUrls[name]}
            alt={`${name} icon`}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-10 w-10 object-contain"
            onError={() => setFailed(true)}
          />
        )}
      </span>
      <span className="font-mono text-xs leading-5 text-foreground">{name}</span>
      <span className="sr-only">{skillDescriptions[name]}</span>
    </li>
  );
};

export const Skills = () => {
  const [category, setCategory] = useState("All");
  const [requestedGroup, setRequestedGroup] = useState<string | null>(null);
  const visibleGroups = useMemo(() => category === "All" ? skillGroups : skillGroups.filter((group) => group.category === category), [category]);

  useEffect(() => {
    const handleShowSkillGroup = (event: Event) => {
      const targetId = (event as CustomEvent<string>).detail;
      setRequestedGroup(targetId);
      setCategory("All");
    };

    window.addEventListener("portfolio:show-skill-group", handleShowSkillGroup);
    return () => window.removeEventListener("portfolio:show-skill-group", handleShowSkillGroup);
  }, []);

  useEffect(() => {
    if (!requestedGroup || category !== "All") return;
    const frame = window.requestAnimationFrame(() => {
      const target = document.getElementById(requestedGroup);
      if (target) {
        window.history.replaceState(null, "", `#${requestedGroup}`);
        target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      }
      setRequestedGroup(null);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [category, requestedGroup]);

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
            <select value={category} onChange={(event) => setCategory(event.target.value)} className="rounded-md border border-border bg-card px-3 py-2 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              {categories.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
        </div>
        <div className="card-grid mt-10 grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleGroups.map((group, index) => {
            const wideCard = visibleGroups.length === 7 && index === visibleGroups.length - 1;
            return (
            <article id={group.id} key={group.category} data-card data-magnetic data-accent={group.accent} data-visual="network" className={`rounded-xl border border-border bg-card p-5 sm:p-6 ${wideCard ? "md:col-span-2 md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:items-center md:gap-6 lg:col-span-3" : ""}`}>
              {group.aliases?.map((alias) => <span key={alias} id={alias} className="scroll-mt-24" />)}
              <div className={wideCard ? "md:col-start-1 md:row-start-1 md:self-center" : ""}>
                <h3 className="font-heading text-lg font-semibold">{group.category}</h3>
                <p className="mt-1 min-h-10 text-sm text-muted-foreground">{group.description}</p>
              </div>
              <ul className={`${wideCard ? "md:col-start-2 md:row-start-1 md:mt-0 md:content-center" : "mt-4"} grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4`}>
                {group.items.map((skill) => <SkillIconCard key={skill} name={skill} accent={group.accent} />)}
              </ul>
            </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
