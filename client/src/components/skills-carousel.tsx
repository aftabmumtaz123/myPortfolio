"use client";

import { useEffect, useState } from "react";
import { Code2 } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
const fallbackSkills = [
  "JavaScript", "TypeScript", "HTML5", "CSS3", "React.js", "Next.js", "Vite", "Tailwind CSS", "Material UI", "Framer Motion", "EJS",
  "Node.js", "Express.js", "REST API Development", "Socket.IO", "JWT Authentication", "bcrypt", "Multer",
  "MongoDB", "Mongoose", "PostgreSQL", "Prisma", "SQL", "IndexedDB", "MongoDB Atlas",
  "Cloudinary", "Multer Storage Cloudinary", "Axios", "OpenAI API", "Google Gemini API", "Nodemailer", "PDFKit",
  "PWA", "Offline Sync", "API Integration", "Authentication & Authorization", "Zod", "Helmet", "bcryptjs",
  "Git", "GitHub", "Trello", "Vercel", "Railway", "Render", "Fly.io", "Koyeb", "Cyclic", "Glitch", "Vitest"
];
type SkillItem = { _id?: string; name: string; category?: string };

export function SkillsCarousel() {
  const [skills, setSkills] = useState<SkillItem[]>(fallbackSkills.map((name) => ({ name })));
  useEffect(() => {
    let active = true;
    fetch(`${API_URL}/skills`, { cache: "no-store" })
      .then((response) => response.ok ? response.json() : Promise.reject(new Error("Skills unavailable")))
      .then((payload: { data?: SkillItem[] }) => {
        if (active && Array.isArray(payload.data) && payload.data.length) setSkills(payload.data);
      })
      .catch(() => undefined);
    return () => { active = false; };
  }, []);

  const repeated = [...skills, ...skills];
  return (
    <section id="skills" className="mx-auto max-w-7xl overflow-hidden px-5 py-20 sm:px-8">
      <SectionHeading eyebrow="Tools of the trade / 03" title="The skills behind the build." description="A growing toolkit across frontend, backend, databases, integrations and deployment." />
      <div className="relative overflow-hidden rounded-3xl border border-white/[.08] bg-panel py-6" aria-label="Skills carousel; automatically scrolling">
        <div className="skills-marquee flex w-max gap-3 px-3 hover:[animation-play-state:paused]">
          {repeated.map((skill, index) => <span key={`${skill.name}-${index}`} aria-hidden={index >= skills.length} className="inline-flex shrink-0 items-center gap-2 rounded-full border border-purple/20 bg-purple/[.07] px-5 py-3 text-sm text-white/80"><Code2 size={15} className="text-lavender" />{skill.name}</span>)}
        </div>
        <div className="skills-fade-left pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20" />
        <div className="skills-fade-right pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20" />
      </div>
      <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[.16em] text-white/30">{skills.length} skills · hover to pause</p>
    </section>
  );
}
