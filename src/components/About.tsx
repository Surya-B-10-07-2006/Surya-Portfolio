import { Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { aboutProfileImage } from "@/config/images";

const highlights = [
  "B.Tech AI & Data Science, Sri Eshwar College of Engineering (2024–2028), CGPA 7.35",
  "Data Engineering internship at CodeBoosters (2026)",
  "Finalist, India Innovates 2026",
];

export const About = () => (
  <section id="about" className="scroll-mt-20 px-4 py-20 sm:px-6 lg:py-24">
    <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
      <img
        src={aboutProfileImage}
        alt="Surya B, Data Analytics and Data Science"
        className="mx-auto aspect-[4/5] w-full max-w-[320px] rounded-2xl border-2 border-cyan-500 object-cover object-top lg:mx-0 lg:max-h-[430px]"
      />
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">Data Analytics | Data Science | Business Intelligence</p>
        <h2 className="mt-3 font-heading text-3xl font-semibold sm:text-4xl">About Me</h2>
        <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground">
          I&apos;m an AI &amp; Data Science student focused on analytics and data science. I work across the full workflow: cleaning raw data with Python and Pandas, querying with SQL, building Power BI dashboards that track KPIs, and training predictive models with XGBoost and Random Forest.
        </p>
        <ul className="mt-6 space-y-3">
          {highlights.map((highlight) => <li key={highlight} className="flex items-start gap-3 text-sm leading-6 text-foreground"><span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />{highlight}</li>)}
        </ul>
        <Button asChild variant="outline" className="mt-7">
          <a href="/Surya_Resume.pdf" target="_blank" rel="noopener noreferrer"><Eye aria-hidden="true" /> View CV</a>
        </Button>
      </div>
    </div>
  </section>
);
