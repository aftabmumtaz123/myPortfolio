import Link from "next/link";
import { PageShell } from "@/components/page-shell";

export const metadata = {
  title: "Services | DevStak",
  description: "Software development, backend engineering and product delivery services from DevStak.",
};

type ServiceIconName = "network" | "database" | "shield" | "blocks";

function ServiceIcon({ name }: { name: ServiceIconName }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" {...common}>
      {name === "network" && <>
        <rect x="9" y="3" width="6" height="5" rx="1" />
        <rect x="2.5" y="16" width="6" height="5" rx="1" />
        <rect x="15.5" y="16" width="6" height="5" rx="1" />
        <path d="M12 8v4M5.5 16v-2a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v2" />
      </>}
      {name === "database" && <>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
      </>}
      {name === "shield" && <>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
        <path d="m9 12 2 2 4-4" />
      </>}
      {name === "blocks" && <>
        <rect x="3" y="3" width="8" height="8" rx="1.5" />
        <rect x="13" y="3" width="8" height="8" rx="1.5" />
        <rect x="3" y="13" width="8" height="8" rx="1.5" />
        <rect x="13" y="13" width="8" height="8" rx="1.5" />
      </>}
    </svg>
  );
}

const services: {
  icon: ServiceIconName;
  title: string;
  text: string;
  items: string[];
}[] = [
  { icon: "network", title: "Backend development", text: "Build and extend Node.js and Express applications with clear architecture, maintainable business logic and dependable API behavior.", items: ["REST API development", "Server-side business logic", "Third-party API integration"] },
  { icon: "database", title: "Database design", text: "Create data models and database workflows that support the needs of your application.", items: ["MongoDB and Mongoose", "PostgreSQL data modeling", "Query and schema planning"] },
  { icon: "shield", title: "Authentication & API security", text: "Implement essential application protections and structured access flows.", items: ["JWT-based authentication", "Input validation", "Role-based access patterns"] },
  { icon: "blocks", title: "Full-stack implementation", text: "Connect a modern React or Next.js frontend to a structured backend service.", items: ["React and Next.js interfaces", "Frontend/backend integration", "Deployment preparation"] },
];

export default function ServicesPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-5 pb-24 pt-16 sm:px-8 sm:pt-24">
        <p className="mb-3 font-mono text-xs uppercase tracking-[.22em] text-lavender">What DevStak delivers / 03</p>
        <h1 className="max-w-3xl font-display text-4xl font-semibold tracking-tight text-white sm:text-6xl">From API foundations to <span className="text-gradient">working products.</span></h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-muted">Engineering services for founders and teams who need a reliable technical partner to design, build and improve digital products.</p>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {services.map(({ icon, title, text, items }, index) => (
            <article key={title} className="rounded-3xl border border-white/[.08] bg-panel p-7 transition duration-300 hover:border-purple/30 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-white/30">0{index + 1}</span>
                <span className="text-lavender"><ServiceIcon name={icon} /></span>
              </div>
              <h2 className="mt-8 font-display text-2xl font-semibold text-white">{title}</h2>
              <p className="mt-3 max-w-lg text-sm leading-7 text-muted">{text}</p>
              <ul className="mt-6 space-y-2.5">
                {items.map((item) => <li key={item} className="flex items-center gap-2 text-sm text-white/60"><span className="h-1 w-1 rounded-full bg-purple" />{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-3xl border border-purple/20 bg-purple/[.07] p-7 sm:flex-row sm:items-center sm:p-9">
          <div>
            <h2 className="font-display text-2xl font-semibold text-white">Have a problem to solve?</h2>
            <p className="mt-2 text-sm text-muted">Let's discuss your goals, constraints and the right technical path forward.</p>
          </div>
          <Link href="/contact" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-purple px-5 py-3 text-sm font-semibold text-white hover:bg-violet-500">
            Start a conversation
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" /></svg>
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
