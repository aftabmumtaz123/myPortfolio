"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { Activity, BriefcaseBusiness, ChevronRight, Code2, GraduationCap, LayoutDashboard, LogOut, Mail, Menu, MessageSquareQuote, Puzzle, Settings2, Wrench, X } from "lucide-react";
import { adminFetch } from "@/lib/admin-api";
import { ThemeToggle } from "@/components/theme/theme-toggle";

const nav = [
  { href: "/admin/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/content/projects", label: "Projects", icon: BriefcaseBusiness },
  { href: "/admin/messages", label: "Inquiries", icon: Mail },
  { href: "/admin/content/categories", label: "Categories", icon: Puzzle },
  { href: "/admin/content/skills", label: "Skills", icon: Code2 },
  { href: "/admin/content/experience", label: "Experience", icon: Activity },
  { href: "/admin/content/education", label: "Education", icon: GraduationCap },
  { href: "/admin/content/services", label: "Services", icon: Wrench },
  { href: "/admin/content/testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { href: "/admin/appearance", label: "Appearance & brand", icon: Settings2 },
  { href: "/admin/settings", label: "SEO & site settings", icon: Settings2 },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [admin, setAdmin] = useState<{ name: string; email: string } | null>(null);
  const [checking, setChecking] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let active = true;
    adminFetch<{ data: { name: string; email: string } }>("/me")
      .then((result) => { if (active) setAdmin(result.data); })
      .catch(() => { if (active) router.replace("/admin/login"); })
      .finally(() => { if (active) setChecking(false); });
    return () => { active = false; };
  }, [router]);

  async function signOut() {
    try { await adminFetch("/logout", { method: "POST" }); } finally { router.replace("/admin/login"); }
  }

  if (checking || !admin) return <main className="flex min-h-screen items-center justify-center bg-[#09090f] text-sm text-white/50">Checking your admin session…</main>;

  return (
    <div className="min-h-screen bg-[#09090f] text-[#ededf5]">
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col border-r border-white/[.07] bg-[#0d0d16] px-4 py-5 transition-transform lg:translate-x-0 ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center justify-between px-2 pb-8">
          <Link href="/" className="flex items-center gap-2.5"><span className="flex h-9 w-9 items-center justify-center rounded-xl border border-purple/30 bg-purple/10 text-lavender"><Code2 size={19}/></span><span className="font-display text-xl font-bold">dev<span className="text-lavender">stak</span><span className="text-purple">.</span></span></Link>
          <button onClick={() => setMenuOpen(false)} className="rounded-lg p-2 text-white/50 lg:hidden" aria-label="Close menu"><X size={18}/></button>
        </div>
        <p className="px-3 pb-3 text-[10px] font-semibold uppercase tracking-[.2em] text-white/30">Workspace</p>
        <nav className="flex-1 space-y-1 overflow-y-auto">
          {nav.map(({ href, label, icon: Icon }) => {
            const active = pathname === href || (href !== "/admin/dashboard" && pathname.startsWith(href));
            return <Link key={href} href={href} onClick={() => setMenuOpen(false)} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${active ? "border border-purple/20 bg-purple/10 text-lavender" : "text-white/55 hover:bg-white/[.04] hover:text-white"}`}><Icon size={17}/>{label}{active && <ChevronRight size={15} className="ml-auto"/>}</Link>;
          })}
        </nav>
        <div className="mt-5 border-t border-white/[.07] pt-4">
          <div className="mb-3 flex items-center gap-3 rounded-xl bg-white/[.03] p-3"><div className="flex h-9 w-9 items-center justify-center rounded-full bg-purple/20 text-sm font-semibold text-lavender">{admin.name.slice(0,1).toUpperCase()}</div><div className="min-w-0"><p className="truncate text-xs font-semibold">{admin.name}</p><p className="truncate text-[10px] text-white/35">{admin.email}</p></div></div>
          <button onClick={signOut} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/50 transition hover:bg-red-400/10 hover:text-red-300"><LogOut size={17}/>Sign out</button>
        </div>
      </aside>
      {menuOpen && <button className="fixed inset-0 z-40 bg-black/60 lg:hidden" onClick={() => setMenuOpen(false)} aria-label="Close navigation overlay"/>}
      <div className="lg:pl-[260px]">
        <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-white/[.07] bg-[#09090f]/85 px-5 backdrop-blur-xl sm:px-8">
          <div className="flex items-center gap-3"><button onClick={() => setMenuOpen(true)} className="rounded-lg border border-white/10 p-2 text-white/60 lg:hidden" aria-label="Open menu"><Menu size={18}/></button><div><p className="text-[10px] uppercase tracking-[.2em] text-white/30">DevStak workspace</p><p className="text-sm font-medium">Portfolio management</p></div></div>
          <div className="flex items-center gap-2"><ThemeToggle compact /><Link href="/" target="_blank" className="rounded-full border border-white/10 px-3 py-2 text-xs text-white/55 transition hover:border-purple/40 hover:text-white">View website ↗</Link></div>
        </header>
        <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10">{children}</main>
      </div>
    </div>
  );
}
