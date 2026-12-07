import { projects as fallbackProjects, type Project } from "@/data/projects";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
type ApiProject = Partial<Project> & { slug: string; name: string; category: string; summary: string; status?: string };

function normalize(project: ApiProject): Project {
  return {
    slug: project.slug,
    name: project.name,
    category: project.category,
    summary: project.summary,
    overview: project.overview || "",
    problem: project.problem || "",
    approach: Array.isArray(project.approach) ? project.approach : [],
    features: Array.isArray(project.features) ? project.features : [],
    stack: Array.isArray(project.stack) ? project.stack : [],
    status: project.status === "published" ? "Published" : project.status || "Project showcase",
    accent: project.accent || "from-violet-500/20 via-purple-500/5 to-transparent",
    liveUrl: project.liveUrl || "",
    repositoryUrl: project.repositoryUrl || "",
    coverImage: project.coverImage || "",
    gallery: Array.isArray(project.gallery) ? project.gallery : [],
    seoTitle: project.seoTitle || "",
    seoDescription: project.seoDescription || "",
    seoImage: project.seoImage || "",
  };
}

export async function getPublicProjects(): Promise<Project[]> {
  try {
    const response = await fetch(`${API_URL}/projects?limit=100`, { cache: "no-store" });
    if (!response.ok) throw new Error("Projects API unavailable");
    const payload = await response.json() as { data?: ApiProject[] };
    return Array.isArray(payload.data) ? payload.data.map(normalize) : fallbackProjects;
  } catch {
    return fallbackProjects;
  }
}

export async function getPublicProject(slug: string): Promise<Project | undefined> {
  try {
    const response = await fetch(`${API_URL}/projects/${encodeURIComponent(slug)}`, { cache: "no-store" });
    if (response.ok) {
      const payload = await response.json() as { data?: ApiProject };
      return payload.data ? normalize(payload.data) : undefined;
    }
    if (response.status === 404) return undefined;
    throw new Error("Projects API unavailable");
  } catch {
    // Keep the static showcase available while the API is offline.
  }
  return fallbackProjects.find((project) => project.slug === slug);
}
