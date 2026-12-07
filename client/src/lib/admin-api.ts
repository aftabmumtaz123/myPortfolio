const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export async function adminFetch<T = any>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_URL}/admin${path}`, {
    ...options,
    credentials: "include",
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    cache: "no-store",
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(payload.message || `Request failed (${response.status})`);
    (error as Error & { status?: number }).status = response.status;
    throw error;
  }
  return payload as T;
}

export async function adminUpload(file: File, folder = "devstak/projects"): Promise<{ url: string; publicId: string; width?: number; height?: number }> {
  const form = new FormData();
  form.append("file", file);
  form.append("folder", folder);
  const response = await fetch(`${API_URL}/admin/media`, { method: "POST", credentials: "include", body: form, cache: "no-store" });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(payload.message || `Upload failed (${response.status})`);
  return payload.data;
}
