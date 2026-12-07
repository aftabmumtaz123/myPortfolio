"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, Blocks, Code2, Database,
  Layers3, Network, ShieldCheck, Workflow, Zap
} from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { FeaturedWork } from "@/components/featured-work";
import { SkillsCarousel } from "@/components/skills-carousel";
import { SectionHeading } from "@/components/section-heading";

const services = [
  { icon: Blocks, title: "Custom software development", detail: "Purpose-built web applications and platforms shaped around the way your business works.", tone: "teal" },
  { icon: Network, title: "Backend & API engineering", detail: "Reliable APIs, authentication, integrations and data foundations designed to scale.", tone: "violet" },
  { icon: Workflow, title: "Product engineering", detail: "From early product direction to implementation, refinement and deployment.", tone: "amber" },
];

type BrandSettings = {
  brandName: string;
  brandTagline: string;
  heroHeadline: string;
  heroDescription: string;
  availabilityLabel: string;
};
const brandDefaults: BrandSettings = {
  brandName: "DevStak",
  brandTagline: "Software development · Product engineering · Backend systems",
  heroHeadline: "Empower businesses. Engineer digital excellence.",
  heroDescription: "We design and build reliable digital products, scalable backend systems and modern web applications for ambitious businesses.",
  availabilityLabel: "AVAILABLE FOR SELECT PROJECTS",
};

