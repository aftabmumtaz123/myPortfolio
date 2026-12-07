"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { Check, Eye, Palette, Save } from "lucide-react";
import { AdminShell } from "@/components/admin/admin-shell";
import { adminFetch } from "@/lib/admin-api";

type Appearance = {
  publicTheme: "dark" | "light" | "system";
  accentColor: string;
  brandName: string;
  brandTagline: string;
  heroHeadline: string;
  heroDescription: string;
  availabilityLabel: string;
};
const defaults: Appearance = {
  publicTheme: "dark", accentColor: "#8B5CF6", brandName: "DevStak",
  brandTagline: "Software development · Product engineering · Backend systems",
  heroHeadline: "Empower businesses. Engineer digital excellence.",
  heroDescription: "DevStak is a software development agency building reliable web applications, scalable backend systems and thoughtful digital products for growing businesses.",
  availabilityLabel: "AVAILABLE FOR SELECT PROJECTS",
};

export default function AppearancePage() {
  const [form, setForm] = useState<Appearance>(defaults);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  useEffect(() => {
    adminFetch<{ data: Partial<Appearance> }>("/settings")
      .then((result) => setForm({ ...defaults, ...result.data }))
      .catch((e) => setError(e instanceof Error ? e.message : "Unable to load appearance settings."))
      .finally(() => setLoading(false));
  }, []);
  function update<K extends keyof Appearance>(key: K, value: Appearance[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }
  async function save() {
    setSaving(true); setError(""); setNotice("");
    try {
      await adminFetch("/settings", { method: "PUT", body: JSON.stringify(form) });
      setNotice("Brand and public theme settings published. Visitors will see the updated default on their next visit.");
    } catch (e) { setError(e instanceof Error ? e.message : "Unable to save appearance settings."); }
    finally { setSaving(false); }
  }
  const field = "mt-2 w-full rounded-xl border border-white/10 bg-[#08080d] px-4 py-3 text-sm text-white outline-none focus:border-purple/50";
  return <AdminShell>
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div><p className="mb-2 text-xs font-medium uppercase tracking-[.2em] text-lavender">Brand control</p><h1 className="font-display text-3xl font-bold">Appearance & brand</h1><p className="mt-2 max-w-2xl text-sm text-white/45">Manage the public website theme and the agency's first impression from one place.</p></div>
      <button disabled={loading || saving} onClick={() => void save()} className="inline-flex items-center gap-2 rounded-xl bg-purple px-5 py-3 text-sm font-semibold text-white hover:bg-violet-500 disabled:opacity-50"><Save size={16}/>{saving ? "Publishing…" : "Save & publish"}</button>
    </div>
    {error && <p role="alert" className="mb-4 rounded-xl border border-red-400/20 bg-red-400/10 p-3 text-sm text-red-300">{error}</p>}
    {notice && <p role="status" className="mb-4 flex items-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-3 text-sm text-emerald-300"><Check size={16}/>{notice}</p>}
    {loading ? <div className="rounded-2xl border border-white/[.08] bg-[#11111b] p-8 text-sm text-white/40">Loading appearance settings…</div> : <div className="grid gap-5 xl:grid-cols-[1.1fr_.9fr]">
      <section className="space-y-6 rounded-2xl border border-white/[.08] bg-[#11111b] p-5 sm:p-7">
        <div><div className="mb-2 flex items-center gap-2"><Palette size={18} className="text-lavender"/><h2 className="font-display text-lg font-semibold">Public website theme</h2></div><p className="text-xs leading-5 text-white/40">This sets the default appearance for visitors. Visitors can still switch themes on their own device.</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {(["dark", "light", "system"] as const).map((mode) => <button key={mode} type="button" onClick={() => update("publicTheme", mode)} className={`rounded-xl border p-4 text-left transition ${form.publicTheme === mode ? "border-purple bg-purple/10" : "border-white/10 bg-white/[.02] hover:border-white/20"}`}><span className={`mb-3 block h-12 rounded-lg border ${mode === "light" ? "border-slate-200 bg-white" : mode === "system" ? "border-white/15 bg-gradient-to-r from-[#11111b] to-white" : "border-white/10 bg-[#09090f]"}`}/><span className="text-sm font-medium capitalize text-white">{mode}</span><span className="mt-1 block text-[11px] text-white/40">{mode === "dark" ? "DevStak dark identity" : mode === "light" ? "Bright, clean presentation" : "Follow visitor device"}</span></button>)}
          </div>
        </div>
        <label className="block text-xs text-white/60">Brand accent color<div className="mt-2 flex items-center gap-3 rounded-xl border border-white/10 bg-[#08080d] p-3"><input aria-label="Brand accent color" type="color" value={form.accentColor} onChange={(e) => update("accentColor", e.target.value)} className="h-10 w-14 cursor-pointer rounded border-0 bg-transparent"/><input value={form.accentColor} onChange={(e) => update("accentColor", e.target.value)} className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none" maxLength={7}/></div></label>
        <div className="border-t border-white/[.07] pt-6"><h2 className="mb-4 font-display text-lg font-semibold">Agency identity</h2><div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-xs text-white/60">Brand name<input className={field} maxLength={60} value={form.brandName} onChange={(e) => update("brandName", e.target.value)}/></label>
          <label className="block text-xs text-white/60">Availability label<input className={field} maxLength={80} value={form.availabilityLabel} onChange={(e) => update("availabilityLabel", e.target.value)}/></label>
        </div><label className="mt-4 block text-xs text-white/60">Brand tagline<input className={field} maxLength={120} value={form.brandTagline} onChange={(e) => update("brandTagline", e.target.value)}/></label></div>
        <div className="border-t border-white/[.07] pt-6"><h2 className="mb-4 font-display text-lg font-semibold">Homepage messaging</h2><label className="block text-xs text-white/60">Hero headline<textarea className={`${field} min-h-20 resize-y`} maxLength={180} value={form.heroHeadline} onChange={(e) => update("heroHeadline", e.target.value)}/></label><label className="mt-4 block text-xs text-white/60">Hero description<textarea className={`${field} min-h-28 resize-y`} maxLength={420} value={form.heroDescription} onChange={(e) => update("heroDescription", e.target.value)}/></label></div>
        <button disabled={saving} onClick={() => void save()} className="inline-flex items-center gap-2 rounded-xl bg-purple px-5 py-3 text-sm font-semibold text-white hover:bg-violet-500 disabled:opacity-50"><Save size={16}/>{saving ? "Publishing…" : "Save & publish changes"}</button>
      </section>
      <aside className="h-fit rounded-2xl border border-white/[.08] bg-[#11111b] p-5 sm:p-7"><div className="mb-4 flex items-center gap-2"><Eye size={17} className="text-lavender"/><h2 className="font-display text-lg font-semibold">Brand preview</h2></div><div className="overflow-hidden rounded-2xl border border-white/10 bg-[#09090f] p-5" style={{ "--preview-accent": form.accentColor } as CSSProperties}><div className="flex items-center justify-between"><span className="font-display text-lg font-bold text-white">{form.brandName}<span style={{ color: form.accentColor }}>.</span></span><span className="rounded-full border border-white/10 px-2 py-1 text-[9px] text-white/50">{form.publicTheme}</span></div><div className="mt-9"><span className="rounded-full px-2.5 py-1 font-mono text-[9px]" style={{ color: form.accentColor, backgroundColor: `${form.accentColor}20` }}>{form.availabilityLabel}</span><p className="mt-5 font-mono text-[9px] uppercase tracking-widest text-white/35">{form.brandTagline}</p><h3 className="mt-3 font-display text-2xl font-semibold leading-tight text-white">{form.heroHeadline}</h3><p className="mt-3 text-xs leading-6 text-white/55">{form.heroDescription}</p><span className="mt-5 inline-flex rounded-full px-4 py-2 text-xs font-semibold text-white" style={{ backgroundColor: form.accentColor }}>Start a project ↗</span></div></div><p className="mt-4 text-xs leading-5 text-white/35">Preview is a content and accent-color approximation. The live site applies the selected theme and brand tokens across supported components.</p></aside>
    </div>}
  </AdminShell>;
}
