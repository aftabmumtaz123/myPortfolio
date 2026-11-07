import { Schema, model } from "mongoose";

const serviceSchema = new Schema({
  title: { type: String, required: true, trim: true, maxlength: 100 },
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
  description: { type: String, required: true, maxlength: 1000 },
  deliverables: { type: [String], default: [] },
  icon: { type: String, default: "" },
  sortOrder: { type: Number, default: 0 },
  isVisible: { type: Boolean, default: true },
}, { timestamps: true, versionKey: false });

export const Service = model("Service", serviceSchema);
