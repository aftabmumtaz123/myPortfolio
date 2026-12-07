import { Schema, model, type InferSchemaType } from "mongoose";

const projectSchema = new Schema({
  slug: { type: String, required: true, unique: true, trim: true, lowercase: true, index: true },
  name: { type: String, required: true, trim: true, maxlength: 100 },
  category: { type: String, required: true, trim: true, maxlength: 80 },
  summary: { type: String, required: true, trim: true, maxlength: 240 },
  overview: { type: String, default: "", maxlength: 5000 },
  problem: { type: String, default: "", maxlength: 5000 },
  approach: { type: [String], default: [] },
  features: { type: [String], default: [] },
  stack: { type: [String], default: [] },
  status: { type: String, enum: ["draft", "published"], default: "draft", index: true },
  featured: { type: Boolean, default: false, index: true },
  sortOrder: { type: Number, default: 0 },
  accent: { type: String, default: "" },
  coverImage: { type: String, default: "" },
  gallery: { type: [String], default: [] },
  liveUrl: { type: String, default: "" },
  repositoryUrl: { type: String, default: "" },
  seoTitle: { type: String, default: "", maxlength: 120 },
  seoDescription: { type: String, default: "", maxlength: 320 },
  seoImage: { type: String, default: "" },
}, { timestamps: true, versionKey: false });

projectSchema.index({ status: 1, featured: -1, sortOrder: 1, createdAt: -1 });

export type ProjectDocument = InferSchemaType<typeof projectSchema>;
export const Project = model("Project", projectSchema);
