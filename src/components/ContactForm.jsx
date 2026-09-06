"use client";

import { useState } from "react";

const initialForm = { name: "", email: "", project: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
    if (status.type !== "idle") setStatus({ type: "idle", message: "" });
  }

  async function submitForm(event) {
    event.preventDefault();
    if (isSubmitting) return;
    if (!form.name.trim() || !form.email.trim() || !form.project || !form.message.trim()) {
      setStatus({ type: "error", message: "Please complete each required field." });
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      setStatus({ type: "error", message: "Please enter a valid email address." });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: "idle", message: "Sending your enquiry..." });

    const submission = new FormData();
    submission.append("name", form.name);
    submission.append("email", form.email);
    submission.append("project", form.project);
    submission.append("message", form.message);
    submission.append("_subject", `Project enquiry from ${form.name}`);
    submission.append("_captcha", "false");
    submission.append("_honey", "");

    try {
      const response = await fetch("https://formsubmit.co/ajax/yazdan.suhail@gmail.com", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: submission,
      });

      if (!response.ok) throw new Error("Submission failed");

      setForm(initialForm);
      setStatus({ type: "success", message: "Thanks, your message has been sent." });
    } catch {
      setStatus({ type: "error", message: "Something went wrong. Please email yazdan.suhail@gmail.com directly." });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="grid gap-8" onSubmit={submitForm} noValidate>
      <div className="grid grid-cols-2 gap-5 max-[640px]:grid-cols-1">
        <label className="grid gap-2 text-[10px] font-bold uppercase tracking-[.1em]">Name <input className="border-b border-[var(--line)] bg-transparent px-0 py-3 text-base font-normal normal-case tracking-normal outline-none transition focus:border-[var(--teal-dark)]" name="name" value={form.name} onChange={updateField} required /></label>
        <label className="grid gap-2 text-[10px] font-bold uppercase tracking-[.1em]">Email <input className="border-b border-[var(--line)] bg-transparent px-0 py-3 text-base font-normal normal-case tracking-normal outline-none transition focus:border-[var(--teal-dark)]" name="email" type="email" value={form.email} onChange={updateField} required /></label>
      </div>
      <label className="grid gap-2 text-[10px] font-bold uppercase tracking-[.1em]">Project / service <select className="border-b border-[var(--line)] bg-transparent px-0 py-3 text-base font-normal tracking-normal outline-none transition focus:border-[var(--teal-dark)]" name="project" value={form.project} onChange={updateField} required><option value="">Select a direction</option><option>Web Design</option><option>Web Development</option><option>UI/UX Design</option><option>Graphic Design</option><option>Something else</option></select></label>
      <label className="grid gap-2 text-[10px] font-bold uppercase tracking-[.1em]">Project details <textarea className="min-h-32 resize-y border-b border-[var(--line)] bg-transparent px-0 py-3 text-base font-normal normal-case tracking-normal outline-none transition focus:border-[var(--teal-dark)]" name="message" value={form.message} onChange={updateField} required /></label>
      <button className="inline-flex min-h-[52px] w-fit items-center justify-center gap-4 bg-[var(--teal)] px-[21px] text-xs font-bold uppercase tracking-[.08em] transition hover:-translate-y-0.5 hover:bg-[var(--coral)] disabled:cursor-wait disabled:opacity-60" type="submit" disabled={isSubmitting}>{isSubmitting ? "Sending..." : "Start the conversation"} <span className="text-[17px]">↗</span></button>
      <p className={`text-sm ${status.type === "error" ? "text-[var(--coral)]" : "text-[var(--teal-dark)]"}`} role="status" aria-live="polite">{status.message}</p>
    </form>
  );
}
