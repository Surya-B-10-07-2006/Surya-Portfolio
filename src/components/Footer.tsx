import { Eye, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";

export const Footer = () => (
  <footer className="bg-[#0B1220] px-4 py-12 text-slate-100 sm:px-6 lg:py-16">
    <div className="mx-auto max-w-7xl">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-16">
        <div>
          <a href="#home" className="font-heading text-xl font-bold tracking-tight text-white">SURYA.</a>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-300">
            I&apos;m actively looking for opportunities in Data Analytics and Business Intelligence. Let&apos;s build something data-driven together.
          </p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-3 py-1.5 text-sm text-emerald-300">
            <span className="glow-dot" /> Open to full-time and internship opportunities
          </p>
        </div>

        <div>
          <h2 className="font-heading text-base font-semibold text-white">Contact</h2>
          <ul className="mt-5 space-y-4 text-sm text-slate-300">
            <li><a href="mailto:surya.b2024aids@sece.ac.in" className="inline-flex items-center gap-3 hover:text-cyan-300"><Mail aria-hidden="true" className="h-4 w-4 text-cyan-300" />surya.b2024aids@sece.ac.in</a></li>
            <li><a href="tel:+918189840977" className="inline-flex items-center gap-3 hover:text-cyan-300"><Phone aria-hidden="true" className="h-4 w-4 text-cyan-300" />+91 8189840977</a></li>
            <li className="inline-flex items-center gap-3"><MapPin aria-hidden="true" className="h-4 w-4 text-cyan-300" />Coimbatore, Tamil Nadu</li>
          </ul>
        </div>

        <div>
          <h2 className="font-heading text-base font-semibold text-white">Links</h2>
          <ul className="mt-5 space-y-4 text-sm text-slate-300">
            <li><a href="https://www.linkedin.com/in/surya-b-499669328/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:text-cyan-300"><Linkedin aria-hidden="true" className="h-4 w-4 text-cyan-300" />LinkedIn</a></li>
            <li><a href="https://github.com/Surya-B-10-07-2006" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:text-cyan-300"><Github aria-hidden="true" className="h-4 w-4 text-cyan-300" />GitHub</a></li>
            <li><a href="/Surya_Resume.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:text-cyan-300"><Eye aria-hidden="true" className="h-4 w-4 text-cyan-300" />View Resume</a></li>
          </ul>
        </div>
      </div>

      <div className="mt-12 flex flex-col gap-4 border-t border-slate-700 pt-6 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
        <p className="text-sm text-slate-300">© 2026 Surya B. Data Analytics | Data Science | Business Intelligence</p>
        <a href="#home" className="text-sm font-medium text-cyan-300 underline-offset-4 hover:underline">Back to top</a>
      </div>
    </div>
  </footer>
);
