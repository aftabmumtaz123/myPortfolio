import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";

export const metadata = {
  title: "About | DevStak",
  description: "Learn about DevStak, our engineering approach and the founder behind the studio.",
};

type PrincipleIconName = "systems" | "code" | "product";

const principles: {
  icon: PrincipleIconName;
  title: string;
  text: string;
}[] = [
  { icon: "systems", title: "Think in systems", text: "Understand how data, APIs and application behavior fit together before adding complexity." },
  { icon: "code", title: "Keep code understandable", text: "Prefer clear boundaries, reusable patterns and maintainable implementation over unnecessary cleverness." },
  { icon: "product", title: "Build for the whole product", text: "Consider reliability, usability, security and performance as connected parts of the experience." },
];

function PrincipleIcon({ name }: { name: PrincipleIconName }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  if (name === "systems") {
    return (
      <svg {...common}>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
        <path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
      </svg>
    );
  }

  if (name === "code") {
    return (
      <svg {...common}>
        <path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
    </svg>
  );
}

export default function AboutPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-5xl px-5 pb-24 pt-16 sm:px-8 sm:pt-24">
        <p className="mb-3 font-mono text-xs uppercase tracking-[.22em] text-lavender">About DevStak / 02</p>
        <h1 className="max-w-4xl font-display text-4xl font-semibold tracking-tight text-white sm:text-6xl">We care about what happens <span className="text-gradient">behind the interface.</span></h1>
        <div className="mt-9 max-w-3xl space-y-5 text-base leading-8 text-muted">
          <p>DevStak is a software development agency focused on building dependable digital products, thoughtful web applications and scalable backend systems.</p>
          <p>We bring product thinking and engineering discipline together: understanding the business problem, shaping a practical technical approach and delivering software that teams can maintain and grow.</p>
          <p>DevStak is led by Aftab Mumtaz, Founder &amp; Lead Engineer, with a focus on backend engineering, database design and full-stack product development.</p>
        </div>

        <div className="mt-16">
          <p className="mb-3 font-mono text-xs uppercase tracking-[.2em] text-lavender">How we work</p>
          <div className="grid gap-4 md:grid-cols-3">
            {principles.map(({ icon, title, text }, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: .2 }}
                transition={{ duration: .5, delay: index * .08 }}
                className="rounded-2xl border border-white/[.08] bg-panel p-6"
              >
                <div className="mb-8 text-lavender"><PrincipleIcon name={icon} /></div>
                <h2 className="font-display text-xl font-semibold text-white">{title}</h2>
                <p className="mt-3 text-sm leading-7 text-muted">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-16 rounded-3xl border border-white/[.08] bg-panel p-7 sm:p-9">
          <p className="font-mono text-xs uppercase tracking-[.2em] text-lavender">Our engineering toolkit</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {["Node.js", "Express.js", "TypeScript", "MongoDB", "PostgreSQL", "React", "Next.js", "REST API design", "Authentication", "Socket.IO"].map((skill) => <span key={skill} className="rounded-full border border-white/10 bg-white/[.03] px-3.5 py-2 text-xs text-white/70">{skill}</span>)}
          </div>
          <Link href="/projects" className="mt-8 inline-flex items-center gap-2 text-sm text-lavender transition hover:text-white">Explore our work <ArrowUpRight size={16} /></Link>
        </div>
      </section>
    </PageShell>
  );
}
