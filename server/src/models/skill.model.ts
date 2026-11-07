import { Schema, model } from "mongoose";

const skillSchema = new Schema({
  name: { type: String, required: true, trim: true, maxlength: 60 },
  category: { type: String, required: true, trim: true, maxlength: 60 },
  proficiency: { type: Number, min: 1, max: 5, default: 3 },
  sortOrder: { type: Number, default: 0 },
  isVisible: { type: Boolean, default: true },
}, { timestamps: true, versionKey: false });

skillSchema.index({ category: 1, sortOrder: 1 });
export const Skill = model("Skill", skillSchema);