function HeroManifesto() {
  return (
    <div className="hero-manifesto relative mx-auto w-full max-w-[510px]">
      <div className="hero-manifesto-glow" aria-hidden="true" />
      <div className="hero-manifesto-card relative overflow-hidden rounded-[28px] border border-[var(--border)] p-6 sm:p-8">
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] text-lavender"><Code2 size={18}/></span>
            <div><p className="text-sm font-semibold">DevStak Engineering</p><p className="mt-0.5 font-mono text-[9px] tracking-[.16em] text-muted">PRODUCT SYSTEMS / 001</p></div>
          </div>
          <span className="rounded-full border border-[var(--border)] px-3 py-1.5 font-mono text-[9px] tracking-wider text-muted">BUILD / SCALE</span>
        </div>
        <div className="py-8">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[.2em] text-lavender">From idea to infrastructure</p>
          <p className="max-w-sm font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">Thoughtful products. <span className="hero-headline-accent">Solid engineering.</span></p>
          <p className="mt-4 max-w-sm text-sm leading-7 text-muted">A clear path from product thinking to dependable software, built around your business.</p>
        </div>
        <div className="grid grid-cols-3 gap-2 border-t border-[var(--border)] pt-5">
          {[{ number: "01", label: "Discover" }, { number: "02", label: "Engineer" }, { number: "03", label: "Deliver" }].map((item) => (
            <div key={item.number} className="rounded-xl bg-[var(--surface-soft)] p-3">
              <span className="font-mono text-[10px] text-lavender">{item.number}</span>
              <p className="mt-2 text-xs font-semibold">{item.label}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 flex items-center justify-between text-[10px] text-muted">
          <span className="font-mono tracking-[.14em]">ENGINEERED WITH PURPOSE</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400"/> Available for select projects</span>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const [brand, setBrand] = useState<BrandSettings>(brandDefaults);
  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
    fetch(`${apiUrl}/settings`).then((response) => response.ok ? response.json() : null)
      .then((payload: { data?: Partial<BrandSettings> } | null) => {
        if (payload?.data) {
          const saved = { ...brandDefaults, ...payload.data };
          if (saved.heroHeadline === "We engineer the systems behind ambitious digital products.") saved.heroHeadline = brandDefaults.heroHeadline;
          if (saved.brandTagline === "Digital Products. Engineered to Scale.") saved.brandTagline = brandDefaults.brandTagline;
          setBrand(saved);
        }
      })
      .catch(() => undefined);
  }, []);

  return (
    <PageShell>
      <div className="hero-atmosphere pointer-events-none absolute inset-x-0 top-0 -z-10 h-[790px]" aria-hidden="true">
        <div className="hero-ambient hero-ambient-amber"/><div className="hero-ambient hero-ambient-teal"/><div className="hero-ambient hero-ambient-violet"/>
        <div className="hero-grid absolute inset-0"/>
      </div>

      <section className="agency-hero relative mx-auto grid min-h-[650px] max-w-7xl items-center gap-5 overflow-hidden px-5 pb-20 pt-12 sm:px-8 lg:min-h-[690px] lg:grid-cols-[1.08fr_.92fr] lg:gap-3 lg:pt-8">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }} className="relative z-10">
          <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2 font-mono text-[10px] tracking-[.16em] text-lavender">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />{brand.availabilityLabel}
          </div>
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[.2em] text-muted">{brand.brandTagline}</p>
          <h1 className="max-w-[760px] font-display text-[clamp(2.8rem,6.2vw,5.7rem)] font-semibold leading-[.99] tracking-[-.055em]">
            {brand.heroHeadline.split(".").map((part, index, all) => <span key={`${part}-${index}`} className={index === 1 ? "hero-headline-accent" : ""}>{part}{index < all.length - 1 ? "." : ""}{index === 0 ? <br/> : " "}</span>)}
          </h1>
          <p className="mt-7 max-w-[590px] text-base leading-8 text-muted sm:text-lg">{brand.heroDescription}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="/contact" className="hero-primary-cta inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition hover:-translate-y-0.5">Book a consultation <ArrowUpRight size={17}/></Link>
            <Link href="/services" className="inline-flex items-center gap-2 px-3 py-3.5 text-sm font-semibold transition hover:text-lavender">Explore our services <ArrowRight size={16}/></Link>
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-muted">
            <span className="inline-flex items-center gap-2"><Code2 size={15}/> Engineering-led</span><span className="h-4 w-px bg-[var(--border)]"/>
            <span className="inline-flex items-center gap-2"><Database size={15}/> Data-focused</span><span className="h-4 w-px bg-[var(--border)]"/>
            <span className="font-mono text-[10px] tracking-[.12em]">SOUTH PUNJAB · WORKING WORLDWIDE</span>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .75, delay: .12 }} className="relative z-10 py-8 lg:py-0">
          <HeroManifesto/>
        </motion.div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 pt-5 sm:px-8">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div><p className="mb-2 font-mono text-[10px] uppercase tracking-[.22em] text-lavender">What we do / 01</p><h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">Engineering that moves your product forward.</h2></div>
          <Link href="/services" className="inline-flex items-center gap-2 text-sm font-medium text-lavender hover:text-[var(--foreground)]">All services <ArrowUpRight size={15}/></Link>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {services.map(({ icon: Icon, title, detail, tone }, index) => <motion.article key={title} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .55, delay: index * .1, ease: "easeOut" }} className={`service-tile service-${tone} group rounded-2xl p-6 sm:p-7`}>
            <div className="mb-10 flex items-center justify-between"><span className="font-mono text-[10px] tracking-widest text-muted">0{index + 1} / SERVICE</span><Icon size={22} className="service-icon"/></div>
            <h3 className="max-w-xs font-display text-xl font-semibold tracking-tight">{title}</h3><p className="mt-3 max-w-sm text-sm leading-7 text-muted">{detail}</p>
            <Link href="/services" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold">Learn more <ArrowUpRight size={15} className="transition group-hover:translate-x-1 group-hover:-translate-y-1"/></Link>
          </motion.article>)}
        </div>
      </section>

      <FeaturedWork />

      <section id="approach" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .18 }} transition={{ duration: .65 }} className="grid gap-10 rounded-[28px] border border-[var(--border)] bg-[var(--panel)] p-7 sm:p-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <div><p className="mb-3 font-mono text-[10px] uppercase tracking-[.22em] text-lavender">How we think / 03</p><h2 className="max-w-lg font-display text-3xl font-semibold tracking-tight sm:text-4xl">Strong foundations make better products.</h2><p className="mt-5 max-w-lg text-sm leading-7 text-muted">We bring product thinking and engineering discipline together: understand the problem, design a dependable foundation, and build software that remains clear as it grows.</p><Link href="/about" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-lavender">Meet DevStak <ArrowUpRight size={15}/></Link></div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[{icon: Layers3,title:"Product thinking",text:"Practical technical decisions aligned with real business goals."},{icon: Database,title:"Data architecture",text:"Structured models and reliable persistence."},{icon: ShieldCheck,title:"Security by design",text:"Thoughtful authentication, validation and access control."},{icon: Zap,title:"Reliable delivery",text:"Maintainable implementation and deployment-ready foundations."}].map(({icon:Icon,title,text})=><div key={title} className="capability-card rounded-2xl border border-[var(--border)] p-5"><Icon size={20} className="mb-7 text-lavender"/><h3 className="font-display text-lg font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{text}</p></div>)}
          </div>
        </motion.div>
      </section>

      <SkillsCarousel />

      <section className="mx-auto max-w-7xl px-5 pb-24 pt-12 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .65 }} className="agency-contact-panel relative overflow-hidden rounded-[30px] border border-[var(--border)] px-7 py-14 text-center sm:px-12 sm:py-20">
          <div className="relative"><p className="mb-4 font-mono text-[10px] uppercase tracking-[.22em] text-lavender">Have a product in mind?</p><h2 className="mx-auto max-w-2xl font-display text-4xl font-semibold tracking-tight sm:text-5xl">Let&apos;s engineer something <span className="hero-headline-accent">remarkable.</span></h2><p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-muted">Tell us what you&apos;re working on. We&apos;ll help you explore the right way to bring it to life.</p><Link href="/contact" className="hero-primary-cta mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold">Start a conversation <ArrowUpRight size={16}/></Link></div>
        </motion.div>
      </section>
    </PageShell>
  );
}
