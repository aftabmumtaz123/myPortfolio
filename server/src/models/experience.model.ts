import { Schema, model } from "mongoose";

const experienceSchema = new Schema({
  role: { type: String, required: true, trim: true, maxlength: 120 },
  company: { type: String, required: true, trim: true, maxlength: 120 },
  location: { type: String, default: "", maxlength: 120 },
  employmentType: { type: String, default: "", maxlength: 60 },
  startDate: { type: Date, required: true },
  endDate: { type: Date, default: null },
  isCurrent: { type: Boolean, default: false },
  description: { type: String, default: "", maxlength: 5000 },
  highlights: { type: [String], default: [] },
  sortOrder: { type: Number, default: 0 },
  isVisible: { type: Boolean, default: true },
}, { timestamps: true, versionKey: false });

export const Experience = model("Experience", experienceSchema);
