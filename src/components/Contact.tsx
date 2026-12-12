import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactProfileImage } from "@/config/images";

const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

export const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState("");
  const [sending, setSending] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({ name: "", email: "", message: "" });
  const [statusMessage, setStatusMessage] = useState("");
  const [sent, setSent] = useState(false);
  const failureMessage = "Something went wrong. Please email surya.b2024aids@sece.ac.in directly.";

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFieldErrors({ name: "", email: "", message: "" });
    setStatusMessage("");
    setSent(false);
    if (botcheck) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();
    const errors = {
      name: trimmedName ? "" : "Please enter your name.",
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail) ? "" : "Please enter a valid email address.",
      message: trimmedMessage.length >= 10 ? "" : "Please enter a message of at least 10 characters.",
    };
    setFieldErrors(errors);
    if (errors.name || errors.email || errors.message) return;

    if (!accessKey) {
      console.warn("VITE_WEB3FORMS_ACCESS_KEY is missing or not configured.");
      setStatusMessage(failureMessage);
      return;
    }

    setSending(true);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          subject: "New message from portfolio",
          from_name: "Portfolio contact form",
        }),
      });
      const result: { success?: boolean; message?: string } = await response.json();
      if (!response.ok || result.success !== true) throw new Error(result.message || "The message could not be sent.");

      setStatusMessage("Thanks, Surya will reply soon.");
      setSent(true);
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      console.error("Web3Forms request failed.", error);
      setStatusMessage(failureMessage);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 px-4 py-20 sm:px-6 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-stretch gap-8 lg:grid-cols-[2fr_1fr] lg:gap-x-16 lg:gap-y-8">
        <div className="lg:col-start-1 lg:row-start-1">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Contact</p>
          <h2 className="mt-3 font-heading text-3xl font-semibold leading-tight sm:text-5xl">Let&apos;s Connect</h2>
          <p className="mt-3 max-w-2xl font-heading text-xl font-medium leading-snug text-foreground sm:text-2xl">Have a Data Problem? Let’s Turn It Into an Opportunity.</p>
        </div>
        <form onSubmit={handleSubmit} noValidate className="rounded-xl border border-border bg-card p-5 sm:p-7 lg:col-start-1 lg:row-start-2">
          <div className="mb-6"><h3 className="font-heading text-xl font-semibold">Send a message</h3><p className="mt-1 text-sm text-muted-foreground">* Required</p></div>
          <label className="mb-1 block text-sm font-medium">Name <span aria-hidden="true" className="text-destructive">*</span><Input name="name" required value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" maxLength={120} aria-invalid={Boolean(fieldErrors.name)} aria-describedby={fieldErrors.name ? "contact-name-error" : undefined} className="mt-2" /></label>
          {fieldErrors.name && <p id="contact-name-error" className="mb-4 text-sm text-destructive">{fieldErrors.name}</p>}
          <label className="mb-1 block text-sm font-medium">Email <span aria-hidden="true" className="text-destructive">*</span><Input name="email" type="email" inputMode="email" required value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" maxLength={254} aria-invalid={Boolean(fieldErrors.email)} aria-describedby={fieldErrors.email ? "contact-email-error" : undefined} className="mt-2" /></label>
          {fieldErrors.email && <p id="contact-email-error" className="mb-4 text-sm text-destructive">{fieldErrors.email}</p>}
          <label className="mb-1 block text-sm font-medium">Message <span aria-hidden="true" className="text-destructive">*</span><Textarea name="message" required value={message} onChange={(event) => setMessage(event.target.value)} maxLength={5000} rows={5} aria-invalid={Boolean(fieldErrors.message)} aria-describedby={fieldErrors.message ? "contact-message-error" : undefined} className="mt-2 resize-y" /></label>
          {fieldErrors.message && <p id="contact-message-error" className="mb-4 text-sm text-destructive">{fieldErrors.message}</p>}
          <input type="text" name="botcheck" value={botcheck} onChange={(event) => setBotcheck(event.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <p aria-live="polite" className={`mb-4 text-sm ${sent ? "text-emerald-600 dark:text-emerald-400" : "text-destructive"}`}>{statusMessage}</p>
          <Button type="submit" disabled={sending} className="w-full">{sending ? "Sending..." : "Send message"} <Send aria-hidden="true" /></Button>
        </form>
        <img
          src={contactProfileImage}
          alt="Surya B, full-length portrait"
          data-magnetic
          loading="lazy"
          referrerPolicy="no-referrer"
          className="aspect-[4/5] w-full rounded-3xl border-2 border-cyan-500 object-cover [object-position:50%_8%] lg:col-start-2 lg:row-start-2"
        />
      </div>
    </section>
  );
};
