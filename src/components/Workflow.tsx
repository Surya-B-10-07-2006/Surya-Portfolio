import { useEffect, useRef, useState } from "react";

const stages = ["Data Collection", "Cleaning", "EDA", "Feature Engineering", "Model Development", "Evaluation", "BI & Recommendations"];

export const Workflow = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.2 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="journey" ref={sectionRef} className="scroll-mt-20 px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Method</p>
        <h2 className="mt-3 font-heading text-3xl font-semibold sm:text-4xl">How I Approach Data Problems</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">A deliberate path from a raw question to a decision-ready recommendation.</p>
        <div className={`workflow-track mt-12 ${visible ? "workflow-visible" : ""}`}>
          <ol className="relative grid gap-3 lg:grid-cols-7">
            {stages.map((stage, index) => (
              <li key={stage} className="workflow-step flex min-h-24 items-center gap-4 rounded-lg border border-border bg-card p-4 lg:min-h-36 lg:flex-col lg:items-start">
                <span className="font-mono text-xs text-primary">0{index + 1}</span>
                <span className="font-heading text-sm font-medium leading-5">{stage}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
