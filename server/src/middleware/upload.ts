import multer from "multer";
import { ApiError } from "../utils/api-error";
export const imageUpload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024, files: 1 }, fileFilter: (_req, file, callback) => {
  if (!["image/jpeg", "image/png", "image/webp", "image/avif"].includes(file.mimetype)) return callback(new ApiError(400, "Upload a JPG, PNG, WebP, or AVIF image."));
  callback(null, true);
} });
