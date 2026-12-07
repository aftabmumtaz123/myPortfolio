"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { ProjectCard } from "@/components/project-card";
import { projects as fallbackProjects, type Project } from "@/data/projects";
import { SectionHeading } from "@/components/section-heading";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export function FeaturedWork() {
  const [items, setItems] = useState<Project[]>(fallbackProjects);

  useEffect(() => {
    let active = true;
    fetch(`${API_URL}/projects?limit=100`, { cache: "no-store" })
      .then((response) => response.ok ? response.json() : Promise.reject(new Error("Projects unavailable")))
      .then((payload: { data?: Project[] }) => {
        if (active && Array.isArray(payload.data) && payload.data.length) setItems(payload.data);
      })
      .catch(() => undefined);
    return () => { active = false; };
  }, []);

  const featured = items.find((item) => item.slug === "calculyt") || items[0];
  const others = items.filter((item) => item.slug !== featured?.slug).slice(0, 3);

  return (
    <section id="work" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-24 sm:px-8">
      <SectionHeading eyebrow="Selected work / 01" title="Products, platforms and experiments." description="Explore the projects I've built and contributed to across backend engineering, full-stack development and practical web tools." />
      {featured && (
        <motion.div initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .6 }}>
        <Link href={`/projects/${featured.slug}`} className="group relative mb-5 grid overflow-hidden rounded-[28px] border border-purple/25 bg-[#151020] p-7 transition hover:border-purple/50 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end">
          {featured.coverImage ? <img src={featured.coverImage} alt="" className="absolute inset-0 h-full w-full object-cover opacity-15 transition group-hover:opacity-25" /> : null}
          <div className="absolute inset-0 bg-gradient-to-r from-[#151020] via-[#151020]/95 to-purple/10" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-purple/30 bg-purple/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[.16em] text-lavender"><Sparkles size={13} /> Featured project</span>
            <p className="mt-6 font-mono text-xs uppercase tracking-[.18em] text-lavender">{featured.category}</p>
            <h3 className="mt-2 font-display text-3xl font-semibold text-white sm:text-4xl">{featured.name}</h3>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">{featured.summary}</p>
            <div className="mt-5 flex flex-wrap gap-2">{featured.stack.slice(0, 6).map((skill) => <span key={skill} className="rounded-full border border-white/10 bg-black/20 px-3 py-1.5 font-mono text-[10px] text-white/65">{skill}</span>)}</div>
          </div>
          <span className="relative mt-7 inline-flex items-center gap-2 text-sm font-semibold text-white lg:mb-1">Explore Calculyt <ArrowUpRight size={17} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
        </Link>
        </motion.div>
      )}
      <div className="grid gap-4 md:grid-cols-3">
        {others.map((project, index) => <motion.div key={project.slug} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .5, delay: index * .08 }}><ProjectCard project={project} index={index + 1} /></motion.div>)}
      </div>
      <div className="mt-8 text-center"><Link href="/projects" className="inline-flex items-center gap-2 text-sm text-lavender transition hover:text-white">View all {items.length} projects <ArrowUpRight size={16} /></Link></div>
    </section>
  );
}
