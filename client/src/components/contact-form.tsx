"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowUpRight, LoaderCircle, Send } from "lucide-react";

type SubmissionState = { type: "success" | "error"; message: string } | null;

const fieldClass = "mt-2 w-full rounded-xl border border-white/[.09] bg-[#0b0b13] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-violet-400/60 focus:ring-2 focus:ring-violet-400/10";

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submission, setSubmission] = useState<SubmissionState>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmission(null);
    setIsSubmitting(true);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

    try {
      const response = await fetch(`${apiUrl}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Your message could not be sent. Please try again.");
      }

      form.reset();
      setSubmission({ type: "success", message: result.message || "Your message has been received." });
    } catch (error) {
      setSubmission({
        type: "error",
        message: error instanceof Error ? error.message : "Unable to reach the server. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm text-white/75">
          Your name
          <input className={fieldClass} name="name" placeholder="Aftab Mumtaz" autoComplete="name" minLength={2} maxLength={100} required />
        </label>
        <label className="block text-sm text-white/75">
          Email address
          <input className={fieldClass} name="email" type="email" placeholder="you@example.com" autoComplete="email" maxLength={254} required />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm text-white/75">
          What do you need?
          <select className={fieldClass} name="projectType" defaultValue="">
            <option value="">Select a project type</option>
            <option>Backend development</option>
            <option>Full-stack web application</option>
            <option>API development / integration</option>
            <option>Database design</option>
            <option>Other</option>
          </select>
        </label>
        <label className="block text-sm text-white/75">
          Estimated budget <span className="text-white/30">(optional)</span>
          <select className={fieldClass} name="budget" defaultValue="">
            <option value="">Prefer not to say</option>
            <option>Under $500</option>
            <option>$500–$1,000</option>
            <option>$1,000–$3,000</option>
            <option>$3,000+</option>
            <option>To be discussed</option>
          </select>
        </label>
      </div>

      <label className="block text-sm text-white/75">
        Tell me about your project
        <textarea className={`${fieldClass} min-h-36 resize-y`} name="message" placeholder="A little context about the idea, goals, timeline or technical challenge..." minLength={20} maxLength={5000} required />
      </label>

      <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label>
          Leave this field empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {submission && (
        <p role="status" aria-live="polite" className={`rounded-xl border px-4 py-3 text-sm ${submission.type === "success" ? "border-emerald-400/20 bg-emerald-400/[.07] text-emerald-200" : "border-rose-400/20 bg-rose-400/[.07] text-rose-200"}`}>
          {submission.message}
        </p>
      )}

      <button type="submit" disabled={isSubmitting} className="inline-flex items-center gap-3 rounded-full bg-violet-500 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-violet-400 disabled:cursor-not-allowed disabled:opacity-60">
        {isSubmitting ? <LoaderCircle size={17} className="animate-spin" /> : <Send size={16} />}
        {isSubmitting ? "Sending message..." : "Send project inquiry"}
        {!isSubmitting && <ArrowUpRight size={16} />}
      </button>
      <p className="text-xs leading-6 text-white/35">Your details are used only to respond to this inquiry. Please don&apos;t include passwords or other sensitive information.</p>
    </form>
  );
}
