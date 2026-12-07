import type { Request, Response } from "express";
import mongoose, { type Model } from "mongoose";
import { Project } from "../models/project.model";
import { Category } from "../models/category.model";
import { Skill } from "../models/skill.model";
import { Experience } from "../models/experience.model";
import { Education } from "../models/education.model";
import { Service } from "../models/service.model";
import { Testimonial } from "../models/testimonial.model";
import { Message } from "../models/message.model";
import { ApiError } from "../utils/api-error";
import { SiteSettings } from "../models/site-settings.model";

const collections: Record<string, { model: Model<any>; fields: string[]; sort: Record<string, 1 | -1> }> = {
  projects: { model: Project, fields: ["slug", "name", "category", "summary", "overview", "problem", "approach", "features", "stack", "status", "featured", "sortOrder", "accent", "coverImage", "gallery", "liveUrl", "repositoryUrl", "seoTitle", "seoDescription", "seoImage"], sort: { sortOrder: 1, createdAt: -1 } },
  categories: { model: Category, fields: ["name", "slug", "description", "sortOrder", "isActive"], sort: { sortOrder: 1, name: 1 } },
  skills: { model: Skill, fields: ["name", "category", "proficiency", "sortOrder", "isVisible"], sort: { category: 1, sortOrder: 1 } },
  experience: { model: Experience, fields: ["role", "company", "location", "employmentType", "startDate", "endDate", "isCurrent", "description", "highlights", "sortOrder", "isVisible"], sort: { sortOrder: 1, startDate: -1 } },
  education: { model: Education, fields: ["qualification", "institution", "location", "startDate", "endDate", "description", "sortOrder", "isVisible"], sort: { sortOrder: 1, endDate: -1 } },
  services: { model: Service, fields: ["title", "slug", "description", "deliverables", "icon", "sortOrder", "isVisible"], sort: { sortOrder: 1, title: 1 } },
  testimonials: { model: Testimonial, fields: ["name", "role", "company", "quote", "avatarUrl", "sortOrder", "isVisible"], sort: { sortOrder: 1, createdAt: -1 } },
};

function getCollection(key: string) {
  const config = collections[key];
  if (!config) throw new ApiError(404, "This content section does not exist.");
  return config;
}

function pickAllowed(body: unknown, fields: string[]): Record<string, unknown> {
  if (!body || typeof body !== "object" || Array.isArray(body)) throw new ApiError(400, "A JSON object is required.");
  const source = body as Record<string, unknown>;
  const output: Record<string, unknown> = {};
  for (const field of fields) if (Object.prototype.hasOwnProperty.call(source, field)) output[field] = source[field];
  if (!Object.keys(output).length) throw new ApiError(400, "No editable fields were provided.");
  return output;
}

export async function adminOverview(_req: Request, res: Response): Promise<void> {
  const [projects, publishedProjects, drafts, messages, unreadMessages, skills, experience, education, services, testimonials] = await Promise.all([
    Project.countDocuments(), Project.countDocuments({ status: "published" }), Project.countDocuments({ status: "draft" }),
    Message.countDocuments(), Message.countDocuments({ status: "unread" }), Skill.countDocuments(),
    Experience.countDocuments(), Education.countDocuments(), Service.countDocuments(), Testimonial.countDocuments(),
  ]);
  const recentMessages = await Message.find().sort({ createdAt: -1 }).limit(5).select("name email message status createdAt").lean();
  res.json({ success: true, data: { counts: { projects, publishedProjects, drafts, messages, unreadMessages, skills, experience, education, services, testimonials }, recentMessages } });
}

