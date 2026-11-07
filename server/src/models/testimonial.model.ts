import { Schema, model } from "mongoose";

const testimonialSchema = new Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  role: { type: String, default: "", maxlength: 120 },
  company: { type: String, default: "", maxlength: 120 },
  quote: { type: String, required: true, maxlength: 1200 },
  avatarUrl: { type: String, default: "" },
  sortOrder: { type: Number, default: 0 },
  isVisible: { type: Boolean, default: false },
}, { timestamps: true, versionKey: false });

export const Testimonial = model("Testimonial", testimonialSchema);
