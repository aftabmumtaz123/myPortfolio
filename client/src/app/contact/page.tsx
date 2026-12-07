import { Mail } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { ContactForm } from "@/components/contact-form";

export const metadata = {
  title: "Contact | DevStak",
  description: "Discuss a software development project with the DevStak team.",
};

export default function ContactPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-6xl px-5 pb-28 pt-16 sm:px-8 sm:pt-24">
        <p className="mb-3 font-mono text-xs uppercase tracking-[.22em] text-lavender">Get in touch / 04</p>
        <h1 className="max-w-4xl font-display text-4xl font-semibold tracking-tight text-white sm:text-6xl">Have an idea? Let&apos;s make it <span className="text-gradient">real.</span></h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-muted">Tell us what you are planning, what challenge you need to solve, and what a successful outcome looks like. We will review your inquiry and get back to you.</p>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.35fr_.65fr]">
          <div className="rounded-3xl border border-white/[.08] bg-panel p-6 sm:p-9">
            <div className="mb-8">
              <p className="font-mono text-xs uppercase tracking-[.2em] text-lavender">Project inquiry</p>
              <h2 className="mt-3 font-display text-2xl font-semibold text-white">Tell me what you&apos;re building.</h2>
              <p className="mt-2 text-sm leading-7 text-muted">Share a few details and I&apos;ll have the context needed to respond.</p>
            </div>
            <ContactForm />
          </div>

          <aside className="space-y-6">
            <div className="rounded-3xl border border-white/[.08] bg-panel p-7 sm:p-8">
              <Mail className="mb-7 text-lavender" size={23} />
              <h2 className="font-display text-2xl font-semibold text-white">A direct conversation</h2>
              <p className="mt-3 text-sm leading-7 text-muted">Share your goals and constraints. We can help shape the technical approach, scope and next steps for your product.</p>
              <p className="mt-5 rounded-xl border border-white/[.07] bg-white/[.025] p-4 text-xs leading-6 text-white/40">Your inquiry is securely stored so the team can review the details and follow up using the contact information you provide.</p>
            </div>
            <div className="rounded-3xl border border-white/[.08] bg-panel p-7 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[.2em] text-lavender">Professional profiles</p>
              <h2 className="mt-4 font-display text-2xl font-semibold text-white">Find me online</h2>
              <p className="mt-3 text-sm leading-7 text-muted">For project discussions, partnerships and product inquiries, use the contact form. Include any relevant links or supporting context in your message.</p>
              <div className="mt-7 rounded-xl border border-white/[.07] bg-white/[.02] p-4 text-sm leading-6 text-muted">A clear brief helps us understand the opportunity and recommend the right next step.</div>
            </div>
          </aside>
        </div>
      </section>
    </PageShell>
  );
}
