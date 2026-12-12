import { useState } from "react";
import { ExternalLink } from "lucide-react";

const OrganizationLogo = ({ organization, src, fallback }: { organization: string; src: string; fallback: string }) => {
  const [failed, setFailed] = useState(false);
  const className = "h-14 w-14 rounded-xl border border-slate-200 bg-white p-2 object-contain shadow-sm sm:h-20 sm:w-20";

  if (failed) {
    return <span aria-label={`${organization} logo unavailable`} className={`flex ${className} shrink-0 items-center justify-center font-mono text-[10px] text-slate-600`}>{fallback}</span>;
  }

  return (
    <img
      src={src}
      alt={`${organization} logo`}
      loading="lazy"
      referrerPolicy="no-referrer"
      className={`${className} shrink-0`}
      onError={() => setFailed(true)}
    />
  );
};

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
        <p className="mt-3 text-muted-foreground">A timeline of education and applied work.</p>
      </div>

      <ol className="relative mt-10 space-y-5 border-l border-border pl-6 sm:pl-8">
        <li data-card data-accent="cyan" data-visual="bars" data-has-logo className="relative rounded-xl border border-border bg-card p-5 sm:p-7">
          <span className="absolute -left-[2.05rem] top-7 h-3 w-3 rounded-full border-2 border-background bg-primary sm:-left-[2.55rem]" />
          <div className="flex items-start gap-4">
            <div className="min-w-0 flex-1">
              <p className="font-mono text-xs uppercase tracking-widest text-primary">Jul 2026</p>
              <h3 className="mt-2 font-heading text-xl font-semibold">Data Engineering with GenAI on Cloud Intern</h3>
              <div className="mt-1 flex flex-wrap items-center gap-2">
                <p className="text-sm text-muted-foreground">CodeBoosters</p>
                <span className="rounded-full bg-primary/10 px-3 py-1 font-mono text-xs text-primary">Internship</span>
              </div>
              <ul className="mt-5 list-inside list-disc space-y-2 text-sm leading-6 text-muted-foreground">
                <li>Built DataPulse AI for automated data cleaning, validation, preprocessing, and quality assessment across <strong className="font-semibold text-sky-600 dark:text-sky-400">10,000+ records</strong>.</li>
                <li>Reduced manual data-preparation effort by <strong className="font-semibold text-sky-600 dark:text-sky-400">80%</strong>.</li>
                <li>Built scalable ETL pipelines using SQL, Pandas, APIs, PySpark, and GenAI, with a <strong className="font-semibold text-sky-600 dark:text-sky-400">30% processing efficiency gain</strong>.</li>
              </ul>
            </div>
            <aside className="w-14 shrink-0 sm:w-20">
              <OrganizationLogo organization="CodeBoosters" src="https://www.codeboosters.in/images/CODEBOOSTER.jpg" fallback="CB" />
            </aside>
          </div>
        </li>

        <li data-card data-accent="amber" data-visual="cube" data-has-logo className="relative rounded-xl border border-border bg-card p-5 sm:p-7">
          <span className="absolute -left-[2.05rem] top-7 h-3 w-3 rounded-full border-2 border-background bg-emerald-500 sm:-left-[2.55rem]" />
          <div className="flex items-start gap-4">
            <div className="min-w-0 flex-1">
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Internship dates not provided</p>
              <h3 className="mt-2 font-heading text-xl font-semibold">MERN Stack Intern</h3>
              <p className="mt-1 text-sm text-muted-foreground">Infoziant · internship project description also references AlgoTutor</p>
              <a href="/Mern%20Intern%20Certificate.pdf" target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">View Certificate <ExternalLink aria-hidden="true" className="h-4 w-4" /></a>
              <p className="mt-5 text-sm leading-6 text-muted-foreground">Built responsive React interfaces, integrated REST APIs, and worked with Node.js, Express.js, and MongoDB. Gained full-stack experience across frontend development, backend logic, database operations, debugging, and Git workflows.</p>
              <div className="mt-4 flex flex-wrap gap-2">{["MongoDB", "Express.js", "React.js", "Node.js", "REST APIs", "JavaScript", "Git", "Responsive Design"].map((item) => <span key={item} className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-[11px] text-muted-foreground">{item}</span>)}</div>
            </div>
            <aside className="w-14 shrink-0 sm:w-20">
              <OrganizationLogo organization="Infoziant" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSphj5zGNZvqCh81bMXVVYVkOKbMc9n6gSsMciD5S9v7fzTggjojwczHj0&s=10" fallback="IZ" />
            </aside>
          </div>
        </li>

        <li data-card data-accent="cyan" data-visual="network" data-has-logo className="relative rounded-xl border border-border bg-card p-5 sm:p-7">
          <span className="absolute -left-[2.05rem] top-7 h-3 w-3 rounded-full border-2 border-background bg-primary sm:-left-[2.55rem]" />
          <div className="flex items-start gap-4">
            <div className="min-w-0 flex-1">
              <p className="font-mono text-xs uppercase tracking-widest text-primary">2024–2028</p>
              <h3 className="font-heading text-xl font-semibold">Bachelor of Technology</h3>
              <p className="mt-1 text-sm text-muted-foreground">Artificial Intelligence and Data Science · Sri Eshwar College of Engineering</p>
              <p className="mt-4 inline-flex rounded-md bg-primary/10 px-3 py-1.5 font-mono text-sm text-primary">CGPA <strong className="ml-2">7.35</strong></p>
            </div>
            <aside className="w-14 shrink-0 sm:w-20">
              <OrganizationLogo organization="Sri Eshwar College of Engineering" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlT7uoK_I9dXtth3BAaOmjx3EtPbRHsi0mlQKZrP7_NQ&s=10" fallback="SECE" />
            </aside>
          </div>
        </li>

        <li className="relative grid grid-cols-1 gap-5 md:grid-cols-2">
          <article data-card data-accent="emerald" data-visual="bars" data-has-logo className="relative rounded-xl border border-border bg-card p-5 sm:p-7">
            <span className="absolute -left-[2.05rem] top-7 h-3 w-3 rounded-full border-2 border-background bg-muted-foreground sm:-left-[2.55rem]" />
            <div className="flex items-start gap-3">
              <div className="min-w-0 flex-1"><p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">2023–2024</p><h3 className="mt-2 font-heading text-lg font-semibold">HSC</h3><p className="mt-1 text-sm text-muted-foreground">Government Higher Secondary School</p><p className="mt-4 font-mono text-sm">87.5%</p></div>
              <aside className="w-14 shrink-0 sm:w-20">
                <OrganizationLogo organization="Government Higher Secondary School" src="https://igecorner.com/wp-content/uploads/2020/04/TN-Tamilnadu.png" fallback="GHSS" />
              </aside>
            </div>
          </article>
          <article data-card data-accent="emerald" data-visual="bars" data-has-logo className="relative rounded-xl border border-border bg-card p-5 sm:p-7">
            <span className="absolute -left-[2.05rem] top-7 h-3 w-3 rounded-full border-2 border-background bg-muted-foreground sm:-left-[2.55rem]" />
            <div className="flex items-start gap-3">
              <div className="min-w-0 flex-1"><p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">2021–2022</p><h3 className="mt-2 font-heading text-lg font-semibold">SSLC</h3><p className="mt-1 text-sm text-muted-foreground">Government Higher Secondary School</p><p className="mt-4 font-mono text-sm">64.5%</p></div>
              <aside className="w-14 shrink-0 sm:w-20">
                <OrganizationLogo organization="Government Higher Secondary School" src="https://igecorner.com/wp-content/uploads/2020/04/TN-Tamilnadu.png" fallback="GHSS" />
              </aside>
            </div>
          </article>
        </li>
      </ol>

      <section id="certifications" className="mt-12 scroll-mt-24">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">Certifications</p>
        </div>
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((certificate) => <article data-card data-accent="cyan" data-visual="network" key={certificate.title} className="rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md">
            <h3 className="font-heading text-lg font-semibold">{certificate.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{certificate.issuer} <span aria-hidden="true">·</span> {certificate.date}</p>
            <span className="mt-5 inline-block text-xs text-muted-foreground">Certificate link pending</span>
          </article>)}
        </div>
      </section>
    </div>
  </section>
);
