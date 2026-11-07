import Link from "next/link";
import { ArrowUpRight, Code2 } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/[.07]">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-purple/30 bg-purple/10 text-lavender"><Code2 size={16} /></span>
          <span className="font-display text-lg font-bold">dev<span className="text-lavender">stak</span><span className="text-purple">.</span></span>
        </Link>
        <nav className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/45" aria-label="Footer navigation">
          <Link className="hover:text-white" href="/projects">Projects</Link>
          <Link className="hover:text-white" href="/about">About</Link>
          <Link className="hover:text-white" href="/services">Services</Link>
          <Link className="hover:text-white" href="/contact">Contact</Link>
        </nav>
        <p className="text-xs text-white/30">© {new Date().getFullYear()} DevStak · Built with purpose</p>
      </div>
    </footer>
  );
}
