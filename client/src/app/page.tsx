"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowDown, ArrowUpRight, Braces, Database, Github, Linkedin,
  Mail, Server, ShieldCheck, Workflow, Zap
} from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/data/projects";
import { SectionHeading } from "@/components/section-heading";

const capabilities = [
  { icon: Server, title: "Backend engineering", detail: "Maintainable server-side applications and business logic." },
  { icon: Database, title: "Database design", detail: "Structured data models, queries and persistence." },
  { icon: ShieldCheck, title: "API & auth", detail: "Secure REST APIs, validation and authentication flows." },
  { icon: Workflow, title: "Product integration", detail: "Connecting services into cohesive user experiences." },
];

const stack = ["Node.js", "Express.js", "TypeScript", "MongoDB", "PostgreSQL", "React", "Next.js", "REST APIs"];

export default function HomePage() {
  return (
    <PageShell>
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[760px]">
        <div className="grid-bg absolute inset-0 opacity-60" />
        <div className="absolute left-1/2 top-[-230px] h-[560px] w-[760px] -translate-x-1/2 rounded-full bg-purple/15 blur-[130px]" />
      </div>

      <section className="mx-auto grid min-h-[680px] max-w-7xl items-center gap-14 px-5 pb-24 pt-16 sm:px-8 lg:grid-cols-[1.15fr_.85fr] lg:pt-20">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-purple/25 bg-purple/[0.08] px-3.5 py-2 font-mono text-[11px] tracking-wide text-lavender">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            AVAILABLE FOR SELECT PROJECTS
          </div>
          <p className="mb-4 font-mono text-sm text-white/45">Hi, I&apos;m Aftab Mumtaz.</p>
          <h1 className="max-w-3xl font-display text-5xl font-semibold leading-[1.06] tracking-[-.045em] text-white sm:text-6xl lg:text-[4.6rem]">
            I build the <span className="text-gradient">systems</span> behind great digital products.
          </h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-muted sm:text-lg">
            Backend-focused software developer crafting reliable APIs, thoughtful data
            architectures and full-stack applications that solve real problems.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="/projects" className="group inline-flex items-center gap-2 rounded-full bg-purple px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-violet-500">
              Explore my work <ArrowUpRight size={17} />
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3.5 text-sm font-medium text-white/75 transition hover:border-white/25 hover:text-white">
              Get in touch <Mail size={16} />
            </Link>
          </div>
          <div className="mt-12 flex items-center gap-5 text-white/40">
            <Link href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub" className="transition hover:text-white"><Github size={19} /></Link>
            <Link href="https://linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition hover:text-white"><Linkedin size={19} /></Link>
            <span className="h-px w-12 bg-white/15" />
            <span className="font-mono text-[11px] tracking-wider">SOUTH PUNJAB, PK</span>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8, delay: .15 }} className="relative mx-auto w-full max-w-[470px]">
          <div className="absolute -inset-8 rounded-[40px] bg-purple/10 blur-3xl" />
          <div className="glass relative rounded-[28px] p-5 shadow-glow sm:p-7">
            <div className="mb-7 flex items-center justify-between">
              <div className="flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-red-400/70" /><i className="h-2.5 w-2.5 rounded-full bg-amber-300/70" /><i className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" /></div>
              <span className="font-mono text-[10px] text-white/35">developer.ts</span>
            </div>
            <div className="space-y-3 font-mono text-xs leading-6 sm:text-sm">
              <p><span className="text-fuchsia-300">const</span> <span className="text-sky-200">developer</span> = {"{"}</p>
              <p className="pl-5"><span className="text-white/45">name:</span> <span className="text-emerald-300">&quot;Aftab Mumtaz&quot;</span>,</p>
              <p className="pl-5"><span className="text-white/45">focus:</span> <span className="text-emerald-300">&quot;Backend Engineering&quot;</span>,</p>
              <p className="pl-5"><span className="text-white/45">builds:</span> [</p>
              <p className="pl-10 text-amber-200">&quot;Scalable APIs&quot;,</p>
              <p className="pl-10 text-amber-200">&quot;Data-driven systems&quot;,</p>
              <p className="pl-10 text-amber-200">&quot;Useful products&quot;</p>
              <p className="pl-5">],</p>
              <p className="pl-5"><span className="text-white/45">mindset:</span> <span className="text-emerald-300">&quot;Build with purpose&quot;</span></p>
              <p>{"};"}</p>
              <p className="pt-2 text-purple">{"// "}Turning complex problems into clean solutions.</p>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/[.07] bg-white/[.03] p-4">
                <Server size={18} className="mb-3 text-lavender" />
                <p className="text-sm font-semibold text-white">Backend first</p>
                <p className="mt-1 text-xs text-muted">Architecture & APIs</p>
              </div>
              <div className="rounded-2xl border border-white/[.07] bg-white/[.03] p-4">
                <Database size={18} className="mb-3 text-lavender" />
                <p className="text-sm font-semibold text-white">Data focused</p>
                <p className="mt-1 text-xs text-muted">Reliable foundations</p>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-5 -right-3 rounded-2xl border border-purple/25 bg-[#171323] px-4 py-3 shadow-xl sm:-right-7">
            <p className="font-mono text-[10px] text-white/40">CURRENT MODE</p>
            <p className="mt-1 text-sm font-medium text-lavender">Build. Learn. Improve.</p>
          </div>
        </motion.div>
      </section>

      <section id="work" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-24 sm:px-8">
        <SectionHeading eyebrow="Selected work / 01" title="A few things I&apos;ve been building." description="A selection of products and experiments across full-stack development, backend systems and practical web tools." />
        <div className="grid gap-4 md:grid-cols-3">
          {projects.slice(0, 3).map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
        </div>
        <div className="mt-8 text-center">
          <Link href="/projects" className="inline-flex items-center gap-2 text-sm text-lavender transition hover:text-white">View all projects <ArrowUpRight size={16} /></Link>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-24 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="How I think / 02" title="Strong foundations make better products." description="I enjoy working where application logic, data and product experience meet." />
            <p className="max-w-md text-sm leading-7 text-muted">My approach is to understand the problem first, design a dependable foundation, and build software that remains clear as it grows.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {capabilities.map(({ icon: Icon, title, detail }) => (
              <div key={title} className="rounded-2xl border border-white/[.08] bg-panel p-5 transition hover:border-purple/30">
                <Icon size={20} className="mb-7 text-lavender" />
                <h3 className="font-display text-lg font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-24 sm:px-8">
        <SectionHeading eyebrow="Tools of the trade / 03" title="The stack I work with." description="A practical toolkit for building modern web applications and dependable backend services." />
        <div className="flex flex-wrap gap-3">
          {stack.map((item) => <span key={item} className="rounded-full border border-white/10 bg-white/[.035] px-5 py-3 text-sm text-white/75 transition hover:border-purple/40 hover:bg-purple/10 hover:text-white">{item}</span>)}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl scroll-mt-20 px-5 pb-24 pt-12 sm:px-8">
        <div className="relative overflow-hidden rounded-[32px] border border-purple/20 bg-[#151020] px-7 py-14 text-center sm:px-12 sm:py-20">
          <div className="absolute left-1/2 top-0 h-64 w-96 -translate-x-1/2 rounded-full bg-purple/20 blur-[100px]" />
          <div className="relative">
            <p className="mb-4 font-mono text-xs uppercase tracking-[.22em] text-lavender">Have a project in mind?</p>
            <h2 className="mx-auto max-w-2xl font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">Let&apos;s build something <span className="text-gradient">meaningful.</span></h2>
            <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-muted">Tell me what you&apos;re working on. I&apos;d be glad to explore how I can help.</p>
            <a href="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-purple px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-violet-500">Contact details will be added <ArrowUpRight size={17} /></a>
          </div>
        </div>
      </section>


    </PageShell>
  );
}
