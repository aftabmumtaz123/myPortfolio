import { Schema, model } from "mongoose";

const adminSchema = new Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, maxlength: 254 },
  passwordHash: { type: String, required: true, select: false },
  name: { type: String, required: true, trim: true, maxlength: 100 },
  role: { type: String, enum: ["owner", "admin"], default: "owner" },
  lastLoginAt: { type: Date, default: null },
}, { timestamps: true, versionKey: false });

export const Admin = model("Admin", adminSchema);
