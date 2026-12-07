import Link from "next/link";
import { ArrowUpRight, Braces } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Link href={`/projects/${project.slug}`} className="group relative block overflow-hidden rounded-3xl border border-white/[.08] bg-panel p-6 transition duration-300 hover:-translate-y-1 hover:border-purple/35">
      <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.accent}`} />
      {project.coverImage ? <img src={project.coverImage} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25 transition duration-500 group-hover:scale-105 group-hover:opacity-35" /> : null}
      <div className="relative">
        <div className="mb-12 flex items-center justify-between">
          <span className="font-mono text-xs text-white/35">{String(index + 1).padStart(2, "0")} / PROJECT</span>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[.04] text-lavender"><Braces size={18} /></span>
        </div>
        <p className="mb-2 font-mono text-[10px] uppercase tracking-[.16em] text-lavender">{project.category}</p>
        <h2 className="font-display text-2xl font-semibold text-white">{project.name}</h2>
        <p className="mt-3 min-h-[72px] text-sm leading-6 text-muted">{project.summary}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.slice(0, 4).map((item) => <span key={item} className="rounded-full border border-white/[.08] bg-black/20 px-2.5 py-1 font-mono text-[10px] text-white/55">{item}</span>)}
        </div>
        <div className="mt-7 flex items-center justify-between border-t border-white/[.08] pt-4 text-xs text-white/40">
          <span>Explore case study</span>
          <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lavender" />
        </div>
      </div>
    </Link>
  );
}
