"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Code2, Eye, EyeOff, LockKeyhole } from "lucide-react";
import { adminFetch } from "@/lib/admin-api";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setLoading(true);
    try { await adminFetch("/login", { method: "POST", body: JSON.stringify({ email, password }) }); router.replace("/admin/dashboard"); }
    catch (err) { setError(err instanceof Error ? err.message : "Unable to sign in."); }
    finally { setLoading(false); }
  }

  return <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#09090f] px-5 py-12 text-[#ededf5]">
    <div className="grid-bg pointer-events-none absolute inset-0 opacity-50"/><div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple/10 blur-[130px]"/>
    <div className="relative w-full max-w-[430px]">
      <Link href="/" className="mb-9 inline-flex items-center gap-2 text-xs text-white/45 transition hover:text-white"><ArrowLeft size={14}/> Back to website</Link>
      <div className="mb-8 flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-purple/30 bg-purple/10 text-lavender"><Code2 size={21}/></span><div><p className="font-display text-xl font-bold">dev<span className="text-lavender">stak</span><span className="text-purple">.</span></p><p className="text-[10px] uppercase tracking-[.2em] text-white/35">Admin workspace</p></div></div>
      <section className="rounded-3xl border border-white/[.09] bg-[#11111b]/90 p-7 shadow-2xl shadow-black/30 sm:p-9">
        <div className="mb-7"><div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-purple/10 text-lavender"><LockKeyhole size={20}/></div><h1 className="font-display text-2xl font-bold">Welcome back</h1><p className="mt-2 text-sm leading-6 text-white/45">Sign in to manage your portfolio content and inquiries.</p></div>
        <form onSubmit={submit} className="space-y-5">
          <label className="block"><span className="mb-2 block text-xs font-medium text-white/65">Email address</span><input type="email" autoComplete="username" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" className="w-full rounded-xl border border-white/10 bg-[#09090f] px-4 py-3 text-sm outline-none transition placeholder:text-white/20 focus:border-purple/60"/></label>
          <label className="block"><span className="mb-2 block text-xs font-medium text-white/65">Password</span><span className="relative block"><input type={showPassword?"text":"password"} autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password" className="w-full rounded-xl border border-white/10 bg-[#09090f] px-4 py-3 pr-12 text-sm outline-none transition placeholder:text-white/20 focus:border-purple/60"/><button type="button" onClick={()=>setShowPassword(v=>!v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/35 hover:text-white" aria-label={showPassword?"Hide password":"Show password"}>{showPassword?<EyeOff size={17}/>:<Eye size={17}/>}</button></span></label>
          {error && <p role="alert" className="rounded-xl border border-red-400/20 bg-red-400/10 px-3 py-2.5 text-xs text-red-300">{error}</p>}
          <button disabled={loading} className="flex w-full items-center justify-center rounded-xl bg-purple px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-60">{loading?"Signing in…":"Sign in to dashboard"}</button>
        </form>
        <p className="mt-6 text-center text-[11px] leading-5 text-white/30">Admin access only. Accounts are provisioned by the project owner.</p>
      </section>
      <p className="mt-6 text-center text-[10px] text-white/25">© {new Date().getFullYear()} DevStak · Secure portfolio management</p>
    </div>
  </main>;
}
