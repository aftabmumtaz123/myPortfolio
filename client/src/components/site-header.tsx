"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Code2, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme/theme-toggle";

const links = [
  { href: "/services", label: "Services" },
  { href: "/#approach", label: "Approach" },
  { href: "/projects", label: "Products & work" },
  { href: "/about", label: "Company" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header-shell"><div className="mx-auto w-full max-w-7xl px-5 py-4 sm:px-8">
      <div className="flex items-center justify-between">
        <Link href="/" className="group flex items-center gap-2.5" aria-label="DevStak home" onClick={() => setMenuOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-purple/30 bg-purple/10 text-lavender transition group-hover:bg-purple/20">
            <Code2 size={19} />
          </span>
          <span className="font-display text-xl font-bold tracking-tight">dev<span className="text-lavender">stak</span><span className="text-purple">.</span></span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-white/60 md:flex" aria-label="Main navigation">
          {links.map((link) => <Link key={link.href} href={link.href} className="transition hover:text-white">{link.label}</Link>)}
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden sm:block"><ThemeToggle compact /></div>
          <Link href="/contact" className="header-contact group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium transition hover:border-purple/50 hover:bg-purple/10">
            Let&apos;s talk <ArrowUpRight size={15} className="text-lavender transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
          <div className="sm:hidden"><ThemeToggle compact /></div>
          <button type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[.04] text-white md:hidden">
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {menuOpen ? (
        <nav className="mobile-nav absolute left-5 right-5 top-[calc(100%-8px)] rounded-2xl border border-white/10 bg-[#11111B] p-3 shadow-2xl md:hidden" aria-label="Mobile navigation">
          {links.map((link) => <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className="block rounded-xl px-4 py-3 text-sm text-white/70 transition hover:bg-white/[.05] hover:text-white">{link.label}</Link>)}
          <Link href="/contact" onClick={() => setMenuOpen(false)} className="block rounded-xl px-4 py-3 text-sm text-lavender transition hover:bg-purple/10">Contact</Link>
        </nav>
      ) : null}
    </div></header>
  );
}
