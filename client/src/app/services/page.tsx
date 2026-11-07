import Link from "next/link";
import { ArrowUpRight, Blocks, Database, Network, ShieldCheck } from "lucide-react";
import { PageShell } from "@/components/page-shell";

export const metadata = {
  title: "Services | DevStak",
  description: "Backend and full-stack development services by Aftab Mumtaz.",
};

const services = [
  { icon: Network, title: "Backend development", text: "Build and extend Node.js and Express applications with clear architecture, maintainable business logic and dependable API behavior.", items: ["REST API development", "Server-side business logic", "Third-party API integration"] },
  { icon: Database, title: "Database design", text: "Create data models and database workflows that support the needs of your application.", items: ["MongoDB and Mongoose", "PostgreSQL data modeling", "Query and schema planning"] },
  { icon: ShieldCheck, title: "Authentication & API security", text: "Implement essential application protections and structured access flows.", items: ["JWT-based authentication", "Input validation", "Role-based access patterns"] },
  { icon: Blocks, title: "Full-stack implementation", text: "Connect a modern React or Next.js frontend to a structured backend service.", items: ["React and Next.js interfaces", "Frontend/backend integration", "Deployment preparation"] },
];

export default function ServicesPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-5 pb-24 pt-16 sm:px-8 sm:pt-24">
        <p className="mb-3 font-mono text-xs uppercase tracking-[.22em] text-lavender">What I can help with / 03</p>
        <h1 className="max-w-3xl font-display text-4xl font-semibold tracking-tight text-white sm:text-6xl">From API foundations to <span className="text-gradient">working products.</span></h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-muted">Focused development support for teams and founders who need practical backend engineering or help connecting the full application.</p>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {services.map(({ icon: Icon, title, text, items }, index) => <article key={title} className="rounded-3xl border border-white/[.08] bg-panel p-7 sm:p-8"><div className="flex items-center justify-between"><span className="font-mono text-xs text-white/30">0{index + 1}</span><Icon size={22} className="text-lavender" /></div><h2 className="mt-8 font-display text-2xl font-semibold text-white">{title}</h2><p className="mt-3 max-w-lg text-sm leading-7 text-muted">{text}</p><ul className="mt-6 space-y-2.5">{items.map((item) => <li key={item} className="flex items-center gap-2 text-sm text-white/60"><span className="h-1 w-1 rounded-full bg-purple" />{item}</li>)}</ul></article>)}
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-3xl border border-purple/20 bg-purple/[.07] p-7 sm:flex-row sm:items-center sm:p-9">
          <div><h2 className="font-display text-2xl font-semibold text-white">Have a problem to solve?</h2><p className="mt-2 text-sm text-muted">Let&apos;s talk through the requirements and see if I can help.</p></div>
          <Link href="/contact" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-purple px-5 py-3 text-sm font-semibold text-white hover:bg-violet-500">Start a conversation <ArrowUpRight size={16} /></Link>
        </div>
      </section>
    </PageShell>
  );
}
