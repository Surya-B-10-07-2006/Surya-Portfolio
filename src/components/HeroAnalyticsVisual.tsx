import { useEffect, useRef } from "react";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer,
  Tooltip, XAxis, YAxis,
} from "recharts";

const trend = [
  { label: "W1", value: 32 }, { label: "W2", value: 45 }, { label: "W3", value: 39 },
  { label: "W4", value: 58 }, { label: "W5", value: 52 }, { label: "W6", value: 74 },
];
const comparisons = [
  { label: "A", current: 42, previous: 30 }, { label: "B", current: 65, previous: 48 },
  { label: "C", current: 51, previous: 62 }, { label: "D", current: 78, previous: 58 },
];
const accuracy = [{ value: 78 }, { value: 22 }];
const pipeline = ["Ingest", "Clean", "Model", "Dashboard"];

export const HeroAnalyticsVisual = () => {
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let pointerX = 0;
    let pointerY = 0;
    let scrollY = window.scrollY;

    const updateTransforms = () => {
      const scrollDrift = Math.sin(scrollY * 0.004) * 4;
      scene.style.setProperty("--scene-x", `${pointerX}deg`);
      scene.style.setProperty("--scene-y", `${pointerY + scrollDrift}deg`);
    };
    const handlePointer = (event: PointerEvent) => {
      if (reduceMotion.matches) return;
      const bounds = scene.getBoundingClientRect();
      pointerX = ((event.clientY - bounds.top) / bounds.height - 0.5) * -7;
      pointerY = ((event.clientX - bounds.left) / bounds.width - 0.5) * 9;
      updateTransforms();
    };
    const handleScroll = () => {
      scrollY = window.scrollY;
      updateTransforms();
    };
    const resetPointer = () => {
      pointerX = 0;
      pointerY = 0;
      updateTransforms();
    };
    scene.addEventListener("pointermove", handlePointer);
    scene.addEventListener("pointerleave", resetPointer);
    window.addEventListener("scroll", handleScroll, { passive: true });
    const handleMotionChange = () => {
      if (reduceMotion.matches) resetPointer();
    };
    reduceMotion.addEventListener("change", handleMotionChange);
    return () => {
      scene.removeEventListener("pointermove", handlePointer);
      scene.removeEventListener("pointerleave", resetPointer);
      window.removeEventListener("scroll", handleScroll);
      reduceMotion.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <div className="hero-analytics-scene" ref={sceneRef} aria-label="Illustrative analytics dashboard visual">
      <div className="hero-analytics-depth">
        <article className="hero-visual-card hero-trend-card">
          <div className="hero-visual-heading"><span>Trend overview</span><span className="hero-visual-tag">SERIES A</span></div>
          <div className="hero-chart-wrap">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trend} margin={{ top: 8, right: 4, bottom: 0, left: -24 }}>
                <defs><linearGradient id="heroTrendFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#22d3ee" stopOpacity={0.28} /><stop offset="100%" stopColor="#22d3ee" stopOpacity={0.01} /></linearGradient></defs>
                <CartesianGrid stroke="var(--chart-grid)" strokeDasharray="3 5" vertical={false} />
                <XAxis dataKey="label" tick={{ fill: "var(--chart-muted)", fontSize: 9 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "var(--chart-muted)", fontSize: 9 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: "var(--chart-tooltip)", border: "1px solid var(--chart-border)", borderRadius: 8, color: "var(--chart-text)", fontSize: 11 }} />
                <Area type="monotone" dataKey="value" stroke="#22d3ee" strokeWidth={2.2} fill="url(#heroTrendFill)" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="hero-visual-card hero-bars-card">
          <div className="hero-visual-heading"><span>Segment comparison</span><span className="hero-visual-tag">DEMO</span></div>
          <div className="hero-chart-wrap hero-bar-chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisons} margin={{ top: 5, right: 4, bottom: 0, left: -25 }}>
                <CartesianGrid stroke="var(--chart-grid)" strokeDasharray="3 5" vertical={false} />
                <XAxis dataKey="label" tick={{ fill: "var(--chart-muted)", fontSize: 9 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "var(--chart-muted)", fontSize: 9 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: "var(--chart-tooltip)", border: "1px solid var(--chart-border)", borderRadius: 8, color: "var(--chart-text)", fontSize: 11 }} />
                <Bar dataKey="current" fill="#22d3ee" radius={[3, 3, 0, 0]} />
                <Bar dataKey="previous" fill="#8b5cf6" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="hero-chart-legend"><span><i className="legend-cyan" /> Current</span><span><i className="legend-violet" /> Previous</span></div>
        </article>

        <article className="hero-visual-card hero-gauge-card">
          <div className="hero-visual-heading"><span>Model accuracy</span><span className="hero-visual-tag">ILLUSTRATIVE</span></div>
          <div className="hero-gauge">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={accuracy} dataKey="value" startAngle={90} endAngle={-270} innerRadius="72%" outerRadius="94%" stroke="none">
                  <Cell fill="#8b5cf6" /><Cell fill="var(--chart-track)" />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="hero-gauge-label"><strong>78%</strong><span>Illustrative</span></div>
          </div>
        </article>

        <article className="hero-visual-card hero-pipeline-card">
          <div className="hero-visual-heading"><span>Data pipeline</span><span className="hero-visual-tag">FLOW</span></div>
          <ol className="hero-pipeline">
            {pipeline.map((step, index) => <li key={step}><span className="pipeline-node">{index + 1}</span><span>{step}</span>{index < pipeline.length - 1 && <span aria-hidden="true" className="pipeline-link" />}</li>)}
          </ol>
        </article>

        <article className="hero-visual-card hero-kpi-card">
          <p className="hero-visual-tag">LIVE METRIC / DEMO</p>
          <p className="hero-kpi-label">Signal index</p>
          <p className="hero-kpi-value">+12.8<span>%</span></p>
          <svg viewBox="0 0 120 30" aria-label="Illustrative KPI sparkline"><path d="M1 24 C12 20 12 23 22 17 S34 21 43 14 S54 17 64 10 S76 17 86 8 S102 11 119 2" fill="none" stroke="#10b981" strokeWidth="2" /></svg>
        </article>
      </div>
      <p className="hero-visual-caption">Illustrative sample data</p>
    </div>
  );
};
