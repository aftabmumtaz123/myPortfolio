import { Schema, model } from "mongoose";

const educationSchema = new Schema({
  qualification: { type: String, required: true, trim: true, maxlength: 120 },
  institution: { type: String, required: true, trim: true, maxlength: 160 },
  location: { type: String, default: "", maxlength: 120 },
  startDate: { type: Date, default: null },
  endDate: { type: Date, default: null },
  description: { type: String, default: "", maxlength: 2000 },
  sortOrder: { type: Number, default: 0 },
  isVisible: { type: Boolean, default: true },
}, { timestamps: true, versionKey: false });

export const Education = model("Education", educationSchema);
