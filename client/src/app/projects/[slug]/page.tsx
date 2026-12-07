import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Github, Globe } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { projects } from "@/data/projects";
import { getPublicProject } from "@/lib/public-projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getPublicProject(slug);
  return {
    title: project ? project.seoTitle || `${project.name} | DevStak` : "Project | DevStak",
    description: project?.seoDescription || project?.summary,
    openGraph: project ? { title: project.seoTitle || `${project.name} | DevStak`, description: project.seoDescription || project.summary, images: project.seoImage || project.coverImage ? [project.seoImage || project.coverImage!] : undefined } : undefined,
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getPublicProject(slug);
  if (!project) notFound();

  return (
    <PageShell>
      <article className="mx-auto max-w-5xl px-5 pb-24 pt-12 sm:px-8 sm:pt-20">
        <Link href="/projects" className="inline-flex items-center gap-2 text-sm text-white/45 transition hover:text-white"><ArrowLeft size={15} /> All projects</Link>
        <div className={`relative mt-8 overflow-hidden rounded-[32px] border border-white/10 bg-panel p-7 sm:p-12`}>
          <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.accent}`} />
          <div className="relative">
            <p className="font-mono text-xs uppercase tracking-[.2em] text-lavender">{project.category}</p>
            <h1 className="mt-4 font-display text-5xl font-semibold tracking-tight text-white sm:text-7xl">{project.name}<span className="text-purple">.</span></h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/65">{project.summary}</p>
            <span className="mt-8 inline-flex rounded-full border border-white/10 bg-black/20 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-white/55">{project.status}</span>
          </div>
        </div>

        {project.coverImage ? <img src={project.coverImage} alt={`${project.name} project cover`} className="mt-8 max-h-[480px] w-full rounded-3xl border border-white/10 object-cover"/> : null}
        {project.gallery?.length ? <div className="mt-4 grid gap-3 sm:grid-cols-2">{project.gallery.map((image,index)=><img key={`${image}-${index}`} src={image} alt={`${project.name} gallery ${index+1}`} className="h-56 w-full rounded-2xl border border-white/10 object-cover"/>)}</div> : null}
        <div className="mt-14 grid gap-12 md:grid-cols-[1fr_280px]">
          <div className="space-y-12">
            <section>
              <p className="mb-3 font-mono text-xs uppercase tracking-[.2em] text-lavender">Overview / 01</p>
              <h2 className="font-display text-2xl font-semibold text-white">What is {project.name}?</h2>
              <p className="mt-4 leading-8 text-muted">{project.overview}</p>
            </section>
            <section>
              <p className="mb-3 font-mono text-xs uppercase tracking-[.2em] text-lavender">The problem / 02</p>
              <h2 className="font-display text-2xl font-semibold text-white">Why this project exists</h2>
              <p className="mt-4 leading-8 text-muted">{project.problem}</p>
            </section>
            <section>
              <p className="mb-3 font-mono text-xs uppercase tracking-[.2em] text-lavender">Approach / 03</p>
              <h2 className="font-display text-2xl font-semibold text-white">How I approached it</h2>
              <ul className="mt-5 space-y-4">
                {project.approach.map((item) => <li key={item} className="flex gap-3 text-sm leading-7 text-muted"><CheckCircle2 className="mt-1 shrink-0 text-lavender" size={17} />{item}</li>)}
              </ul>
            </section>
            <section>
              <p className="mb-3 font-mono text-xs uppercase tracking-[.2em] text-lavender">Scope / 04</p>
              <h2 className="font-display text-2xl font-semibold text-white">Features and focus areas</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {project.features.map((item) => <li key={item} className="rounded-xl border border-white/[.07] bg-panel p-4 text-sm text-white/70">{item}</li>)}
              </ul>
            </section>
          </div>
          <aside className="h-fit rounded-2xl border border-white/[.08] bg-panel p-5">
            <p className="font-mono text-xs uppercase tracking-[.18em] text-lavender">Technology</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((item) => <span key={item} className="rounded-full border border-white/[.08] bg-white/[.03] px-3 py-1.5 text-xs text-white/65">{item}</span>)}
            </div>
            <div className="mt-6 border-t border-white/[.08] pt-5">
              <div className="flex flex-wrap gap-3">
                {project.liveUrl ? <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-white/70 hover:border-purple/40 hover:text-white"><Globe size={14}/> Live demo <ArrowUpRight size={13}/></a> : null}
                {project.repositoryUrl ? <a href={project.repositoryUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-white/70 hover:border-purple/40 hover:text-white"><Github size={14}/> Source code <ArrowUpRight size={13}/></a> : null}
              </div>
              <Link href="/contact" className="mt-4 inline-flex items-center gap-2 text-sm text-lavender hover:text-white">Discuss a similar project <ArrowUpRight size={15} /></Link>
            </div>
          </aside>
        </div>
      </article>
    </PageShell>
  );
}
