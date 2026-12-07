import type { Request, Response } from "express";
import { Project } from "../models/project.model";
import { Category } from "../models/category.model";
import { Skill } from "../models/skill.model";
import { Experience } from "../models/experience.model";
import { Education } from "../models/education.model";
import { Service } from "../models/service.model";
import { Testimonial } from "../models/testimonial.model";
import { Message } from "../models/message.model";
import { contactSchema } from "../validators/contact.validator";
import { ApiError } from "../utils/api-error";
import { SiteSettings } from "../models/site-settings.model";
import { sendContactNotification } from "../services/email.service";

const parseLimit = (value: unknown, fallback = 50): number => {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.min(Math.max(Math.trunc(parsed), 1), 100);
};

export async function listProjects(req: Request, res: Response): Promise<void> {
  const filter: Record<string, unknown> = { status: "published" };
  if (typeof req.query.category === "string" && req.query.category.trim()) {
    filter.category = req.query.category.trim();
  }
  if (req.query.featured === "true") filter.featured = true;

  const projects = await Project.find(filter)
    .select("-__v")
    .sort({ featured: -1, sortOrder: 1, createdAt: -1 })
    .limit(parseLimit(req.query.limit));

  res.status(200).json({ success: true, data: projects });
}

export async function getProjectBySlug(req: Request, res: Response): Promise<void> {
  const project = await Project.findOne({ slug: req.params.slug, status: "published" }).select("-__v");
  if (!project) throw new ApiError(404, "Project not found.");
  res.status(200).json({ success: true, data: project });
}

export async function listCategories(_req: Request, res: Response): Promise<void> {
  const categories = await Category.find({ isActive: true }).sort({ sortOrder: 1, name: 1 });
  res.status(200).json({ success: true, data: categories });
}

export async function listSkills(_req: Request, res: Response): Promise<void> {
  const skills = await Skill.find({ isVisible: true }).sort({ category: 1, sortOrder: 1, name: 1 });
  res.status(200).json({ success: true, data: skills });
}

export async function listExperience(_req: Request, res: Response): Promise<void> {
  const experience = await Experience.find({ isVisible: true }).sort({ sortOrder: 1, startDate: -1 });
  res.status(200).json({ success: true, data: experience });
}

export async function listEducation(_req: Request, res: Response): Promise<void> {
  const education = await Education.find({ isVisible: true }).sort({ sortOrder: 1, endDate: -1 });
  res.status(200).json({ success: true, data: education });
}

export async function listServices(_req: Request, res: Response): Promise<void> {
  const services = await Service.find({ isVisible: true }).sort({ sortOrder: 1, title: 1 });
  res.status(200).json({ success: true, data: services });
}

export async function listTestimonials(_req: Request, res: Response): Promise<void> {
  const testimonials = await Testimonial.find({ isVisible: true }).sort({ sortOrder: 1, createdAt: -1 });
  res.status(200).json({ success: true, data: testimonials });
}

export async function getPublicSettings(_req: Request, res: Response): Promise<void> {
  const settings = await SiteSettings.findOne({ key: "global" }).select("-key -__v").lean();
  res.json({ success: true, data: settings || { siteTitle: "DevStak — Software Development Agency", siteDescription: "Digital products, engineered to scale.", keywords: [], ogImage: "", canonicalUrl: "", twitterHandle: "", robotsIndex: true, publicTheme: "dark", accentColor: "#8B5CF6", brandName: "DevStak", brandTagline: "Digital Products. Engineered to Scale.", heroHeadline: "We engineer the systems behind ambitious digital products.", heroDescription: "DevStak is a software development agency building reliable web applications, scalable backend systems and thoughtful digital products for growing businesses.", availabilityLabel: "AVAILABLE FOR SELECT PROJECTS" } });
}

export async function createContactMessage(req: Request, res: Response): Promise<void> {
  const input = contactSchema.parse(req.body);
  // The `website` field is a honeypot: real visitors should leave it empty.
  const message = await Message.create({
    name: input.name,
    email: input.email,
    projectType: input.projectType,
    budget: input.budget,
    message: input.message,
  });
  let notificationSent = false;
  try { notificationSent = await sendContactNotification(input); } catch (error) { console.error("Contact notification email failed:", error); }
  res.status(201).json({
    success: true,
    message: "Thanks for reaching out. Your message has been received.",
    notificationSent,
    data: { id: message.id },
  });
}
