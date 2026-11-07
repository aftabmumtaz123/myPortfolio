import { ArrowUpRight, Code2, Database, Layers3 } from "lucide-react";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";

export const metadata = {
  title: "About | DevStak",
  description: "Learn about Aftab Mumtaz, his engineering approach and technical focus.",
};

const principles = [
  { icon: Database, title: "Think in systems", text: "Understand how data, APIs and application behavior fit together before adding complexity." },
  { icon: Code2, title: "Keep code understandable", text: "Prefer clear boundaries, reusable patterns and maintainable implementation over unnecessary cleverness." },
  { icon: Layers3, title: "Build for the whole product", text: "Consider reliability, usability, security and performance as connected parts of the experience." },
];

export default function AboutPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-5xl px-5 pb-24 pt-16 sm:px-8 sm:pt-24">
        <p className="mb-3 font-mono text-xs uppercase tracking-[.22em] text-lavender">A little about me / 02</p>
        <h1 className="max-w-4xl font-display text-4xl font-semibold tracking-tight text-white sm:text-6xl">I care about what happens <span className="text-gradient">behind the interface.</span></h1>
        <div className="mt-9 max-w-3xl space-y-5 text-base leading-8 text-muted">
          <p>I’m Aftab Mumtaz, a software developer with a strong interest in backend engineering and full-stack product development.</p>
          <p>I enjoy designing APIs, structuring data, solving application logic problems and connecting those foundations to useful user experiences.</p>
          <p>My goal is to keep improving as an engineer while building software that is practical, dependable and easy to maintain.</p>
        </div>

        <div className="mt-16">
          <p className="mb-3 font-mono text-xs uppercase tracking-[.2em] text-lavender">Engineering principles</p>
          <div className="grid gap-4 md:grid-cols-3">
            {principles.map(({ icon: Icon, title, text }) => <div key={title} className="rounded-2xl border border-white/[.08] bg-panel p-6"><Icon className="mb-8 text-lavender" size={21} /><h2 className="font-display text-xl font-semibold text-white">{title}</h2><p className="mt-3 text-sm leading-7 text-muted">{text}</p></div>)}
          </div>
        </div>

        <div className="mt-16 rounded-3xl border border-white/[.08] bg-panel p-7 sm:p-9">
          <p className="font-mono text-xs uppercase tracking-[.2em] text-lavender">Current technical focus</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {["Node.js", "Express.js", "TypeScript", "MongoDB", "PostgreSQL", "React", "Next.js", "REST API design", "Authentication", "Socket.IO"].map((skill) => <span key={skill} className="rounded-full border border-white/10 bg-white/[.03] px-3.5 py-2 text-xs text-white/70">{skill}</span>)}
          </div>
          <Link href="/projects" className="mt-8 inline-flex items-center gap-2 text-sm text-lavender transition hover:text-white">Explore selected work <ArrowUpRight size={16} /></Link>
        </div>
      </section>
    </PageShell>
  );
}
