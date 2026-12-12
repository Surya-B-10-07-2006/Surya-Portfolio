import { ExternalLink } from "lucide-react";

const certifications = [
  { title: "SQL (Basic, Intermediate, Advanced)", issuer: "HackerRank", date: "Apr 2026" },
  { title: "Google Data Analytics", issuer: "Google", date: "May 2026" },
  { title: "Deloitte Data Analytics Job Simulation", issuer: "Forage", date: "Jul 2025" },
  { title: "Python for Data Analysis: Pandas & NumPy", issuer: "Coursera", date: "Jul 2025" },
  { title: "Quantium Data Analytics Job Simulation", issuer: "Forage", date: "Jan 2026" },
];

export const Education = () => (
  <section id="education" className="scroll-mt-20 bg-section px-4 py-24 sm:px-6">
    <div className="mx-auto max-w-7xl">
      <div className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Journey</p>
        <h2 className="mt-3 font-heading text-3xl font-semibold sm:text-4xl">Education &amp; Experience</h2>
        <p className="mt-3 text-muted-foreground">A timeline of learning, applied work, and recognition.</p>
      </div>

      <ol className="relative mt-10 space-y-5 border-l border-border pl-6 sm:pl-8">
        <li className="relative rounded-xl border border-border bg-card p-5 sm:p-7">
          <span className="absolute -left-[2.05rem] top-7 h-3 w-3 rounded-full border-2 border-background bg-primary sm:-left-[2.55rem]" />
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div><p className="font-mono text-xs uppercase tracking-widest text-primary">Jul 2026</p><h3 className="mt-2 font-heading text-xl font-semibold">Data Engineering with GenAI on Cloud Intern</h3><p className="mt-1 text-sm text-muted-foreground">CodeBoosters</p></div>
            <span className="rounded-full bg-primary/10 px-3 py-1 font-mono text-xs text-primary">Internship</span>
          </div>
          <ul className="mt-5 list-inside list-disc space-y-2 text-sm leading-6 text-muted-foreground">
            <li>Built DataPulse AI for automated data cleaning, validation, preprocessing, and quality assessment across <strong className="font-semibold text-sky-600 dark:text-sky-400">10,000+ records</strong>.</li>
            <li>Reduced manual data-preparation effort by <strong className="font-semibold text-sky-600 dark:text-sky-400">80%</strong>.</li>
            <li>Built scalable ETL pipelines using SQL, Pandas, APIs, PySpark, and GenAI, with a <strong className="font-semibold text-sky-600 dark:text-sky-400">30% processing efficiency gain</strong>.</li>
          </ul>
        </li>

        <li className="relative rounded-xl border border-border bg-card p-5 sm:p-7">
          <span className="absolute -left-[2.05rem] top-7 h-3 w-3 rounded-full border-2 border-background bg-emerald-500 sm:-left-[2.55rem]" />
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div><p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">TODO: Internship dates not provided</p><h3 className="mt-2 font-heading text-xl font-semibold">MERN Stack Intern</h3><p className="mt-1 text-sm text-muted-foreground">Infoziant · internship project description also references AlgoTutor</p></div>
            <a href="/Mern%20Intern%20Certificate.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">View Certificate <ExternalLink aria-hidden="true" className="h-4 w-4" /></a>
          </div>
          <p className="mt-5 text-sm leading-6 text-muted-foreground">Built responsive React interfaces, integrated REST APIs, and worked with Node.js, Express.js, and MongoDB. Gained full-stack experience across frontend development, backend logic, database operations, debugging, and Git workflows.</p>
          <div className="mt-4 flex flex-wrap gap-2">{["MongoDB", "Express.js", "React.js", "Node.js", "REST APIs", "JavaScript", "Git", "Responsive Design"].map((item) => <span key={item} className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-[11px] text-muted-foreground">{item}</span>)}</div>
        </li>

        <li className="relative rounded-xl border border-border bg-card p-5 sm:p-7">
          <span className="absolute -left-[2.05rem] top-7 h-3 w-3 rounded-full border-2 border-background bg-primary sm:-left-[2.55rem]" />
          <p className="font-mono text-xs uppercase tracking-widest text-primary">2024–2028</p>
          <h3 className="mt-2 font-heading text-xl font-semibold">Bachelor of Technology</h3>
          <p className="mt-1 text-sm text-muted-foreground">Artificial Intelligence and Data Science · Sri Eshwar College of Engineering</p>
          <p className="mt-4 inline-flex rounded-md bg-primary/10 px-3 py-1.5 font-mono text-sm text-primary">CGPA <strong className="ml-2">7.35</strong></p>
        </li>

        <li className="relative grid gap-5 sm:grid-cols-2">
          <article className="relative rounded-xl border border-border bg-card p-5">
            <span className="absolute -left-[2.05rem] top-7 h-3 w-3 rounded-full border-2 border-background bg-muted-foreground sm:-left-[2.55rem]" />
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">2023–2024</p>
            <h3 className="mt-2 font-heading text-lg font-semibold">HSC</h3>
            <p className="mt-1 text-sm text-muted-foreground">Government Higher Secondary School</p>
            <p className="mt-4 font-mono text-sm">87.5%</p>
          </article>
          <article className="relative rounded-xl border border-border bg-card p-5">
            <span className="absolute -left-[2.05rem] top-7 h-3 w-3 rounded-full border-2 border-background bg-muted-foreground sm:-left-[2.55rem]" />
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">2021–2022</p>
            <h3 className="mt-2 font-heading text-lg font-semibold">SSLC</h3>
            <p className="mt-1 text-sm text-muted-foreground">Government Higher Secondary School</p>
            <p className="mt-4 font-mono text-sm">64.5%</p>
          </article>
        </li>
      </ol>

      <div className="mt-12 grid gap-8 lg:grid-cols-[0.65fr_1.35fr]">
        <section className="rounded-xl border border-border bg-card p-6">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">Achievements</p>
          <ul className="mt-4 space-y-4 text-sm leading-6">
            <li><strong className="font-semibold">Finalist</strong>, India Innovates 2026</li>
            <li><strong className="font-semibold">5+</strong> inter-college hackathons and exhibitions</li>
          </ul>
        </section>
        <section id="certifications" className="scroll-mt-24">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">Certifications</p>
          <ul className="mt-4 divide-y divide-border rounded-xl border border-border bg-card">
            {certifications.map((certificate) => <li key={certificate.title} className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center">
              <div><h3 className="font-medium">{certificate.title}</h3><p className="mt-1 text-sm text-muted-foreground">{certificate.issuer} <span aria-hidden="true">·</span> {certificate.date}</p></div>
              <a role="link" aria-disabled="true" tabIndex={0} className="inline-flex w-fit items-center gap-1.5 rounded-md border border-dashed border-border px-3 py-1.5 text-xs text-muted-foreground" aria-label="View Certificate — TODO: certificate URL not provided">View Certificate <span className="font-mono text-primary">TODO: URL</span></a>
            </li>)}
          </ul>
        </section>
      </div>
    </div>
  </section>
);
