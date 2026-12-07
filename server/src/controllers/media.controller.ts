import type { Request, Response } from "express";
import { uploadImage } from "../services/cloudinary.service";
import { ApiError } from "../utils/api-error";
export async function uploadMedia(req: Request, res: Response): Promise<void> {
  if (!req.file) throw new ApiError(400, "Choose an image to upload.");
  const folder = req.body?.folder === "devstak/site" ? "devstak/site" : "devstak/projects";
  const data = await uploadImage(req.file.buffer, folder);
  res.status(201).json({ success: true, data, message: "Image uploaded successfully." });
}
