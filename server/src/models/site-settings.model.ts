import { Schema, model } from "mongoose";

const siteSettingsSchema = new Schema({
  key: { type: String, default: "global", unique: true, immutable: true },
  siteTitle: { type: String, default: "DevStak | Backend & Full-stack Developer", maxlength: 120 },
  siteDescription: { type: String, default: "Engineering the backbone of digital products.", maxlength: 320 },
  keywords: { type: [String], default: ["Node.js", "Express.js", "Backend Development", "Full-stack Developer"] },
  ogImage: { type: String, default: "" },
  canonicalUrl: { type: String, default: "" },
  twitterHandle: { type: String, default: "" },
  robotsIndex: { type: Boolean, default: true },
  publicTheme: { type: String, enum: ["dark", "light", "system"], default: "dark" },
  accentColor: { type: String, default: "#8B5CF6", match: /^#[0-9A-Fa-f]{6}$/ },
  brandName: { type: String, default: "DevStak", maxlength: 60 },
  brandTagline: { type: String, default: "Software development · Product engineering · Backend systems", maxlength: 120 },
  heroHeadline: { type: String, default: "Empower businesses. Engineer digital excellence.", maxlength: 180 },
  heroDescription: { type: String, default: "DevStak is a software development agency building reliable web applications, scalable backend systems and thoughtful digital products for growing businesses.", maxlength: 420 },
  availabilityLabel: { type: String, default: "AVAILABLE FOR SELECT PROJECTS", maxlength: 80 },
}, { timestamps: true, versionKey: false });

export const SiteSettings = model("SiteSettings", siteSettingsSchema);
