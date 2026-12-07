import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen overflow-x-clip">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px]">
        <div className="grid-bg absolute inset-0 opacity-50" />
        <div className="absolute left-1/2 top-[-250px] h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-purple/10 blur-[130px]" />
      </div>
      <SiteHeader />
      {children}
      <SiteFooter />
    </main>
  );
}
