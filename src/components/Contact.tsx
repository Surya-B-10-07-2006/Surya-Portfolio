import { FormEvent, useState } from "react";
import { Eye, Github, Linkedin, Mail, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { contactProfileImage } from "@/config/images";

const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

export const Contact = () => {
  const [sending, setSending] = useState(false);
  const [formError, setFormError] = useState("");
  const { toast } = useToast();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError("");
    const form = event.currentTarget;
    if (!accessKey || accessKey === "TODO") {
      setFormError("TODO: Configure VITE_WEB3FORMS_ACCESS_KEY in your deployment environment before sending messages.");
      return;
    }

    const formData = new FormData(form);
    setSending(true);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
        }),
      });
      const result: { success?: boolean; message?: string } = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || "The message could not be sent.");

      toast({ title: "Message sent", description: "Thanks for reaching out. I’ll get back to you soon." });
      form.reset();
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "The message could not be sent. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.85fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Contact</p>
            <div className="mt-3 flex items-start gap-6">
              <div className="min-w-0 flex-1">
                <h2 className="font-heading text-3xl font-semibold leading-tight sm:text-5xl">Let&apos;s Connect</h2>
                <p className="mt-3 max-w-2xl font-heading text-xl font-medium leading-snug text-foreground sm:text-2xl">Have a Data Problem? Let’s Turn It Into an Opportunity.</p>
              </div>
              <img src={contactProfileImage} alt="Surya B, full-length portrait" className="hidden max-h-72 w-36 shrink-0 rounded-xl border border-cyan-500 object-cover object-top lg:block xl:w-44" />
            </div>
            <p className="mt-5 max-w-xl leading-7 text-muted-foreground">I’m actively looking for opportunities in Data Analytics and Business Intelligence. Let’s build something data-driven together.</p>
            <p className="mt-7 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-sm text-emerald-700 dark:text-emerald-300"><span className="glow-dot" /> Open to full-time and internship opportunities</p>

            <div className="mt-8 space-y-3">
              <a href="mailto:surya.b2024aids@sece.ac.in" className="flex items-center gap-3 text-sm hover:text-primary"><Mail aria-hidden="true" className="h-4 w-4" /> surya.b2024aids@sece.ac.in</a>
              <a href="tel:+918189840977" className="flex items-center gap-3 text-sm hover:text-primary"><Phone aria-hidden="true" className="h-4 w-4" /> +91 8189840977</a>
              <p className="flex items-center gap-3 text-sm text-muted-foreground">Coimbatore, Tamil Nadu</p>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild variant="outline"><a href="https://www.linkedin.com/in/surya-b-499669328/" target="_blank" rel="noopener noreferrer"><Linkedin aria-hidden="true" /> LinkedIn</a></Button>
              <Button asChild variant="outline"><a href="https://github.com/Surya-B-10-07-2006" target="_blank" rel="noopener noreferrer"><Github aria-hidden="true" /> GitHub</a></Button>
              <Button asChild>
                <a href="/Surya_Resume.pdf" target="_blank" rel="noopener noreferrer"><Eye aria-hidden="true" /> View Resume</a>
              </Button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="rounded-xl border border-border bg-card p-5 sm:p-7">
            <div className="mb-6"><h3 className="font-heading text-xl font-semibold">Send a message</h3><p className="mt-1 text-sm text-muted-foreground">Fields marked required must be filled out.</p></div>
            <label className="mb-4 block text-sm font-medium">Name<Input name="name" autoComplete="name" required maxLength={120} className="mt-2" /></label>
            <label className="mb-4 block text-sm font-medium">Email<Input name="email" type="email" autoComplete="email" required maxLength={254} className="mt-2" /></label>
            <label className="mb-4 block text-sm font-medium">Message<Textarea name="message" required maxLength={5000} rows={5} className="mt-2 resize-y" /></label>
            {formError && <p role="alert" className="mb-4 rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">{formError}</p>}
            {!accessKey || accessKey === "TODO" ? <p className="mb-4 text-xs text-muted-foreground">TODO: Add a Web3Forms access key to the deployment environment.</p> : null}
            <Button type="submit" disabled={sending || !accessKey || accessKey === "TODO"} className="w-full">{sending ? "Sending…" : "Send message"} <Send aria-hidden="true" /></Button>
          </form>
        </div>
      </div>
    </section>
  );
};
