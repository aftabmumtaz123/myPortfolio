import { Schema, model } from "mongoose";

const messageSchema = new Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
  projectType: { type: String, default: "", maxlength: 80 },
  budget: { type: String, default: "", maxlength: 80 },
  message: { type: String, required: true, trim: true, maxlength: 5000 },
  status: { type: String, enum: ["unread", "read", "archived"], default: "unread", index: true },
}, { timestamps: true, versionKey: false });

messageSchema.index({ createdAt: -1 });
export const Message = model("Message", messageSchema);