export async function listContent(req: Request, res: Response): Promise<void> {
  const { model, sort } = getCollection(req.params.collection);
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 50));
  const [items, total] = await Promise.all([
    model.find().sort(sort).skip((page - 1) * limit).limit(limit).lean(),
    model.countDocuments(),
  ]);
  res.json({ success: true, data: items, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
}

export async function createContent(req: Request, res: Response): Promise<void> {
  const config = getCollection(req.params.collection);
  const payload = pickAllowed(req.body, config.fields);
  const item = await config.model.create(payload);
  res.status(201).json({ success: true, data: item, message: "Content created." });
}

export async function updateContent(req: Request, res: Response): Promise<void> {
  if (!mongoose.isValidObjectId(req.params.id)) throw new ApiError(400, "Invalid content ID.");
  const config = getCollection(req.params.collection);
  const payload = pickAllowed(req.body, config.fields);
  const item = await config.model.findByIdAndUpdate(req.params.id, { $set: payload }, { new: true, runValidators: true });
  if (!item) throw new ApiError(404, "Content record not found.");
  res.json({ success: true, data: item, message: "Content updated." });
}

export async function deleteContent(req: Request, res: Response): Promise<void> {
  if (!mongoose.isValidObjectId(req.params.id)) throw new ApiError(400, "Invalid content ID.");
  const { model } = getCollection(req.params.collection);
  const item = await model.findByIdAndDelete(req.params.id);
  if (!item) throw new ApiError(404, "Content record not found.");
  res.json({ success: true, message: "Content deleted." });
}

export async function listMessages(req: Request, res: Response): Promise<void> {
  const status = ["unread", "read", "archived"].includes(String(req.query.status)) ? String(req.query.status) : undefined;
  const filter = status ? { status } : {};
  const [items, total] = await Promise.all([
    Message.find(filter).sort({ createdAt: -1 }).limit(100).lean(), Message.countDocuments(filter),
  ]);
  res.json({ success: true, data: items, total });
}

export async function updateMessage(req: Request, res: Response): Promise<void> {
  if (!mongoose.isValidObjectId(req.params.id)) throw new ApiError(400, "Invalid message ID.");
  const status = req.body?.status;
  if (!["unread", "read", "archived"].includes(status)) throw new ApiError(400, "Invalid message status.");
  const item = await Message.findByIdAndUpdate(req.params.id, { status }, { new: true, runValidators: true });
  if (!item) throw new ApiError(404, "Message not found.");
  res.json({ success: true, data: item });
}


const settingsFields = ["siteTitle", "siteDescription", "keywords", "ogImage", "canonicalUrl", "twitterHandle", "robotsIndex", "publicTheme", "accentColor", "brandName", "brandTagline", "heroHeadline", "heroDescription", "availabilityLabel"];
export async function getAdminSettings(_req: Request, res: Response): Promise<void> {
  const settings = await SiteSettings.findOneAndUpdate({ key: "global" }, { $setOnInsert: { key: "global" } }, { new: true, upsert: true, setDefaultsOnInsert: true }).lean();
  res.json({ success: true, data: settings });
}
export async function updateAdminSettings(req: Request, res: Response): Promise<void> {
  const payload = pickAllowed(req.body, settingsFields);
  if (payload.siteTitle !== undefined && (typeof payload.siteTitle !== "string" || payload.siteTitle.length > 120)) throw new ApiError(400, "Site title must be a string up to 120 characters.");
  if (payload.siteDescription !== undefined && (typeof payload.siteDescription !== "string" || payload.siteDescription.length > 320)) throw new ApiError(400, "Site description must be a string up to 320 characters.");
  if (payload.keywords !== undefined && (!Array.isArray(payload.keywords) || payload.keywords.some((item) => typeof item !== "string" || item.length > 60))) throw new ApiError(400, "Keywords must be an array of short strings.");
  for (const key of ["ogImage", "canonicalUrl"] as const) {
    if (payload[key] !== undefined && typeof payload[key] !== "string") throw new ApiError(400, `${key} must be a string.`);
    const value = payload[key];
    if (typeof value === "string" && value.trim()) {
      try { const parsed = new URL(value); if (!["http:", "https:"].includes(parsed.protocol)) throw new Error("Invalid protocol"); }
      catch { throw new ApiError(400, `${key} must be a valid HTTP or HTTPS URL.`); }
    }
  }
  if (payload.robotsIndex !== undefined && typeof payload.robotsIndex !== "boolean") throw new ApiError(400, "robotsIndex must be a boolean.");
  if (payload.publicTheme !== undefined && !["dark", "light", "system"].includes(String(payload.publicTheme))) throw new ApiError(400, "publicTheme must be dark, light or system.");
  if (payload.accentColor !== undefined && (typeof payload.accentColor !== "string" || !/^#[0-9A-Fa-f]{6}$/.test(payload.accentColor))) throw new ApiError(400, "accentColor must be a six-digit hex color.");
  const textLimits: Record<string, number> = { brandName: 60, brandTagline: 120, heroHeadline: 180, heroDescription: 420, availabilityLabel: 80 };
  for (const [key, limit] of Object.entries(textLimits)) {
    const value = payload[key];
    if (value !== undefined && (typeof value !== "string" || value.length > limit)) throw new ApiError(400, `${key} must be a string up to ${limit} characters.`);
  }
  if (Array.isArray(payload.keywords) && payload.keywords.length > 30) throw new ApiError(400, "Use no more than 30 SEO keywords.");
  const settings = await SiteSettings.findOneAndUpdate({ key: "global" }, { $set: payload, $setOnInsert: { key: "global" } }, { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true });
  res.json({ success: true, data: settings, message: "SEO settings saved." });
}
