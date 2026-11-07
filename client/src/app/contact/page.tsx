import { Github, Linkedin, Mail } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { ContactForm } from "@/components/contact-form";

export const metadata = {
  title: "Contact | DevStak",
  description: "Get in touch with Aftab Mumtaz about a development project.",
};

export default function ContactPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-6xl px-5 pb-28 pt-16 sm:px-8 sm:pt-24">
        <p className="mb-3 font-mono text-xs uppercase tracking-[.22em] text-lavender">Get in touch / 04</p>
        <h1 className="max-w-4xl font-display text-4xl font-semibold tracking-tight text-white sm:text-6xl">Have an idea? Let&apos;s make it <span className="text-gradient">real.</span></h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-muted">If you’re planning a web application, need backend development or want to discuss a technical challenge, I’d be happy to hear about it.</p>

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
              <p className="mt-3 text-sm leading-7 text-muted">Use the inquiry form to start a conversation about backend systems, APIs, database design or full-stack development.</p>
              <p className="mt-5 rounded-xl border border-white/[.07] bg-white/[.025] p-4 text-xs leading-6 text-white/40">Messages are securely stored in the DevStak database. Email notifications will be added in a later phase.</p>
            </div>
            <div className="rounded-3xl border border-white/[.08] bg-panel p-7 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[.2em] text-lavender">Professional profiles</p>
              <h2 className="mt-4 font-display text-2xl font-semibold text-white">Find me online</h2>
              <p className="mt-3 text-sm leading-7 text-muted">Verified GitHub and LinkedIn profile links will be added before launch.</p>
              <div className="mt-7 space-y-3">
                <div className="flex items-center gap-3 rounded-xl border border-white/[.07] p-4 text-sm text-white/55"><Github size={18} /> GitHub profile URL to be configured</div>
                <div className="flex items-center gap-3 rounded-xl border border-white/[.07] p-4 text-sm text-white/55"><Linkedin size={18} /> LinkedIn profile URL to be configured</div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </PageShell>
  );
}
