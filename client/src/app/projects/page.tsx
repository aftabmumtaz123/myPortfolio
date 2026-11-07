import { PageShell } from "@/components/page-shell";
import { ProjectCard } from "@/components/project-card";
import { getPublicProjects } from "@/lib/public-projects";

export const metadata = {
  title: "Projects | DevStak",
  description: "Selected software projects and product experiments by Aftab Mumtaz.",
};

export default async function ProjectsPage() {
  const projects = await getPublicProjects();
  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-5 pb-24 pt-16 sm:px-8 sm:pt-24">
        <p className="mb-3 font-mono text-xs uppercase tracking-[.22em] text-lavender">Selected work / 01</p>
        <h1 className="max-w-3xl font-display text-4xl font-semibold tracking-tight text-white sm:text-6xl">Projects built to solve <span className="text-gradient">real problems.</span></h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-muted">A collection of applications, backend experiments and product ideas. Open a project to explore its goals, technical approach and current scope.</p>
        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
        </div>
        <p className="mt-8 text-xs leading-6 text-white/35">Project descriptions are portfolio summaries. Implementation status and feature scope should be checked against each live repository before publication.</p>
      </section>
    </PageShell>
  );
}
