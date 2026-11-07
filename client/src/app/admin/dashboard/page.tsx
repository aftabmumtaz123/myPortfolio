"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness, Code2, GraduationCap, Mail, MessageSquareQuote, Plus, Wrench } from "lucide-react";
import { AdminShell } from "@/components/admin/admin-shell";
import { adminFetch } from "@/lib/admin-api";

type Overview = { counts: Record<string, number>; recentMessages: Array<{_id:string;name:string;email:string;message:string;status:string;createdAt:string}> };
const cards = [
  { key:"projects", label:"Total projects", icon:BriefcaseBusiness, href:"/admin/content/projects" },
  { key:"publishedProjects", label:"Published", icon:ArrowUpRight, href:"/admin/content/projects" },
  { key:"drafts", label:"Draft projects", icon:Code2, href:"/admin/content/projects" },
  { key:"unreadMessages", label:"Unread inquiries", icon:Mail, href:"/admin/messages" },
  { key:"skills", label:"Skills", icon:Code2, href:"/admin/content/skills" },
  { key:"experience", label:"Experience entries", icon:GraduationCap, href:"/admin/content/experience" },
  { key:"services", label:"Services", icon:Wrench, href:"/admin/content/services" },
  { key:"testimonials", label:"Testimonials", icon:MessageSquareQuote, href:"/admin/content/testimonials" },
];

export default function AdminDashboardPage() {
  const [overview,setOverview] = useState<Overview|null>(null);
  const [error,setError] = useState("");
  useEffect(()=>{ adminFetch<{data:Overview}>("/overview").then(r=>setOverview(r.data)).catch(e=>setError(e.message)); },[]);
  return <AdminShell>
    <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="mb-2 text-xs font-medium uppercase tracking-[.2em] text-lavender">Overview</p><h1 className="font-display text-3xl font-bold">Dashboard</h1><p className="mt-2 text-sm text-white/40">A quick look at your portfolio activity.</p></div><Link href="/admin/content/projects" className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-500"><Plus size={16}/> Add a project</Link></div>
    {error && <p className="mb-5 rounded-xl border border-red-400/20 bg-red-400/10 p-3 text-sm text-red-300">{error}</p>}
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{cards.map(({key,label,icon:Icon,href})=><Link href={href} key={key} className="group rounded-2xl border border-white/[.08] bg-[#11111b] p-5 transition hover:-translate-y-0.5 hover:border-purple/30"><div className="mb-5 flex items-center justify-between"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple/10 text-lavender"><Icon size={18}/></span><ArrowUpRight size={16} className="text-white/20 transition group-hover:text-lavender"/></div><p className="font-display text-3xl font-bold">{overview?overview.counts[key]??0:"—"}</p><p className="mt-1 text-xs text-white/40">{label}</p></Link>)}</div>
    <div className="mt-8 grid gap-5 xl:grid-cols-[1.4fr_.8fr]">
      <section className="rounded-2xl border border-white/[.08] bg-[#11111b] p-5 sm:p-6"><div className="mb-5 flex items-center justify-between"><div><h2 className="font-display text-lg font-semibold">Recent inquiries</h2><p className="mt-1 text-xs text-white/35">The latest messages from your contact form.</p></div><Link href="/admin/messages" className="text-xs text-lavender hover:text-white">View inbox ↗</Link></div>
        {!overview ? <p className="py-8 text-center text-sm text-white/35">Loading inquiries…</p> : overview.recentMessages.length===0 ? <p className="py-8 text-center text-sm text-white/35">No inquiries received yet.</p> : <div className="space-y-3">{overview.recentMessages.map(message=><div key={message._id} className="flex items-start justify-between gap-4 rounded-xl border border-white/[.06] bg-white/[.02] p-4"><div className="min-w-0"><p className="text-sm font-medium">{message.name}</p><p className="mt-1 truncate text-xs text-white/35">{message.email}</p><p className="mt-2 line-clamp-2 text-xs leading-5 text-white/55">{message.message}</p></div><span className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] ${message.status==="unread"?"bg-purple/15 text-lavender":"bg-white/[.06] text-white/40"}`}>{message.status}</span></div>)}</div>}
      </section>
      <section className="rounded-2xl border border-white/[.08] bg-[#11111b] p-5 sm:p-6"><h2 className="font-display text-lg font-semibold">Quick actions</h2><p className="mt-1 text-xs text-white/35">Jump into common tasks.</p><div className="mt-5 space-y-2">{[{label:"Manage projects",href:"/admin/content/projects",icon:BriefcaseBusiness},{label:"Review inquiries",href:"/admin/messages",icon:Mail},{label:"Update skills",href:"/admin/content/skills",icon:Code2},{label:"Edit services",href:"/admin/content/services",icon:Wrench}].map(({label,href,icon:Icon})=><Link href={href} key={href} className="flex items-center gap-3 rounded-xl border border-white/[.06] px-3 py-3 text-sm text-white/65 transition hover:border-purple/30 hover:bg-purple/[.06] hover:text-white"><Icon size={16} className="text-lavender"/>{label}<ArrowUpRight size={14} className="ml-auto text-white/25"/></Link>)}</div></section>
    </div>
  </AdminShell>;
}
